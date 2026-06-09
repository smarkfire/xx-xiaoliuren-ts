const { CATEGORIES, HINT } = require('../../utils/texts')
const { solarToLunar } = require('../../utils/lunar')
const credits = require('../../utils/credits')

Page({
  data: {
    categories: CATEGORIES,
    selectedCategory: 'general',
    mode: 'lunar',
    hint: HINT,
    currentDate: '',
    lunarDate: '',
    credits: 0
  },

  onLoad() {
    this._refreshDate()
  },

  onShow() {
    this._refreshDate()
    // 刷新积分
    const currentCredits = credits.initCredits()
    this.setData({ credits: currentCredits })
  },

  _refreshDate() {
    const now = new Date()
    const y = now.getFullYear()
    const m = now.getMonth() + 1
    const d = now.getDate()
    const dateStr = `${y}年${m}月${d}日`

    const lunar = solarToLunar(y, m, d)
    const lunarStr = `农历${lunar.lunarMonth}月${lunar.lunarDay}日`

    this.setData({ currentDate: dateStr, lunarDate: lunarStr })
  },

  onModeChange(e) {
    this.setData({ mode: e.currentTarget.dataset.mode })
  },

  onCategoryTap(e) {
    this.setData({ selectedCategory: e.currentTarget.dataset.key })
  },

  onStartTap() {
    if (this.data.mode === 'lunar') {
      wx.navigateTo({
        url: `/pages/lunar/lunar?category=${this.data.selectedCategory}`
      })
    } else {
      wx.navigateTo({
        url: `/pages/input/input?category=${this.data.selectedCategory}`
      })
    }
  },

  onHistoryTap() {
    wx.navigateTo({
      url: '/pages/history/history'
    })
  }
})
