const { HINT } = require('../../utils/texts')

Page({
  data: {
    num1: '',
    num2: '',
    num3: '',
    category: 'general',
    hint: HINT
  },

  onLoad(options) {
    if (options.category) {
      this.setData({ category: options.category })
    }
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    let val = e.detail.value
    // 限制1-30
    val = val.replace(/[^\d]/g, '')
    if (val !== '' && parseInt(val) > 30) val = '30'
    if (val !== '' && parseInt(val) < 1 && val !== '1') val = ''
    this.setData({ [field]: val })
  },

  onBlur(e) {
    const field = e.currentTarget.dataset.field
    const val = this.data[field]
    if (val !== '' && parseInt(val) < 1) {
      this.setData({ [field]: '' })
    }
  },

  onStartTap() {
    const { num1, num2, num3, category } = this.data
    if (!num1 || !num2 || !num3) {
      wx.showToast({ title: '请输入三个数字', icon: 'none' })
      return
    }
    const n1 = parseInt(num1)
    const n2 = parseInt(num2)
    const n3 = parseInt(num3)
    if (n1 < 1 || n1 > 30 || n2 < 1 || n2 > 30 || n3 < 1 || n3 > 30) {
      wx.showToast({ title: '数字范围为1-30', icon: 'none' })
      return
    }
    wx.navigateTo({
      url: `/pages/animation/animation?monthNum=${n1}&dayNum=${n2}&hourNum=${n3}&category=${category}`
    })
  },

  onBackTap() {
    wx.navigateBack()
  }
})
