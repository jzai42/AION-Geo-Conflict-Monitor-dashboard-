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
  date: "2026-12-12",
  version: "v2.280",
  riskScore: 66,
  change: "none",
  keyChange: "美伊博弈维持海上封锁对抗常态，原油主力区间整固于$75–85美元带；综合风险分落盘 66（较昨日 持平（+0））",
  investmentSignal: "→ 维持宏观大宗与防御类资产中性配置，对冲原油处于$75–85区间内的地缘突发反弹与海上意外风险敞口。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D287",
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
      value: "WTI $75.68–$81.39 · Brent $82.02–$87.62",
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
      description: "美联社与路透社报道显示，美军防空系统与波斯湾巡逻机持续对涉伊目标及也门无人机保持直接拦截作业，多战线交火并未停歇。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "彭博社与劳氏海事数据显示霍尔木兹常规商业班轮仍处停航或大幅减量状态，油轮通行依赖夜间编队护航与绕行管道。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Yahoo Finance与路透社行情显示WTI运行于$75.68–$81.39、Brent运行于$82.02–$87.62，主力价格带处于$75–85区间，地缘溢价遭宏观供应过剩预期抑制（https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHeaVXlQ5eL3o9UomWovfk8ykhhRJXPtEXgK51iCGlqGRlwkHNtn7gEEeFegGKZtqtOy0TWsI-SzjxqFPAgTGNYiO24k_poXqzLo4YjbZ_z4KIu5IxHrYz8q8Y3UAsw92Brabu-Z3JKfCxTyt8EaFE5mNwX6_yW-PjhCT_8H3FXAej-IaMaqgPyPLGQ-S5uI8k3XEpq-vu2aHHMohFg_qaDgm2713IfMbJQ1QTJ9rJF8H1Qr4Yq_UI7tVOjKdzPCYzM2uy5wbYKreMS5r7f2w==）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美国国防部与驻海湾多国部队维持前沿封锁战备及盟友防务协助，其他全球大国保持外交接触，未发生大国直接正面对抗。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "半岛电视台与路透社报道证实多哈会谈渠道保持低级别接触，但白宫战略耐心表态与德黑兰先决条件形成对峙僵局。",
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
      "美军维持霍尔木兹及周边外海禁运拦截，伊朗依靠不对称战术实施反制。",
      "红海与海湾能源替代通道承压，原油实物交割与航运保险成本持续结构化高企。"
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
        "延续：红海及波斯湾外围巡航警戒维持战时高戒备，胡塞武装声称对沙特目标发起无人机打击。",
        "延续：美军前沿巡逻部队保持对疑似布雷及封锁突破船只的定点压制与监控。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：主要航运集团继续暂停霍尔木兹海峡常规散货与集装箱自由航行，依赖军舰间歇护航。",
        "延续：沙特东西管道及阿联酋富查伊拉绕行陆上管网维持高负荷运转分流海运压力。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：原油期货主力合约回撤至4个月低点区间，WTI震荡于$75–81、Brent于$82–87美元带。",
        "延续：全球炼厂对中东重质原油维持风险折价操作，衍生品市场买方防范突发地缘跳涨。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：华盛顿强调经济极限施压与长期海上封锁决心，暂未发出扩大地面战事信号。",
        "延续：伊朗外交部门坚持以解除海上封锁与制裁作为重启全面外交谈判的前提。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "华盛顿依赖经济制裁与海上封锁逼迫妥协，与德黑兰拒绝在极限施压下让步的战略僵局。"
    ],
    military: [
      "美军前沿海上护航与外海封锁控制线，与伊朗及其区域代理网络低成本不对称袭击之间的持续摩擦。"
    ]
  },
  scoreTrend: [
    {
      date: "12-08",
      score: 70
    },
    {
      date: "12-09",
      score: 70
    },
    {
      date: "12-10",
      score: 68
    },
    {
      date: "12-11",
      score: 66
    },
    {
      date: "12-12",
      score: 66,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "胡塞武装声称袭击沙特东西管道与吉达港",
      description: "也门胡塞武装发言人宣布打击沙特境内包括东西原油管网泵站在内的多个能源设施；路透社指出沙特官方尚未确认受损，该管道是绕开霍尔木兹海峡的关键通道。",
      verification: "partial",
      timestamp: "2026-12-12T00:14:00Z",
      significance: ""
    },
    {
      id: "EVT-02",
      title: "全球原油基准低位整固，地缘溢价部分消退",
      description: "受IEA供需过剩预期与宏观需求担忧压制，WTI与Brent期货在$75–85区间整固，并未因零星中东袭击而出现恐慌性飙升。",
      verification: "confirmed",
      timestamp: "2026-12-12T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "美军在阿曼湾维持海上对伊封锁与护航巡逻",
      description: "美国中央司令部与盟军持续执行对伊涉战物资禁运，并为商船提供指定走廊护航，确保波斯湾基本外运通道。",
      verification: "confirmed",
      timestamp: "2026-12-11T20:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-12",
  version: "v2.280",
  riskScore: 66,
  change: "none",
  keyChange: "US-Iran standoff remains entrenched in naval blockade confrontation, crude benchmarks consolidate in $75–85 band, risk score stays flat at 66.",
  investmentSignal: "→ Maintain neutral exposure across broad commodities and defensive assets, hedging against sudden geopolitical spikes while oil trades within the $75–85 band.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D287",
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
      value: "WTI $75.68–$81.39 · Brent $82.02–$87.62",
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
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Associated Press and Reuters reporting confirms US forces maintain active air defense and interdiction engagements across the Gulf and Red Sea corridors.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Bloomberg and maritime tanker-tracking data confirm that regular commercial transit through Hormuz remains largely suspended, operating under escorted convoys.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Yahoo Finance and Reuters quotes show WTI ranging $75.68–$81.39 and Brent $82.02–$87.62, firmly anchored within the $75–85 rubric band as supply surplus expectations cap panic (https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHeaVXlQ5eL3o9UomWovfk8ykhhRJXPtEXgK51iCGlqGRlwkHNtn7gEEeFegGKZtqtOy0TWsI-SzjxqFPAgTGNYiO24k_poXqzLo4YjbZ_z4KIu5IxHrYz8q8Y3UAsw92Brabu-Z3JKfCxTyt8EaFE5mNwX6_yW-PjhCT_8H3FXAej-IaMaqgPyPLGQ-S5uI8k3XEpq-vu2aHHMohFg_qaDgm2713IfMbJQ1QTJ9rJF8H1Qr4Yq_UI7tVOjKdzPCYzM2uy5wbYKreMS5r7f2w==).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US military commands direct maritime escort and interdiction missions while regional partners provide logistical access, without broad multilateral direct combat.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Al Jazeera and Reuters confirm diplomatic backchannels in Doha remain open, but conflicting strategic demands prevent any formalized ceasefire breakthrough.",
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
      "US enforcement of naval blockade around Iranian oil exports counterbalanced by asymmetric regional harassment.",
      "Regional pipeline bypasses running at elevated throughput to compensate for maritime bottlenecks."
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
        "Continue: Air defense and maritime patrol postures remain at high readiness amid Houthi claims of strikes against Saudi infrastructure.",
        "Continue: US CENTCOM forces maintain targeted interception of unmanned sea vessels and suspected blockade runners."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Major international container and bulk carriers maintain suspension of unescorted passage across the Strait of Hormuz.",
        "Continue: Land-based pipeline bypass routes via Saudi Arabia and UAE operate at sustained high utilization."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Crude futures consolidate near multi-month lows with WTI at $75–81 and Brent at $82–87 under macro demand headwinds.",
        "Continue: Physical refiners maintain risk-hedged purchasing schedules while monitoring Gulf maritime security bulletins."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: US leadership reaffirms strategic reliance on economic containment and port blockade rather than ground offensives.",
        "Continue: Tehran leadership maintains that lifting the naval embargo is an indispensable precondition for comprehensive negotiations."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington's reliance on maximum naval-economic pressure versus Tehran's refusal to capitulate under active embargo conditions."
    ],
    military: [
      "US naval barrier operations along primary shipping corridors against asymmetric low-cost drone and naval mine threats."
    ]
  },
  scoreTrend: [
    {
      date: "12-08",
      score: 70
    },
    {
      date: "12-09",
      score: 70
    },
    {
      date: "12-10",
      score: 68
    },
    {
      date: "12-11",
      score: 66
    },
    {
      date: "12-12",
      score: 66,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Houthis claim strikes on Saudi East-West pipeline and Jeddah port",
      description: "Yemen's Houthi rebels claim drone and missile operations targeting Saudi oil infrastructure; Reuters reports Saudi authorities have not confirmed any damage.",
      verification: "partial",
      timestamp: "2026-12-12T00:14:00Z",
      significance: ""
    },
    {
      id: "EVT-02",
      title: "Crude benchmarks consolidate at lower band as risk premium fades",
      description: "IEA surplus forecasts and weak macro demand weigh on crude futures, keeping WTI and Brent consolidated in the $75–85 band despite regional skirmishes.",
      verification: "confirmed",
      timestamp: "2026-12-12T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "US naval forces maintain blockade enforcement in Gulf of Oman",
      description: "US Central Command forces continue targeted interceptions of illicit oil transports and maintain coordinated escort corridors for commercial tankers.",
      verification: "confirmed",
      timestamp: "2026-12-11T20:00:00Z",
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
    node406: "12月12日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.280 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：美伊博弈维持海上封锁对抗常态，原油主力区间整固于$75–85美元带；综合风险分落盘 66（较昨日 持平（+0））",
    bannerWarning: "→ 维持宏观大宗与防御类资产中性配置，对冲原油处于$75–85区间内的地缘突发反弹与海上意外风险敞口。",
    deescalationIntent: "华盛顿依赖经济制裁与海上封锁逼迫妥协，与德黑兰拒绝在极限施压下让步的战略僵局。",
    structuralRisk: "彭博社与劳氏海事数据显示霍尔木兹常规商业班轮仍处停航或大幅减量状态，油轮通行依赖夜间编队护航与绕行管道。",
    contradictionNote: "华盛顿依赖经济制裁与海上封锁逼迫妥协，与德黑兰拒绝在极限施压下让步的战略僵局。；美军前沿海上护航与外海封锁控制线，与伊朗及其区域代理网络低成本不对称袭击之间的持续摩擦。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第287天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 12 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.280 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): US-Iran standoff remains entrenched in naval blockade confrontation, crude benchmarks consolidate in $75–85 band, risk score stays flat at …",
    bannerWarning: "→ Maintain neutral exposure across broad commodities and defensive assets, hedging against sudden geopolitical spikes w…",
    deescalationIntent: "Washington's reliance on maximum naval-economic pressure versus Tehran's refusa…",
    structuralRisk: "Bloomberg and maritime tanker-tracking data confirm that regular commercial transit through Hormuz …",
    contradictionNote: "Washington's reliance on maximum naval-economic pressure versus Tehran's refusal to capitulate under active embargo conditions.; US naval barrier operations al…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 287",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
