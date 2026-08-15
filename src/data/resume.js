// ============================================================
// 个人作品集数据源 —— 基于简历《大飞简历.pdf》整理
// 后续修改个人信息、项目、联系方式等，只需要改这个文件
// ============================================================

export const profile = {
  name: '周家鹏',
  brand: '大飞',
  en: 'DAFEI',
  role: 'AIGC 视觉设计师 / 品牌设计师',
  title: ['视觉 × AI', '影像制造者'],
  city: '重庆',
  phone: '15923180402',
  phoneLink: 'tel:15923180402',
  email: '', // 预留邮箱位，填上后会在页面中自动显示
  address: '重庆市沙坪坝区西永街道熙地锦绣城',
  education: '通化师范学院 · 本科（食品科学与工程，服兵役两年）',
  intro: [
    '现任重庆铭寰影视有限公司 AIGC 创意制作负责人，统筹漫剧项目全流程推进；曾任重庆乐乐玩有限公司 AIGC 创意制作组长。',
    '以生成式智能体重构影像生产流程：从提示词方法论、资产生成、分镜、视频生成到剪辑精修全链路制作，并擅长搭建 AIGC 智能体网站与团队工作流，把创意变成可复制的工业级产能。',
  ],
  avatarNote: '占位头像（SVG 生成），后续可替换为真实照片', // 网站不显示此行，仅作开发备注
  stats: [
    { value: '5', unit: '支', label: '从 0 搭建漫剧制作团队' },
    { value: '6', unit: '+', label: '上线漫剧 / 真人剧集项目' },
    { value: '9', unit: '+', label: '主流视频生成模型深度使用' },
    { value: '4', unit: '所', label: '高校 AIGC 培训与交流' },
  ],
}

export const experiences = [
  {
    period: '2026.01 — 至今',
    company: '重庆铭寰影视有限公司',
    role: 'AIGC 创意制作负责人',
    items: [
      '统筹公司漫剧项目全流程推进，把控制作节点与内容质量，保障项目按期高质量交付',
      '搭建专业高效漫剧制作团队，完善岗位配置，优化人员结构与团队协作模式',
      '深度参与核心岗位面试，评估专业能力与综合素养，筛选优质人才',
      '搭建标准化公司工作流程体系，规范各环节执行标准，提升整体运营效率',
    ],
  },
  {
    period: '2025.03 — 2026.01',
    company: '重庆乐乐玩有限公司',
    role: 'AIGC 创意制作员（10 月晋升组长）',
    items: [
      '撰写高质量提示词，完成图文、短视频、角色等 AIGC 内容生成与二次创作',
      '建立项目专属 AIGC 素材库与风格模板，优化出图 / 出片效率与一致性',
      '统筹团队日常产出计划与交付节点，把控整体进度与质量',
      '搭建 AIGC 工作流程、提示词规范与风格统一标准，组织团队技能培训',
    ],
  },
]

// 代表作 —— 图片为程序生成的占位视觉（渐变 + 纹理），后续可替换为真实剧照
export const projects = [
  {
    id: '01',
    title: '我有一个修仙世界',
    type: 'CG 漫剧',
    year: '2025',
    desc: 'CG 风格修仙题材精品漫剧，负责样片制作、资产风格统一与全流程质量把控。',
    link: 'https://ucnb7c0zdxlw.feishu.cn/wiki/BBXJwj8zpiBZFBknotEcO7Vqneg',
    hue: [122, 201, 255],
  },
  {
    id: '02',
    title: '恶毒女修不装了，开局五个道侣',
    type: 'CG 漫剧',
    year: '2025',
    desc: '古风女频 CG 漫剧，主导角色资产设计、分镜与成片精修，保障风格一致性。',
    link: 'https://ucnb7c0zdxlw.feishu.cn/wiki/CimDwblxEi4tBwk4OdUceRKanCh',
    hue: [255, 138, 198],
  },
  {
    id: '03',
    title: '全面氪金我与天同寿',
    type: '真人短剧',
    year: '2025',
    desc: '真人短剧项目，负责 AI 素材与真人画面融合制作，输出品牌化视觉资产。',
    link: 'https://ucnb7c0zdxlw.feishu.cn/wiki/HRd9wNEWciOVO8kSitbcLDOQnEb',
    hue: [255, 182, 106],
  },
  {
    id: '04',
    title: '生存游戏',
    type: '国内真人短剧',
    year: '2025',
    desc: '国内真人短剧，全流程 AI 内容生产，从资产、分镜到剪辑精修。',
    link: 'https://ucnb7c0zdxlw.feishu.cn/base/Cs2jbEPYOahQ3OsKUC8cmxBJnZb',
    hue: [122, 255, 170],
  },
  {
    id: '05',
    title: '狼王管家的隐秘法则',
    type: '海外真人短剧',
    year: '2026',
    desc: '海外市场真人短剧，统筹制作流程与交付标准，对接海外剧集叙事节奏。',
    link: 'https://docs.qq.com/smartsheet/DVWVBd2N5SkJYaHF3',
    hue: [190, 150, 255],
  },
  {
    id: '06',
    title: '盲区猎杀',
    type: '海外真人短剧',
    year: '2026',
    desc: '海外悬疑题材真人短剧，负责整体 AIGC 视觉方案与团队产能搭建。',
    link: 'https://docs.qq.com/smartsheet/DVUtZTXNDV0ZuYUpp',
    hue: [255, 99, 99],
  },
]

export const portfolioLink = {
  label: '完整作品集 · 百度网盘',
  url: 'https://pan.baidu.com/s/12_6CcrQJxpVU1xUNeWO2rg?pwd=d8d5',
  pwd: 'd8d5',
}

export const skills = [
  {
    id: 'A',
    title: 'AIGC 全流程制作',
    desc: '从剧本拆解到成片输出的完整制作链路：样片 / 剧集制作、角色场景道具资产生成、分镜设计、视频生成、粗剪精修。',
    tags: ['Midjourney', 'SD', 'Lora 训练', 'Vidu', 'Sora2', 'Seedance 2.0', '即梦', '可灵', '海螺', 'Runway', 'Pika'],
  },
  {
    id: 'B',
    title: '智能体工程化',
    desc: '用 Gemini / 豆包 / 扣子等编程智能体制作生成式智能体，覆盖分镜、图片、视频提示词；基于 Trae / Codex 搭建内网一站式 AIGC 智能体网站并对接 API。',
    tags: ['Gemini', '豆包', '扣子', 'Trae', 'Codex', 'API 工作流'],
  },
  {
    id: 'C',
    title: '团队与流程搭建',
    desc: '从 0 搭建 5 支精品漫剧小组，制定提示词规范、风格统一标准与交付节点，统筹需求拆解、任务分配与质量审核。',
    tags: ['团队管理', '流程标准化', '风格规范', '质量审核', '技能培训'],
  },
  {
    id: 'D',
    title: '视觉与品牌一致性',
    desc: '建立项目专属素材库与风格模板，优化风格描述与构图参数，覆盖广告、2D、3D、CG 写实、仿真人、真人、解说、海外剧集等多品类。',
    tags: ['品牌风格', '素材库', '风格模板', '多品类制作', '海外剧集'],
  },
]

export const navLinks = [
  { id: 'about', label: '经历', index: '01' },
  { id: 'projects', label: '项目', index: '02' },
  { id: 'skills', label: '优势', index: '03' },
  { id: 'contact', label: '联系', index: '04' },
]
