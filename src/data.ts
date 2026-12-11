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
  date: "2026-12-10",
  version: "v2.278",
  riskScore: 68,
  keyChange: "美伊在霍尔木兹外围维持海空相持与海上封锁对抗，阿曼湾海事威胁评级上调，原油与航运风险溢价维持高位黏滞状态；综合风险分落盘 68（较昨日 -2）；调整前模型分 70（staleDays≥4 与 OpenAI 副审逐维均值）",
  investmentSignal: "→ 维持能源与大宗商品防御性配置，警惕地缘对冲溢价高位黏滞下的宏观流动性扰动。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D285",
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
      value: "WTI $80.16–$81.39 · Brent $88.42–$89.53",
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
      description: "据CENTCOM与路透社报道，美伊双方海空兵力在霍尔木兹及周边海域维持战备封锁对峙，过去24小时无新增全面本土空袭。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "据联合海事信息中心（JMIC）通报，阿曼湾航行威胁提升至Substantial级别，商业通航量仍较战前减少50%以上并由护航机制严格筛选。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 3,
      weight: 0.2,
      description: "据路透社及行情监测显示，WTI价格区间在$80.16–$81.39，Brent在$88.42–$89.53，主力合约重心处于$85–100显著偏强区间，因EIA库存累积呈现高位震荡整理。来源：https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHonNh3WbXHrk4-4C8wkzSzY_7R3LiwMjvDh1dC4ZWxm1ZyatRv6Y2_lmzPhMnSXy8rK_-Y2mvaRlteazZIzcUAW673ULapUCvEfY691KLzCZRG1wILtAyXH2XMQUxGHRhpGaU-DvZ6NA_cTgnwqB4fGDjL-ZG8dllFApA956N4e1KVMrgcGlV3tfnulvgTM44=",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "据美国国防部公告，美军特遣编队持续执行对伊涉战物资禁运执法，并与海湾多国维持密切情报互通与基地戒备。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "据半岛电视台报道，德黑兰方面的阶段性停火倡议未获华盛顿积极响应，双边缺乏可验证的外交接触通道，谈判陷入僵滞。",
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
      "美军维持对伊港口航运封锁，伊朗采取外围锚地袭扰形成阻滞对冲",
      "霍尔木兹海峡实际通航量长期受限，战术动作保持在全面交火门槛下方",
      "双方政治诉求严重脱节，短期内缺乏可落地的实质谈判切入点"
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
        "延续：美军海空封锁巡逻编队持续在波斯湾东部及霍尔木兹维持常态威慑。",
        "延续：伊朗伊斯兰革命卫队快艇及防空阵地保持高度戒备，未发生直接交火。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：JMIC将阿曼湾航行威胁评估升级为实质级别，加剧外围锚地避险压力。",
        "延续：仅受美军或联合舰队批准与护航的商船允许阶段性通行，民船过境受抑。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：布伦特原油在88至89美元带窄幅波动，地缘风险溢价受供需基本面压制。",
        "变化：阿联酋原油出口数据显现海运延误积压，远期交割与现货贴水收窄。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：白宫坚持解除封锁须以伊朗全面终止海上袭扰为前提条件。",
        "延续：伊朗外交部强调单边封锁属于非法行为，重申具备反制一切挑衅能力。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "华盛顿要求彻底遏制伊朗区域影响力并压制其海上控制力",
      "德黑兰将霍尔木兹航道通行权作为反制美国全面经济制裁的核心支点"
    ],
    military: [
      "美军前沿高技术封锁拦截网络与伊朗分布式水雷/无人机非对称反制之间的相持",
      "双方均寻求在不引发全面地面战争的前提下最大限度推高对手的维持成本"
    ]
  },
  scoreTrend: [
    {
      date: "12-06",
      score: 70
    },
    {
      date: "12-07",
      score: 70
    },
    {
      date: "12-08",
      score: 70
    },
    {
      date: "12-09",
      score: 70
    },
    {
      date: "12-10",
      score: 68,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "阿曼湾海运威胁等级提升至实质级",
      description: "联合海事信息中心（JMIC）因多起油轮受损事件正式上调阿曼湾海事风险至实质级，外锚地航运安全风险扩大。",
      verification: "confirmed",
      timestamp: "2026-12-10T14:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "海运受限导致海湾原油出口节奏放缓",
      description: "彭博社和Kpler跟踪数据表明，霍尔木兹海峡护航排队使阿联酋等地产区11月及12月上旬原油装运降至数月低位。",
      verification: "confirmed",
      timestamp: "2026-12-10T11:00:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "美伊就通航前置条件陷于僵局",
      description: "伊朗外交部关于分阶段解除通航管制的提议未获美方采纳，美军明确表态将持续保持外围封锁打击姿态。",
      verification: "confirmed",
      timestamp: "2026-12-10T08:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "油价维持显著偏强带但涨势受限",
      description: "据路透社报道，Brent围绕88–89美元震荡，受EIA库存意外走高与宏观加息预期压制，原油市场多空僵持。",
      verification: "confirmed",
      timestamp: "2026-12-10T18:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-10",
  version: "v2.278",
  riskScore: 68,
  keyChange: "US and Iran maintain military standoff and naval blockade around Hormuz; JMIC elevates Gulf of Oman threat level, keeping risk premia sticky; composite risk score prints at 68 (vs prior day -2); pre-adjustment model score 70 (staleDays≥4 与 OpenAI 副审逐维均值)",
  investmentSignal: "→ Maintain defensive allocations in energy and commodities while hedging against persistent high-level geopolitical risk premiums.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D285",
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
      value: "WTI $80.16–$81.39 · Brent $88.42–$89.53",
      unit: "Ref.",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "Hormuz",
      value: "Severe Disruption",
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
      description: "According to CENTCOM and Reuters reports, US-Iran forces maintain active operational confrontation and blockade enforcement, with no massive mainland kinetic strikes in the past 24 hours.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "According to the Joint Maritime Information Center (JMIC), the maritime threat level in the Gulf of Oman was raised to Substantial, with commercial transits remaining suppressed by over 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 3,
      weight: 0.2,
      description: "According to Reuters and market data, WTI traded at $80.16–$81.39 and Brent at $88.42–$89.53, situated firmly in the $85–100 risk band amid soft US inventory builds. Ref: https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHonNh3WbXHrk4-4C8wkzSzY_7R3LiwMjvDh1dC4ZWxm1ZyatRv6Y2_lmzPhMnSXy8rK_-Y2mvaRlteazZIzcUAW673ULapUCvEfY691KLzCZRG1wILtAyXH2XMQUxGHRhpGaU-DvZ6NA_cTgnwqB4fGDjL-ZG8dllFApA956N4e1KVMrgcGlV3tfnulvgTM44=",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "According to US DoD updates, the US Navy maintains maritime interdiction operations and persistent operational deployments with Gulf allies providing intelligence sharing.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "According to Al Jazeera, diplomatic signals around opening transit corridors remain stalled as both sides set non-negotiable preconditions.",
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
      "US maintains naval blockade lines while Iran conducts outer-anchorage maritime harassment",
      "Commercial flow through the chokepoint remains severely disrupted under controlled thresholds",
      "Political demands from both capitals remain completely misaligned"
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
        "Continue: US naval and aerial task forces sustain deterrence patrols along the eastern Persian Gulf.",
        "Continue: IRGC coastal missile and fast-attack craft units remain on high alert without direct clashes."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: JMIC raised the Gulf of Oman threat level to Substantial following anchorage incidents.",
        "Continue: Only coalition-cleared convoys maintain limited transit schedules through the strait."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Brent consolidates around $88–89 as geopolitical premia face resistance from inventory accumulation.",
        "Change: Regional tanker delays lead to multi-month low seaborne exports from UAE terminals."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: The White House reiterates that naval blockades will persist until maritime threats cease.",
        "Continue: Tehran asserts defensive autonomy and warns of sustained counter-blockade costs."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands the termination of Iran's regional asymmetric leverage and missile network",
      "Tehran utilizes maritime chokepoints to challenge unilateral sanctions and economic isolation"
    ],
    military: [
      "US maritime interdiction capabilities versus Iranian decentralized littoral mine and drone tactics",
      "Both parties seek to maximize economic pain on the adversary without triggering total regional war"
    ]
  },
  scoreTrend: [
    {
      date: "12-06",
      score: 70
    },
    {
      date: "12-07",
      score: 70
    },
    {
      date: "12-08",
      score: 70
    },
    {
      date: "12-09",
      score: 70
    },
    {
      date: "12-10",
      score: 68,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Gulf of Oman Threat Raised to Substantial",
      description: "The Joint Maritime Information Center elevated maritime threat levels following projectile strikes against anchorages off Fujairah.",
      verification: "confirmed",
      timestamp: "2026-12-10T14:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Gulf Crude Shipments Slow Amid Escort Bottlenecks",
      description: "Vessel tracking data from Bloomberg and Kpler shows observed crude loadings from UAE ports dropped to multi-month lows.",
      verification: "confirmed",
      timestamp: "2026-12-10T11:00:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Diplomatic Deadlock Over Preconditions for Reopening",
      description: "Iranian proposals for conditional passage were rejected by US officials who insisted on complete cessation of hostile activities.",
      verification: "confirmed",
      timestamp: "2026-12-10T08:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Oil Benchmarks Fluctuate in Elevated Trading Range",
      description: "Reuters reports Brent fluctuating between $88 and $89 as soft demand forecasts offset near-term maritime supply bottlenecks.",
      verification: "confirmed",
      timestamp: "2026-12-10T18:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月10日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.278 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 68（↓2）：美伊在霍尔木兹外围维持海空相持与海上封锁对抗，阿曼湾海事威胁评级上调，原油与航运风险溢价维持高位黏滞状态；综合风险分落盘 68（较昨日 -2）；调整前模型分 70（staleDays≥4 与 OpenAI 副审逐维均值）",
    bannerWarning: "→ 维持能源与大宗商品防御性配置，警惕地缘对冲溢价高位黏滞下的宏观流动性扰动。",
    deescalationIntent: "华盛顿要求彻底遏制伊朗区域影响力并压制其海上控制力",
    structuralRisk: "据联合海事信息中心（JMIC）通报，阿曼湾航行威胁提升至Substantial级别，商业通航量仍较战前减少50%以上并由护航机制严格筛选。",
    contradictionNote: "华盛顿要求彻底遏制伊朗区域影响力并压制其海上控制力；美军前沿高技术封锁拦截网络与伊朗分布式水雷/无人机非对称反制之间的相持",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第285天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 10 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.278 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 68 (↓2): US and Iran maintain military standoff and naval blockade around Hormuz; JMIC elevates Gulf of Oman threat level, keeping risk premia stick…",
    bannerWarning: "→ Maintain defensive allocations in energy and commodities while hedging against persistent high-level geopolitical ris…",
    deescalationIntent: "Washington demands the termination of Iran's regional asymmetric leverage and m…",
    structuralRisk: "According to the Joint Maritime Information Center (JMIC), the maritime threat level in the Gulf of…",
    contradictionNote: "Washington demands the termination of Iran's regional asymmetric leverage and missile network; US maritime interdiction capabilities versus Iranian decentraliz…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 285",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
