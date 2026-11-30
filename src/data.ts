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
  date: "2026-11-30",
  version: "v2.269",
  riskScore: 68,
  keyChange: "美军在霍尔木兹海峡空袭摧毁伊方布雷无人艇，油价月线收跌约20%，综合评级维持；综合风险分落盘 68（较昨日 持平（+0））",
  investmentSignal: "→ 维持防御性大类资产配置与能源尾部风险对冲，谨慎追涨风险资产。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D275",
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
      value: "WTI $82.28–$84.85 · Brent $87.44–$89.60",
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
      description: "美军直接定点空袭伊方布雷无人艇，海峡一线军事交火频繁但未升级为全面对陆开火。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "航运流量维持在战前约35%低位，商船依赖护航通行，布雷风险加剧通行延误。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "原油月度承压回落约20%，WTI与Brent主力区间分别位于$82–84与$87–89，供应担忧有所软化但基准仍偏强。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美国海空兵力执行直接护航与防御拦截，主要大国保持区域部署但未发生直接大国冲突。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "外交斡旋渠道虽在但实质停滞，双方核心要求对立，短期停火概率偏低。",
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
      "美军战机摧毁伊方布雷无人艇，阻止了海峡主航道突发水雷封锁事件。",
      "商业航运在美军护航下维持低负荷运转，通量较战前依然受抑约65%。",
      "外交谈判陷入条件死锁，海上低烈度交火与经济封锁博弈处于脆弱平衡。"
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
        "变化：美军中央司令部于海峡入口空袭摧毁一艘伊斯兰革命卫队布雷无人艇。",
        "延续：美伊双方军事活动严格限定于护航反制与近海侦察，未蔓延至陆地纵深。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹商船通行量维持在战前水平35%上下，商船严重依赖编队护航。",
        "变化：伊方无人布雷威胁显现，多国商船绕行好望角或延后入湾计划。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：11月国际油价全月下挫约20%，Brent月线回撤至$87–89区间。",
        "延续：OPEC+推迟产能评估至明年初，海湾主要产油国产能出口暂保通畅。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美国白宫与国防部表态将继续行使航行自由并维持海上封锁。",
        "延续：伊朗领导层强调封锁不解除则无妥协空间，间接磋商缺乏实质推进。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊方无条件开放航道并停止袭扰，德黑兰坚持解除海军封锁为谈判前提。"
    ],
    military: [
      "美军以空中火力精准压制伊方非常规布雷，伊方则试图以分布式无人装备破坏护航通道。"
    ]
  },
  scoreTrend: [
    {
      date: "11-26",
      score: 72
    },
    {
      date: "11-27",
      score: 72
    },
    {
      date: "11-28",
      score: 68
    },
    {
      date: "11-29",
      score: 68
    },
    {
      date: "11-30",
      score: 68,
      active: true
    }
  ],
  prevRiskScore: 68,
  events: [
    {
      id: "EVT-AUTO-01",
      title: "美军直接定点空袭伊方布雷无人艇，海峡一线军事交火频繁但未升级为全面对陆开火",
      description: "美军直接定点空袭伊方布雷无人艇，海峡一线军事交火频繁但未升级为全面对陆开火。",
      verification: "single",
      timestamp: "2026-11-30（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-AUTO-02",
      title: "航运流量维持在战前约35%低位，商船依赖护航通行，布雷风险加剧通行延误",
      description: "航运流量维持在战前约35%低位，商船依赖护航通行，布雷风险加剧通行延误。",
      verification: "single",
      timestamp: "2026-11-30（当日公开报道）",
      significance: ""
    }
  ],
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-11-30",
  version: "v2.269",
  riskScore: 68,
  keyChange: "US CENTCOM destroyed an Iranian mine-laying USV in Hormuz, while oil fell ~20% monthly; composite score holds sticky at 68.",
  investmentSignal: "→ Maintain defensive positioning and hedging against energy supply tails while avoiding adding risk assets.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D275",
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
      value: "WTI $82.28–$84.85 · Brent $87.44–$89.60",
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
      description: "US aircraft conducted precision strikes on an Iranian mine-laying drone, active tactical fire persists without land escalation.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Shipping volumes remain depressed at ~35% of pre-war baseline with commercial vessels escorted under military protection.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Crude benchmarks declined ~20% in November; WTI and Brent sessions traded at $82–84 and $87–89, retaining a moderately elevated band.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US forces engage in active convoy protection and tactical interdiction; direct multi-power confrontation remains absent.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Diplomatic backchannels remain deadlocked over maximalist preconditions, making imminent truce highly improbable.",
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
      "US air power thwarted an IRGC attempt to seed mines along Hormuz commercial transit lanes.",
      "Commercial tanker traffic proceeds under convoy escort at ~35% of pre-war capacity.",
      "Indirect diplomatic initiatives remain stalled as preconditions on naval blockades diverge."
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
        "Change: US CENTCOM conducted precision air strikes destroying an IRGC mine-laying USV in the Strait of Hormuz.",
        "Continue: Combat actions stay confined to maritime escort defenses without expanding into strategic mainland attacks."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Commercial shipping traffic holds around 35% of pre-war volumes under strict escort protocols.",
        "Change: Verified asymmetric mine threats prompt select shipping lines to extend diversions around the Cape."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Crude benchmarks completed November with ~20% monthly declines as Brent consolidated in the $87–89 zone.",
        "Continue: OPEC+ deferred 2027 capacity decisions to next year, while Gulf export operations remained stable."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: US administration reiterates adherence to the naval blockade and commercial passage guarantees.",
        "Continue: Iranian political leadership rules out concessions absent an immediate lifting of maritime restrictions."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands immediate unhindered passage guarantees, whereas Tehran refuses talks until naval blockades end."
    ],
    military: [
      "US forces employ precision air interdiction against asymmetric mine threats, while Iran utilizes low-cost unmanned vessels."
    ]
  },
  scoreTrend: [
    {
      date: "11-26",
      score: 72
    },
    {
      date: "11-27",
      score: 72
    },
    {
      date: "11-28",
      score: 68
    },
    {
      date: "11-29",
      score: 68
    },
    {
      date: "11-30",
      score: 68,
      active: true
    }
  ],
  prevRiskScore: 68,
  events: [
    {
      id: "EVT-AUTO-01",
      title: "US aircraft conducted precision strikes on an Iranian mine-laying drone, active tactical fire p…",
      description: "US aircraft conducted precision strikes on an Iranian mine-laying drone, active tactical fire persists without land escalation.",
      verification: "single",
      timestamp: "2026-11-30 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-AUTO-02",
      title: "Shipping volumes remain depressed at ~35% of pre-war baseline with commercial vessels escorted …",
      description: "Shipping volumes remain depressed at ~35% of pre-war baseline with commercial vessels escorted under military protection.",
      verification: "single",
      timestamp: "2026-11-30 (same-day reporting)",
      significance: ""
    }
  ],
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "11月30日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.269 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 68（持平）：美军在霍尔木兹海峡空袭摧毁伊方布雷无人艇，油价月线收跌约20%，综合评级维持；综合风险分落盘 68（较昨日 持平（+0））",
    bannerWarning: "→ 维持防御性大类资产配置与能源尾部风险对冲，谨慎追涨风险资产。",
    deescalationIntent: "美方要求伊方无条件开放航道并停止袭扰，德黑兰坚持解除海军封锁为谈判前提。",
    structuralRisk: "航运流量维持在战前约35%低位，商船依赖护航通行，布雷风险加剧通行延误。",
    contradictionNote: "美方要求伊方无条件开放航道并停止袭扰，德黑兰坚持解除海军封锁为谈判前提。；美军以空中火力精准压制伊方非常规布雷，伊方则试图以分布式无人装备破坏护航通道。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第275天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Nov 30 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.269 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 68 (Flat): US CENTCOM destroyed an Iranian mine-laying USV in Hormuz, while oil fell ~20% monthly; composite score holds sticky at 68.",
    bannerWarning: "→ Maintain defensive positioning and hedging against energy supply tails while avoiding adding risk assets.",
    deescalationIntent: "Washington demands immediate unhindered passage guarantees, whereas Tehran refu…",
    structuralRisk: "Shipping volumes remain depressed at ~35% of pre-war baseline with commercial vessels escorted unde…",
    contradictionNote: "Washington demands immediate unhindered passage guarantees, whereas Tehran refuses talks until naval blockades end.; US forces employ precision air interdictio…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 275",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
