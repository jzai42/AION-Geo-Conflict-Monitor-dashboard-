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
  date: "2026-12-24",
  version: "v2.293",
  riskScore: 66,
  change: "none",
  keyChange: "美方暂缓针对伊朗的即时军事报复打击，缓解极端升级恐慌；霍尔木兹海峡受限与封锁对峙延续，原油价格维持窄幅整固；综合风险分落盘 66（较昨日 持平（+0））",
  investmentSignal: "→ 维持大宗商品与能源多头部位并增加波动率对冲，防御性配置高评级现金等价物与黄金。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D299",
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
      description: "美军暂缓直接新空袭但双方区域导弹与防空部队高度戒备，互射风险未解。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "海峡通航依然受限，主要船运依赖阿曼湾外海驳运，直航流量低于常态50%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI运行于$80.24–$81.43区间（2档），Brent处于$87.41–$88.51区间（3档），综合评估处于2.5档。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军航母打击群与前沿部队持续执行海上封锁与防空掩护，未扩大地面行动。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美方释放暂缓升级信号，但缺乏实质双边和谈框架，局势维持脆弱均势。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-1",
      title: "美方暂缓对伊朗本土新一轮军事报复",
      description: "美国总统表态暂无即刻扩大军事打击计划，令假期前急性战争升级恐慌降温，但海上对伊封锁机制未解除。",
      verification: "confirmed",
      timestamp: "2026-12-24T08:00:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-2",
      title: "霍尔木兹海峡商业直航仍维持低位依赖STS外海转运",
      description: "各国际航运公司依然规避直接穿行，持续采用阿曼湾及富查伊拉外海船对船穿梭驳运维持有限出口。",
      verification: "confirmed",
      timestamp: "2026-12-24T10:30:00Z",
      significance: ""
    },
    {
      id: "ev-3",
      title: "EIA原油库存小幅反弹与假期效应促油价窄幅整理",
      description: "EIA公布美国商业原油库存周增82.8万桶，配合美方暂缓行动表态，国际油价假期前两日连续小幅回吐溢价。",
      verification: "confirmed",
      timestamp: "2026-12-24T14:00:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军战备封锁维持，伊朗强化航道管辖威慑。",
      "商业航运绕道成本沉淀，外海驳运成为事实替代通道。",
      "双方无意迅速全面扩战，亦无意实质政治让步。"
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
        "延续：美军中央司令部保持海空戒备，未发起新一轮针对伊朗境内的空袭。",
        "延续：伊朗伊斯兰革命卫队海军维持导弹阵地战备与无人机巡逻。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：伊朗军方对非报备船舶保持阻截威慑，常规商船通行量维持在常态50%以下。",
        "延续：主流承运商全面依赖阿曼湾船对船（STS）驳运网络。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：受美方暂缓打击及EIA原油库存小幅反弹影响，Brent与WTI出现节前技术性承压整固。",
        "延续：原油现货与近月合约对海峡断航风险仍保持明显地缘溢价。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：华盛顿释出暂缓直接动武表态以稳定市场预期，但对伊制裁威慑立场未变。",
        "延续：德黑兰重申美军解除封锁前绝不单方面放开霍尔木兹海峡通道。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "华盛顿要求完全保障海峡自由通航并遏制伊朗核进程，但避免深陷全面陆地消耗战。",
      "德黑兰坚持解除海上封锁与全面制裁作为恢复海峡常态通行的前置条件。"
    ],
    military: [
      "美军海空绝对火力优势面对波斯湾不对称水雷、反舰导弹及无人机饱和威胁的护航边界。",
      "伊朗区域反介入能力足以扼住狭窄航道，但难以承受本土关键军事能源基础设施被持续轰炸。"
    ]
  },
  scoreTrend: [
    {
      date: "12-20",
      score: 66
    },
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
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-24",
  version: "v2.293",
  riskScore: 66,
  change: "none",
  keyChange: "U.S. pause on immediate military strikes against Iran eases near-term panic; ongoing Hormuz blockade maintains high baseline tension, keeping composite score unchanged at 66.",
  investmentSignal: "→ Maintain energy and commodity exposure with volatility hedges; defensively position into high-grade cash equivalents and gold.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D299",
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
      description: "U.S. forces hold off on immediate strikes, but active cross-theater air and missile defenses remain on high alert.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Strait passage remains severely constrained under IRGC permits; commercial direct traffic is down by over 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI trades within $80.24–$81.43 (Band 2) while Brent trades within $87.41–$88.51 (Band 3), evaluated jointly at 2.5.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "U.S. naval strike groups sustain maritime blockade enforcement and escort capabilities without broader ground commitment.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Verbal signals to pause strikes ease acute tail risks, but formal negotiations remain absent.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-1",
      title: "U.S. Pauses Immediate Military Strikes Against Iran",
      description: "The U.S. leadership declared no imminent plan for new strikes against Iran, curbing immediate escalation fears before the holiday break.",
      verification: "confirmed",
      timestamp: "2026-12-24T08:00:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-2",
      title: "Hormuz Direct Shipping Stalled Under Ship-to-Ship Workaround",
      description: "Tankers continue to avoid unsanctioned direct strait passage, using shuttle vessels and offshore transfers off Oman to sustain crude flows.",
      verification: "confirmed",
      timestamp: "2026-12-24T10:30:00Z",
      significance: ""
    },
    {
      id: "ev-3",
      title: "Crude Benchmarks Pull Back on EIA Stock Build and Holiday Thinning",
      description: "WTI and Brent ease slightly following a surprise U.S. commercial inventory increase of 828k barrels alongside strike pause reports.",
      verification: "confirmed",
      timestamp: "2026-12-24T14:00:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "U.S. maritime blockade and sanctions enforcement remain intact.",
      "Iran preserves coercive regulatory leverage over the strait.",
      "Both parties avoid decisive land operations while refusing political concessions."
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
        "Continue: U.S. Central Command keeps air and naval wings on alert without initiating new strikes.",
        "Continue: IRGC navy maintains coastal battery readiness and periodic UAV surveillance."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Commercial direct transits remain depressed below 50% under Iranian maritime permit demands.",
        "Continue: Regional producers rely extensively on ship-to-ship transfer networks in the Gulf of Oman."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Oil prices show mild pre-holiday consolidation after a U.S. inventory build and strike pause comments.",
        "Continue: Geopolitical risk premium remains entrenched across near-term crude futures contracts."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Washington public statements rule out immediate strikes, easing extreme escalation fears.",
        "Continue: Tehran insists transit normalization is contingent upon lifting the naval blockade."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands open international transit while refusing to embroil regional forces in prolonged war.",
      "Tehran ties maritime free passage to immediate relief from economic blockade and naval interdiction."
    ],
    military: [
      "U.S. standoff precision dominance versus Iranian littoral asymmetric mine and missile swarms in narrow choke points.",
      "Iran can disrupt global shipping lanes but faces critical domestic vulnerability if infrastructure strikes resume."
    ]
  },
  scoreTrend: [
    {
      date: "12-20",
      score: 66
    },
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
      score: 66,
      active: true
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
    node406: "12月24日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.293 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：美方暂缓针对伊朗的即时军事报复打击，缓解极端升级恐慌；霍尔木兹海峡受限与封锁对峙延续，原油价格维持窄幅整固；综合风险分落盘 66（较昨日 持平（+0））",
    bannerWarning: "→ 维持大宗商品与能源多头部位并增加波动率对冲，防御性配置高评级现金等价物与黄金。",
    deescalationIntent: "华盛顿要求完全保障海峡自由通航并遏制伊朗核进程，但避免深陷全面陆地消耗战。",
    structuralRisk: "海峡通航依然受限，主要船运依赖阿曼湾外海驳运，直航流量低于常态50%。",
    contradictionNote: "华盛顿要求完全保障海峡自由通航并遏制伊朗核进程，但避免深陷全面陆地消耗战。；美军海空绝对火力优势面对波斯湾不对称水雷、反舰导弹及无人机饱和威胁的护航边界。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第299天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 24 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.293 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): U.S. pause on immediate military strikes against Iran eases near-term panic; ongoing Hormuz blockade maintains high baseline tension, keepi…",
    bannerWarning: "→ Maintain energy and commodity exposure with volatility hedges; defensively position into high-grade cash equivalents …",
    deescalationIntent: "Washington demands open international transit while refusing to embroil regiona…",
    structuralRisk: "Strait passage remains severely constrained under IRGC permits; commercial direct traffic is down b…",
    contradictionNote: "Washington demands open international transit while refusing to embroil regional forces in prolonged war.; U.S. standoff precision dominance versus Iranian lit…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 299",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
