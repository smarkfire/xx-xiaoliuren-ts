/**
 * 积分管理模块
 * 积分保存在本地 storage
 * - 看视频 +3 积分
 * - 分享 +1 积分
 * - AI解卦 -5 积分
 * - 新用户赠送 10 积分
 */

const CREDITS_KEY = 'xiaoliuren_credits'
const INIT_CREDITS = 10

function getCredits() {
  return wx.getStorageSync(CREDITS_KEY) || 0
}

function initCredits() {
  const current = getCredits()
  if (current === 0) {
    wx.setStorageSync(CREDITS_KEY, INIT_CREDITS)
    return INIT_CREDITS
  }
  return current
}

function addCredits(amount) {
  const current = getCredits()
  const newVal = current + amount
  wx.setStorageSync(CREDITS_KEY, newVal)
  return newVal
}

function deductCredits(amount) {
  const current = getCredits()
  if (current < amount) return false
  const newVal = current - amount
  wx.setStorageSync(CREDITS_KEY, newVal)
  return newVal
}

function hasEnoughCredits(amount) {
  return getCredits() >= amount
}

module.exports = {
  getCredits,
  initCredits,
  addCredits,
  deductCredits,
  hasEnoughCredits,
  AI_COST: 5,
  VIDEO_REWARD: 3,
  SHARE_REWARD: 1
}
