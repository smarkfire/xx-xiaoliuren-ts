/**
 * 农历转换工具
 * 内置1900-2100年农历数据表，使用经典压缩算法编码
 */

// 农历数据表 1900-2100
// 每个数字编码了该年12个月的大小月信息及闰月信息
// 第1-4位：闰月月份(0表示无闰月)
// 第5-16位：1-12月大小(1=30天大月, 0=29天小月)
// 第17-20位：闰月大小(0=29天, 1=30天)
var lunarInfo = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x092e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a4d0, 0x0d150, 0x0f252,
  0x0d520
];

/**
 * 返回农历y年闰月的天数
 * @param {number} y 年份
 * @returns {number} 闰月天数(0表示无闰月)
 */
function leapDays(y) {
  if (leapMonth(y)) {
    return (lunarInfo[y - 1900] & 0x10000) ? 30 : 29;
  }
  return 0;
}

/**
 * 返回农历y年闰月的月份(1-12), 没闰月返回0
 * @param {number} y 年份
 * @returns {number} 闰月月份
 */
function leapMonth(y) {
  return lunarInfo[y - 1900] & 0xf;
}

/**
 * 返回农历y年m月的天数
 * @param {number} y 年份
 * @param {number} m 月份
 * @returns {number} 该月天数
 */
function monthDays(y, m) {
  return (lunarInfo[y - 1900] & (0x10000 >> m)) ? 30 : 29;
}

/**
 * 返回农历y年的总天数
 * @param {number} y 年份
 * @returns {number} 总天数
 */
function lYearDays(y) {
  var i, sum = 348;
  for (i = 0x8000; i > 0x8; i >>= 1) {
    sum += (lunarInfo[y - 1900] & i) ? 1 : 0;
  }
  return sum + leapDays(y);
}

/**
 * 公历转农历
 * @param {number} year 公历年
 * @param {number} month 公历月(1-12)
 * @param {number} day 公历日
 * @returns {{ lunarMonth: number, lunarDay: number, hourNum: number }} 农历月、日、时辰数
 */
function solarToLunar(year, month, day) {
  // 参数校验
  if (year < 1900 || year > 2100) {
    return { lunarMonth: -1, lunarDay: -1, hourNum: -1 };
  }

  // 公历1900年1月31日为农历1900年正月初一
  var baseDate = new Date(1900, 0, 31);
  var objDate = new Date(year, month - 1, day);
  var offset = Math.floor((objDate - baseDate) / 86400000);

  // 确定农历年
  var lunarYear;
  var temp = 0;
  for (lunarYear = 1900; lunarYear < 2101 && offset > 0; lunarYear++) {
    temp = lYearDays(lunarYear);
    offset -= temp;
  }
  if (offset < 0) {
    offset += temp;
    lunarYear--;
  }

  // 闰月
  var leap = leapMonth(lunarYear);
  var isLeap = false;

  // 确定农历月
  var lunarMonth = 0;
  for (var i = 1; i < 13 && offset > 0; i++) {
    // 闰月
    if (leap > 0 && i === (leap + 1) && !isLeap) {
      --i;
      isLeap = true;
      temp = leapDays(lunarYear);
    } else {
      temp = monthDays(lunarYear, i);
    }

    // 解除闰月标记
    if (isLeap === true && i === (leap + 1)) {
      isLeap = false;
    }

    offset -= temp;
  }

  // offset为0时刚好是当月最后一天
  if (offset === 0 && leap > 0 && i === leap + 1) {
    if (isLeap) {
      isLeap = false;
    } else {
      isLeap = true;
      --i;
    }
  }

  if (offset < 0) {
    offset += temp;
    --i;
  }

  lunarMonth = i;
  var lunarDay = offset + 1;

  // 获取当前时辰
  var hourNum = getHourNum();

  return {
    lunarMonth: lunarMonth,
    lunarDay: lunarDay,
    hourNum: hourNum
  };
}

/**
 * 获取当前时辰数字
 * 子时(23-01)=1, 丑时(01-03)=2, 寅时(03-05)=3, 卯时(05-07)=4,
 * 辰时(07-09)=5, 巳时(09-11)=6, 午时(11-13)=7, 未时(13-15)=8,
 * 申时(15-17)=9, 酉时(17-19)=10, 戌时(19-21)=11, 亥时(21-23)=12
 * @returns {number} 时辰数字(1-12)
 */
function getHourNum() {
  var hour = new Date().getHours();
  // 23点归为子时(1)
  if (hour === 23) return 1;
  // 0-1点为子时(1)
  if (hour < 1) return 1;
  // 其余时辰: 1-2->2, 3-4->3, ..., 21-22->11
  return Math.floor((hour + 1) / 2) + 1;
}

module.exports = {
  solarToLunar: solarToLunar,
  getHourNum: getHourNum
};
