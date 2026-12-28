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
  date: "2026-12-28",
  version: "v2.297",
  riskScore: 62,
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D303",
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
      value: "WTI $79.35–$82.18 · Brent $87.14–$89.40",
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
  keyChange: "美方直接接触提议遭伊方回绝，海上封锁与水雷对抗胶着",
  investmentSignal: "→ 维持大宗商品与能源波动率对冲部位，在地缘谈判未现实质突破前保持防守型资产配置。",
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "美军海上封锁与伊朗革命卫队战备对峙持续，零星冲突与戒备未实质降级。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "海峡通行维持受限状态，近期水雷险情加剧航行阻力与保费溢价。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI运行于$79–$82区间，布伦特运行于$87–$89区间，地缘溢价保持粘性。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军航母编队与多国护航力量持续部署，情报与联合防御常态化。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美方递交直接谈判信件但伊方设定先决条件拒绝接触，外交转机脆弱。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美方高层致信提议直接谈判 伊方回应称未解除封锁前拒绝接触",
      description: "美国副总统万斯与财政部长贝森特致信提议就区域局势展开直接谈判；伊朗外交部发言人巴加埃公开指责美方泄密并施压，重申在美方撤销封锁前德黑兰不接受无让步接触。",
      verification: "confirmed",
      timestamp: "2026-12-28T09:30:00Z",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "霍尔木兹海峡周边多艘油轮触雷受损 航运风险警报再升级",
      description: "国际海事组织与英国海上贸易行动办公室确认海峡外围数艘油轮遭遇水雷破坏，航运保险机构上调区域战争险费率，过境通行安全审查进一步收紧。",
      verification: "confirmed",
      timestamp: "2026-12-28T06:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "国际原油期货拉锯震荡 WTI企稳于80美元关口附近",
      description: "纽约商业交易所WTI日内运行于$79.35–$82.18/桶，伦敦布伦特运行于$87.14–$89.40/桶，外交破局受挫支撑了原油地缘溢价的粘性。",
      verification: "confirmed",
      timestamp: "2026-12-28T14:00:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "结构性紧张",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美伊高层外交试探陷入死胡同，缺乏可执行的互信机制",
      "霍尔木兹海峡及邻近水域水雷威胁与通航管制常态化",
      "能源市场在供需过剩预期与地缘阻断风险之间维持弱平衡"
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
        "延续：美军维持中东海空封锁部署，海空侦巡频次保持高位。",
        "延续：伊朗革命卫队沿海导弹发射连与无人机基地维持高度战备。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：阿曼湾及海峡邻近海域接连报告多艘商船触雷受损，通行保费再度上浮。",
        "延续：商业海运通行需绕行或经受护航与严格审查，整体运力持续受限。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：WTI与布伦特分别在80美元和88美元关口附近收敛整理。",
        "变化：美伊外交谈判未果打消盘中回撤预期，地缘风险溢价低位支撑较强。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗外交部明确回应美方直接谈判信函，要求美方先撤除封锁方可展开接触。",
        "延续：双方核心诉求落差巨大，短期内难以形成突破性政治和解。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊方无条件坐上谈判桌并遏制核活动",
      "伊方要求美方停止海上封锁并提供切实制裁解除方案"
    ],
    military: [
      "美军海空航母编队对伊外贸实施严密查扣与常态化封锁",
      "伊方利用水雷网络与不对称反舰威慑阻遏海峡通航与美方行动"
    ]
  },
  scoreTrend: [
    {
      date: "12-24",
      score: 66
    },
    {
      date: "12-25",
      score: 66
    },
    {
      date: "12-26",
      score: 66
    },
    {
      date: "12-27",
      score: 62
    },
    {
      date: "12-28",
      score: 62,
      active: true
    }
  ],
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-28",
  version: "v2.297",
  riskScore: 62,
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D303",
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
      value: "WTI $79.35–$82.18 · Brent $87.14–$89.40",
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
  keyChange: "Tehran rebuffs US direct talks proposal without blockade relief; standoff at sea and mine threats persist",
  investmentSignal: "→ Maintain volatility hedges across energy and commodities, keeping defensive positioning until tangible diplomatic breakthroughs emerge.",
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "US naval blockade and IRGC coastal deployments remain locked in an active military standoff.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Passage remains restricted with transit flow depressed to 50–90% of peacetime baselines under mine threats.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI trades in the $79–$82 range while Brent trades in $87–$89, sustaining a moderate geopolitical premium.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US carrier groups enforce the maritime cordon while regional partners share intelligence and radar coverage.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Direct negotiation letters delivered by Washington were rejected by Tehran pending blockade removal.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US Officials Propose Direct Talks, Tehran Demands End to Naval Blockade",
      description: "US Vice President Vance and Treasury Secretary Bessent delivered a proposal for direct negotiations; Iranian Foreign Ministry spokesman Baghaei criticized the leak as pressure tactics and rejected talks prior to naval blockade termination.",
      verification: "confirmed",
      timestamp: "2026-12-28T09:30:00Z",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "Multiple Tankers Report Mine Strikes Near Hormuz; Shipping Alerts Intensify",
      description: "IMO and UKMTO confirmed mine damage incidents involving commercial tankers near the Strait of Hormuz, prompting marine underwriters to widen high-risk surcharge zones.",
      verification: "confirmed",
      timestamp: "2026-12-28T06:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude Oil Consolidates as Diplomatic Breakthrough Expectations Dissipate",
      description: "WTI traded in the $79.35–$82.18/bbl band while Brent traded in the $87.14–$89.40/bbl corridor, with failed diplomatic de-escalation rumors preventing risk premium contraction.",
      verification: "confirmed",
      timestamp: "2026-12-28T14:00:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Structural Tension",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US direct talks initiative stalls as Tehran demands an immediate end to the naval blockade",
      "Hormuz transit remains constrained under persistent naval mine threats and convoy restrictions",
      "Oil prices fluctuate within tight bands as surplus fundamentals counter lingering geopolitical premiums"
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
        "Continue: US carrier forces maintain forward maritime interdiction corridors across regional approaches.",
        "Continue: IRGC coastal missile regiments and unmanned aviation units remain stationed on high alert."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Naval mine detonation reports off the Gulf of Oman further drove up commercial marine insurance premiums.",
        "Continue: Commercial traffic remains heavily restricted and constrained to vetted escort transit corridors."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: WTI and Brent benchmark prices consolidate near the $80 and $88 technical thresholds.",
        "Change: Faded prospects of immediate diplomatic de-escalation prevented risk premia from eroding further."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Tehran officially conditioned any diplomatic engagement on the complete cessation of US maritime blockades.",
        "Continue: Both administrations maintain fundamentally irreconcilable opening negotiation baselines."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands direct talks without upfront relief while insisting on nuclear containment",
      "Tehran refuses engagement without immediate lifting of maritime blockades and sanctions"
    ],
    military: [
      "US carrier-led interdiction operations enforce commercial and military isolation",
      "Iranian asymmetric mine laying and anti-ship missile readiness threaten Gulf energy exits"
    ]
  },
  scoreTrend: [
    {
      date: "12-24",
      score: 66
    },
    {
      date: "12-25",
      score: 66
    },
    {
      date: "12-26",
      score: 66
    },
    {
      date: "12-27",
      score: 62
    },
    {
      date: "12-28",
      score: 62,
      active: true
    }
  ],
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月28日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.297 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 62（持平）：美方直接接触提议遭伊方回绝，海上封锁与水雷对抗胶着",
    bannerWarning: "→ 维持大宗商品与能源波动率对冲部位，在地缘谈判未现实质突破前保持防守型资产配置。",
    deescalationIntent: "美方要求伊方无条件坐上谈判桌并遏制核活动",
    structuralRisk: "海峡通行维持受限状态，近期水雷险情加剧航行阻力与保费溢价。",
    contradictionNote: "美方要求伊方无条件坐上谈判桌并遏制核活动；美军海空航母编队对伊外贸实施严密查扣与常态化封锁",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第303天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 28 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.297 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 62 (Flat): Tehran rebuffs US direct talks proposal without blockade relief; standoff at sea and mine threats persist",
    bannerWarning: "→ Maintain volatility hedges across energy and commodities, keeping defensive positioning until tangible diplomatic bre…",
    deescalationIntent: "Washington demands direct talks without upfront relief while insisting on nucle…",
    structuralRisk: "Passage remains restricted with transit flow depressed to 50–90% of peacetime baselines under mine …",
    contradictionNote: "Washington demands direct talks without upfront relief while insisting on nuclear containment; US carrier-led interdiction operations enforce commercial and mi…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 303",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
