import type {
  DashboardData,
  Certificate,
  OccupationalHealthData,
  InjuryRecord,
  ExternalInspection,
} from '../types';

export const dashboardData: DashboardData = {
  safeDays: 1283,
  riskLevels: { major: 3, large: 12, general: 45, low: 120 },
  envGauge: { name: '废水COD排放', value: 68, unit: 'mg/L', max: 100, warn: 80 },
  healthRate: 98.2,
  healthTrend: [96, 97.1, 97.5, 98.0, 98.3, 98.2],
  todayWorks: [
    { type: '动火作业', area: '焊接车间', supervisor: '张工', start: '2026-05-02 08:00', end: '2026-05-02 17:00' },
    { type: '高处作业', area: '3号仓库屋顶', supervisor: '李工', start: '2026-05-02 09:00', end: '2026-05-02 12:00' },
    { type: '受限空间', area: '污水处理站', supervisor: '王工', start: '2026-05-02 08:30', end: '2026-05-02 16:00' },
  ],
  equipment: [
    { name: '1号空压机储气罐', certNo: 'SP-2023-001', nextCheckDate: '2026-05-15', daysLeft: 13 },
    { name: '2号叉车', certNo: 'CC-2024-012', nextCheckDate: '2026-06-20', daysLeft: 49 },
    { name: '3号压力管道', certNo: 'PP-2025-009', nextCheckDate: '2026-09-10', daysLeft: 131 },
    { name: '4号电梯', certNo: 'EL-2026-003', nextCheckDate: '2026-12-01', daysLeft: 213 },
    { name: '5号锅炉', certNo: 'BL-2025-015', nextCheckDate: '2027-03-15', daysLeft: 317 },
  ],
  cases: [
    { title: '高处坠落未遂事件', imageUrl: 'https://picsum.photos/600/400?random=1', tag: '血泪教训', lesson: '安全带双钩交替使用，移动时始终有一个挂钩固定。' },
    { title: '化学品泄漏应急演练', imageUrl: 'https://picsum.photos/600/400?random=2', tag: '最佳实践', lesson: '泄漏后5分钟内启动围堵，防护用品必须30秒内取用。' },
    { title: '机械卷入伤害事故', imageUrl: 'https://picsum.photos/600/400?random=3', tag: '血泪教训', lesson: '设备未完全停止前，绝对禁止手部进入危险区域。' },
    { title: '消防疏散优秀班组', imageUrl: 'https://picsum.photos/600/400?random=4', tag: '安全之星', lesson: '每月一次演练，全员2分10秒内集合完毕。' },
  ],
  regulations: [
    { name: '新版《工贸企业重大事故隐患判定标准》', pubDate: '2026-04-15', summary: '新增粉尘防爆、有限空间作业等8条判定情形，5月1日起实施。' },
    { name: '《职业病防治法》修订草案', pubDate: '2026-03-20', summary: '拟强化用人单位主体责任，提高处罚上限。' },
  ],
  files: [
    { title: '2026年度安全培训计划', date: '2026-01-05', type: '制度' },
    { title: '关于春季防火专项检查的通知', date: '2026-03-01', type: '通知' },
    { title: '危险化学品管理程序(第3版)', date: '2026-02-18', type: '程序' },
    { title: '劳保用品领用新规', date: '2026-04-01', type: '通知' },
    { title: '应急响应预案(2026修订)', date: '2026-01-20', type: '预案' },
  ],
  drillPlan: { nextDrill: '2026-06-15 消防综合演练', nextCheckup: '2026-07-10 职业健康体检' },
  bottomStats: { training: 856, hazards: 134, rectificationRate: 97.6, firstAidBoxes: 12 },
};

export const certificates: Certificate[] = [
  {
    name: 'ISO 14001 环境管理体系认证证书',
    imageUrl: 'https://picsum.photos/800/500?random=10',
    certNo: 'CQC-2024-E-001',
    validFrom: '2024-03-01',
    validTo: '2027-02-28',
  },
  {
    name: 'ISO 45001 职业健康安全管理体系认证证书',
    imageUrl: 'https://picsum.photos/800/500?random=11',
    certNo: 'CQC-2024-S-005',
    validFrom: '2024-03-01',
    validTo: '2027-02-28',
  },
];

export const occupationalHealthData: OccupationalHealthData = {
  positions: [
    { position: '电焊工', hazardFactors: '电焊烟尘、锰及其化合物、紫外辐射、噪声', workerCount: 35 },
    { position: '冲压工', hazardFactors: '噪声、振动', workerCount: 28 },
    { position: '涂装工', hazardFactors: '苯、甲苯、二甲苯、粉尘', workerCount: 20 },
    { position: '装配工', hazardFactors: '噪声、人机工效', workerCount: 60 },
    { position: '化验员', hazardFactors: '酸碱化学品、有机溶剂', workerCount: 8 },
    { position: '仓库管理员', hazardFactors: '粉尘、搬运负荷', workerCount: 15 },
  ],
};

export const injuryData: InjuryRecord[] = [
  // ===== 2016年 =====
  { year: 2016, month: 3, type: '机械伤害', description: '冲压工操作时手套卷入模具，手指挤压骨折', severity: '轻伤', daysLost: 25, dept: '冲压车间' },
  { year: 2016, month: 8, type: '物体打击', description: '叉车搬运中货物滑落砸伤脚部', severity: '轻伤', daysLost: 12, dept: '仓库' },

  // ===== 2017年 =====
  { year: 2017, month: 5, type: '高处坠落', description: '检修设备时从3米平台边缘坠落，腰椎骨折', severity: '重伤', daysLost: 120, dept: '维修班' },
  { year: 2017, month: 11, type: '机械伤害', description: '装配线皮带输送机卷入衣袖致手臂擦伤', severity: '轻伤', daysLost: 8, dept: '装配车间' },

  // ===== 2018年 =====
  { year: 2018, month: 2, type: '火灾', description: '焊接作业引燃周边可燃物，烟尘吸入致呼吸道灼伤', severity: '轻伤', daysLost: 14, dept: '焊接车间' },
  { year: 2018, month: 7, type: '机械伤害', description: '注塑机安全门联锁被短接，手部被模具挤压', severity: '轻伤', daysLost: 20, dept: '注塑车间' },
  { year: 2018, month: 10, type: '触电', description: '违规使用破损电源线，手部电灼伤', severity: '轻伤', daysLost: 10, dept: '涂装车间' },

  // ===== 2019年 =====
  { year: 2019, month: 4, type: '高处坠落', description: '清理屋顶排风扇未系安全带，从4米处坠落致骨盆骨折', severity: '重伤', daysLost: 180, dept: '维修班' },
  { year: 2019, month: 9, type: '化学品灼伤', description: '配酸作业未戴防护面罩，酸液溅入面部', severity: '轻伤', daysLost: 16, dept: '污水处理站' },
  { year: 2019, month: 12, type: '机械伤害', description: '数控车床未完全停止即伸手测量工件，手指被缠绕', severity: '轻伤', daysLost: 20, dept: '机加工车间' },

  // ===== 2020年 =====
  { year: 2020, month: 1, type: '物体打击', description: '行车吊装钢丝绳断裂，重物坠落砸伤操作员脚部骨折', severity: '轻伤', daysLost: 35, dept: '仓库' },
  { year: 2020, month: 6, type: '机械伤害', description: '模切机运行中清理废料，手臂被卷入滚轮', severity: '重伤', daysLost: 95, dept: '模切车间' },
  { year: 2020, month: 11, type: '高处坠落', description: '维修液压升降平台时平台突然下降，坠落致脊椎受伤', severity: '重伤', daysLost: 150, dept: '维修班' },

  // ===== 2021年 =====
  { year: 2021, month: 3, type: '机械伤害', description: '输送皮带未停机即清理滚筒积料，手部被卷入', severity: '轻伤', daysLost: 22, dept: '装配车间' },
  { year: 2021, month: 7, type: '中毒窒息', description: '污水池清淤未进行气体检测，吸入硫化氢中毒昏迷', severity: '重伤', daysLost: 60, dept: '污水处理站' },
  { year: 2021, month: 9, type: '机械伤害', description: '冲压机双手启动按钮被胶带固定失效，手指压伤', severity: '轻伤', daysLost: 15, dept: '冲压车间' },
  { year: 2021, month: 11, type: '火灾', description: '喷涂线静电起火，现场人员疏散中轻度吸入性损伤', severity: '轻伤', daysLost: 5, dept: '涂装车间' },

  // ===== 2022年 =====
  { year: 2022, month: 2, type: '高处坠落', description: '钢结构厂房顶板施工未设置安全网，工人踩落采光板坠落', severity: '重伤', daysLost: 90, dept: '外包施工' },
  { year: 2022, month: 5, type: '机械伤害', description: '搅拌机清理时他人误合闸，被搅拌臂挤压', severity: '重伤', daysLost: 85, dept: '混料车间' },
  { year: 2022, month: 8, type: '物体打击', description: '货架堆垛不稳致纸箱滑落砸伤肩部', severity: '轻伤', daysLost: 7, dept: '仓库' },
  { year: 2022, month: 11, type: '机械伤害', description: '钻床操作戴手套作业，手套卷入钻头致手指骨折', severity: '轻伤', daysLost: 18, dept: '机加工车间' },

  // ===== 2023年 =====
  { year: 2023, month: 2, type: '机械伤害', description: '滚笼机无安全防护装置，操作工被卷入挤压致死', severity: '重伤', daysLost: 0, dept: '钢筋加工车间' },
  { year: 2023, month: 6, type: '高处坠落', description: '钢结构屋顶安装取下安全带挂钩行走，踩滑坠落死亡', severity: '重伤', daysLost: 0, dept: '外包施工' },
  { year: 2023, month: 8, type: '触电', description: '移动电气设备漏电保护器失效，操作工遭电击', severity: '轻伤', daysLost: 12, dept: '装配车间' },

  // ===== 2024年 =====
  { year: 2024, month: 4, type: '机械伤害', description: '压合回流线未按急停即进入禁区，被设备挤伤', severity: '轻伤', daysLost: 30, dept: '装配车间' },
  { year: 2024, month: 8, type: '高处坠落', description: '厂房维修未佩戴安全帽和安全带，从3米高处坠落头部着地', severity: '重伤', daysLost: 60, dept: '外包施工' },
  { year: 2024, month: 10, type: '高处坠落', description: '货梯安全联锁被违规捆绑失效，工人踩空坠落至井底', severity: '轻伤', daysLost: 40, dept: '仓库' },

  // ===== 2025年 =====
  { year: 2025, month: 1, type: '机械伤害', description: '熔喷布缠绕故障，夜班单人未停机即清理被卷入', severity: '重伤', daysLost: 75, dept: '无纺布车间' },
  { year: 2025, month: 2, type: '高处坠落', description: '屋顶勘查作业踩破玻纤瓦坠落，无证作业未正确佩戴安全带', severity: '重伤', daysLost: 90, dept: '热浸锌车间' },
  { year: 2025, month: 5, type: '机械伤害', description: '筛砂机未停机即校正链条，被滚筒滚轮卷入挤压', severity: '重伤', daysLost: 85, dept: '铸造车间' },
  { year: 2025, month: 6, type: '机械伤害', description: '覆膜机安全防护装置被拆除，通过危险区域被挤压', severity: '轻伤', daysLost: 20, dept: '包装车间' },
  { year: 2025, month: 10, type: '机械伤害', description: '两机床间距仅60cm且无防护门，被旋压机回程挤压', severity: '重伤', daysLost: 95, dept: '机加工车间' },

  // ===== 2026年 =====
  { year: 2026, month: 1, type: '物体打击', description: '堆垛货物倒塌砸伤搬运工腿部', severity: '轻伤', daysLost: 10, dept: '仓库' },
  { year: 2026, month: 3, type: '高处坠落', description: '安装通风管道从人字梯跌落手臂骨折', severity: '轻伤', daysLost: 25, dept: '维修班' },
];

export const externalInspections: ExternalInspection[] = [
  { id: 1, unit: '市应急管理局', inspectors: '王处长、李工', content: '年度安全生产执法检查', result: '发现3项一般隐患', closed: true, date: '2026-03-10' },
  { id: 2, unit: '区生态环境局', inspectors: '张队长、刘工', content: '废水废气排放抽检', result: '全部达标', closed: true, date: '2026-04-22' },
  { id: 3, unit: '卫健委职业健康科', inspectors: '赵科长、陈医生', content: '职业卫生专项检查', result: '需完善听力防护用品发放记录', closed: false, date: '2026-04-28' },
  { id: 4, unit: '特种设备检验院', inspectors: '周工、吴工', content: '压力容器定期检验', result: '1号罐安全阀需校验，限期整改', closed: false, date: '2026-05-02' },
];
