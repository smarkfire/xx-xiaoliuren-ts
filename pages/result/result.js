const { calcResult } = require('../../utils/xiaoliuren')
const { TEXTS, CATEGORIES, HINT } = require('../../utils/texts')
const credits = require('../../utils/credits')
const records = require('../../utils/records')

Page({
  data: {
    monthGua: null,
    dayGua: null,
    finalGua: null,
    text: '',
    categoryName: '',
    hint: HINT,
    credits: 0,
    canAI: false,
    monthNum: 0,
    dayNum: 0,
    hourNum: 0,
    category: '',
    rewardedVideoAd: null
  },

  onLoad(options) {
    const monthNum = parseInt(options.monthNum)
    const dayNum = parseInt(options.dayNum)
    const hourNum = parseInt(options.hourNum)
    const category = options.category || 'general'

    const result = calcResult(monthNum, dayNum, hourNum)
    const text = (TEXTS[category] && TEXTS[category][result.finalGua.name]) || TEXTS.general[result.finalGua.name]
    const cat = CATEGORIES.find(c => c.key === category)
    const categoryName = cat ? cat.name : '通用'
    const currentCredits = credits.initCredits()

    records.addRecord({
      monthNum, dayNum, hourNum, category, categoryName,
      monthGua: result.monthGua.name,
      dayGua: result.dayGua.name,
      finalGua: result.finalGua.name,
      text
    })

    this.setData({
      monthGua: result.monthGua,
      dayGua: result.dayGua,
      finalGua: result.finalGua,
      text, categoryName,
      credits: currentCredits,
      canAI: currentCredits >= credits.AI_COST,
      monthNum, dayNum, hourNum, category
    })

    this._createRewardedVideoAd()
  },

  onShow() {
    const currentCredits = credits.getCredits()
    this.setData({
      credits: currentCredits,
      canAI: currentCredits >= credits.AI_COST
    })

    // 检查是否从分享回来（真正分享出去至少离开2秒，取消则几乎立即返回）
    if (this._shareFromResult) {
      this._shareFromResult = false
      const elapsed = Date.now() - this._shareTimestamp
      if (elapsed > 2000) {
        // 离开超过2秒，视为分享成功
        const newCredits = credits.addCredits(1)
        this.setData({
          credits: newCredits,
          canAI: newCredits >= credits.AI_COST
        })
        wx.showToast({ title: '+1积分', icon: 'success' })
      }
    }
  },

  _createRewardedVideoAd() {
    const AD_UNIT_ID = '' // 开通流量主后替换为真实广告单元ID
    if (!AD_UNIT_ID || !wx.createRewardedVideoAd) return

    this.data.rewardedVideoAd = wx.createRewardedVideoAd({ adUnitId: AD_UNIT_ID })
    this.data.rewardedVideoAd.onError(err => {
      console.error('激励视频广告错误', err)
    })
  },

  // 看视频赚积分
  onWatchVideoTap() {
    const videoAd = this.data.rewardedVideoAd

    // 广告未配置
    if (!videoAd) {
      wx.showToast({ title: '广告未配置，暂不可用', icon: 'none' })
      return
    }

    videoAd.onClose(res => {
      if (res && res.isEnded) {
        const newCredits = credits.addCredits(credits.VIDEO_REWARD)
        this.setData({
          credits: newCredits,
          canAI: newCredits >= credits.AI_COST
        })
        wx.showToast({ title: `+${credits.VIDEO_REWARD}积分`, icon: 'success' })
      } else {
        wx.showToast({ title: '需看完视频才能获得积分', icon: 'none' })
      }
      videoAd.offClose()
    })

    videoAd.show().catch(() => {
      videoAd.load().then(() => videoAd.show()).catch(() => {
        wx.showToast({ title: '视频加载失败，请稍后再试', icon: 'none' })
      })
    })
  },

  // 分享赚积分
  onShareAppMessage() {
    this._shareFromResult = true
    this._shareTimestamp = Date.now()
    return {
      title: `我起了个${this.data.finalGua.name}卦，快来试试小六壬掐指一算！`,
      path: '/pages/index/index'
    }
  },

  // AI解卦
  onAITap() {
    if (!credits.hasEnoughCredits(credits.AI_COST)) {
      wx.showToast({ title: '积分不足，请先看视频或分享赚积分', icon: 'none' })
      return
    }
    wx.navigateTo({
      url: `/pages/airesult/airesult?monthNum=${this.data.monthNum}&dayNum=${this.data.dayNum}&hourNum=${this.data.hourNum}&category=${this.data.category}`
    })
  },

  onRetryTap() {
    wx.navigateBack()
  },

  onHistoryTap() {
    wx.navigateTo({ url: '/pages/history/history' })
  }
})
