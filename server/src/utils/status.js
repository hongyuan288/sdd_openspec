/**
 * 文章状态验证 — draft / published / archived 三态
 */

const ALLOWED_STATUSES = ['draft', 'published', 'archived'];

const VALID_TRANSITIONS = {
  draft: ['published'],
  published: ['draft', 'archived'],   // published → draft = 撤回
  archived: ['published'],              // 取消归档 → 已发布
};

/**
 * 校验状态值是否合法
 */
function validateStatus(status) {
  return ALLOWED_STATUSES.includes(status);
}

/**
 * 校验状态变更是否允许
 * @param {string} from — 当前状态
 * @param {string} to — 目标状态
 * @returns {boolean}
 */
function canTransition(from, to) {
  return (VALID_TRANSITIONS[from] || []).includes(to);
}

module.exports = { ALLOWED_STATUSES, validateStatus, canTransition };
