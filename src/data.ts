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
  date: "2026-12-03",
  version: "v2.271",
  riskScore: 68,
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D278",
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
      value: "WTI $85.21–$87.54 · Brent $90.85–$93.02",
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
      description: "美军定点空袭伊朗沿海发射阵地，沙特拦截胡塞巡航导弹，区域交火维持高位烈度。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "海峡通航维持限制与指定路线通行，油轮触雷事件加剧未授权航道通航风险。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "基准油价主体运行于 $85–100 偏强区间，航运风险溢价与美国原油商业累库形成拉锯。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军一线部署直接执行护航与对地压制，多国海军参与外围拦截制裁。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "伊朗誓言打破海上封锁，美国持续实施经济扼杀，双边立场对立导致外交进展停滞。",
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
      "美军针对伊朗沿岸导弹阵地的空袭频次提升，遏制其封锁能力。",
      "海峡南部水雷袭船事件再起，非许可航线商业通航面临直接毁伤。",
      "大国原油商业累库抑制现货冲顶，但地缘溢价支撑油价居高不下。"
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
        "变化：美军增加对格什姆岛及海峡沿线伊朗雷达与巡航导弹发射阵地的防空压制打击。",
        "延续：也门胡塞武装对沙特重要设施的远程导弹袭扰仍在持续，遭区域防空系统拦截。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：海峡南部通报油轮触雷起火，伊朗革命卫队警告未获准航道面临极高风险。",
        "延续：海峡日通行船只数量受限于指定路线及护航编队，总体流量较正常水平严重缩减。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美国EIA商业原油库存周度增加330万桶，暂时缓解了海峡冲突引发的供给恐慌。",
        "延续：WTI和Brent处于85至100美元区间震荡，市场持续消化高额战险保费成本。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗议长公开强调具备打破美军海上封锁方案，暗示将反制升级。",
        "延续：美方坚称极限施压正削弱伊朗经济基础，双方缺乏重启正式外交和谈意愿。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "伊朗要求解除封锁与停止空袭以作为和谈前置条件。",
      "美方坚持维持海上封锁与经济制裁直至伊朗完全停止对外代理人网络支持。"
    ],
    military: [
      "美军前沿海空巡航打击与伊朗岸基非对称导弹/无人机阵地的常态化压制博弈。",
      "霍尔木兹海峡事实控制权争夺与未获授权商业油轮航行安全的摩擦。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "霍尔木兹海峡油轮触雷起火",
      description: "伊朗伊斯兰革命卫队海军通报一艘油轮在霍尔木兹海峡南部非许可航线触雷起火，警告过境商船服从统一航路调度。",
      verification: "confirmed",
      timestamp: "2026-12-03T14:05:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "美军空袭海峡沿岸伊朗导弹发射基地",
      description: "美军防务官员披露，美军近期频繁打击霍尔木兹海峡沿岸及格什姆岛的伊朗防空与反舰巡航导弹发射点。",
      verification: "confirmed",
      timestamp: "2026-12-03T11:30:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "利雅得上空拦截胡塞巡航导弹",
      description: "沙特防空部队在利雅得拦截也门胡塞武装巡航导弹，坠落碎片导致办公建筑受损，美使团发出安全警报。",
      verification: "confirmed",
      timestamp: "2026-12-03T09:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "EIA公布原油商业库存超预期累库",
      description: "美国能源信息署公布全美商业原油库存上升330万桶，抵消了部分霍尔木兹海峡袭船引发的盘中涨幅。",
      verification: "confirmed",
      timestamp: "2026-12-03T08:00:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-03",
      score: 68,
      active: true
    }
  ],
  keyChange: "美军扩大海峡沿线压制空袭，霍尔木兹再现油轮触雷，商业累库抵消现货冲击，局势维持高压对峙。",
  investmentSignal: "→ 维持对冲配置与大宗能源防御敞口，警惕霍尔木兹航运溢价与封锁摩擦反复冲击风险资产。",
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-03",
  version: "v2.271",
  riskScore: 68,
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D278",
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
      value: "WTI $85.21–$87.54 · Brent $90.85–$93.02",
      unit: "Ref.",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "Hormuz",
      value: "Severe Disruption",
      unit: "Status",
      color: "#ffdc00"
    }
  ],
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "U.S. forces conduct routine preemptive strikes on Iranian coastal missile batteries while Saudi forces intercept Houthi cruise missiles.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Strait operations remain restricted under designated routes and military escort, with new mine incidents on unapproved southern routes.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Crude benchmarks oscillate within the $85–$100 range, balanced between geopolitical risk premiums and rising U.S. commercial stockpiles.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "U.S. maintains combat naval and aerial operations while European forces enforce maritime sanctions interdictions.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Iranian leadership pledges to break naval blockade while Washington deepens economic pressure, leaving diplomatic paths stalled.",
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
      "U.S. forces stepped up precision strikes against coastal anti-ship missile infrastructure.",
      "Renewed sea mine detonation incidents in Hormuz keep commercial transit risks elevated.",
      "U.S. crude inventory builds temper supply fears, holding oil benchmarks in a stable high range."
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
        "Change: U.S. forces escalated air strikes on Iranian coastal radar and missile sites across Qeshm Island.",
        "Continue: Houthi missile launches against Saudi infrastructure remain active, countered by regional air defenses."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: IRGC Navy reported an unauthorized tanker struck a naval mine in southern transit waters.",
        "Continue: Strait transits continue along tightly controlled routes under military escorts and permit systems."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: U.S. commercial crude stocks rose by 3.3 million barrels, cushioning broader Middle East supply risks.",
        "Continue: Benchmark prices remain supported between $85 and $100 per barrel by lingering war risk premiums."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Iranian parliamentary leadership formally threatened countermeasures to break the naval blockade.",
        "Continue: Washington maintains sanctions pressure while constructive diplomatic backchannels remain absent."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Tehran demands an immediate lifting of naval blockades and cessation of strikes prior to talks.",
      "Washington demands a complete halt to Iranian proxy warfare and verifiable nuclear stand-down."
    ],
    military: [
      "U.S. maritime strike patrols confronting Iranian asymmetric coastal missile and mine capabilities.",
      "Strait transit security contested between naval escorts and irregular naval mine threats."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Tanker Catches Fire from Sea Mine in Hormuz",
      description: "IRGC naval units reported a tanker caught fire after detonating a sea mine in an unauthorized southern channel of the Strait of Hormuz.",
      verification: "confirmed",
      timestamp: "2026-12-03T14:05:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "U.S. Strikes Iranian Coastal Launch Sites",
      description: "U.S. defense officials confirmed recurrent strikes targeting air defense and cruise missile installations along the Strait of Hormuz.",
      verification: "confirmed",
      timestamp: "2026-12-03T11:30:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Houthi Cruise Missile Intercepted over Riyadh",
      description: "Saudi air defense systems intercepted a cruise missile fired toward Riyadh, with falling debris causing localized damage and light injuries.",
      verification: "confirmed",
      timestamp: "2026-12-03T09:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "EIA Reports Build in Commercial Crude Inventories",
      description: "U.S. EIA reported a 3.3M barrel rise in commercial crude stockpiles, containing intraday gains driven by Gulf shipping hazards.",
      verification: "confirmed",
      timestamp: "2026-12-03T08:00:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-03",
      score: 68,
      active: true
    }
  ],
  keyChange: "U.S. stepped up counter-missile strikes along Hormuz as sea mine risks and inventory builds keep regional tensions locked in a high plateau.",
  investmentSignal: "→ Maintain defensive allocations in energy and commodities hedges while monitoring maritime volatility.",
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月3日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.271 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 68（持平）：美军扩大海峡沿线压制空袭，霍尔木兹再现油轮触雷，商业累库抵消现货冲击，局势维持高压对峙。",
    bannerWarning: "→ 维持对冲配置与大宗能源防御敞口，警惕霍尔木兹航运溢价与封锁摩擦反复冲击风险资产。",
    deescalationIntent: "伊朗要求解除封锁与停止空袭以作为和谈前置条件。",
    structuralRisk: "海峡通航维持限制与指定路线通行，油轮触雷事件加剧未授权航道通航风险。",
    contradictionNote: "伊朗要求解除封锁与停止空袭以作为和谈前置条件。；美军前沿海空巡航打击与伊朗岸基非对称导弹/无人机阵地的常态化压制博弈。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第278天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 3 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.271 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 68 (Flat): U.S. stepped up counter-missile strikes along Hormuz as sea mine risks and inventory builds keep regional tensions locked in a high plateau.",
    bannerWarning: "→ Maintain defensive allocations in energy and commodities hedges while monitoring maritime volatility.",
    deescalationIntent: "Tehran demands an immediate lifting of naval blockades and cessation of strikes…",
    structuralRisk: "Strait operations remain restricted under designated routes and military escort, with new mine inci…",
    contradictionNote: "Tehran demands an immediate lifting of naval blockades and cessation of strikes prior to talks.; U.S. maritime strike patrols confronting Iranian asymmetric co…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 278",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
