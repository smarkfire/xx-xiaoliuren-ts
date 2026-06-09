/**
 * 小六壬起卦算法
 * 六宫顺序：大安(0) → 留连(1) → 速喜(2) → 赤口(3) → 小吉(4) → 空亡(5)，顺时针循环
 */

const GUAS = [
  {
    index: 0,
    name: '大安',
    label: '看整体背景/看发展过程/看最终结果',
    meaning: '安稳、平稳、顺利',
  },
  {
    index: 1,
    name: '留连',
    label: '',
    meaning: '延迟、拖沓、纠缠',
  },
  {
    index: 2,
    name: '速喜',
    label: '',
    meaning: '快速喜事、好消息',
  },
  {
    index: 3,
    name: '赤口',
    label: '',
    meaning: '口舌是非、争执冲突',
  },
  {
    index: 4,
    name: '小吉',
    label: '',
    meaning: '小幅利好、平稳向好',
  },
  {
    index: 5,
    name: '空亡',
    label: '',
    meaning: '落空、无果、变数',
  },
];

/**
 * 从指定位置开始顺时针数 count 下，返回落点索引
 * 数法：起始位置算第1下，所以落点 = (startIndex + count - 1) % 6
 *
 * @param {number} startIndex 起始宫位索引 (0-5)
 * @param {number} count 顺时针数几下
 * @returns {number} 落点索引 (0-5)
 */
function countForward(startIndex, count) {
  return (startIndex + count - 1) % 6;
}

/**
 * 小六壬起卦核心算法
 * 从大安(index=0)开始，顺时针数月数得月卦；
 * 从月卦位置开始，顺时针数日数得日卦；
 * 从日卦位置开始，顺时针数时数得终卦。
 *
 * @param {number} monthNum 月数
 * @param {number} dayNum 日数
 * @param {number} hourNum 时数
 * @returns {{ monthGua: object, dayGua: object, finalGua: object }}
 */
function calcResult(monthNum, dayNum, hourNum) {
  const monthIndex = countForward(0, monthNum);
  const dayIndex = countForward(monthIndex, dayNum);
  const finalIndex = countForward(dayIndex, hourNum);

  return {
    monthGua: GUAS[monthIndex],
    dayGua: GUAS[dayIndex],
    finalGua: GUAS[finalIndex],
  };
}

module.exports = {
  GUAS,
  calcResult,
};
