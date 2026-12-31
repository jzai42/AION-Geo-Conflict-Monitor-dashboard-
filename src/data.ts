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
  date: "2026-12-31",
  version: "v2.300",
  riskScore: 64,
  keyStats: [
    {
      label: "冲突天数",
      value: "D306",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "↑2",
      unit: "较上期",
      color: "#ff4136"
    },
    {
      label: "油价",
      value: "WTI $79.05–$81.18 · Brent $87.31–$89.13",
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
      description: "美军保持战备打击预案推演，伊朗军方表态进入全面应战状态，直接冲突烈度高企。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "海峡部分航道受限，商船按指定路线谨慎通行，通行流量处于常规水平的50%–90%。",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "价格区间主体落在$75–85及$85–100交界带，实时行情拉取失败，采用上一期存档区间。",
      status: "FAST",
      sourceVerification: "unverified"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军中央司令部保持航母打击群与前沿部署，对区域防务网络提供实时情报与威慑支撑。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3,
      weight: 0.2,
      description: "双方威慑立场强硬，阿曼等外交间接联络渠道虽存但缺乏实质妥协动力。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "高压对峙",
    targetLevel: "结构性紧张",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美伊决策层公开威慑言论升温，作战推演与防空警戒维持实战状态。",
      "霍尔木兹海峡受限通行与护航机制并存，海运保费维持高位。",
      "短期缺乏双边降级共识，局势延续结构性高压态势。"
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
        "延续：美军中央司令部战区维持严密防空与战机警戒巡逻。",
        "延续：伊朗伊斯兰革命卫队沿海导弹部队处于即时反击戒备。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡实施受限通行，油轮航线偏向防御性护航通道。",
        "延续：海事机构持续发布水雷漂移与未识别飞行器活动风险提示。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：实时行情接口异常，采用上一期存档区间进行防御性测算。",
        "延续：地缘风险溢价对基准油价形成托底支撑。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：白宫国安团队评估后续军事选项，强化威慑姿态。",
        "变化：伊朗外长阿拉格齐公开表态已做好全面战争准备。"
      ]
    }
  ],
  keyChange: "美方评估对伊打击方案与伊朗强硬表态强化地缘威慑，五维因子全面沿用前期基准保持高位黏滞；综合风险分落盘 64（较昨日 +2）；调整前模型分 62（staleDays≥4 与 OpenAI 副审逐维均值；sourceVerification clamp）",
  investmentSignal: "→ 维持大宗与能源资产防御性对冲配置，严控地缘脉冲风险敞口。",
  coreContradiction: {
    political: [
      "美方极限施压战略与伊朗政权生存底线的根本性战略互信缺失。",
      "区域各方在去升级谈判前提条件（制裁与封锁解除）上的不可调和分歧。"
    ],
    military: [
      "美军前沿巡航与伊朗近海反介入/区域拒止体系的擦枪走火风险。",
      "霍尔木兹海峡通行权控制与海上封锁对抗的战术冲突。"
    ]
  },
  scoreTrend: [
    {
      date: "12-27",
      score: 62
    },
    {
      date: "12-28",
      score: 62
    },
    {
      date: "12-29",
      score: 62
    },
    {
      date: "12-30",
      score: 62
    },
    {
      date: "12-31",
      score: 64,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美安全团队商讨对伊军事方案",
      description: "路透社与纽约时报报道，美高层在海湖庄园会晤评估对伊行动备选方案，五角大楼拟定多套应急打击预案。",
      verification: "confirmed",
      timestamp: "2026-12-31 11:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "伊朗外长称已做好战争准备",
      description: "伊朗外长阿拉格齐就美方军事选项公开表态，称伊朗军队已完全做好应对全面冲突的准备。",
      verification: "confirmed",
      timestamp: "2026-12-31 12:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "海峡周边水域维持水雷安全警告",
      description: "UKMTO及区域媒体报道，霍尔木兹海峡东侧海域通行风险高企，商船被要求保持高度防范。",
      verification: "partial",
      timestamp: "2026-12-31 08:45 UTC",
      significance: ""
    }
  ],
  change: "none",
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-31",
  version: "v2.300",
  riskScore: 64,
  keyStats: [
    {
      label: "Conflict Days",
      value: "D306",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "↑2",
      unit: "vs Prev",
      color: "#ff4136"
    },
    {
      label: "Oil",
      value: "WTI $79.05–$81.18 · Brent $87.31–$89.13",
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
      description: "US military evaluates strike contingencies while Iran declares readiness for all-out confrontation.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Strait navigation remains partially restricted with commercial traffic flowing at 50%-90% capacity under caution.",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Prices sit in the $75-85 to $85-100 bracket; real-time quote feeds failed, relying on unverified archived settlement range.",
      status: "FAST",
      sourceVerification: "unverified"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US Central Command maintains naval strike groups and forward air defense support across the Gulf.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3,
      weight: 0.2,
      description: "Public rhetoric remains uncompromising while indirect backchannels in Muscat yield no structural breakthrough.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "High-Pressure Standoff",
    targetLevel: "Structural Tension",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US strike option planning and Iranian high-readiness posture sustain intense standoff pressure.",
      "Hormuz commercial transit operates under defensive escorts and elevated risk premiums.",
      "Structural diplomatic deadlock prevents near-term de-escalation."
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
        "Continue: US Central Command maintains combat air patrols and fleet readiness.",
        "Continue: IRGC coastal missile and drone units remain on immediate response alert."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Hormuz navigation remains restricted along designated defensive corridors.",
        "Continue: Maritime authorities maintain warnings on sea mine hazards and uncrewed vessels."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Live data feed failure prompts unverified fallback to previous close range.",
        "Continue: Geopolitical risk premia underpin benchmark crude floor."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: White House national security team evaluates military contingencies on Iran.",
        "Change: Iranian Foreign Minister Araqchi affirms military readiness for confrontation."
      ]
    }
  ],
  keyChange: "US consideration of military options met by Iranian readiness rhetoric, anchoring composite score in sticky high-tension range; composite risk score prints at 64 (vs prior day +2); pre-adjustment model score 62 (staleDays≥4 与 OpenAI 副审逐维均值；sourceVerification clamp)",
  investmentSignal: "→ Maintain defensive hedging allocations in commodities and energy assets while monitoring headline escalation risks.",
  coreContradiction: {
    political: [
      "Fundamental absence of strategic trust between US maximum pressure goals and Iranian regime security imperatives.",
      "Irreconcilable positions over sequencing sanctions relief versus security concessions."
    ],
    military: [
      "Risk of miscalculation between forward US naval assets and Iranian A2/AD coastal systems.",
      "Dispute over navigation control and maritime blockade enforcement around the Strait of Hormuz."
    ]
  },
  scoreTrend: [
    {
      date: "12-27",
      score: 62
    },
    {
      date: "12-28",
      score: 62
    },
    {
      date: "12-29",
      score: 62
    },
    {
      date: "12-30",
      score: 62
    },
    {
      date: "12-31",
      score: 64,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US National Security Team Reviews Iran Strike Options",
      description: "Reuters and The New York Times report high-level deliberations on military response options regarding Iran.",
      verification: "confirmed",
      timestamp: "2026-12-31 11:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Iran Asserts Full Readiness for Warfare",
      description: "Iranian Foreign Minister Araqchi states Tehran is prepared for conflict following reports of US contingency planning.",
      verification: "confirmed",
      timestamp: "2026-12-31 12:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Maritime Warnings Sustained in Hormuz Waters",
      description: "UKMTO and maritime agencies issue warnings regarding mine risks and restricted shipping navigation.",
      verification: "partial",
      timestamp: "2026-12-31 08:45 UTC",
      significance: ""
    }
  ],
  change: "none",
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月31日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.300 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（↑2）：美方评估对伊打击方案与伊朗强硬表态强化地缘威慑，五维因子全面沿用前期基准保持高位黏滞；综合风险分落盘 64（较昨日 +2）；调整前模型分 62（staleDays≥4 与 OpenAI 副审逐维均值；sourceVerification clamp）",
    bannerWarning: "→ 维持大宗与能源资产防御性对冲配置，严控地缘脉冲风险敞口。",
    deescalationIntent: "美方极限施压战略与伊朗政权生存底线的根本性战略互信缺失。",
    structuralRisk: "海峡部分航道受限，商船按指定路线谨慎通行，通行流量处于常规水平的50%–90%。",
    contradictionNote: "美方极限施压战略与伊朗政权生存底线的根本性战略互信缺失。；美军前沿巡航与伊朗近海反介入/区域拒止体系的擦枪走火风险。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第306天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 31 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.300 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (↑2): US consideration of military options met by Iranian readiness rhetoric, anchoring composite score in sticky high-tension range; composite r…",
    bannerWarning: "→ Maintain defensive hedging allocations in commodities and energy assets while monitoring headline escalation risks.",
    deescalationIntent: "Fundamental absence of strategic trust between US maximum pressure goals and Ir…",
    structuralRisk: "Strait navigation remains partially restricted with commercial traffic flowing at 50%-90% capacity …",
    contradictionNote: "Fundamental absence of strategic trust between US maximum pressure goals and Iranian regime security imperatives.; Risk of miscalculation between forward US na…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 306",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
