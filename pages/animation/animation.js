const { calcResult } = require('../../utils/xiaoliuren')

Page({
  data: {
    step: 0,
    activeIndex: -1,
    monthGua: null,
    dayGua: null,
    finalGua: null,
    stepLabel: '',
    monthNum: 0,
    dayNum: 0,
    hourNum: 0,
    category: ''
  },

  // 存储所有定时器ID，页面销毁时统一清除
  _timers: [],

  onLoad(options) {
    const monthNum = parseInt(options.monthNum)
    const dayNum = parseInt(options.dayNum)
    const hourNum = parseInt(options.hourNum)
    const category = options.category || 'general'

    const result = calcResult(monthNum, dayNum, hourNum)

    this.setData({
      monthNum, dayNum, hourNum, category,
      monthGua: result.monthGua,
      dayGua: result.dayGua,
      finalGua: result.finalGua
    })

    this._addTimer(setTimeout(() => this._startAnimation(), 500))
  },

  onUnload() {
    // 页面销毁时清除所有定时器
    this._timers.forEach(id => {
      clearTimeout(id)
      clearInterval(id)
    })
    this._timers = []
  },

  _addTimer(id) {
    this._timers.push(id)
    return id
  },

  _startAnimation() {
    const { monthNum, dayNum, hourNum } = this.data

    this.setData({ step: 1, stepLabel: `月位起数 (${monthNum})` })
    this._animateCount(0, monthNum, () => {
      const monthIndex = (0 + monthNum - 1) % 6
      this.setData({ step: 2, stepLabel: `日位起数 (${dayNum})` })
      this._animateCount(monthIndex, dayNum, () => {
        const dayIndex = (monthIndex + dayNum - 1) % 6
        this.setData({ step: 3, stepLabel: `时位起数 (${hourNum})` })
        this._animateCount(dayIndex, hourNum, () => {
          this.setData({ step: 4, stepLabel: '起卦完成' })
          this._addTimer(setTimeout(() => this._goResult(), 800))
        })
      })
    })
  },

  _animateCount(startIndex, count, callback) {
    let i = 0
    const interval = this._addTimer(setInterval(() => {
      // 页面可能已销毁
      if (!this.data) return clearInterval(interval)
      const currentIndex = (startIndex + i) % 6
      this.setData({ activeIndex: currentIndex })
      i++
      if (i >= count) {
        clearInterval(interval)
        this._addTimer(setTimeout(callback, 400))
      }
    }, 300))
  },

  _goResult() {
    const { monthNum, dayNum, hourNum, category } = this.data
    wx.redirectTo({
      url: `/pages/result/result?monthNum=${monthNum}&dayNum=${dayNum}&hourNum=${hourNum}&category=${category}`
    })
  }
})
