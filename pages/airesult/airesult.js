const { calcResult } = require('../../utils/xiaoliuren')
const { CATEGORIES, HINT } = require('../../utils/texts')
const credits = require('../../utils/credits')

Page({
  data: {
    monthGua: null,
    dayGua: null,
    finalGua: null,
    categoryName: '',
    hint: HINT,
    userNote: '',
    aiResult: '',
    loading: false,
    credits: 0
  },

  onLoad(options) {
    const monthNum = parseInt(options.monthNum)
    const dayNum = parseInt(options.dayNum)
    const hourNum = parseInt(options.hourNum)
    const category = options.category || 'general'

    const result = calcResult(monthNum, dayNum, hourNum)
    const cat = CATEGORIES.find(c => c.key === category)
    const categoryName = cat ? cat.name : '通用'

    this.setData({
      monthGua: result.monthGua,
      dayGua: result.dayGua,
      finalGua: result.finalGua,
      categoryName,
      credits: credits.getCredits()
    })
  },

  onNoteInput(e) {
    this.setData({ userNote: e.detail.value })
  },

  // 开始AI解卦
  onStartAI() {
    if (this.data.loading) return

    // 扣除积分
    if (!credits.deductCredits(credits.AI_COST)) {
      wx.showToast({ title: '积分不足', icon: 'none' })
      return
    }

    this.setData({
      loading: true,
      credits: credits.getCredits()
    })

    // 判断云开发是否可用
    if (wx.cloud && typeof wx.cloud.callFunction === 'function') {
      this._callCloudFunction()
    } else {
      // 云开发未初始化，直接使用降级文案
      setTimeout(() => {
        this.setData({
          aiResult: this._getFallbackText(),
          loading: false
        })
      }, 1500)
    }
  },

  // 调用云函数
  _callCloudFunction() {
    wx.cloud.callFunction({
      name: 'aiDivine',
      data: {
        monthGua: this.data.monthGua.name,
        dayGua: this.data.dayGua.name,
        finalGua: this.data.finalGua.name,
        category: this.data.categoryName,
        userNote: this.data.userNote
      }
    }).then(res => {
      this.setData({
        aiResult: res.result.text,
        loading: false
      })
    }).catch(err => {
      console.error('AI解卦失败，使用降级文案', err)
      this.setData({
        aiResult: this._getFallbackText(),
        loading: false
      })
    })
  },

  // 降级文案（云函数不可用时）
  _getFallbackText() {
    const { monthGua, dayGua, finalGua, categoryName } = this.data
    const userNote = this.data.userNote ? `\n\n用户补充：${this.data.userNote}` : ''
    return `【整体背景(${monthGua.name})】${monthGua.meaning}，结合${categoryName}场景来看，当前大环境相对${monthGua.name === '大安' || monthGua.name === '速喜' ? '有利' : '平稳'}，建议${monthGua.name === '留连' ? '放平心态耐心等待' : monthGua.name === '赤口' ? '谨言慎行避免冲突' : '顺势而为'}。\n\n【发展过程(${dayGua.name})】${dayGua.meaning}，过程中${dayGua.name === '留连' ? '容易遇到拖延和阻碍，需要多给一些时间' : dayGua.name === '赤口' ? '注意沟通方式，避免因言语产生误会' : dayGua.name === '空亡' ? '原定计划可能生变，建议准备备选方案' : '保持节奏稳步推进'}。\n\n【最终结果(${finalGua.name})】${finalGua.meaning}，整体来看${finalGua.name === '速喜' || finalGua.name === '大安' || finalGua.name === '小吉' ? '偏向利好，值得期待' : '建议灵活调整，不必过于执着'}。${finalGua.name === '速喜' ? '近期留意身边的好消息。' : finalGua.name === '空亡' ? '及时调整方向，不必强求原有计划。' : ''}${userNote}\n\n小提示：传统文化决策辅助，心情平静、问题具体时起卦效果更好，同件事不要反复问，理性看待结果。`
  }
})
