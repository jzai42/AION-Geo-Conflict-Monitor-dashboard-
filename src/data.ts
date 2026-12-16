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
  date: "2026-12-15",
  version: "v2.283",
  riskScore: 64,
  keyChange: "霍尔木兹外围商船再遭弹体袭扰，通航抑制常态化；油价受宏观过剩预期压制，五维因子维持现状；综合风险分落盘 64（较昨日 -2）；调整前模型分 66（staleDays≥4 与 OpenAI 副审逐维均值）",
  investmentSignal: "→ 维持宏观大宗与能源头寸的结构性对冲，配置防御性资产应对海峡突发断供尾部风险。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D290",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "↓2",
      unit: "较上期",
      color: "#ff4136"
    },
    {
      label: "油价",
      value: "WTI $75.81–$76.75 · Brent $81.68–$82.56",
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
      description: "路透社与五角大楼通报证实美伊在海湾及周边区域维持高频次无人机拦截与对峙，多战线交火虽未演变为全面正规战，但高强度军事部署延续。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO通报阿曼外海油轮遭弹体袭扰起火，彭博社报道多数跨国油轮船东继续暂停或绕行海峡，实际通行量持续低于常规水平50%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "路透社与彭博社报道交易员聚焦2027年供应过剩预期，油价回吐地缘溢价；WTI主力运行于$75.81–$76.75，Brent运行于$81.68–$82.56，主体落在$75–85温和区间。https://www.reuters.com/business/energy/",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军中央司令部维持实质封锁巡逻与多国护航协调，大国介入主要体现在军事威慑、制裁执行与情报共享，未演化为全球多极直接参战。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3.5,
      weight: 0.2,
      description: "半岛电视台与外交信源表明间接谈判渠道仍然受阻，美伊双方对解除制裁与停止封锁的核心诉求差距明显，短期内缺乏框架性停火实质进展。",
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
      "海峡通道封锁与常态化护航对抗进入拉锯阶段，商业通行抑制难以快速解除。",
      "原油价格受全球宏观供需预期压制，与地缘通道断供风险形成背离走势。",
      "外交谈判缺乏核心妥协抓手，地缘博弈呈现长期消耗态势。"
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
        "延续：美伊双方在海湾沿岸及外围海域维持高等级战备拦截，未爆发正规军直接战役突破。",
        "延续：无人机与低烈度巡逻交锋持续，威慑平衡阻遏了局势滑向不可控全面战争。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：UKMTO证实阿曼外海商船遭弹体袭扰，海峡安全警报再度推升商业保费疑虑。",
        "延续：主要航运企业维持保守绕行政策，霍尔木兹有效通行流量继续受压于正常值50%以下。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：WTI与Brent主力价格下探4个月低位区间，市场情绪主导权被中期过剩与需求担忧占据。",
        "延续：现货供应虽受海运扰动影响，但管道转运及非中东供给增量平抑了即期恐慌。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美方高层要求扩大海运护航与商业流动，但拒绝提供无上限军事安全担保。",
        "延续：伊朗外交部门坚称海峡安全与制裁政策挂钩，谈判重回正轨的前提条件未获解决。"
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "UKMTO通报霍尔木兹外围商船遭袭击起火",
      description: "英国海事贸易行动办公室（UKMTO）与路透社报道，一艘油轮在阿曼利马东北海域遭不明弹体命中并引发火灾，受损有限但加剧了航道避险阻力。",
      verification: "confirmed",
      timestamp: "2026-12-15T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "美能源部在伦敦闭门敦促船东增加海峡航行",
      description: "彭博社报道，美国能源部与中央司令部官员在伦敦与大宗交易商及船东会谈，呼吁增派油轮过境霍尔木兹以平抑供应链焦虑，商业界反响谨慎。",
      verification: "confirmed",
      timestamp: "2026-12-15T12:00:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "美军中央司令部通报封锁与拦截行动成果",
      description: "美军中央司令部发布声明指出，多国海军持续对违规运载实施定向拦截，华尔街日报引述追踪数据证实伊朗海运原油出口维持近乎归零压制状态。",
      verification: "confirmed",
      timestamp: "2026-12-15T15:40:00Z",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "美伊双方核心政治诉求高度对立，华盛顿坚持无条件航行自由，德黑兰坚持解除全方位经济制裁。"
    ],
    military: [
      "美军前沿巡逻护航试图维持最低限度通航，而区域非对称战力与弹体袭扰持续打破航运安全预期。"
    ]
  },
  scoreTrend: [
    {
      date: "12-10",
      score: 68
    },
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
      score: 64,
      active: true
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-15",
  version: "v2.283",
  riskScore: 64,
  keyChange: "Tankers transiting near Hormuz sustained projectile harassment keeping passage constrained; oil dipped on macroeconomic surplus projections, leaving the; composite risk score prints at 64 (vs prior day -2); pre-adjustment model score 66 (staleDays≥4 与 OpenAI 副审逐维均值)",
  investmentSignal: "→ Maintain structural hedging across macro commodities and energy while keeping defensive postures against sudden chokepoint supply disruption risks.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D290",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "↓2",
      unit: "vs Prev",
      color: "#ff4136"
    },
    {
      label: "Oil",
      value: "WTI $75.81–$76.75 · Brent $81.68–$82.56",
      unit: "Ref.",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "Hormuz",
      value: "Severe Restriction",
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
      description: "Reuters and DoD briefings confirm ongoing drone interceptions and multi-front tactical standoffs in the Persian Gulf without transitioning into uncontained ground warfare.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO alerts and Bloomberg tracking confirm projectile strikes off Oman and major tanker carriers maintaining widespread diversions, keeping transit volumes below 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Reuters and Bloomberg report that crude benchmarks slipped toward four-month lows as 2027 surplus fears offset geopolitical risk; WTI stays in $75.81–$76.75 and Brent in $81.68–$82.56. https://www.reuters.com/business/energy/",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US CENTCOM maintains robust naval escort operations and maritime interception missions while broader major power participation remains confined to deterrence and intelligence.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3.5,
      weight: 0.2,
      description: "Al Jazeera and diplomatic dispatches indicate indirect mediation remains deadlocked over key sanction relief terms, leaving ceasefire talks without tangible progress.",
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
      "Chokepoint maritime blockade and escort confrontations remain in a protracted war of attrition.",
      "Global crude markets decouple temporarily from physical shipping threats due to macro surplus expectations.",
      "Absence of diplomatic breakthrough solidifies an extended high-friction structural deadlock."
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
        "Continue: US and Iranian forces sustain heightened maritime and air alert along the Gulf perimeter with zero conventional breakthrough.",
        "Continue: Asymmetric drone activities and reciprocal deterrence measures cap the immediate danger of all-out escalation."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: UKMTO confirms commercial vessels were targeted off Oman, sparking fresh war-risk insurance scrutiny across regional hubs.",
        "Continue: Global fleet operators maintain avoidance protocols, sustaining effective passage below 50% of peacetime baselines."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Front-month Brent and WTI touched multi-month lows as macroeconomic supply-demand surpluses outweighed local supply disruptions.",
        "Continue: Pipeline rerouting and non-Gulf output increases provide a temporary cushion against spot price spikes."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Washington demands enhanced private tanker transits but stops short of extending blank-check naval guarantees.",
        "Continue: Tehran reasserts that maritime corridor normalisation remains contingent upon comprehensive sanction removals."
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "UKMTO Reports Commercial Vessel Hit by Projectile off Oman",
      description: "UK Maritime Trade Operations and Reuters reported a tanker caught fire after being struck by an unidentified projectile off Limah, Oman, reinforcing transit risks.",
      verification: "confirmed",
      timestamp: "2026-12-15T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "US Officials Press Shipowners to Boost Hormuz Transits in London",
      description: "Bloomberg noted that US Energy Department and military officials met maritime executives in London urging more sailings through the chokepoint, meeting industry hesitation.",
      verification: "confirmed",
      timestamp: "2026-12-15T12:00:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "US CENTCOM Details Ongoing Maritime Interdiction Operations",
      description: "US Central Command disclosed ongoing enforcement keeping Iranian seaborne crude exports at minimal levels, corroborated by Wall Street Journal tanker flow tracking.",
      verification: "confirmed",
      timestamp: "2026-12-15T15:40:00Z",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "Incompatible political imperatives persist as Washington insists on unhindered navigation while Tehran demands sanctions removal."
    ],
    military: [
      "Allied escort presence attempts to secure vital corridors while regional asymmetric harassment undermines commercial confidence."
    ]
  },
  scoreTrend: [
    {
      date: "12-10",
      score: 68
    },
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
      score: 64,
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
    node406: "12月15日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.283 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（↓2）：霍尔木兹外围商船再遭弹体袭扰，通航抑制常态化；油价受宏观过剩预期压制，五维因子维持现状；综合风险分落盘 64（较昨日 -2）；调整前模型分 66（staleDays≥4 与 OpenAI 副审逐维均值）",
    bannerWarning: "→ 维持宏观大宗与能源头寸的结构性对冲，配置防御性资产应对海峡突发断供尾部风险。",
    deescalationIntent: "美伊双方核心政治诉求高度对立，华盛顿坚持无条件航行自由，德黑兰坚持解除全方位经济制裁。",
    structuralRisk: "UKMTO通报阿曼外海油轮遭弹体袭扰起火，彭博社报道多数跨国油轮船东继续暂停或绕行海峡，实际通行量持续低于常规水平50%。",
    contradictionNote: "美伊双方核心政治诉求高度对立，华盛顿坚持无条件航行自由，德黑兰坚持解除全方位经济制裁。；美军前沿巡逻护航试图维持最低限度通航，而区域非对称战力与弹体袭扰持续打破航运安全预期。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第290天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 15 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.283 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (↓2): Tankers transiting near Hormuz sustained projectile harassment keeping passage constrained; oil dipped on macroeconomic surplus projections…",
    bannerWarning: "→ Maintain structural hedging across macro commodities and energy while keeping defensive postures against sudden choke…",
    deescalationIntent: "Incompatible political imperatives persist as Washington insists on unhindered …",
    structuralRisk: "UKMTO alerts and Bloomberg tracking confirm projectile strikes off Oman and major tanker carriers m…",
    contradictionNote: "Incompatible political imperatives persist as Washington insists on unhindered navigation while Tehran demands sanctions removal.; Allied escort presence attem…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 290",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
