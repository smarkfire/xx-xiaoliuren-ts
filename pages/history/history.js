const records = require('../../utils/records')
const { HINT } = require('../../utils/texts')

Page({
  data: {
    records: [],
    hint: HINT
  },

  onShow() {
    this.setData({ records: records.getRecords() })
  },

  onDeleteTap(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认删除',
      content: '确定删除这条起卦记录吗？',
      success: (res) => {
        if (res.confirm) {
          const newRecords = records.deleteRecord(id)
          this.setData({ records: newRecords })
        }
      }
    })
  },

  onClearTap() {
    if (this.data.records.length === 0) return
    wx.showModal({
      title: '确认清空',
      content: '确定清空所有起卦记录吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          records.clearRecords()
          this.setData({ records: [] })
        }
      }
    })
  }
})
