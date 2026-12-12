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
  date: "2026-12-11",
  version: "v2.279",
  riskScore: 66,
  change: "down",
  keyChange: "美众议院通过限战决议且以新内阁就职，油价大跌超5%，地缘溢价下行带动综合风险分微降。",
  investmentSignal: "→ 维持能源与风险资产对冲配置，逢地缘溢价脉冲减持大宗高溢价头寸并偏向防御风格。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D286",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "↓2",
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
      description: "美军在阿曼海及霍尔木兹外围持续拦截引导商船，战术袭扰与对峙维持高位。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "商业通航量较战前依然受挫约80%，伊朗海峡管理机构进一步加码禁航规则。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2.5,
      weight: 0.2,
      description: "原油基准价格重挫至四个月低位，价格区间整体回落并稳定在$75–85主力档位。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军维持前沿护航与拦截部署，但国会立法层面出现限制白宫军事行动权的博弈。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "美以政局变动微幅改善降温预期，但双方仍无实质停火谈判框架或官方直谈。",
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
      "美众议院通过两党战争权力决议案，白宫对伊单边升级面临国会政治掣肘。",
      "以色列内阁更替降低突发单边空袭概率，战事主体仍聚焦霍尔木兹海峡与海运航道封锁。",
      "原油价格暴跌挤压地缘溢价，但通航量受抑80%显示供应安全瓶颈尚未根本解决。"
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
        "延续：美军CENTCOM巡逻舰艇持续在阿曼海严格执行封锁与拦截行动。",
        "变化：以色列埃森科特新内阁组建，短期内主动针对伊朗腹地的大规模空袭意愿边际降低。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：海峡商业通航量仍比战前低80%，联合海事信息中心将威胁维持在严重级别。",
        "变化：伊朗PGSA发布新令，威胁自2027年1月起对停靠以色列港口的船舶实施24个月禁航。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：WTI与Brent主力合约单日重挫5%-6%，创8月以来新低，价格主体回落至$75–85带。",
        "延续：海湾产油国继续依赖富查伊拉外围及穿梭油轮转运维持原油离岸装运。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美众议院通过两党战争权力决议，要求限制未经授权对伊作战。",
        "变化：以色列新任总理埃森科特宣誓就职，外交姿态较前任展现更多程序与沟通偏好。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美国国会反战决议与行政当局强硬遏制战略之间的宪政与执行张力",
      "伊朗强硬海上主权宣示与国际社会恢复公海通航自由诉求的对立"
    ],
    military: [
      "美军前沿巡航封锁与伊朗水雷、快艇不对称打击能力的持续消耗",
      "商船迫切通航需求与高额保费、低护航覆盖率之间的现实落差"
    ]
  },
  scoreTrend: [
    {
      date: "12-07",
      score: 70
    },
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
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 68,
  events: [
    {
      id: "EVT-AUTO-01",
      title: "美军在阿曼海及霍尔木兹外围持续拦截引导商船，战术袭扰与对峙维持高位",
      description: "美军在阿曼海及霍尔木兹外围持续拦截引导商船，战术袭扰与对峙维持高位。",
      verification: "single",
      timestamp: "2026-12-11（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-AUTO-02",
      title: "商业通航量较战前依然受挫约80%，伊朗海峡管理机构进一步加码禁航规则",
      description: "商业通航量较战前依然受挫约80%，伊朗海峡管理机构进一步加码禁航规则。",
      verification: "single",
      timestamp: "2026-12-11（当日公开报道）",
      significance: ""
    }
  ],
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-11",
  version: "v2.279",
  riskScore: 66,
  change: "down",
  keyChange: "US House votes to restrict war powers and Israeli cabinet transitions, driving crude down over 5% and easing composite risk.",
  investmentSignal: "→ Maintain defensive hedging on energy and risk assets, tactically trimming high-risk premium commodity exposure on de-escalation relief.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D286",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "↓2",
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
      description: "US naval blockade enforcement and tactical maritime harassment near the strait remain active.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Commercial transits remain depressed by roughly 80% below pre-war levels alongside expanded Iranian threats.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2.5,
      weight: 0.2,
      description: "Crude benchmark ranges tumbled 5%-6% to 4-month lows, with trading firmly consolidating inside the $75–85 band.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US forces maintain operational blockade postures while Congress maneuvers to legally constrain escalation.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Leadership transition in Israel and congressional pushback temper unilateral escalation, but direct talks remain absent.",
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
      "The US House passed a War Powers resolution, raising political hurdles against executive military escalation.",
      "Israel's government transition reduces near-term unilateral strike risks, keeping conflict localized to maritime choke points.",
      "Crude prices slid sharply as geopolitical risk unwound, yet Hormuz traffic remains suppressed by ~80%."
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
        "Continue: US CENTCOM forces actively enforce blockade screening and redirection in the Gulf of Oman.",
        "Change: Israel's incoming Eisenkot cabinet reduces immediate appetite for unilateral deep-strike escalation against Iran."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Strait transits remain approximately 80% below baseline with severe threat advisories active.",
        "Change: Iran's PGSA officially announced restrictions barring vessels visiting Israeli ports for 24 months starting 2027."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: WTI and Brent plunged 5%-6% to 4-month lows, pulling the price band down into the $75–85 domain.",
        "Continue: Regional producers sustain maritime shuttle transfers off Fujairah to safeguard export flows."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: US House passed a bipartisan resolution seeking to halt unauthorized military involvement in Iran.",
        "Change: New Israeli Prime Minister Eisenkot assumed office with signals favoring internal consolidation over foreign adventures."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Tension between US congressional war powers pushback and executive deterrence enforcement",
      "Iran's assertion of strait sovereignty versus international insistence on uninterrupted navigational freedom"
    ],
    military: [
      "US carrier-led naval screening vs Iranian asymmetric mine and drone friction",
      "Commercial tanker shipping demand vs high war-risk insurance premiums and security shortfalls"
    ]
  },
  scoreTrend: [
    {
      date: "12-07",
      score: 70
    },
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
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 68,
  events: [
    {
      id: "EVT-AUTO-01",
      title: "US naval blockade enforcement and tactical maritime harassment near the strait remain active",
      description: "US naval blockade enforcement and tactical maritime harassment near the strait remain active.",
      verification: "single",
      timestamp: "2026-12-11 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-AUTO-02",
      title: "Commercial transits remain depressed by roughly 80% below pre-war levels alongside expanded Ira…",
      description: "Commercial transits remain depressed by roughly 80% below pre-war levels alongside expanded Iranian threats.",
      verification: "single",
      timestamp: "2026-12-11 (same-day reporting)",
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
    node406: "12月11日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.279 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（↓2）：美众议院通过限战决议且以新内阁就职，油价大跌超5%，地缘溢价下行带动综合风险分微降。",
    bannerWarning: "→ 维持能源与风险资产对冲配置，逢地缘溢价脉冲减持大宗高溢价头寸并偏向防御风格。",
    deescalationIntent: "美国国会反战决议与行政当局强硬遏制战略之间的宪政与执行张力",
    structuralRisk: "商业通航量较战前依然受挫约80%，伊朗海峡管理机构进一步加码禁航规则。",
    contradictionNote: "美国国会反战决议与行政当局强硬遏制战略之间的宪政与执行张力；美军前沿巡航封锁与伊朗水雷、快艇不对称打击能力的持续消耗",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第286天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 11 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.279 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (↓2): US House votes to restrict war powers and Israeli cabinet transitions, driving crude down over 5% and easing composite risk.",
    bannerWarning: "→ Maintain defensive hedging on energy and risk assets, tactically trimming high-risk premium commodity exposure on de-…",
    deescalationIntent: "Tension between US congressional war powers pushback and executive deterrence e…",
    structuralRisk: "Commercial transits remain depressed by roughly 80% below pre-war levels alongside expanded Iranian…",
    contradictionNote: "Tension between US congressional war powers pushback and executive deterrence enforcement; US carrier-led naval screening vs Iranian asymmetric mine and drone …",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 286",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
