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
  date: "2026-12-25",
  version: "v2.294",
  riskScore: 66,
  change: "none",
  keyChange: "冲突进入第300天，阿曼外海油轮遇袭与水雷威胁持续扰动航运，美方表态暂缓即刻打击促使原油维持在$80-88区间窄幅企稳；综合风险分落盘 66（较昨日 持平（+0））",
  investmentSignal: "→ 维持大宗与能源防御配置，对冲高位黏滞的地缘供给尾部风险，暂不盲目增持高贝塔风险资产。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D300",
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
      value: "WTI $80.24–$81.43 · Brent $87.41–$88.51",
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
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "区域互射与无人机防空交火持续，但美伊双方近期均未发起新一轮全面纵深轰炸行动。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "水雷威胁与抛射物袭船向阿曼湾扩散，油轮正常商业通过率依然低于正常水平50%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI与Brent主力价格分别处于$80-81与$87-88带，假期清淡与增库数据压制了局部溢价飙升。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军维持海空护航部署与前沿威慑，但官方明确表态暂不扩充对伊朗本土直接打击规模。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "虽有间接外交传话降温口风，但实质性停火协议与海峡权益谈判并无任何关键突破。",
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
      "霍尔木兹及周边水域袭扰常态化，商船通行量维持严重压制。",
      "美军未开展即时本土报复，交战双方维持代理人与海上暗战博弈。"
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
        "延续：前沿无人机侦测与防空拦截保持高频，但双方均未发动针对高价值战略目标的重大空袭。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：阿曼外海商船遇袭致伤亡，海峡外围航道安全警报未除，商业通行受阻格局不改。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：欧美双旦假期休市流动性收紧，WTI徘徊$80-81，Brent受制于$88关口企稳运行。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：华盛顿重申无即刻开战冲动，德黑兰维持非对称施压，政治意志对抗处于消耗对峙状态。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方遏制战事无限扩大以稳选后物价，与伊朗以通航安全反制制裁诉求存在结构性死锁。"
    ],
    military: [
      "常态化护航防御无法完全消除不对称水雷及低成本无人机威胁，海峡安全成本持续居高。"
    ]
  },
  scoreTrend: [
    {
      date: "12-21",
      score: 66
    },
    {
      date: "12-22",
      score: 66
    },
    {
      date: "12-23",
      score: 66
    },
    {
      date: "12-24",
      score: 66
    },
    {
      date: "12-25",
      score: 66,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "阿曼湾外海油轮遭袭出现人员伤亡",
      description: "UKMTO与印度官方报告一艘油轮在阿曼海域抛锚时被抛射物击中起火，造成船员死伤与失踪，显示海峡外围风险蔓延。",
      verification: "confirmed",
      timestamp: "2026-12-24T18:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "美总统重申当前无直接打击伊朗本土计划",
      description: "特朗普结束与以外交会晤后表态暂无针对伊朗的新打击方案，推动油市部分回吐地缘风险溢价。",
      verification: "confirmed",
      timestamp: "2026-12-23T20:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "原油基准于假期前夕小幅企稳盘整",
      description: "受特朗普表态与EIA商业库存累积影响，WTI收于$80.93，Brent收于$88.22，圣诞期间国际主力市场休市。",
      verification: "confirmed",
      timestamp: "2026-12-25T14:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-25",
  version: "v2.294",
  riskScore: 66,
  change: "none",
  keyChange: "On D300 of the conflict, tanker attacks off Oman and persistent sea mine threats kept maritime disruptions elevated, while US statements ruling out immediate strikes on Iran kept crude stabilizing within the $80-88 band, leaving the composite risk score unchanged at 66.",
  investmentSignal: "→ Maintain defensive allocations across commodities and energy to hedge sticky high geopolitical tail risks, while refraining from adding broad beta risk assets.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D300",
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
      value: "WTI $80.24–$81.43 · Brent $87.41–$88.51",
      unit: "Ref.",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "Hormuz",
      value: "Severely Restricted",
      unit: "Transit",
      color: "#ffdc00"
    }
  ],
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Active standoff and cross-theater drone interceptions persist, though neither Washington nor Tehran initiated major strategic air campaigns.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Threat of naval mines and projectile attacks has spread toward the Gulf of Oman, keeping commercial transit depressed below 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI and Brent benchmarks consolidated in the $80-81 and $87-88 ranges, with thin holiday trading and inventory builds capping upside.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US naval escorts and regional assets maintain defensive posture without expanding into direct kinetic strikes against mainland Iran.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Indirect communication channels remain functional, but substantive talks on sanctions relief and maritime freedom show no signs of breakthrough.",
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
      "Asymmetric attacks around Hormuz and the Gulf of Oman keep commercial transit severely impaired.",
      "Both powers avoid all-out conflict while waging attritional proxy and maritime shadow warfare."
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
        "Continue: Drone surveillance and point defense skirmishes persist across coastal nodes without major new air offensive campaigns."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: A tanker incident off Oman confirms risks extending past Hormuz entrance, sustaining heavy commercial navigation restrictions."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Holiday liquidity thinness keeps WTI near $80-81 and Brent stabilized around $88 amid mild inventory headwinds."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Washington reaffirms no immediate appetite for direct offensive strikes while Tehran retains leverage on waterway transit."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US political imperatives to avoid war-driven inflation conflict directly with Iranian reliance on maritime leverage to counter economic isolation."
    ],
    military: [
      "Conventional convoy escorts cannot fully neutralize low-cost drone swarms and naval mines, creating an asymmetric cost imbalance."
    ]
  },
  scoreTrend: [
    {
      date: "12-21",
      score: 66
    },
    {
      date: "12-22",
      score: 66
    },
    {
      date: "12-23",
      score: 66
    },
    {
      date: "12-24",
      score: 66
    },
    {
      date: "12-25",
      score: 66,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Commercial Tanker Struck Off Oman With Casualties",
      description: "UKMTO and Indian maritime authorities confirmed an anchored tanker off Oman was struck by a projectile resulting in fires and crew casualties.",
      verification: "confirmed",
      timestamp: "2026-12-24T18:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "US Administration Rules Out Imminent Strike on Iran",
      description: "President Trump stated that Washington has no immediate plan for direct offensive operations against Iran, easing crude risk premia.",
      verification: "confirmed",
      timestamp: "2026-12-23T20:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude Benchmarks Consolidate Ahead of Holiday Break",
      description: "With markets facing holiday closures and steady inventories, WTI settled at $80.93 and Brent at $88.22 after earlier weekly volatility.",
      verification: "confirmed",
      timestamp: "2026-12-25T14:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月25日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.294 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：冲突进入第300天，阿曼外海油轮遇袭与水雷威胁持续扰动航运，美方表态暂缓即刻打击促使原油维持在$80-88区间窄幅企稳；综合风险分落盘 66（较昨日 持平（+0））",
    bannerWarning: "→ 维持大宗与能源防御配置，对冲高位黏滞的地缘供给尾部风险，暂不盲目增持高贝塔风险资产。",
    deescalationIntent: "美方遏制战事无限扩大以稳选后物价，与伊朗以通航安全反制制裁诉求存在结构性死锁。",
    structuralRisk: "水雷威胁与抛射物袭船向阿曼湾扩散，油轮正常商业通过率依然低于正常水平50%。",
    contradictionNote: "美方遏制战事无限扩大以稳选后物价，与伊朗以通航安全反制制裁诉求存在结构性死锁。；常态化护航防御无法完全消除不对称水雷及低成本无人机威胁，海峡安全成本持续居高。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第300天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 25 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.294 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): On D300 of the conflict, tanker attacks off Oman and persistent sea mine threats kept maritime disruptions elevated, while US statements ru…",
    bannerWarning: "→ Maintain defensive allocations across commodities and energy to hedge sticky high geopolitical tail risks, while refr…",
    deescalationIntent: "US political imperatives to avoid war-driven inflation conflict directly with I…",
    structuralRisk: "Threat of naval mines and projectile attacks has spread toward the Gulf of Oman, keeping commercial…",
    contradictionNote: "US political imperatives to avoid war-driven inflation conflict directly with Iranian reliance on maritime leverage to counter economic isolation.; Conventiona…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 300",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
