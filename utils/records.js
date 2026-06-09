/**
 * 起卦记录模块
 * 记录保存在本地 storage，最多保留 50 条
 */

const RECORDS_KEY = 'xiaoliuren_records'
const MAX_RECORDS = 50

function getRecords() {
  return wx.getStorageSync(RECORDS_KEY) || []
}

function addRecord(record) {
  const records = getRecords()
  // 新记录插入最前面
  records.unshift({
    ...record,
    id: Date.now(),
    time: new Date().toLocaleString('zh-CN')
  })
  // 最多保留 MAX_RECORDS 条
  if (records.length > MAX_RECORDS) {
    records.length = MAX_RECORDS
  }
  wx.setStorageSync(RECORDS_KEY, records)
  return records
}

function deleteRecord(id) {
  const records = getRecords()
  const filtered = records.filter(r => r.id !== id)
  wx.setStorageSync(RECORDS_KEY, filtered)
  return filtered
}

function clearRecords() {
  wx.setStorageSync(RECORDS_KEY, [])
}

module.exports = {
  getRecords,
  addRecord,
  deleteRecord,
  clearRecords
}
