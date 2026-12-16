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
  date: "2026-12-16",
  version: "v2.285",
  riskScore: 64,
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D291",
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
      value: "WTI $75.81–$78.67 · Brent $81.68–$84.98",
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
      description: "美驻海湾多国外交机构接连发布导弹与无人机袭击紧急警报，战线活跃度与戒备处于高位。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "伊朗革命卫队宣布对霍尔木兹实施“智能监控新阶段”，海峡通航持续遭受严重阻碍。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "原油基准日内反弹超2%，但整体主体仍落在$75–85温和可控带。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接维持对伊朗港口的海上封锁，联合地区盟友提供防空及情报支持。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "伊朗国安会正式发出反击封锁指令，巴基斯坦穿梭调停未获实质突破，谈判处于停滞状态。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "结构性紧张",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "伊朗最高安全决策层指令军方执行打破海上封锁任务，威胁打击美方封锁舰艇。",
      "革命卫队宣布霍尔木兹智能管制新规，与美军护航体系形成直接对冲。",
      "各方未跨过全面大战红线，但海运与能源咽喉博弈已进入消耗常态化。"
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
        "延续：美军及盟友在海湾关键空域维持防空拦截巡航。",
        "变化：美驻沙特与科威特使馆同步发布针对无人机及导弹袭击的紧急避险预警。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：商业船只绕道非洲常态化，战争险与安保溢价居高不下。",
        "变化：伊朗革命卫队宣布进入“智能监控与管控新阶段”，并通报多艘油轮爆炸起火。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：全球原油供需整体平稳，价格中枢处于$75–85温和带。",
        "变化：EIA公布原油超预期去库210万桶叠加航运扰动，盘中主力合约反弹逾2%。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美伊官方拒绝对话，第三方调停机制效能有限。",
        "变化：伊朗国安会下达打破封锁指令，美总统在G20为当前对伊遏制政策辩护。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方坚持以海空封锁压迫伊朗做出战略让步，而德黑兰将突围封锁视作不可退让的生存底线。"
    ],
    military: [
      "美军前沿巡航封锁与伊朗反舰导弹/无人机非对称袭扰之间的距离红线极易发生误判擦枪走火。"
    ]
  },
  scoreTrend: [
    {
      date: "12-11",
      score: 66
    },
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
      score: 64,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "伊朗国安会向武装部队下达打破美军封锁指令",
      description: "伊朗最高国家安全委员会秘书雷扎伊宣布已向军方下达突围封锁的指令，警告若美军战舰靠近特定水域将实施反制打击。",
      verification: "confirmed",
      timestamp: "2026-12-16 06:46 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "伊朗革命卫队宣布对霍尔木兹海峡实施管控新规",
      description: "革命卫队海军发布声明称4艘油轮因触雷及过驳起火，并宣布海峡进入智能监控与强制管理新阶段，路透社报道美方坚称航道无雷。",
      verification: "confirmed",
      timestamp: "2026-12-16 10:22 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "美国驻科威特与沙特使馆因袭击威胁发布高级预警",
      description: "美外交使团警告伊朗及其代理人可能对区域美方设施及民航展开无人机或导弹报复，下令限制政府人员差旅。",
      verification: "confirmed",
      timestamp: "2026-12-16 12:00 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "EIA原油库存意外减少叠加海湾袭船事件推动油价反弹",
      description: "美国原油库存单周去库210万桶，叠加海湾遇袭事件影响，WTI收于$77.70，Brent升至$84.71，日内涨幅超2%。",
      verification: "confirmed",
      timestamp: "2026-12-16 16:12 UTC",
      significance: ""
    }
  ],
  investmentSignal: "→ 维持原油宏观区间对冲策略并增持防御性高流动性资产，规避海湾航运与高敞口周期资产。",
  keyChange: "伊朗将打破封锁提升至作战指令级别并在海峡推行单边管控，双方博弈在海空封锁线进一步固化。",
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-16",
  version: "v2.285",
  riskScore: 64,
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D291",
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
      value: "WTI $75.81–$78.67 · Brent $81.68–$84.98",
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
      description: "U.S. missions issue security alerts over drone and missile threats as air defense and proxy friction remain intense.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "IRGC declares a new phase of traffic management amid multiple tanker fire reports, keeping commercial flow severely choked.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Crude rebounds by over 2% intraday following stock draws, remaining comfortably within the $75–85 moderate band.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The U.S. continues direct naval blockade enforcement while coordinating regional defense and intelligence frameworks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Iran's top security body issues orders to break the blockade, leaving Pakistan-mediated diplomatic tracks stalled.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Structural Tension",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Iranian high-level security apparatus directs armed forces to challenge the U.S. naval blockade.",
      "IRGC unilaterally establishes a new intelligence monitoring regimen in the Strait of Hormuz.",
      "The conflict stays below full-scale land warfare but hardens into an enduring attrition crisis at sea."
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
        "Continue: Air defense integration across regional U.S. assets maintains constant interception readiness.",
        "Change: U.S. embassies in Kuwait and Saudi Arabia issue high-level alerts on missile and drone threats."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Tanker routing via the Cape of Good Hope remains predominant with elevated war risk premiums.",
        "Change: IRGC announces an intelligent traffic control phase and reports multiple tanker mine/explosion incidents."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Global physical balance keeps benchmark crude within the $75–85 moderate consolidation zone.",
        "Change: Unexpected 2.1m barrel EIA inventory draw combined with Gulf maritime incidents triggers a 2% intraday price rise."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Direct diplomatic channels remain non-functional with reliance on regional intermediaries.",
        "Change: Tehran publicly mandates military counter-blockade measures while Washington defends the pressure strategy at G20."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands strategic concessions via maritime economic blockade, whereas Tehran considers lifting the siege an existential prerequisite."
    ],
    military: [
      "Close proximity between U.S. interdiction warships and Iranian asymmetric naval/missile units carries persistent miscalculation risks."
    ]
  },
  scoreTrend: [
    {
      date: "12-11",
      score: 66
    },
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
      score: 64,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Iran SNSC Issues Directive to Armed Forces to Break U.S. Blockade",
      description: "Secretary Mohsen Rezaei announced operational instructions to challenge the U.S. naval siege and warned of preemptive strikes if U.S. ships cross certain thresholds.",
      verification: "confirmed",
      timestamp: "2026-12-16 06:46 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "IRGC Declares New Phase of Traffic Control in Hormuz",
      description: "IRGC Navy reported explosions on four tankers and declared intelligent traffic oversight; U.S. officials maintain primary navigation channels remain cleared.",
      verification: "confirmed",
      timestamp: "2026-12-16 10:22 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "U.S. Missions in Saudi Arabia and Kuwait Issue Regional Security Alerts",
      description: "Diplomatic alerts warn of heightened threats from Iranian-backed drone and missile strikes targeting critical infrastructure, restricting personnel movement.",
      verification: "confirmed",
      timestamp: "2026-12-16 12:00 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "EIA Crude Stock Draw and Gulf Incidents Drive Intraday Oil Bounce",
      description: "A surprise 2.1m barrel U.S. crude inventory draw paired with Gulf tanker attacks lifted WTI to $77.70 and Brent to $84.71, up over 2%.",
      verification: "confirmed",
      timestamp: "2026-12-16 16:12 UTC",
      significance: ""
    }
  ],
  investmentSignal: "→ Maintain crude macro range hedging and overweight defensive high-liquidity assets while reducing exposure to Gulf shipping and cyclical equities.",
  keyChange: "Tehran elevated its anti-blockade policy to an operational military mandate as confrontation solidifies along naval interdiction lines.",
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月16日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.285 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（持平）：伊朗将打破封锁提升至作战指令级别并在海峡推行单边管控，双方博弈在海空封锁线进一步固化。",
    bannerWarning: "→ 维持原油宏观区间对冲策略并增持防御性高流动性资产，规避海湾航运与高敞口周期资产。",
    deescalationIntent: "美方坚持以海空封锁压迫伊朗做出战略让步，而德黑兰将突围封锁视作不可退让的生存底线。",
    structuralRisk: "伊朗革命卫队宣布对霍尔木兹实施“智能监控新阶段”，海峡通航持续遭受严重阻碍。",
    contradictionNote: "美方坚持以海空封锁压迫伊朗做出战略让步，而德黑兰将突围封锁视作不可退让的生存底线。；美军前沿巡航封锁与伊朗反舰导弹/无人机非对称袭扰之间的距离红线极易发生误判擦枪走火。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第291天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 16 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.285 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (Flat): Tehran elevated its anti-blockade policy to an operational military mandate as confrontation solidifies along naval interdiction lines.",
    bannerWarning: "→ Maintain crude macro range hedging and overweight defensive high-liquidity assets while reducing exposure to Gulf shi…",
    deescalationIntent: "Washington demands strategic concessions via maritime economic blockade, wherea…",
    structuralRisk: "IRGC declares a new phase of traffic management amid multiple tanker fire reports, keeping commerci…",
    contradictionNote: "Washington demands strategic concessions via maritime economic blockade, whereas Tehran considers lifting the siege an existential prerequisite.; Close proximi…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 291",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
