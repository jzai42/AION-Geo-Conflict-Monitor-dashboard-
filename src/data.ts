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
  date: "2026-12-17",
  version: "v2.286",
  keyStats: [
    {
      label: "冲突天数",
      value: "D292",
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
      value: "WTI $78.14–$80.83 · Brent $84.79–$87.24",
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
  riskScore: 64,
  scoreTrend: [
    {
      date: "12-12",
      score: 66
    },
    {
      date: "12-13",
      score: 66
    },
    {
      date: "12-15",
      score: 64
    },
    {
      date: "12-16",
      score: 64
    },
    {
      date: "12-17",
      score: 64,
      active: true
    }
  ],
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "波斯湾及亚丁湾海域爆发针对多艘商船的密集无人机与导弹打击，战线维持高烈度活跃。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "霍尔木兹海峡商业通航严重受阻，过境流量维持在基准水平50%以下。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "原油价格呈现温和反弹震荡，价格中枢主体运行于$75–85美元区间，未触及全面恐慌警戒线。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军维持海空巡航与防御性封锁行动，向盟友提供护航情报，未启动纵深打击。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "中东多边斡旋渠道保持联络，但关键诉求严重脱节，停火突破概率受限。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-20261217-01",
      title: "波斯湾与亚丁湾多艘商船遭密集袭击",
      description: "路透社与彭博社报道，过去24小时内伊朗及其盟友针对霍尔木兹海峡及周边水域发动集中袭船行动，造成多艘油轮受损并推高区域航运风险保费。",
      verification: "confirmed",
      timestamp: "2026-12-17T10:40:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261217-02",
      title: "伊朗军方高官就美军海上封锁发出先发制人打击警告",
      description: "路透社报道，伊朗陆军战略研究中心负责人普尔达斯坦准将表示，针对美军执行的长期海上封锁，伊朗已准备好在必要时打击封锁战舰。",
      verification: "confirmed",
      timestamp: "2026-12-17T08:30:00Z",
      significance: ""
    },
    {
      id: "ev-20261217-03",
      title: "原油空头回补推升国际基准油价",
      description: "彭博社与路透社报道，最新商船袭击推高短期供应溢价，WTI运行在$78.14–$80.83、Brent运行在$84.79–$87.24，整体供需面制约更大幅度上冲。",
      verification: "confirmed",
      timestamp: "2026-12-17T12:00:00Z",
      significance: ""
    },
    {
      id: "ev-20261217-04",
      title: "中东多方斡旋停火草案遭遇核心条款分歧",
      description: "半岛电视台与阿纳多卢通讯社报道，卡塔尔斡旋渠道维持穿梭沟通，但美伊双方在解除港口封锁与赔偿机制上的分歧导致谈判未现实质进展。",
      verification: "confirmed",
      timestamp: "2026-12-17T06:15:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "伊朗利用无人机与导弹对商船实施高频威慑，推升海峡通航风险与经济成本。",
      "美军维持海空巡逻与反导防御，压制冲突烈度蔓延至周边腹地。",
      "战术行动密集但战略博弈框架未破，呈现高压僵持下的脆弱平衡。"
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
        "变化：亚丁湾与波斯湾商船遇袭频次激增至单日高位。",
        "延续：美伊海军未发生主力舰艇直接交火事件。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：主流航运商推迟复航评估，战争险保费上浮。",
        "延续：霍尔木兹商船过境流量维持在50%以下。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：地缘安全焦虑引发空头平仓，油价双双反弹上行。",
        "延续：WTI及Brent主流价格仍受制于$75–85基准带。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗将领公开声明对美军封锁保留打击选项。",
        "延续：美伊双方官方外交诉求互不相让，停火对话停滞。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "伊朗要求先期解除封锁并获得重建保障，与美方要求无条件保障通航权不可调和。"
    ],
    military: [
      "伊朗非对称反舰袭扰能力与美军海空防御威慑处于僵持消耗阶段。"
    ]
  },
  keyChange: "商船遇袭频次骤升推升海峡紧张局势，但原油市场主体仍锚定于$75–85区间；综合风险分落盘 64（较昨日 持平（+0））",
  investmentSignal: "→ 维持防御性对冲配置，战术配置能源与大宗商品避险头寸，规避风险资产敞口。",
  change: "none",
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-17",
  version: "v2.286",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D292",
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
      value: "WTI $78.14–$80.83 · Brent $84.79–$87.24",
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
  riskScore: 64,
  scoreTrend: [
    {
      date: "12-12",
      score: 66
    },
    {
      date: "12-13",
      score: 66
    },
    {
      date: "12-15",
      score: 64
    },
    {
      date: "12-16",
      score: 64
    },
    {
      date: "12-17",
      score: 64,
      active: true
    }
  ],
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "A dense wave of drone and missile strikes hit commercial tankers in the Persian Gulf and Gulf of Aden, sustaining active combat intensity.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Commercial navigation across the Strait of Hormuz remains severely restricted, keeping transit throughput below 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Crude benchmarks experienced a moderate rebound while remaining predominantly anchored within the $75–85 band.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US forces sustain defensive air and naval patrol operations without initiating direct ground offensives.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Regional diplomatic mediation channels remain open but progress remains constrained by intractable preconditions.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-20261217-01",
      title: "Wave of strikes targets merchant tankers across regional waterways",
      description: "Reuters and Bloomberg reported that Iran and allied groups carried out a major single-day spike in drone and missile attacks on commercial vessels near Hormuz and Aden.",
      verification: "confirmed",
      timestamp: "2026-12-17T10:40:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261217-02",
      title: "Iranian military strategist warns of potential preemptive action against US blockade",
      description: "Reuters reported that Brig. Gen. Ahmadreza Pourdastan warned that Iran's armed forces are preparing potential preemptive strikes against US naval forces enforcing blockades.",
      verification: "confirmed",
      timestamp: "2026-12-17T08:30:00Z",
      significance: ""
    },
    {
      id: "ev-20261217-03",
      title: "Short-covering rallies crude benchmarks within moderate range",
      description: "Bloomberg and Reuters reported that tanker attacks fueled supply risk premiums, leaving WTI within $78.14–$80.83 and Brent at $84.79–$87.24 amid overarching macro surplus expectations.",
      verification: "confirmed",
      timestamp: "2026-12-17T12:00:00Z",
      significance: ""
    },
    {
      id: "ev-20261217-04",
      title: "Diplomatic ceasefire proposals stall over precondition impasse",
      description: "Al Jazeera and Anadolu Agency reported that Qatari-mediated draft agreements remain deadlocked over Iranian demands for lifting the naval blockade and war damages.",
      verification: "confirmed",
      timestamp: "2026-12-17T06:15:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Iran utilizes asymmetric drone and missile strikes to disrupt navigation and raise shipping costs.",
      "US naval patrols enforce port interdiction while containing escalation to regional waters.",
      "High tactical friction coexists with a strategic stalemate, maintaining a fragile balance."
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
        "Change: Spikes in maritime attacks across Persian Gulf and Gulf of Aden reached recent daily highs.",
        "Continue: No direct surface combat between capital warships has taken place."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Major commercial shipping operators postponed transit normalization timelines.",
        "Continue: Strait of Hormuz commercial traffic remains depressed below 50% capacity."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Freight spikes and security risk drove short-covering rallies in benchmark crude.",
        "Continue: Primary price action remains tethered to the $75–85 reference range."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Senior Iranian commanders voiced readiness for preemptive naval countermeasures.",
        "Continue: Official diplomatic positions remain locked with minimal mediation traction."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Iran's requirement of lifting naval sieges and receiving war reparations conflicts directly with US navigation demands."
    ],
    military: [
      "Iran's asymmetric anti-ship capabilities are locked in an attritional standoff against US naval interception systems."
    ]
  },
  keyChange: "A spike in tanker strikes intensified waterway friction, but crude markets held within $75–85, leaving the risk score unchanged at 64.",
  investmentSignal: "→ Maintain defensive hedge allocations with tactical energy and commodities overweighting while curtailing risk asset exposure.",
  change: "none",
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月17日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.286 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（持平）：商船遇袭频次骤升推升海峡紧张局势，但原油市场主体仍锚定于$75–85区间；综合风险分落盘 64（较昨日 持平（+0））",
    bannerWarning: "→ 维持防御性对冲配置，战术配置能源与大宗商品避险头寸，规避风险资产敞口。",
    deescalationIntent: "伊朗要求先期解除封锁并获得重建保障，与美方要求无条件保障通航权不可调和。",
    structuralRisk: "霍尔木兹海峡商业通航严重受阻，过境流量维持在基准水平50%以下。",
    contradictionNote: "伊朗要求先期解除封锁并获得重建保障，与美方要求无条件保障通航权不可调和。；伊朗非对称反舰袭扰能力与美军海空防御威慑处于僵持消耗阶段。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第292天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 17 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.286 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (Flat): A spike in tanker strikes intensified waterway friction, but crude markets held within $75–85, leaving the risk score unchanged at 64.",
    bannerWarning: "→ Maintain defensive hedge allocations with tactical energy and commodities overweighting while curtailing risk asset e…",
    deescalationIntent: "Iran's requirement of lifting naval sieges and receiving war reparations confli…",
    structuralRisk: "Commercial navigation across the Strait of Hormuz remains severely restricted, keeping transit thro…",
    contradictionNote: "Iran's requirement of lifting naval sieges and receiving war reparations conflicts directly with US navigation demands.; Iran's asymmetric anti-ship capabiliti…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 292",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
