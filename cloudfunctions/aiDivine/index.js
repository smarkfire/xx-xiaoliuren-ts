// 云函数：AI解卦
// 部署到微信云开发后，由前端 wx.cloud.callFunction 调用

const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

// AI提示词模板
const PROMPT_TEMPLATE = `你是国风休闲小编，依托小六壬民俗文化做趣味生活化解析，严格遵守科学准则，拒绝封建迷信。
已知信息：
卦象：月卦={monthGua}，代表事情整体背景；日卦={dayGua}，代表发展过程；结果卦={finalGua}，代表事情最终结果；
用户诉求：{category}{userNote}
输出要求：
1、全文分为整体背景、发展过程、最终结果三个板块，文风温和生活化，接地气，像朋友贴心建议；
2、只做客观可能性分析，不笃定结果、不预判命运、不算财运祸福、不指点改运破灾；
3、根据六个卦象固定释义创作：
大安：安稳宜静待，稳中行事；留连：进程拖沓延后，容易受阻；速喜：易迎来小惊喜，利好居多；赤口：谨防口角矛盾，遇事少争执；小吉：平稳小幅利好，小有收获；空亡：原有计划易变动，建议预备备选方案；
4、字数控制在180～260字，结尾强制落款：小提示：传统文化决策辅助，心情平静、问题具体时起卦效果更好，同件事不要反复问，理性看待结果。
5、禁用绝对性玄学用词：必发大财、必分手、必有灾祸、命中注定等。`

exports.main = async (event) => {
  const { monthGua, dayGua, finalGua, category, userNote } = event

  // 组装提示词
  let prompt = PROMPT_TEMPLATE
    .replace('{monthGua}', monthGua || '')
    .replace('{dayGua}', dayGua || '')
    .replace('{finalGua}', finalGua || '')
    .replace('{category}', category || '通用')
    .replace('{userNote}', userNote ? `，具体问题：${userNote}` : '')

  try {
    // 调用大模型API
    // 方式1：使用微信云开发AI接口（推荐，免配置API Key）
    const result = await cloud.ai.inference({
      model: 'glm-4-flash', // 或其他可用模型
      messages: [{ role: 'user', content: prompt }]
    })

    return {
      text: result.choices[0].message.content
    }
  } catch (err) {
    // 方式2：如果云AI不可用，可替换为直接调用第三方API
    // 例如使用 axios 调用通义千问/豆包/讯飞星火API
    console.error('AI调用失败:', err)
    return {
      text: getFallbackText(monthGua, dayGua, finalGua, category),
      fallback: true
    }
  }
}

// 降级文案
function getFallbackText(monthGua, dayGua, finalGua, category) {
  const guaMeanings = {
    '大安': '安稳、平稳、顺利',
    '留连': '延迟、拖沓、纠缠',
    '速喜': '快速喜事、好消息',
    '赤口': '口舌是非、争执冲突',
    '小吉': '小幅利好、平稳向好',
    '空亡': '落空、无果、变数'
  }

  return `【整体背景(${monthGua})】${guaMeanings[monthGua] || ''}，结合${category}场景来看，当前大环境需要${monthGua === '大安' || monthGua === '速喜' ? '积极把握' : '耐心等待'}。\n\n【发展过程(${dayGua})】${guaMeanings[dayGua] || ''}，过程中${dayGua === '留连' ? '需要耐心' : dayGua === '赤口' ? '注意沟通' : '顺其自然'}。\n\n【最终结果(${finalGua})】${guaMeanings[finalGua] || ''}，整体来看${finalGua === '速喜' || finalGua === '大安' || finalGua === '小吉' ? '偏向利好' : '建议灵活调整'}。\n\n小提示：传统文化决策辅助，心情平静、问题具体时起卦效果更好，同件事不要反复问，理性看待结果。`
}
