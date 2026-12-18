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
  date: "2026-12-18",
  version: "v2.287",
  keyStats: [
    {
      label: "冲突天数",
      value: "D293",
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
      value: "WTI $79.85–$81.53 · Brent $86.64–$88.57",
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
  riskScore: 64,
  change: "none",
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "路透社（Reuters）与美联社（AP）证实海湾区域多艘油轮连遭无人机与水雷袭击，多点非对称战事维持活跃但未升级为全面陆空大打。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "英国海上贸易行动办公室（UKMTO）与路透社（Reuters）通报海峡通航遭遇严重安全威胁与伊朗管控升级，商业油轮通行量持续处于常态的50%以下。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Yahoo Finance与路透社（Reuters）数据显示WTI运行于$79.85–$81.53、布伦特运行于$86.64–$88.57，价格处于$75–85温和偏强带，供应担忧可控且未触发危机性暴涨（https://www.reuters.com/markets/commodities/）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美联社（AP）与美国国防部（DoD）确认美军保持区域防御部署与海空情报护航，尚未向纵深战役目标发动大规模直接联合军事行动。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美联社（AP）与卡塔尔半岛电视台（Al Jazeera）报道间接谈判渠道仍然存在，但双方关于解除封锁与制裁条款分歧严重，协议缺乏实质推进。",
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
      "伊朗在波斯湾与霍尔木兹海峡实施常态化非对称水雷与无人机袭击。",
      "美军与联军维持防御性护航与防空拦截，避免展开全面境内纵深空袭。"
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
        "延续：也门及波斯湾周边代理人低烈度袭扰态势持续存在。",
        "变化：伊拉克巴士拉外海与海峡通道单日发生多起油轮遇袭，非对称交火密度上升。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：主要国际集装箱与油轮船东继续实施规避性绕航策略。",
        "变化：伊朗革命卫队宣布启动新阶段海峡安全管理，通行受阻与审查风险加剧。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：全球供需宽松预期限制了地缘风险溢价的单边失控扩张。",
        "变化：航运袭击事件驱动基准原油盘中走高，WTI与布伦特分别测试81与88美元阻力。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美伊高层通过中立国调解渠道保留间接接触管道。",
        "变化：美方表态将坚决保卫航道安全，伊方重申任何单边制裁与封锁均将招致同等反制。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美国维护国际水域绝对通航权与伊朗要求解除经济制裁及港口封锁的根本对立。"
    ],
    military: [
      "伊朗饱和式非对称袭船手段与美方分散化护航兵力防护成本之间的结构性失衡。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "海湾及伊拉克近海多艘原油油轮遭遇袭击",
      description: "英国海上贸易行动办公室（UKMTO）与路透社（Reuters）证实中东海域周四出现至少8起油轮遇袭事件，伊拉克外海两艘正在装载的油轮发生火灾并疏散船员。",
      verification: "confirmed",
      timestamp: "2026-12-18 10:30 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "伊朗伊斯兰革命卫队宣布对霍尔木兹海峡实行新阶段管制",
      description: "美联社（AP）与伊朗官方通讯社（IRNA）报道，伊朗军方称海峡内两艘油轮触雷爆炸，宣布对通行海峡船舶实施分级管控与强化审查。",
      verification: "confirmed",
      timestamp: "2026-12-17 18:20 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "原油基准价格在地缘冲突与基本面博弈中维持区间震荡",
      description: "彭博社（Bloomberg）与路透社（Reuters）报道，油轮遇袭促使原油期货止跌回升，但过剩预期使布伦特被压制在88美元附近，市场未现恐慌性逼空。",
      verification: "confirmed",
      timestamp: "2026-12-18 14:15 UTC",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 64
    },
    {
      date: "12-17",
      score: 64
    },
    {
      date: "12-18",
      score: 64,
      active: true
    }
  ],
  keyChange: "海上封锁与非对称袭船战烈度激增，但原油市场供需基本面牵制了能源冲击扩散，地缘总分维持高位黏滞。",
  investmentSignal: "→ 维持防御性资产与能源供应链对冲头寸，审慎规避海湾航运高风险敞口。",
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-18",
  version: "v2.287",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D293",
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
      value: "WTI $79.85–$81.53 · Brent $86.64–$88.57",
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
  riskScore: 64,
  change: "none",
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Reuters and AP confirmed multiple tankers were targeted by drones and mines across Gulf waters, sustaining active asymmetric hostilities without escalating into full-scale war.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO and Reuters verified elevated maritime threats and tightened IRGC navigational controls, leaving commercial tanker throughput well below 50% of peacetime capacity.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Yahoo Finance and Reuters show WTI trading in $79.85–$81.53 and Brent in $86.64–$88.57, keeping energy risk in the moderate $75–85 band without catastrophic supply shortages (https://www.reuters.com/markets/commodities/).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "AP and US DoD reports confirm US military forces maintain regional deterrence, air defense alert, and intelligence escorting without launching deep strike offensive campaigns.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "AP and Al Jazeera report indirect diplomatic channels remain open, but deep disagreements over sanctions relief and maritime blockade conditions prevent breakthroughs.",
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
      "Iran employs persistent asymmetric drone and mine warfare across Gulf chokepoints.",
      "US and allied forces maintain defensive escort and interception operations, avoiding deep strikes."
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
        "Continue: Low-intensity proxy exchanges and regional standoff remain entrenched.",
        "Change: Coordinated drone and mine strikes targeted multiple tankers off Iraq and Gulf waters."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Major commercial liner operators and crude carriers maintain widespread diversions.",
        "Change: Iran's IRGC declared a new management phase over Hormuz, intensifying inspection risks."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Looming global surplus projections cap aggressive speculative risk premiums.",
        "Change: High-profile tanker strikes lifted crude off lows, testing $81 for WTI and $88 for Brent."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Backchannel communications through regional intermediaries remain functional.",
        "Change: US reaffirmed defense of maritime transit while Tehran warned against expanded blockades."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Fundamental clash between US insistence on unconditional freedom of navigation and Iranian demands for complete sanctions and blockade relief."
    ],
    military: [
      "Structural mismatch between Iran's low-cost asymmetric drone/mine capabilities and the high cost of allied naval escort architecture."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Multiple Oil Tankers Struck in Middle East Waters",
      description: "UKMTO and Reuters verified at least 8 tankers were targeted on Thursday, including drone strikes on two vessels loading crude off Iraq's Basra port, prompting crew evacuations.",
      verification: "confirmed",
      timestamp: "2026-12-18 10:30 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "Iran's IRGC Announces New Management Phase in Strait of Hormuz",
      description: "AP and IRNA reported the IRGC declared heightened inspection and transit oversight following explosions involving tankers inside the vital maritime corridor.",
      verification: "confirmed",
      timestamp: "2026-12-17 18:20 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude Benchmarks Consolidate Amid Geopolitical Tug-of-War",
      description: "Bloomberg and Reuters reported oil prices rose slightly on tanker strikes but remained range-bound near $80-$88 as broader oversupply worries counteracted geopolitical risk.",
      verification: "confirmed",
      timestamp: "2026-12-18 14:15 UTC",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 64
    },
    {
      date: "12-17",
      score: 64
    },
    {
      date: "12-18",
      score: 64,
      active: true
    }
  ],
  keyChange: "Asymmetric strikes against tankers intensified, but crude fundamentals kept energy impacts bounded, leaving the geopolitical composite score sticky at elevated levels.",
  investmentSignal: "→ Maintain defensive allocations and energy supply chain hedges while avoiding high-risk Persian Gulf shipping exposures.",
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月18日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.287 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（持平）：海上封锁与非对称袭船战烈度激增，但原油市场供需基本面牵制了能源冲击扩散，地缘总分维持高位黏滞。",
    bannerWarning: "→ 维持防御性资产与能源供应链对冲头寸，审慎规避海湾航运高风险敞口。",
    deescalationIntent: "美国维护国际水域绝对通航权与伊朗要求解除经济制裁及港口封锁的根本对立。",
    structuralRisk: "英国海上贸易行动办公室（UKMTO）与路透社（Reuters）通报海峡通航遭遇严重安全威胁与伊朗管控升级，商业油轮通行量持续处于常态的50%以下。",
    contradictionNote: "美国维护国际水域绝对通航权与伊朗要求解除经济制裁及港口封锁的根本对立。；伊朗饱和式非对称袭船手段与美方分散化护航兵力防护成本之间的结构性失衡。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第293天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 18 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.287 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (Flat): Asymmetric strikes against tankers intensified, but crude fundamentals kept energy impacts bounded, leaving the geopolitical composite scor…",
    bannerWarning: "→ Maintain defensive allocations and energy supply chain hedges while avoiding high-risk Persian Gulf shipping exposure…",
    deescalationIntent: "Fundamental clash between US insistence on unconditional freedom of navigation …",
    structuralRisk: "UKMTO and Reuters verified elevated maritime threats and tightened IRGC navigational controls, leav…",
    contradictionNote: "Fundamental clash between US insistence on unconditional freedom of navigation and Iranian demands for complete sanctions and blockade relief.; Structural mism…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 293",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
