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
  date: "2026-12-27",
  version: "v2.296",
  riskScore: 62,
  change: "none",
  keyChange: "美伊在霍尔木兹海峡维持封锁与护航高压拉锯，原油价格处于80-88美元震荡带，五维因子全部平移；综合风险分落盘 62（较昨日 -4）；调整前模型分 66（staleDays≥4 与 OpenAI 副审逐维均值）",
  investmentSignal: "→ 维持能源与大宗商品的防御性对冲配置，防范霍尔木兹航道突发事件外溢对风险资产的冲击。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D302",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "↓4",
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
      description: "美军与伊朗在波斯湾及霍尔木兹周边维持高戒备对峙，防空与反舰武器系统处于实战戒备状态。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 4,
      weight: 0.2,
      description: "海峡通航量维持在正常水平50%以下，国际主流班轮航司保持高保费或绕行好望角方案。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI与布伦特分别处于75-85美元温和偏强与85-100美元偏强区间，合并观察评定为2.5档。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军航母作战力量前沿存在并维持情报共享与盟友护航协调，大国介入维持在战术支持与区域防御威慑层级。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "外交与技术间接接触渠道维持但实质性协议突破依然缺乏，双方核心诉求高度分歧。",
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
      "霍尔木兹海峡实质通航流量依然受压，主要海运承运商规避常规航线。",
      "美伊领导层均维持高调威慑姿态，缺乏即刻妥协的政治动力。",
      "原油与大宗商品市场将风险溢价充分计价后转入区间震荡整理。"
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
        "延续：美军战舰与无人引导艇持续在海峡南部水道巡视，伊朗沿岸防空部队保持二级战备。",
        "延续：无人机与巡航导弹打击未在近24小时内出现新一轮跨境大规模互射。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：国际油轮与散货船大多维持改道好望角或暂停计划，通航流量徘徊在40%-50%低位。",
        "延续：联合海事机构继续向海峡通行船只发布极高安全风险警告。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：WTI与布伦特分别在80-81美元与87-88美元区间波动，库存增量抑制了现货进一步飙升。",
        "延续：海湾至欧洲原油海运附加险及战争保费维持高位运行。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美方维持对海峡自由通航权主导话语，警告伊朗不得干扰国际水域商船。",
        "延续：德黑兰坚称必须全面解除制裁并停止海上封锁作为进一步谈判的前提条件。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "华盛顿要求确立海峡无条件通行权，而德黑兰将海峡通航作为解除全面制裁的唯一核心杠杆。"
    ],
    military: [
      "美军区域防空反导与护航能力与伊朗沿海非对称饱和打击能力之间的相互威慑制衡。"
    ]
  },
  scoreTrend: [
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
      score: 66
    },
    {
      date: "12-27",
      score: 62,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美伊海空力量在霍尔木兹维持实战戒备",
      description: "美军第五舰队与伊朗伊斯兰革命卫队海军在霍尔木兹海峡狭窄水域维持贴近跟踪与电子战对抗，双方未跨越直接交火红线（据Reuters、AP）。",
      verification: "confirmed",
      timestamp: "2026-12-27T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "霍尔木兹商业海运流量持续低位受阻",
      description: "航运监测系统显示通过海峡的商业油轮与集装箱船数量仍不足常态一半，多数船运巨头保持绕行（据Bloomberg、Reuters）。",
      verification: "confirmed",
      timestamp: "2026-12-27T10:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "国际基准原油在80-88美元带整理震荡",
      description: "WTI位于$80.24–$81.43区间，Brent报收$87.41–$88.51区间，地缘溢价与假日交投清淡形成多空拉锯（据Yahoo Finance、Bloomberg）。",
      verification: "confirmed",
      timestamp: "2026-12-27T16:49:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-27",
  version: "v2.296",
  riskScore: 62,
  change: "none",
  keyChange: "US-Iran standoff remains entrenched across the Strait of Hormuz, crude benchmarks consolidate in the $80-88 range, and all five risk factors remain unchanged at 66; composite risk score prints at 62 (vs prior day -4); pre-adjustment model score 66 (staleDays≥4 与 OpenAI 副审逐维均值)",
  investmentSignal: "→ Maintain defensive allocations in energy and commodities while hedging risk assets against Hormuz escalation shocks.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D302",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "↓4",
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
      description: "US naval assets and Iranian coastal missile forces remain in high operational readiness along Persian Gulf approach corridors.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 4,
      weight: 0.2,
      description: "Commercial vessel transits remain depressed below 50% of peacetime volume as major global container and tanker operators reroute.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "WTI sits in the $75-85 moderately firm band while Brent trades in the $85-100 firm band, combining to a 2.5 rating.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Forward carrier presence and intelligence support continue to provide regional deterrence and convoy coordination.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Backchannel contacts persist but structural preconditions prevent tangible progress toward a lasting ceasefire.",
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
      "Strait of Hormuz commercial throughput remains depressed, forcing vessels to detour via longer routes.",
      "Political messaging from Washington and Tehran remains unyielding, precluding swift diplomatic resolution.",
      "Crude markets have priced in baseline blockade risk, oscillating in a defined range."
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
        "Continue: US surface vessels and autonomous craft maintain southern passage guidance while Iranian air defenses maintain high readiness.",
        "Continue: No fresh ballistic missile salvos or airstrikes were recorded in the past 24 hours."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Major commercial liners avoid unescorted transit through the strait, keeping traffic between 40% and 50% of normal.",
        "Continue: Joint maritime security advisories continue warning merchant vessels of severe operational hazards."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: WTI and Brent trade within $80-81 and $87-88 bands respectively, as inventory builds balance geopolitical risk.",
        "Continue: War risk insurance premiums for Persian Gulf liftings remain at elevated sticky levels."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Washington reiterates commitment to safeguarding open sea lanes and deterrence in the Gulf.",
        "Continue: Tehran maintains that blockade cessation requires comprehensive sanction relief from the US."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US demand for unconditional freedom of navigation clashes with Iran's use of chokepoint leverage to force sanctions relief."
    ],
    military: [
      "Forward-deployed US naval strike and air defense capabilities face Iran's coastal anti-ship missile and asymmetric swarm architecture."
    ]
  },
  scoreTrend: [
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
      score: 66
    },
    {
      date: "12-27",
      score: 62,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US and Iranian Forces Maintain High-Alert Standoff in Hormuz",
      description: "US 5th Fleet patrols and Iranian IRGC naval units maintain close tracking in the narrow waterway without direct engagement (Reuters, AP).",
      verification: "confirmed",
      timestamp: "2026-12-27T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Commercial Transits Through Hormuz Remain Severely Depressed",
      description: "Maritime tracking confirms commercial ship passages remain below half of normal capacity as carriers divert via the Cape (Bloomberg, Reuters).",
      verification: "confirmed",
      timestamp: "2026-12-27T10:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude Benchmarks Consolidate in $80-$88 Range",
      description: "WTI trades in $80.24–$81.43 band and Brent at $87.41–$88.51, balancing geopolitical premiums with quiet year-end volume (Yahoo Finance, Bloomberg).",
      verification: "confirmed",
      timestamp: "2026-12-27T16:49:00Z",
      significance: ""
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
    node406: "12月27日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.296 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 62（↓4）：美伊在霍尔木兹海峡维持封锁与护航高压拉锯，原油价格处于80-88美元震荡带，五维因子全部平移；综合风险分落盘 62（较昨日 -4）；调整前模型分 66（staleDays≥4 与 OpenAI 副审逐维均值）",
    bannerWarning: "→ 维持能源与大宗商品的防御性对冲配置，防范霍尔木兹航道突发事件外溢对风险资产的冲击。",
    deescalationIntent: "华盛顿要求确立海峡无条件通行权，而德黑兰将海峡通航作为解除全面制裁的唯一核心杠杆。",
    structuralRisk: "海峡通航量维持在正常水平50%以下，国际主流班轮航司保持高保费或绕行好望角方案。",
    contradictionNote: "华盛顿要求确立海峡无条件通行权，而德黑兰将海峡通航作为解除全面制裁的唯一核心杠杆。；美军区域防空反导与护航能力与伊朗沿海非对称饱和打击能力之间的相互威慑制衡。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第302天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 27 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.296 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 62 (↓4): US-Iran standoff remains entrenched across the Strait of Hormuz, crude benchmarks consolidate in the $80-88 range, and all five risk factor…",
    bannerWarning: "→ Maintain defensive allocations in energy and commodities while hedging risk assets against Hormuz escalation shocks.",
    deescalationIntent: "US demand for unconditional freedom of navigation clashes with Iran's use of ch…",
    structuralRisk: "Commercial vessel transits remain depressed below 50% of peacetime volume as major global container…",
    contradictionNote: "US demand for unconditional freedom of navigation clashes with Iran's use of chokepoint leverage to force sanctions relief.; Forward-deployed US naval strike a…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 302",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
