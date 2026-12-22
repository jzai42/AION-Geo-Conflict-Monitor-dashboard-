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
  date: "2026-12-22",
  version: "v2.291",
  keyStats: [
    {
      label: "冲突天数",
      value: "D297",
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
      value: "WTI $81.18–$85.08 · Brent $88.13–$92.02",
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
  riskScore: 66,
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "路透社与美联社证实海上非对称袭扰持续且波及多点，虽未爆发全面正面交火，但军事对抗烈度居高不下。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO与彭博社证实苏哈尔及海峡周边油轮遇袭，离岸转运受阻，商业通航量较战前仍处腰斩状态。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "路透社与彭博社报道WTI运行于$81.18–$85.08、Brent运行于$88.13–$92.02区间，受沙特增产对冲后整体呈偏强震荡，中枢介于2档与3档之间（https://www.reuters.com/markets/commodities/）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美国国防部与美联社确认美军保持护航与情报支援部署，区域多国联巡施压，未升级为直接联合作战。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "半岛电视台与路透社表明秘密沟通管道维持运转但未形成实质停火框架，双方立场僵持且互设前提。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "阿曼苏哈尔外海商船遇袭",
      description: "英国海事贸易行动办公室（UKMTO）与路透社证实，一艘油轮在阿曼苏哈尔以北8海里处遭遇射弹袭击，船员安全但波斯湾外围风险外溢。",
      verification: "confirmed",
      timestamp: "2026-12-22（当日公开报道）",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "伊拉克近海船对船转运持续承压",
      description: "彭博社与《国民报》报道，伊拉克南部海域STS原油转运区频繁受无人机与水面快艇威胁，多艘油轮改道避险。",
      verification: "confirmed",
      timestamp: "2026-12-22（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "美军在阿曼湾维持警戒护航",
      description: "美联社与美国国防部声明显示，美军第五舰队联合特遣编队继续在阿曼湾维持既定航道巡逻，防止袭击向外蔓延。",
      verification: "confirmed",
      timestamp: "2026-12-22（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "国际基准油价偏强拉锯震荡",
      description: "路透社报道显示，布伦特原油在90–92美元关口徘徊，沙特出口增量与地缘航运风险溢价相互拉锯。",
      verification: "confirmed",
      timestamp: "2026-12-22（当日公开报道）",
      significance: ""
    }
  ],
  warPhase: {
    level: "受控冲突",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美伊双方均有意避免全面正面战争，但海峡与外围节点的骚扰打击已形成常态化胶着局面",
      "航运保险与安保成本高企，促使原油物流链持续重塑并依赖高成本规避路径"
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
        "延续：对抗仍以导弹与无人机对航运目标的点状骚扰和防空拦截为主，双方未发起大规模本土突击行动。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：袭击点位向阿曼湾及伊拉克近海转运锚地扩散，主流国际油轮船东继续维持绕行或高保费护航模式。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：WTI及Brent处于偏强区间震荡，现货供应偏紧与地缘溢价主导行情，但沙特增供抑制了极端单边上涨。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：华盛顿与德黑兰公开表态强硬，间接外交渠道进展极其有限，近期缺乏停火突破窗口。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方制裁封锁诉求与伊朗打破出口封锁意图针锋相对",
      "区域中立国在通航保障与避免被卷入战火之间艰难平衡"
    ],
    military: [
      "低成本无人机/射弹突袭对高成本多国海军防空护航体系的不对称消耗",
      "海峡外围扩散骚扰对联军单点防御力量的分散牵制"
    ]
  },
  scoreTrend: [
    {
      date: "12-18",
      score: 64
    },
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
      score: 66,
      active: true
    }
  ],
  keyChange: "冲突态势高位横盘，霍尔木兹周边商船遇袭常态化与油价偏强震荡对峙。",
  investmentSignal: "→ 维持大宗商品与能源供应链的防御性对冲配置，严密防范海运节点突发脉冲对风险资产的压制。",
  change: "none",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-22",
  version: "v2.291",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D297",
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
      value: "WTI $81.18–$85.08 · Brent $88.13–$92.02",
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
  riskScore: 66,
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Reuters and AP confirmed sustained asymmetric maritime harassment across multiple nodes without full-scale frontal warfare.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO and Bloomberg verified strikes on tankers off Sohar and near Hormuz, keeping commercial traffic severely suppressed.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Reuters and Bloomberg report WTI trading in $81.18–$85.08 and Brent in $88.13–$92.02, supported by risk premiums while offset by Saudi output (https://www.reuters.com/markets/commodities/).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "U.S. DoD and AP verified continued naval escort patrols and intelligence support without expanding to direct joint offensive strikes.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Al Jazeera and Reuters indicate backchannel diplomatic talks persist but remain deadlocked without a formal ceasefire pathway.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Commercial Tanker Struck off Sohar, Oman",
      description: "UKMTO and Reuters confirmed a tanker was struck by a projectile 8 nautical miles north of Sohar, indicating geographic spillover of maritime threats.",
      verification: "confirmed",
      timestamp: "2026-12-22 (same-day reporting)",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Offshore Ship-to-Ship Transfers Face Drone Harassment",
      description: "Bloomberg and The National reported offshore STS transfer operations in the northern Gulf face recurrent drone threats, forcing precautionary rerouting.",
      verification: "confirmed",
      timestamp: "2026-12-22 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "US Naval Forces Maintain Gulf Patrols",
      description: "AP and DoD confirmed US Fifth Fleet elements maintain active escort and surveillance postures across the Gulf of Oman corridor.",
      verification: "confirmed",
      timestamp: "2026-12-22 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Crude Benchmarks Hold Firm in Elevated Ranges",
      description: "Reuters reported Brent crude fluctuates between $90 and $92 as geopolitical supply concerns counterbalance increased Saudi exports.",
      verification: "confirmed",
      timestamp: "2026-12-22 (same-day reporting)",
      significance: ""
    }
  ],
  warPhase: {
    level: "Controlled Conflict",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Both Washington and Tehran maintain tactical containment while locked in persistent attrition warfare across maritime chokepoints.",
      "High war-risk insurance and security costs continue to reroute commercial flows through friction-heavy alternative channels."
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
        "Continue: Combat actions remain confined to stand-off drone and missile harassment versus naval interception without deep territory strikes."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Targeting vectors have expanded outward toward Gulf of Oman approaches and offshore STS anchorages, prolonging transit disruptions."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: WTI and Brent trade within firm elevated ranges, backed by geopolitical risk premiums though capped by broader OPEC+ supplies."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Public statements from both capitals remain defiant while backchannel discussions yield minimal actionable breakthroughs."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "U.S. sanctions enforcement clashes directly with Iran's strategic imperative to challenge the export blockade.",
      "Regional states balance maritime protection needs against risks of being drawn into direct confrontation."
    ],
    military: [
      "Asymmetric cost advantages of low-end drones against expensive multi-tier naval air defense escorts.",
      "Dispersed attacks expanding toward outer waterways stretching coalition naval deployment density."
    ]
  },
  scoreTrend: [
    {
      date: "12-18",
      score: 64
    },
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
      score: 66,
      active: true
    }
  ],
  keyChange: "Conflict posture remains locked in an elevated plateau with repeated commercial shipping strikes around Hormuz.",
  investmentSignal: "→ Maintain defensive hedging across commodities and energy supply chains while monitoring maritime flashpoints.",
  change: "none",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月22日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.291 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：冲突态势高位横盘，霍尔木兹周边商船遇袭常态化与油价偏强震荡对峙。",
    bannerWarning: "→ 维持大宗商品与能源供应链的防御性对冲配置，严密防范海运节点突发脉冲对风险资产的压制。",
    deescalationIntent: "美方制裁封锁诉求与伊朗打破出口封锁意图针锋相对",
    structuralRisk: "UKMTO与彭博社证实苏哈尔及海峡周边油轮遇袭，离岸转运受阻，商业通航量较战前仍处腰斩状态。",
    contradictionNote: "美方制裁封锁诉求与伊朗打破出口封锁意图针锋相对；低成本无人机/射弹突袭对高成本多国海军防空护航体系的不对称消耗",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第297天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 22 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.291 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): Conflict posture remains locked in an elevated plateau with repeated commercial shipping strikes around Hormuz.",
    bannerWarning: "→ Maintain defensive hedging across commodities and energy supply chains while monitoring maritime flashpoints.",
    deescalationIntent: "U.S. sanctions enforcement clashes directly with Iran's strategic imperative to…",
    structuralRisk: "UKMTO and Bloomberg verified strikes on tankers off Sohar and near Hormuz, keeping commercial traff…",
    contradictionNote: "U.S. sanctions enforcement clashes directly with Iran's strategic imperative to challenge the export blockade.; Asymmetric cost advantages of low-end drones ag…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 297",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
