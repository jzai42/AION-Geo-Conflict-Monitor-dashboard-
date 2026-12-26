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
  date: "2026-12-26",
  version: "v2.295",
  riskScore: 66,
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D301",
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
      description: "直接交火与多线代理冲突并存，红海与海湾外围军事打击仍频繁发生。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "霍尔木兹海峡通行受严重限制，水雷与巡逻艇威胁导致商业航运高成本维持。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "国际基准油价维持中高位整固，海峡物流摩擦提供支撑，节假日需求未见极端剧烈突破。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "大国维持前沿巡航与情报防御部署，未展开大规模地面介入或盟军联合作战推进。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "谈判渠道存在但进展受阻，双方诉求差距显著，短期缓和空间受限。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-20261226-01",
      title: "也门拉斯伊萨港燃料运输船遭空袭",
      description: "也门红海拉斯伊萨港一艘准备卸载燃料货物的船只遭空袭受损，路透社与军方消息人士证实交火，地区航运风险持续高企。",
      verification: "confirmed",
      timestamp: "2026-12-25T18:26:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261226-02",
      title: "伊朗革命卫队威胁瘫痪中东能源产出",
      description: "伊朗伊斯兰革命卫队发布公开声明警告，若美军重启针对伊朗本土空袭，将封锁波斯湾能源出口，使区域原油产能陷入停顿。",
      verification: "confirmed",
      timestamp: "2026-12-26T06:27:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261226-03",
      title: "伊拉克民兵武装在巴格达以南爆发交火",
      description: "伊拉克政府军在朱尔夫塞赫尔推进安全控制过程中遭遇亲伊民兵交火，路透社报道空袭与交火导致至少5人身亡。",
      verification: "partial",
      timestamp: "2026-12-24T19:12:00Z",
      significance: ""
    },
    {
      id: "ev-20261226-04",
      title: "WTI与Brent原油假日期间小幅震荡整固",
      description: "WTI运行于$80.24–$81.43区间，Brent运行于$87.41–$88.51区间，市场权衡美方未有即时行动表态与长期海峡通行瓶颈。",
      verification: "confirmed",
      timestamp: "2026-12-26T14:00:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "伊朗维持霍尔木兹海峡准封锁管制与不对称反舰威慑，商业通行受阻。",
      "红海与伊拉克境内代理交火延续，局部袭船与防空交锋频现。",
      "主要大国暂未发动决定性地面或大规模空袭行动，保持威慑平衡。"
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
        "延续：红海及也门港口外围无人机与防空交火频发，拉斯伊萨港口船舶遇袭。",
        "延续：伊拉克境内安全部队对民兵据点进行清理，外围摩擦偶发。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡通行继续实施严格审查与限制，商船通行量维持不足五成。",
        "延续：国际商业航运保费处于高位，大型班轮公司维持大范围绕航好望角。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美原油及布伦特原油维持80-88美元区间整固，假日交易流动性相对清淡。",
        "延续：波斯湾物理外运瓶颈支撑即期原油溢价，未发生全面供应链断裂。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗革命卫队发布高调声明警告瘫痪中东能源产销，对冲外部军事威慑。",
        "延续：美方表态未计划即刻采取新军事攻势，双方外交渠道实质进展有限。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "伊朗追求彻底打破外部封锁与安全保证，与美方坚持限制其地区代理网络存在根本分歧。"
    ],
    military: [
      "海湾水域非对称袭扰与水雷阵地控制，同美方护航联军保障航行自由能力持续对峙。"
    ]
  },
  scoreTrend: [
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
      score: 66
    },
    {
      date: "12-26",
      score: 66,
      active: true
    }
  ],
  keyChange: "美伊在海峡封锁与能源言论层面对峙加剧，但实际军事部署未见超预期质变，风险分维持高位黏滞。",
  investmentSignal: "→ 维持能源防守仓位与大宗商品对冲敞口，暂不增持高风险资产。",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-26",
  version: "v2.295",
  riskScore: 66,
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D301",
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
      description: "Direct skirmishes and proxy engagements persist across multiple axes in the Red Sea and Gulf region.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Commercial navigation across the Strait of Hormuz remains severely restricted with elevated maritime risks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Oil benchmarks remain anchored in upper-middle consolidation bands supported by ongoing transit bottlenecks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Major powers maintain active naval deployment and intelligence support without committing large-scale ground forces.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Diplomatic communication channels are open but tangible progress towards de-escalation remains stalled.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-20261226-01",
      title: "Vessel struck at Yemen's Ras Isa port during fuel offloading",
      description: "An air attack struck a vessel offloading fuel cargo at Yemen's Ras Isa port, as military sources and Reuters confirmed continued clashes along the Red Sea coast.",
      verification: "confirmed",
      timestamp: "2026-12-25T18:26:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261226-02",
      title: "IRGC threatens to halt regional energy production if strikes resume",
      description: "Iran's Revolutionary Guard warned in a Christmas statement that any renewed US strikes on Iranian soil would shut down regional oil and gas output for years.",
      verification: "confirmed",
      timestamp: "2026-12-26T06:27:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261226-03",
      title: "Fatal clashes reported between Iraqi forces and militia south of Baghdad",
      description: "Iraqi security forces engaged in disarmament efforts south of Baghdad in Jurf al-Sakhar, resulting in reported airstrikes and at least five casualties.",
      verification: "partial",
      timestamp: "2026-12-24T19:12:00Z",
      significance: ""
    },
    {
      id: "ev-20261226-04",
      title: "Crude benchmarks consolidate within ranges over holiday period",
      description: "WTI traded between $80.24 and $81.43 while Brent fluctuated between $87.41 and $88.51 amid low holiday volume and mixed geopolitical risk factors.",
      verification: "confirmed",
      timestamp: "2026-12-26T14:00:00Z",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Iran enforces a de facto transit permit regime and maritime threat posture in Hormuz.",
      "Peripheral exchanges and maritime strikes continue along the Red Sea and Iraqi sectors.",
      "Major global powers deter a general war while maintaining elevated naval preparedness."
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
        "Continue: Drone skirmishes and aerial intercepts continue near Red Sea ports, including the Ras Isa cargo strike.",
        "Continue: Security operations against militia strongholds in central Iraq experience localized clashes."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Commercial vessel traffic through Hormuz remains severely depressed below 50% of peacetime capacity.",
        "Continue: Leading international container lines continue diverting around the Cape of Good Hope."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: WTI and Brent trade in range-bound channels between $80 and $88 on subdued holiday volumes.",
        "Continue: Regional choke point delays preserve spot physical crude premiums without systemic delivery collapses."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: IRGC leadership escalated rhetorical deterrence by threatening comprehensive shutdowns of Gulf energy exports.",
        "Continue: Washington reiterated no immediate intent to launch new offensives while diplomatic channels show limited progress."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Iran demands an unconditional lifting of economic blockades while the US insists on dismantling regional asymmetric threat vectors."
    ],
    military: [
      "Asymmetric naval denial tactics in littoral choke points directly collide with US-led freedom of navigation mandates."
    ]
  },
  scoreTrend: [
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
      score: 66
    },
    {
      date: "12-26",
      score: 66,
      active: true
    }
  ],
  keyChange: "Heightened rhetorical warnings over Gulf energy assets offset lack of tactical escalation, keeping composite risk sticky at 66.",
  investmentSignal: "→ Maintain defensive allocations in energy assets and hedge commodity risk while avoiding additional high-beta risk exposure.",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月26日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.295 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：美伊在海峡封锁与能源言论层面对峙加剧，但实际军事部署未见超预期质变，风险分维持高位黏滞。",
    bannerWarning: "→ 维持能源防守仓位与大宗商品对冲敞口，暂不增持高风险资产。",
    deescalationIntent: "伊朗追求彻底打破外部封锁与安全保证，与美方坚持限制其地区代理网络存在根本分歧。",
    structuralRisk: "霍尔木兹海峡通行受严重限制，水雷与巡逻艇威胁导致商业航运高成本维持。",
    contradictionNote: "伊朗追求彻底打破外部封锁与安全保证，与美方坚持限制其地区代理网络存在根本分歧。；海湾水域非对称袭扰与水雷阵地控制，同美方护航联军保障航行自由能力持续对峙。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第301天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 26 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.295 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): Heightened rhetorical warnings over Gulf energy assets offset lack of tactical escalation, keeping composite risk sticky at 66.",
    bannerWarning: "→ Maintain defensive allocations in energy assets and hedge commodity risk while avoiding additional high-beta risk exp…",
    deescalationIntent: "Iran demands an unconditional lifting of economic blockades while the US insist…",
    structuralRisk: "Commercial navigation across the Strait of Hormuz remains severely restricted with elevated maritim…",
    contradictionNote: "Iran demands an unconditional lifting of economic blockades while the US insists on dismantling regional asymmetric threat vectors.; Asymmetric naval denial ta…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 301",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
