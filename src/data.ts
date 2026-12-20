export interface RiskFactor {
  name: string;
  score: number;
  prev: number;
  weight: number;
  description: string;
  /** UI: 已证实 / 部分证实 / 未证实 */
  sourceVerification?: "confirmed" | "partial" | "unverified";
  status?: "NORMAL" | "AT CEILING" | "FAST" | "SLOW";
  change?: "up" | "down" | "structural";
}

export interface KeyEvent {
  id: string;
  title: string;
  description: string;
  verification: "confirmed" | "partial" | "single";
  critical?: boolean;
  timestamp?: string;
  significance?: string;
  highlight?: boolean;
}

export interface SituationCard {
  title: string;
  icon: string;
  tag?: string;
  tagColor?: string;
  points: string[];
}

export interface DashboardData {
  date: string;
  version: string;
  /** Gemini 接地返回的网页标题与链接（与 ensemble 所选候选同一次调用） */
  webSources?: { title: string; uri: string }[];
  /** 模型实际发起的搜索词（便于核对时效与检索范围） */
  webSearchQueries?: string[];
  keyStats: {
    label: string;
    value: string;
    unit: string;
    color: string;
  }[];
  warPhase: {
    level: string;
    targetLevel: string;
    title: string;
    subTitle: string;
    points: string[];
    note: string;
  };
  riskScore: number;
  prevRiskScore: number;
  investmentSignal: string;
  riskFactors: RiskFactor[];
  events: KeyEvent[];
  keyChange: string;
  scoreTrend: { date: string; score: number; active?: boolean }[];
  situations: SituationCard[];
  coreContradiction: {
    political: string[];
    military: string[];
  };
}

export const DATA_ZH: DashboardData = {
  date: "2026-12-20",
  version: "v2.289",
  keyStats: [
    {
      label: "冲突天数",
      value: "D295",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "持平",
      unit: "较上期",
      color: "#ff4136"
    },
    {
      label: "油价",
      value: "WTI $79.85–$81.53 · Brent $86.64–$88.57",
      unit: "参考",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "霍尔木兹",
      value: "严重受限",
      unit: "通行状态",
      color: "#ffdc00"
    }
  ],
  riskScore: 66,
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "美军维持海空巡航与拦截态势，伊朗军方保持高等级戒备，交火与威胁行动高度集中于海峡空域与水道周边。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "海峡通航处于严重受限状态，战时保险与护航调度令常态商业航运无法恢复。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "原油市场高位盘整，航道受阻风险支撑近月合约，但全球中长期供需宽松预期压制价格进一步失控。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "大国保持常态化军事投送与战备警戒，未扩大为跨大国正面对抗。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "外交斡旋渠道微弱受阻，停火框架协议缺乏政治信任基础。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军海上封锁与伊朗反制措施在霍尔木兹周边形成相持",
      "商船通行严重受限与原油溢价维持在既定区间",
      "外交谈判通道受阻使得对峙呈结构性固化"
    ],
    note: "监测用途，不构成投资建议。"
  },
  situations: [
    {
      title: "军事行动",
      icon: "Military",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美军海空力量维持阿曼湾及波斯湾巡逻，防范无人机与导弹骚扰。",
        "延续：伊朗防空与海岸防卫部队保持对海监视与战术戒备。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡通航率维持在战前正常水准50%以下。",
        "延续：国际主流班轮与超大型油轮继续执行绕航好望角决策。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：WTI与Brent盘中窄幅震荡整理，多空双方在80-88美元带形成拉锯。",
        "延续：航运战争险费率居高不下，维持现货原油地缘升水。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美方坚称确保航行安全与制裁执行为核心优先项。",
        "延续：德黑兰官方坚决拒绝单方面让步并要求美军解除封锁。"
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "霍尔木兹海峡商船安全戒备持续升级",
      description: "UKMTO与路透社联合报道波斯湾水道数起水雷警报与可疑快艇接近事件，商业油轮航运通行保持高度戒备。",
      verification: "confirmed",
      timestamp: "2026-12-19T21:00:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "美军中央司令部执行常态化海空封锁",
      description: "美军中央司令部发言人确认驻中东海空部队持续监控霍尔木兹外围航道，拦截违规物资流动并执行护航伴随。",
      verification: "confirmed",
      timestamp: "2026-12-20T04:30:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "原油基准在航道扰动与过剩预期中震荡",
      description: "路透社分析显示WTI与布伦特油价在海峡风险溢价与IEA供应过剩预期对冲下于80-88美元高位拉锯。",
      verification: "confirmed",
      timestamp: "2026-12-20T08:00:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "德黑兰当局重申反击涉封锁外部舰船",
      description: "伊朗最高国家安全委员会负责人在国家媒体发声，警告若美军不撤除单边海上封锁，伊军将实施反制打击。",
      verification: "confirmed",
      timestamp: "2026-12-19T18:00:00Z",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊方彻底放弃核进程与破坏航行能力，德黑兰视解除封锁与政权安全为谈判前置条件。"
    ],
    military: [
      "美军前沿封锁护航体系与伊朗反舰水雷/无人机非对称破交策略之间的战术僵持。"
    ]
  },
  scoreTrend: [
    {
      date: "12-16",
      score: 64
    },
    {
      date: "12-17",
      score: 64
    },
    {
      date: "12-18",
      score: 64
    },
    {
      date: "12-19",
      score: 66
    },
    {
      date: "12-20",
      score: 66,
      active: true
    }
  ],
  keyChange: "海上封锁与破交博弈进入高位稳态拉锯，海峡通航与能源溢价维持受压格局。",
  investmentSignal: "→ 维持防御性大宗商品底仓并对冲霍尔木兹航运尾部风险，对风险资产保持低配观望。",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-20",
  version: "v2.289",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D295",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "Flat",
      unit: "vs Prev",
      color: "#ff4136"
    },
    {
      label: "Oil",
      value: "WTI $79.85–$81.53 · Brent $86.64–$88.57",
      unit: "Ref.",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "Hormuz",
      value: "Severely Restricted",
      unit: "Transit Status",
      color: "#ffdc00"
    }
  ],
  riskScore: 66,
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "US and allied forces maintain naval blockade enforcement while Iranian forces remain on high alert with asymmetric maritime operations.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Navigation in the strait remains severely curtailed with elevated mine and drone attack risks preventing commercial transit normalization.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Crude benchmarks consolidate at elevated levels as geopolitical risk premiums offset medium-term macroeconomic surplus forecasts.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Major power deployment remains substantial in defensive and blockade roles without widening into ground intervention.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "De-escalation channels lack momentum, leaving diplomatic resolution fragile.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US naval blockade and Iranian asymmetric interdiction hold in mutual standoff",
      "Commercial navigation through Hormuz remains severely impeded",
      "Diplomatic channels remain frozen under hardened official positions"
    ],
    note: "For monitoring only; not investment advice."
  },
  situations: [
    {
      title: "Military Action",
      icon: "Military",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: US CENTCOM maintains naval and air patrols across the Gulf of Oman.",
        "Continue: Iranian coastal defense units sustain heightened radar and missile alert."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Transit volume across the Strait of Hormuz remains over 50% below baseline.",
        "Continue: Major international shipping carriers maintain Cape of Good Hope rerouting."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: WTI and Brent consolidate in narrow bands amid risk premium and supply surplus crosswinds.",
        "Continue: High maritime war-risk premiums sustain elevated prompt crude spreads."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Washington reiterates enforcement of maritime security and sanctions deterrence.",
        "Continue: Tehran insists on unconditional blockade removal prior to diplomatic resumption."
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Commercial maritime security warnings persist in Hormuz",
      description: "UKMTO and Reuters report continued tanker vigilance following mine incidents and suspicious craft activity in the Persian Gulf.",
      verification: "confirmed",
      timestamp: "2026-12-19T21:00:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "US CENTCOM enforces maritime blockade vigilance",
      description: "CENTCOM confirms persistent air and naval patrols off Hormuz to intercept illicit shipments and secure allied assets.",
      verification: "confirmed",
      timestamp: "2026-12-20T04:30:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude benchmarks hold steady between risk and surplus views",
      description: "Reuters reports WTI and Brent futures steadying as Hormuz tension premiums balance medium-term IEA surplus projections.",
      verification: "confirmed",
      timestamp: "2026-12-20T08:00:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Tehran security council reasserts anti-blockade stance",
      description: "Iran Supreme National Security Council officials issue statements threatening counter-measures against warships enforcing the blockade.",
      verification: "confirmed",
      timestamp: "2026-12-19T18:00:00Z",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands full dismantling of Iranian maritime disruption capabilities while Tehran ties any compromise to complete blockade termination."
    ],
    military: [
      "Forward-deployed US naval interdiction operations confronting Iranian asymmetric mine and drone strike capabilities in narrow chokepoints."
    ]
  },
  scoreTrend: [
    {
      date: "12-16",
      score: 64
    },
    {
      date: "12-17",
      score: 64
    },
    {
      date: "12-18",
      score: 64
    },
    {
      date: "12-19",
      score: 66
    },
    {
      date: "12-20",
      score: 66,
      active: true
    }
  ],
  keyChange: "Blockade enforcement and asymmetric sea-denial remain in a high-level equilibrium, cementing shipping and risk premiums.",
  investmentSignal: "→ Maintain defensive commodity allocations and hedge Hormuz maritime tail risks while staying underweight on risk assets.",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月20日节点",
    riskScoreTitle: "地 缘 冲 突\n风 险 评 分",
    weightedScore: "加 权 评 分",
    vsPrev: "较上期",
    trendTitle: "评分趋势",
    investmentSignal: "投资风险信号",
    conflictPhase: "冲 突 阶 段 评 估",
    importantChange: "关键结构性变化",
    observationNodes: "关键观察节点",
    event: "事件",
    verified: "已证实",
    singleSource: "单一来源",
    partialVerify: "部分互证",
    factorVerified: "已证实",
    factorPartial: "部分证实",
    factorUnverified: "未证实",
    keyChange: "关键变化",
    judgementSignificance: "研判意义",
    source: "来源",
    time: "时间",
    weight: "权重",
    atCeiling: "已触顶",
    structuralChange: "结构变化",
    fastVar: "快变量",
    slowVar: "慢变量",
    coreContradiction: "本期核心矛盾",
    politicalLevel: "政治层面",
    militaryLevel: "军事 / 结构层面",
    lowRisk: "低风险",
    highRisk: "高风险",
    extremeRisk: "极端风险",
    keyEvents: "关键事件",
    riskFactors: "风险因子",
    situationAnalysis: "态势分析",
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.289 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：海上封锁与破交博弈进入高位稳态拉锯，海峡通航与能源溢价维持受压格局。",
    bannerWarning: "→ 维持防御性大宗商品底仓并对冲霍尔木兹航运尾部风险，对风险资产保持低配观望。",
    deescalationIntent: "美方要求伊方彻底放弃核进程与破坏航行能力，德黑兰视解除封锁与政权安全为谈判前置条件。",
    structuralRisk: "海峡通航处于严重受限状态，战时保险与护航调度令常态商业航运无法恢复。",
    contradictionNote: "美方要求伊方彻底放弃核进程与破坏航行能力，德黑兰视解除封锁与政权安全为谈判前置条件。；美军前沿封锁护航体系与伊朗反舰水雷/无人机非对称破交策略之间的战术僵持。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第295天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 20 Node",
    riskScoreTitle: "GEO-CONFLICT\nRISK SCORE",
    weightedScore: "WEIGHTED SCORE",
    vsPrev: "vs Prev",
    trendTitle: "Score Trend",
    investmentSignal: "Investment Risk Signal",
    conflictPhase: "CONFLICT PHASE ASSESSMENT",
    importantChange: "Key Structural Change",
    observationNodes: "Key Observation Nodes",
    event: "Event",
    verified: "VERIFIED",
    singleSource: "SINGLE SOURCE",
    partialVerify: "PARTIAL",
    factorVerified: "Verified",
    factorPartial: "Partially verified",
    factorUnverified: "Unverified",
    keyChange: "KEY CHANGE",
    judgementSignificance: "Significance",
    source: "Source",
    time: "Time",
    weight: "Weight",
    atCeiling: "AT CEILING",
    structuralChange: "STRUCTURAL",
    fastVar: "FAST VAR",
    slowVar: "SLOW VAR",
    coreContradiction: "CORE CONTRADICTION",
    politicalLevel: "POLITICAL",
    militaryLevel: "MILITARY / STRUCTURAL",
    lowRisk: "Low Risk",
    highRisk: "High Risk",
    extremeRisk: "Extreme Risk",
    keyEvents: "Key Events",
    riskFactors: "Risk Factors",
    situationAnalysis: "Situation Analysis",
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.289 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): Blockade enforcement and asymmetric sea-denial remain in a high-level equilibrium, cementing shipping and risk premiums.",
    bannerWarning: "→ Maintain defensive commodity allocations and hedge Hormuz maritime tail risks while staying underweight on risk asset…",
    deescalationIntent: "Washington demands full dismantling of Iranian maritime disruption capabilities…",
    structuralRisk: "Navigation in the strait remains severely curtailed with elevated mine and drone attack risks preve…",
    contradictionNote: "Washington demands full dismantling of Iranian maritime disruption capabilities while Tehran ties any compromise to complete blockade termination.; Forward-dep…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 295",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
