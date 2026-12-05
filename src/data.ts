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
  date: "2026-12-05",
  version: "v2.273",
  keyStats: [
    {
      label: "冲突天数",
      value: "D280",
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
      value: "WTI $81.65–$84.58 · Brent $90.00–$93.13",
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
  riskScore: 70,
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-04",
      score: 70
    },
    {
      date: "12-05",
      score: 70,
      active: true
    }
  ],
  keyChange: "美军在霍尔木兹持续摧毁布雷无人艇，卡塔尔重启通航斡旋但核心；综合风险分落盘 70（较昨日 持平（+0））",
  investmentSignal: "→ 建议维持能源与大宗商品战略对冲头寸，防御性规避中东航运与高贝塔风险资产。",
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军中央司令部维持对伊朗出入海要道的常态封锁，以精确打击遏制伊朗无人水面布雷。",
      "商业航运因海峡水雷隐患维持严密绕行和高额战险溢价，实际通行流量受抑。",
      "卡塔尔主导的多哈调解渠道虽然激活，但解除海上封锁与航行安全担保未能形成共识。"
    ],
    note: "监测用途，不构成投资建议。"
  },
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "美军巡逻战机对海峡布雷设备实施定点拦截打击，局部交火保持常态化。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "海峡水雷风险叠加反封锁警告，商业航运吞吐量被压制在基准值的50%以下。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Brent原油在$90–$93区间偏强运行，市场在库存累积与霍尔木兹中断担忧之间相持。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军维持舰队实战护航与封锁执法，地区多国协助防空与情报网络。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "调停接触有限展开，但美伊两军在解除封锁与海上管控权上未让步。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  situations: [
    {
      title: "军事行动",
      icon: "Military",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美军中央司令部保持对伊朗港口的海上封锁，针对试图突围及海峡布雷的水面目标实施精确打击。",
        "延续：伊朗伊斯兰革命卫队加强沿海及岛屿反舰武器值班，与美军巡逻舰艇保持视距内高压对峙。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：海峡主要通航道受水雷隐患影响，商业油轮仍需特定安全通道或护航指引，通航效率大幅折损。",
        "变化：多国商船协会建议各船东暂缓夜间自主穿越，主要再保险机构维持高额战争险费率。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：原油期货价格维持在WTI $81–$85与Brent $90–$93的高位震荡区间，多空在供需过剩预期与地缘溢价间博弈。",
        "延续：海湾主要产油国通过备用管线和非海峡终端优先保供，现货市场暂未出现实物断供恐慌。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：卡塔尔最高领导层与美国总统就霍尔木兹自由航行举行电话协调，强调避免冲突滑向全面升级。",
        "延续：伊朗军方高层公开表态已做好打破海上封锁的准备，坚持要求美军撤除单边军事管控。"
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军在霍尔木兹击毁伊朗布雷无人艇",
      description: "美军中央司令部发表声明称，战机在霍尔木兹海峡摧毁了一艘伊朗伊斯兰革命卫队的无人布雷艇，未造成平民人员伤亡。",
      verification: "confirmed",
      timestamp: "2026-12-04T19:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "卡塔尔埃米尔与美国总统就局势通电话",
      description: "卡塔尔官方通讯社报道，埃米尔塔米姆与美国总统通话评估中东局势，重点探讨保障霍尔木兹航运安全与外交斡旋进展。",
      verification: "confirmed",
      timestamp: "2026-12-04T21:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "国际油价在海峡风险与库存数据博弈中收敛",
      description: "Brent原油在$90–$93区间窄幅震荡，交易员持续权衡霍尔木兹海峡水雷封锁威胁与美国原油商业累库之间的多空力量。",
      verification: "confirmed",
      timestamp: "2026-12-05T18:00:00Z",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "美国政府要求伊朗无条件停止对国际商业水道的骚扰与布雷，而德黑兰坚持必须首先彻底解除对伊海运封锁。"
    ],
    military: [
      "美军依赖制空权与海军封锁压制伊朗外贸出口，伊朗则通过无人艇水雷与不对称游击战力图推高海峡通行成本。"
    ]
  },
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-05",
  version: "v2.273",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D280",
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
      value: "WTI $81.65–$84.58 · Brent $90.00–$93.13",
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
  riskScore: 70,
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-04",
      score: 70
    },
    {
      date: "12-05",
      score: 70,
      active: true
    }
  ],
  keyChange: "US forces struck an Iranian mine-laying sea drone in Hormuz while Qatar renewed maritime diplomatic outreach, keeping the composite; composite risk score prints at 70 (vs prior day flat (+0))",
  investmentSignal: "→ Maintain strategic hedges in energy and commodities while adopting defensive positioning against Gulf shipping and high-beta risk assets.",
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US Central Command maintains its naval blockade of Iranian ports while intercepting asymmetric naval minelaying assets.",
      "Commercial tanker traffic remains restricted below half of pre-crisis capacity due to naval mine threats and prohibitive war risk premiums.",
      "Qatari diplomatic coordination has resumed dialogue on freedom of navigation, but substantive terms on lifting the blockade remain deadlocked."
    ],
    note: "For monitoring only; not investment advice."
  },
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "US tactical aircraft intercepted Iranian uncrewed minelaying assets as localized military friction remains active.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Mine hazards and counter-blockade warnings keep commercial transit suppressed below 50% of baseline.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Brent crude consolidates within the $90–$93 range as market balances inventory accumulation against supply disruption risks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US carrier strike groups maintain direct blockade operations and convoy escorts while regional allies provide logistical support.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Mediation channels are open but basic terms on blockade relief and navigational autonomy remain polarized.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  situations: [
    {
      title: "Military Action",
      icon: "Military",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: US Central Command maintains the naval blockade of Iranian ports and executes targeted strikes against uncrewed minelaying vessels.",
        "Continue: Iran's Artesh and IRGC naval batteries remain deployed across coastal zones and strategic islands in high-readiness posture."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Commercial tanker traffic remains confined to narrow corridors under allied escort due to ongoing naval mine hazards.",
        "Change: Maritime shipping associations advised vessels against unescorted nocturnal transits as underwriters sustain elevated war risk rates."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Crude futures trade firmly with Brent in the $90–$93 range and WTI in $81–$85, with geopolitical premiums counterbalancing US inventory builds.",
        "Continue: Regional producers prioritize alternative pipeline bypasses to mitigate immediate physical crude delivery interruptions."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: The Emir of Qatar engaged in direct diplomatic dialogue with the US President regarding maritime transit safety and de-escalation.",
        "Continue: Iranian military leaders reiterated their mandate to dismantle the naval blockade if diplomatic and trade chokeholds are not lifted."
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US Destroys Iranian Minelaying Drone in Hormuz",
      description: "U.S. Central Command confirmed military aircraft destroyed an IRGC uncrewed surface vehicle attempting to lay naval mines in the Strait of Hormuz.",
      verification: "confirmed",
      timestamp: "2026-12-04T19:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Qatari Emir and US President Confer on Regional Security",
      description: "Qatari state media reported Emir Sheikh Tamim bin Hamad Al Thani spoke with the US President to coordinate diplomatic efforts to defuse Gulf tensions.",
      verification: "confirmed",
      timestamp: "2026-12-04T21:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude Benchmarks Steady Amid Conflicting Drivers",
      description: "Oil futures stabilized as traders balanced Strait of Hormuz transit disruptions against US crude and fuel inventory accumulation.",
      verification: "confirmed",
      timestamp: "2026-12-05T18:00:00Z",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "Washington insists on unrestricted commercial navigation and cessation of maritime harassment, while Tehran conditions safe transit on lifting the naval blockade."
    ],
    military: [
      "The US military leverages naval blockade enforcement and air supremacy, whereas Iran deploys uncrewed surface vessels and naval mines to contest passage."
    ]
  },
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月5日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.273 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 70（持平）：美军在霍尔木兹持续摧毁布雷无人艇，卡塔尔重启通航斡旋但核心；综合风险分落盘 70（较昨日 持平（+0））",
    bannerWarning: "→ 建议维持能源与大宗商品战略对冲头寸，防御性规避中东航运与高贝塔风险资产。",
    deescalationIntent: "美国政府要求伊朗无条件停止对国际商业水道的骚扰与布雷，而德黑兰坚持必须首先彻底解除对伊海运封锁。",
    structuralRisk: "海峡水雷风险叠加反封锁警告，商业航运吞吐量被压制在基准值的50%以下。",
    contradictionNote: "美国政府要求伊朗无条件停止对国际商业水道的骚扰与布雷，而德黑兰坚持必须首先彻底解除对伊海运封锁。；美军依赖制空权与海军封锁压制伊朗外贸出口，伊朗则通过无人艇水雷与不对称游击战力图推高海峡通行成本。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第280天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 5 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.273 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 70 (Flat): US forces struck an Iranian mine-laying sea drone in Hormuz while Qatar renewed maritime diplomatic outreach, keeping the composite; compos…",
    bannerWarning: "→ Maintain strategic hedges in energy and commodities while adopting defensive positioning against Gulf shipping and hi…",
    deescalationIntent: "Washington insists on unrestricted commercial navigation and cessation of marit…",
    structuralRisk: "Mine hazards and counter-blockade warnings keep commercial transit suppressed below 50% of baseline.",
    contradictionNote: "Washington insists on unrestricted commercial navigation and cessation of maritime harassment, while Tehran conditions safe transit on lifting the naval blocka…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 280",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
