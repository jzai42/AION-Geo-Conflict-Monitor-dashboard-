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
  date: "2026-12-23",
  version: "v2.292",
  riskScore: 66,
  keyChange: "美方暂缓即刻打击言论与库存累库压制油价回落，但阿曼外海商船遇袭证实霍尔木兹封锁对抗依然严峻。",
  investmentSignal: "→ 维持能源与大宗商品结构性防御对冲，警惕霍尔木兹外海袭船扰动反复，对风险资产配置保持审慎观望。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D298",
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
      value: "WTI $80.78–$84.49 · Brent $87.91–$91.48",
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
      description: "科威特防空部队与美军维持对来袭无人机及导弹的实弹拦截，美军在伊拉克境内开展定点战术打击。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "阿曼索哈尔以北再发油轮遇袭事件，革命卫队持续对通航实施水雷威胁与查验，海峡通行量低于50%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI及布伦特油价处于$80–$91震荡回落区间，特朗普缓和性言论与API累库阻断了单边突破行情。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接参与战区反导与前沿对地打击，但白宫正式排除即刻对伊朗本土的直接军事升级方案。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "外交接触停留在口头试探与单边声明层面，双方官方均否认进入实质性谈判程序，局势处于高压僵持。",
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
        "延续：科威特基地防空系统持续响应拦截，战区低烈度导弹与无人机袭扰未绝。",
        "延续：美军维持伊拉克前沿反制打击，未对伊朗本土军事枢纽实施扩大化突击。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：阿曼索哈尔以北新发商船遭袭事件，袭船危险区进一步向海峡外围外溢。",
        "延续：革命卫队维持高压通航管制，主要集装箱与油轮船东继续绕道好望角。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：特朗普排除即刻对伊打击及API超预期累库，促使国际原油主力合约盘中下挫约3%。",
        "延续：布伦特维持在88-91美元区间波动，海峡地缘风险溢价对下行空间形成底部支撑。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美方最高领导层公开释放暂不采取即刻军事行动信号，短线缓解极端扩战担忧。",
        "延续：伊朗领导层强调封锁对抗正当性，双方未建立可执行的双边去冲突沟通渠道。"
      ]
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "霍尔木兹及其外围水道商船遇袭常态化，区域航运流量持续受到实质压制。",
      "美伊领导层均表现出避免全面正面对决的战术克制，但战术袭扰与反制并未停歇。",
      "供需面与地缘溢价进入拉锯，原油价格自近期高点回调，市场维持脆弱平衡。"
    ],
    note: "监测用途，不构成投资建议。"
  },
  coreContradiction: {
    political: [
      "美方在控制国内通胀诉求与遏制伊朗核进程及海峡封锁之间存在政策权衡拉锯。"
    ],
    military: [
      "伊朗利用非对称袭船与外围代理人威慑航道，美以联军则以精准防空与局部清剿应对。"
    ]
  },
  scoreTrend: [
    {
      date: "12-19",
      score: 66
    },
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
      score: 66,
      active: true
    }
  ],
  change: "none",
  prevRiskScore: 66,
  events: [
    {
      id: "EVT-AUTO-01",
      title: "科威特防空部队与美军维持对来袭无人机及导弹的实弹拦截，美军在伊拉克境内开展定点战术打击",
      description: "科威特防空部队与美军维持对来袭无人机及导弹的实弹拦截，美军在伊拉克境内开展定点战术打击。",
      verification: "single",
      timestamp: "2026-12-23（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-AUTO-02",
      title: "阿曼索哈尔以北再发油轮遇袭事件，革命卫队持续对通航实施水雷威胁与查验，海峡通行量低于50%",
      description: "阿曼索哈尔以北再发油轮遇袭事件，革命卫队持续对通航实施水雷威胁与查验，海峡通行量低于50%。",
      verification: "single",
      timestamp: "2026-12-23（当日公开报道）",
      significance: ""
    }
  ],
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-23",
  version: "v2.292",
  riskScore: 66,
  keyChange: "US signals ruling out immediate Iran strikes alongside API stock builds eased oil prices, though ongoing tanker strikes off Oman keep Hormuz blockade tensions high.",
  investmentSignal: "→ Maintain energy and commodity geopolitical hedging positions, stay defensive against repeated Hormuz maritime incidents, and remain cautious on risk assets.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D298",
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
      value: "WTI $80.78–$84.49 · Brent $87.91–$91.48",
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
      description: "Kuwaiti air defenses and US forces continue intercepting incoming drone and missile threats, while targeted US strikes hit Iraqi militia assets.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "A merchant tanker was hit north of Sohar, Oman, while IRGC naval forces maintain rigorous mine threats and inspection regimes, suppressing traffic below 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI and Brent trade within $80–$91 as Trump's measured remarks and an API crude build checked the upward breakout.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US regional forces maintain direct theater air defense and targeted strikes, but the White House explicitly ruled out immediate major action against Iran.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Diplomatic interaction is confined to public signaling, with both governments confirming no formal bilateral de-escalation talks are underway.",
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
        "Continue: Kuwait-based air defense batteries maintain engagements against drone and ballistic incursions.",
        "Continue: US military executes localized deterrence strikes in Iraq without striking mainland Iranian territory."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: A fresh projectile attack struck a tanker north of Sohar, extending threat boundaries outside the strait.",
        "Continue: The IRGC sustains restrictive maritime control, compelling major global liners to reroute around Africa."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Crude futures fell nearly 3% following White House de-escalation signaling and an unexpected API inventory rise.",
        "Continue: Brent crude stabilizes near $88–$91, supported from steeper declines by persistent chokepoint risk premiums."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: The US presidency explicitly dismissed immediate military action against Iran, capping tail-risk panic.",
        "Continue: Tehran maintains maritime self-defense rhetoric, with formal diplomatic dispute resolution channels remaining idle."
      ]
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Tanker disruptions across Hormuz and Gulf approaches are institutionalized, keeping commercial transit severely depressed.",
      "Both US and Iranian leadership demonstrate tactical restraint against full-scale war, but regional friction remains active.",
      "Supply balances and geopolitical risk premiums pull in opposite directions, anchoring markets in a fragile standoff."
    ],
    note: "For monitoring only; not investment advice."
  },
  coreContradiction: {
    political: [
      "The US administration balances domestic inflation management against the need to deter Iranian chokepoint pressure."
    ],
    military: [
      "Iran leverages asymmetric naval harassment and regional proxies while the US-led coalition replies with localized theater defense."
    ]
  },
  scoreTrend: [
    {
      date: "12-19",
      score: 66
    },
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
      score: 66,
      active: true
    }
  ],
  change: "none",
  prevRiskScore: 66,
  events: [
    {
      id: "EVT-AUTO-01",
      title: "Kuwaiti air defenses and US forces continue intercepting incoming drone and missile threats, wh…",
      description: "Kuwaiti air defenses and US forces continue intercepting incoming drone and missile threats, while targeted US strikes hit Iraqi militia assets.",
      verification: "single",
      timestamp: "2026-12-23 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-AUTO-02",
      title: "A merchant tanker was hit north of Sohar, Oman, while IRGC naval forces maintain rigorous mine …",
      description: "A merchant tanker was hit north of Sohar, Oman, while IRGC naval forces maintain rigorous mine threats and inspection regimes, suppressing traffic below 50%.",
      verification: "single",
      timestamp: "2026-12-23 (same-day reporting)",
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
    node406: "12月23日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.292 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：美方暂缓即刻打击言论与库存累库压制油价回落，但阿曼外海商船遇袭证实霍尔木兹封锁对抗依然严峻。",
    bannerWarning: "→ 维持能源与大宗商品结构性防御对冲，警惕霍尔木兹外海袭船扰动反复，对风险资产配置保持审慎观望。",
    deescalationIntent: "美方在控制国内通胀诉求与遏制伊朗核进程及海峡封锁之间存在政策权衡拉锯。",
    structuralRisk: "阿曼索哈尔以北再发油轮遇袭事件，革命卫队持续对通航实施水雷威胁与查验，海峡通行量低于50%。",
    contradictionNote: "美方在控制国内通胀诉求与遏制伊朗核进程及海峡封锁之间存在政策权衡拉锯。；伊朗利用非对称袭船与外围代理人威慑航道，美以联军则以精准防空与局部清剿应对。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第298天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 23 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.292 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): US signals ruling out immediate Iran strikes alongside API stock builds eased oil prices, though ongoing tanker strikes off Oman keep Hormu…",
    bannerWarning: "→ Maintain energy and commodity geopolitical hedging positions, stay defensive against repeated Hormuz maritime inciden…",
    deescalationIntent: "The US administration balances domestic inflation management against the need t…",
    structuralRisk: "A merchant tanker was hit north of Sohar, Oman, while IRGC naval forces maintain rigorous mine thre…",
    contradictionNote: "The US administration balances domestic inflation management against the need to deter Iranian chokepoint pressure.; Iran leverages asymmetric naval harassment…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 298",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
