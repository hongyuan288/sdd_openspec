/**
 * 数据库初始化 — SQLite
 * 使用 better-sqlite3 同步 API
 */
const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', '..', 'data', 'team-kb.db');

let db;

function initDB() {
  const fs = require('fs');
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  db = new Database(DB_PATH);

  // 启用 WAL 模式提升并发性能
  db.pragma('journal_mode = WAL');

  // 创建基础表结构
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'user' CHECK(role IN ('user', 'admin')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      author_id INTEGER NOT NULL,
      status TEXT DEFAULT 'draft' CHECK(status IN ('draft', 'published', 'archived')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (author_id) REFERENCES users(id)
    );
  `);

  // 为已有 users 表添加认证相关字段（兼容 init-team-kb 已创建的库）
  try { db.exec(`ALTER TABLE users ADD COLUMN failed_attempts INTEGER DEFAULT 0`); } catch (_) {}
  try { db.exec(`ALTER TABLE users ADD COLUMN locked_until DATETIME DEFAULT NULL`); } catch (_) {}

  // 文章表索引
  db.exec(`CREATE INDEX IF NOT EXISTS idx_articles_author_id ON articles(author_id)`);
  db.exec(`CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status)`);
  db.exec(`CREATE INDEX IF NOT EXISTS idx_articles_created_at ON articles(created_at)`);

  // FTS5 全文搜索 — 外部内容表模式，自动同步 articles 表
  const ftsExisted = db.prepare(
    `SELECT name FROM sqlite_master WHERE type='table' AND name='articles_fts'`
  ).get();

  db.exec(`CREATE VIRTUAL TABLE IF NOT EXISTS articles_fts USING fts5(title, content, content='articles', content_rowid='id')`);

  // 触发器：INSERT / DELETE / UPDATE 自动同步索引
  try { db.exec(`CREATE TRIGGER IF NOT EXISTS articles_ai AFTER INSERT ON articles BEGIN
    INSERT INTO articles_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
  END`); } catch (_) {}
  try { db.exec(`CREATE TRIGGER IF NOT EXISTS articles_ad AFTER DELETE ON articles BEGIN
    INSERT INTO articles_fts(articles_fts, rowid, title, content) VALUES('delete', old.id, old.title, old.content);
  END`); } catch (_) {}
  try { db.exec(`CREATE TRIGGER IF NOT EXISTS articles_au AFTER UPDATE ON articles BEGIN
    INSERT INTO articles_fts(articles_fts, rowid, title, content) VALUES('delete', old.id, old.title, old.content);
    INSERT INTO articles_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
  END`); } catch (_) {}

  // 仅 FTS 表首次创建时重建索引（把已有文章导入），后续由触发器维护
  if (!ftsExisted) {
    try { db.exec(`INSERT INTO articles_fts(articles_fts) VALUES('rebuild')`); } catch (_) {}
  }

  console.log('Database initialized at', DB_PATH);
  return db;
}

function getDB() {
  if (!db) throw new Error('Database not initialized. Call initDB() first.');
  return db;
}

module.exports = { initDB, getDB };
