import type { Idea, SearchHit } from './types.ts'

export const seedIdeas: Idea[] = [
  {
    id: 'demo-1',
    title: 'AI 辅助写作助手',
    summary: '把碎片灵感整理成大纲，再一键扩写成短文，适合自媒体与周报。',
    tags: ['效率', '写作'],
    createdAt: Date.now() - 86400000 * 2,
    stage: 'sprout',
  },
  {
    id: 'demo-2',
    title: '校园二手循环市集',
    summary: '同宿舍楼内交易教材与生活用品，减少浪费并建立信任评分。',
    tags: ['校园', '可持续'],
    createdAt: Date.now() - 86400000 * 5,
    stage: 'seed',
  },
  {
    id: 'demo-3',
    title: '睡前语音日记',
    summary: '语音记录心情，AI 生成摘要与情绪标签，周末回顾成长曲线。',
    tags: ['健康', '语音'],
    createdAt: Date.now() - 3600000 * 8,
    stage: 'grow',
  },
]

export const mockWebResults: SearchHit[] = [
  {
    id: 'w1',
    title: '创意发芽：如何把点子变成可行方案',
    snippet: '用假设列表验证需求，先做单场景 MVP，再迭代扩展……',
    source: '设计思维周刊',
  },
  {
    id: 'w2',
    title: '独立开发者的一周原型节奏',
    snippet: '周一选题，周三出交互稿，周五可用演示，控制范围是关键。',
    source: 'Indie Hackers',
  },
]
