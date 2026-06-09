const { HINT } = require('../../utils/texts')
const { solarToLunar, getHourNum } = require('../../utils/lunar')

// 时辰列表
const HOURS = [
  { num: 1, name: '子时', time: '23:00-01:00' },
  { num: 2, name: '丑时', time: '01:00-03:00' },
  { num: 3, name: '寅时', time: '03:00-05:00' },
  { num: 4, name: '卯时', time: '05:00-07:00' },
  { num: 5, name: '辰时', time: '07:00-09:00' },
  { num: 6, name: '巳时', time: '09:00-11:00' },
  { num: 7, name: '午时', time: '11:00-13:00' },
  { num: 8, name: '未时', time: '13:00-15:00' },
  { num: 9, name: '申时', time: '15:00-17:00' },
  { num: 10, name: '酉时', time: '17:00-19:00' },
  { num: 11, name: '戌时', time: '19:00-21:00' },
  { num: 12, name: '亥时', time: '21:00-23:00' }
]

Page({
  data: {
    months: [],    // 1-12
    days: [],      // 1-30
    hours: HOURS,
    selectedMonth: 1,
    selectedDay: 1,
    selectedHour: 1,
    category: 'general',
    hint: HINT
  },

  onLoad(options) {
    // 生成月份数组
    const months = []
    for (let i = 1; i <= 12; i++) months.push(i)

    // 生成天数数组
    const days = []
    for (let i = 1; i <= 30; i++) days.push(i)

    // 默认选中当前农历日期
    const now = new Date()
    const y = now.getFullYear()
    const m = now.getMonth() + 1
    const d = now.getDate()
    const lunar = solarToLunar(y, m, d)
    const hourNum = getHourNum()

    this.setData({
      months,
      days,
      selectedMonth: lunar.lunarMonth,
      selectedDay: lunar.lunarDay,
      selectedHour: hourNum,
      category: options.category || 'general'
    })
  },

  bindMonthChange(e) {
    this.setData({ selectedMonth: this.data.months[e.detail.value] })
  },

  bindDayChange(e) {
    this.setData({ selectedDay: this.data.days[e.detail.value] })
  },

  bindHourChange(e) {
    this.setData({ selectedHour: this.data.hours[e.detail.value].num })
  },

  onStartTap() {
    const { selectedMonth, selectedDay, selectedHour, category } = this.data
    wx.navigateTo({
      url: `/pages/animation/animation?monthNum=${selectedMonth}&dayNum=${selectedDay}&hourNum=${selectedHour}&category=${category}`
    })
  }
})
