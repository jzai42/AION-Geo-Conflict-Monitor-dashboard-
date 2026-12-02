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
  date: "2026-12-02",
  version: "v2.270",
  riskScore: 68,
  keyStats: [
    {
      label: "冲突天数",
      value: "D277",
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
      value: "WTI $86.03–$87.43 · Brent $91.75–$93.11",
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
      description: "美军与伊朗在霍尔木兹海峡爆发战术性交火，美军战机先发制人摧毁伊朗布雷无人艇。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "水雷威胁与封锁拦截并存，海峡通航处于受限与美军护航许可状态。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "原油基准价格维持在85–100美元区间，地缘溢价与现货供给预期交织振荡。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军双航母打击群常态化部署，直接执行战区巡逻与港口封锁拦截行动。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "双边官方无直接谈判渠道，区域第三方外交穿梭未能促成实质性降级框架。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军CENTCOM空袭摧毁伊朗布雷无人艇",
      description: "美国中央司令部发表声明并公开录像，证实美军军机在霍尔木兹海峡摧毁一艘正准备布设水雷的伊朗革命卫队无人艇。",
      verification: "confirmed",
      timestamp: "2026-11-30 18:30 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "伊朗军方称多艘商船偏离许可航线触雷",
      description: "伊朗革命卫队海军发布公报称两艘油轮在海峡南部触雷起火，警告商船不得依赖美军护航走未获通报航线。",
      verification: "partial",
      timestamp: "2026-12-01 14:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "美军通报对伊港口海上封锁执行进展",
      description: "美军中央司令部通报已累计迫使158艘违规商船改道，并迫停第6艘试图突破封锁的船只，执行效率保持稳定。",
      verification: "confirmed",
      timestamp: "2026-12-01 09:00 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "原油基准区间维持高位盘整震荡",
      description: "WTI在86–87美元、Brent在91–93美元区间窄幅运行，中东出口维系与海峡航运摩擦形成双向对冲。",
      verification: "confirmed",
      timestamp: "2026-12-02 06:00 UTC",
      significance: ""
    },
    {
      id: "EVT-05",
      title: "土耳其与海湾国家推进穿梭外交斡旋",
      description: "区域安全官员积极与华盛顿及德黑兰展开密集电话外交，防止海上交火向陆上关键能源基础设施蔓延。",
      verification: "confirmed",
      timestamp: "2026-12-01 20:00 UTC",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军精准猎杀伊朗布雷载具，压制海峡水雷战外溢",
      "伊朗采取非对称威胁与法律战反制美军港口封锁",
      "商业航运在护航体制下维持低速运转，油价维持震荡"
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
        "变化：美军军机在霍尔木兹海峡实施先发制人精确打击，击毁伊朗布雷无人艇。",
        "延续：美军双航母战斗群与伊朗导弹部队维持跨海峡高压戒备。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗宣称油轮触雷推升航运保费，部分中小型船东暂停夜间穿行。",
        "延续：美军维持主要国际航道排雷巡逻，海峡通行受限但未中断。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：原油地缘溢价与海湾主要产油国出货能力形成相互制约，油价盘整。",
        "延续：WTI与Brent主力价格带稳固运行于85–100美元区间。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗军方警告将反制美军封锁行动，美方继续强化涉伊航运制裁清单。",
        "延续：双方均未表现出无条件停火意愿，正式和谈窗口处于冻结状态。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求确立霍尔木兹无条件自由航行与全面遏制伊朗出口",
      "德黑兰坚持将航行安全许可与解除经济封锁深度捆绑"
    ],
    military: [
      "美军前沿巡航护航与先发制人排雷打击",
      "伊朗革命卫队依托无人艇与水雷网络展开非对称反封锁"
    ]
  },
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-02",
      score: 68,
      active: true
    }
  ],
  keyChange: "美军精准打击伊朗布雷无人艇遏制水雷战升级，油价与航运局势维持高位胶着",
  change: "none",
  investmentSignal: "→ 维持大宗与能源资产防御性对冲配置，防范霍尔木兹海峡封锁博弈外溢风险。",
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-02",
  version: "v2.270",
  riskScore: 68,
  keyStats: [
    {
      label: "Conflict Days",
      value: "D277",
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
      value: "WTI $86.03–$87.43 · Brent $91.75–$93.11",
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
      description: "Tactical skirmishes continue as US forces preemptively destroy an Iranian mine-laying drone vessel in the Strait of Hormuz.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Commercial navigation operates under US-escorted conditional transit while naval mine threats suppress transit volume to 50%–90%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Crude benchmarks hold steady within the $85–$100/bbl band amid offsetting forces of geopolitical risk and ongoing export flows.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US maintains direct military blockade enforcement and two-carrier presence in the Persian Gulf and Gulf of Oman.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Direct negotiation channels remain frozen as both capitals trade warnings; regional mediation lacks institutional breakthroughs.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US CENTCOM Airstrike Destroys Iranian Mine-Laying USV",
      description: "US Central Command confirmed a precision strike destroyed an IRGC unmanned surface vessel before it could lay naval mines in the Strait of Hormuz.",
      verification: "confirmed",
      timestamp: "2026-11-30 18:30 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "IRGC Claims Commercial Tankers Struck Mines",
      description: "Iran's Revolutionary Guards claimed two tankers hit mines off Musandam Peninsula after using unapproved transit corridors with US cover.",
      verification: "partial",
      timestamp: "2026-12-01 14:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "US Military Reports Blockade Enforcement Metrics",
      description: "CENTCOM reported interdicting a 6th vessel attempting to breach the Iranian blockade while over 158 merchant ships complied with rerouting orders.",
      verification: "confirmed",
      timestamp: "2026-12-01 09:00 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Crude Benchmarks Consolidate in High-$80s to Low-$90s",
      description: "WTI traded near $86–$87 while Brent settled near $92–$93, reflecting balanced tension between Gulf tanker risks and steady export logistics.",
      verification: "confirmed",
      timestamp: "2026-12-02 06:00 UTC",
      significance: ""
    },
    {
      id: "EVT-05",
      title: "Regional States Push Diplomatic Shuttle Talks",
      description: "Diplomats from Turkey, Pakistan, and Gulf states engaged in intense phone consultations with Washington and Tehran to prevent wider conflict.",
      verification: "confirmed",
      timestamp: "2026-12-01 20:00 UTC",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US forces preemptively neutralize Iranian mine-laying attempts",
      "Tehran leverages maritime harassment to counter US export blockade",
      "Commercial transit continues at reduced velocity under escort protocols"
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
        "Change: US military aircraft carried out a preemptive precision strike destroying an IRGC mine-laying drone.",
        "Continue: US carrier strike groups and Iranian coastal missile batteries remain on high alert."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Elevated mine risk narrative increases war-risk insurance premiums for unescorted vessels.",
        "Continue: Strait transit continues under partial restrictions with US mine clearance patrols active."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Crude prices trade sideways as geopolitical risk premium offsets ongoing regional exports.",
        "Continue: WTI and Brent remain firmly anchored within the $85–$100/bbl intermediate risk band."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Iranian officials warn of asymmetric retaliation against US assets as Washington broadens shipping sanctions.",
        "Continue: Both sides reject unconditional concessions, keeping formal peace talks suspended."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US insists on unhindered navigation and suppression of illicit Iranian oil revenue",
      "Iran demands lifting of maritime economic blockade as a prerequisite for chokepoint security"
    ],
    military: [
      "US carrier battle groups executing active mine neutralization and blockade patrols",
      "IRGC naval units conducting asymmetric mine laying and harassment operations"
    ]
  },
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-02",
      score: 68,
      active: true
    }
  ],
  keyChange: "US strike on Iranian mine-laying drone checks maritime escalation as crude and transit remain sticky",
  change: "none",
  investmentSignal: "→ Maintain defensive hedging in energy and commodity assets against spillovers from Hormuz blockade friction.",
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月2日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.270 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 68（持平）：美军精准打击伊朗布雷无人艇遏制水雷战升级，油价与航运局势维持高位胶着",
    bannerWarning: "→ 维持大宗与能源资产防御性对冲配置，防范霍尔木兹海峡封锁博弈外溢风险。",
    deescalationIntent: "美方要求确立霍尔木兹无条件自由航行与全面遏制伊朗出口",
    structuralRisk: "水雷威胁与封锁拦截并存，海峡通航处于受限与美军护航许可状态。",
    contradictionNote: "美方要求确立霍尔木兹无条件自由航行与全面遏制伊朗出口；美军前沿巡航护航与先发制人排雷打击",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第277天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 2 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.270 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 68 (Flat): US strike on Iranian mine-laying drone checks maritime escalation as crude and transit remain sticky",
    bannerWarning: "→ Maintain defensive hedging in energy and commodity assets against spillovers from Hormuz blockade friction.",
    deescalationIntent: "US insists on unhindered navigation and suppression of illicit Iranian oil reve…",
    structuralRisk: "Commercial navigation operates under US-escorted conditional transit while naval mine threats suppr…",
    contradictionNote: "US insists on unhindered navigation and suppression of illicit Iranian oil revenue; US carrier battle groups executing active mine neutralization and blockade …",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 277",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
