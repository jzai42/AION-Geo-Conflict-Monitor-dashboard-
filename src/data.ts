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
  date: "2026-12-04",
  version: "v2.272",
  riskScore: 70,
  keyStats: [
    {
      label: "冲突天数",
      value: "D279",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "↑2",
      unit: "较上期",
      color: "#ff4136"
    },
    {
      label: "油价",
      value: "WTI $81.65–$84.58 · Brent $87.38–$91.60",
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
      description: "美伊维持直接交火与高强度防空交锋，美方暂未放行盟友发动新一轮对伊全域打击。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 3,
      weight: 0.2,
      description: "海峡通航处于联军联合护航与部分审查通行机制下，整体流量维系在常规水平的50%–90%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "国际基准油价整体落入$85–100显著偏强区间，美国库存累积对冲了局部供应扰动恐慌。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接维持海上战备巡航与区域防空支援，第三方大国持续施加外交斡旋与中立呼吁。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 4,
      weight: 0.2,
      description: "第三方斡旋提议浮出水面，但双方核心安全保证与赔偿诉求分歧严重，实质停火前景依然停滞。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-20261204-01",
      title: "巴基斯坦提议斡旋美伊并在伊斯兰堡主办和平谈判",
      description: "巴基斯坦总理办公室宣布正式邀请美伊两国代表赴伊斯兰堡举行和平对话；伊朗总统佩泽希齐扬回应称愿开展接触，但美方目前仍以封锁施压为主。",
      verification: "confirmed",
      timestamp: "2026-12-04（当日公开报道）",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261204-02",
      title: "特朗普反对在以色列新政府组建前发起对伊新打击",
      description: "白宫及多方权威报道确认，美国总统特朗普已告知以色列方面在联合政府正式成立前不要对伊朗展开新一轮军事行动，以防局势全面失控。",
      verification: "confirmed",
      timestamp: "2026-12-04（当日公开报道）",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261204-03",
      title: "美国原油商业库存超预期增加，平抑中东风险溢价",
      description: "EIA公布最新商业原油库存周度增加330万桶，美原油日产处于历史高位，有效缓解了波斯湾航运受阻导致的近月现货紧张预期，油价小幅收跌。",
      verification: "confirmed",
      timestamp: "2026-12-04（当日公开报道）",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军维持海湾海上封锁与战略护航，遏制伊朗海上突围能力",
      "各方避免过早触发不可控本土打击，以色列单边升级诉求受限",
      "周边国家外交斡旋逐步展开，为高压僵局提供潜在缓和试探窗口"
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
        "延续：美军常态化部署波斯湾护航力量，拦截无人机与轻型攻击艇威胁。",
        "延续：以军越境纵深空袭暂处停滞状态，各方未突破本土纵深打击红线。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：海峡商业通航继续依托编队护航，通行流量维持在战前约60%–70%水平。",
        "延续：高危水域战争险附加费率高企，主要船东避险绕行情绪未根本逆转。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美国原油库存四连增抵消部分地缘恐慌，油价盘中触顶后小幅回落整固。",
        "延续：布伦特徘徊于90美元上方显著偏强带，地缘风险溢价具备强底部支撑。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：巴基斯坦主动提出斡旋倡议，美伊最高层释放接触试探但保留严苛前提。",
        "延续：美方坚守全面遏制伊方核与导弹能力目标，伊方坚持主权赔偿立场。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美国极限施压封锁要求与伊朗要求解除制裁赔偿损失之间的零和僵局",
      "地区盟友激进打击倾向与美国国内选后战备收敛诉求之间的政策温差"
    ],
    military: [
      "海上封锁与反封锁的不对称消耗战长期化",
      "防空拦截弹药存量消耗与无人机/巡航导弹常态化袭扰成本不对称"
    ]
  },
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-04",
      score: 70,
      active: true
    }
  ],
  keyChange: "美方暂缓批准扩大打击促成战术平衡，巴基斯坦倡议美伊对话但实质谈判条件尚未弥合；综合风险分落盘 70（较昨日 +2）；调整前模型分 68（staleDays≥4 与 OpenAI 副审逐维均值）",
  investmentSignal: "→ 维持能源与大宗商品防御性配置，对冲地缘封锁溢价反复，审慎控制风险资产风险敞口。",
  change: "none",
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-04",
  version: "v2.272",
  riskScore: 70,
  keyStats: [
    {
      label: "Conflict Days",
      value: "D279",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "↑2",
      unit: "vs Prev",
      color: "#ff4136"
    },
    {
      label: "Oil",
      value: "WTI $81.65–$84.58 · Brent $87.38–$91.60",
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
      description: "Direct engagements and intercept operations continue, though new deep-strike campaigns remain temporarily paused.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 3,
      weight: 0.2,
      description: "Transit operations remain restricted under naval convoy protection, with merchant volumes hovering between 50% and 90%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Benchmark crude prices remain firmly in the $85–100 elevated band as US commercial inventory builds balance supply disruption fears.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The US maintains direct naval deployment and convoy protection, while other major powers pursue diplomatic de-escalation at the UN.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 4,
      weight: 0.2,
      description: "Mediation initiatives emerged via third parties, but diametrically opposed preconditions keep substantive talks stalled.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "ev-20261204-01",
      title: "Pakistan Offers to Mediate US-Iran War and Host Talks in Islamabad",
      description: "Pakistan Prime Minister Shehbaz Sharif extended invitations to Washington and Tehran to host peace negotiations in Islamabad; Iran expressed willingness for dialogue conditional on halting hostile actions.",
      verification: "confirmed",
      timestamp: "2026-12-04 (same-day reporting)",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261204-02",
      title: "US Administration Restrains Broadened Strikes Against Iran",
      description: "White House signals and wire reporting confirmed US opposition to imminent new deep strikes against Iran prior to the establishment of Israel's new cabinet, containing immediate escalation risks.",
      verification: "confirmed",
      timestamp: "2026-12-04 (same-day reporting)",
      significance: "",
      highlight: true
    },
    {
      id: "ev-20261204-03",
      title: "US Crude Inventory Build Dampens Geopolitical Risk Premium",
      description: "EIA data reported a 3.3 million barrel increase in US commercial crude stocks alongside record domestic production, offsetting tanker disruption worries and nudging benchmark futures lower.",
      verification: "confirmed",
      timestamp: "2026-12-04 (same-day reporting)",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US forces sustain maritime blockade and escort missions, containing Iranian commercial shipping",
      "Immediate full-scale kinetic escalation is temporarily restrained by Washington's diplomatic posture",
      "Regional mediation efforts emerge, testing diplomatic feasibility amid ongoing tactical attrition"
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
        "Continue: Coalition naval units maintain continuous maritime escort and drone intercept operations in the Gulf.",
        "Continue: Deep-strike ground operations remain restrained without crossing domestic territorial red lines."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Commercial vessel traffic flows at 60%–70% of baseline under coalition convoy arrangements.",
        "Continue: War risk premiums remain elevated, keeping tanker rerouting patterns structurally intact."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: US inventory builds temper immediate disruption spikes, driving prices into rangebound consolidation.",
        "Continue: Brent crude sustains strong support above $87/bbl on continued Strait security overhead."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Pakistan floats formal mediation talks, sparking preliminary diplomatic testing between the parties.",
        "Continue: Washington demands strategic rollbacks while Tehran insists on sanctions relief and damage restitution."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Zero-sum deadlock between US maximum pressure blockade and Iranian demands for reparations and relief",
      "Strategic divergence between regional partners seeking escalation and US domestic desires to avoid quagmire"
    ],
    military: [
      "Long-term asymmetric attrition between maritime blockade enforcement and swarm/drone harassment",
      "Cost disparity between high-end air defense interceptors and mass-produced hostile aerial platforms"
    ]
  },
  scoreTrend: [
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
      score: 68
    },
    {
      date: "12-04",
      score: 70,
      active: true
    }
  ],
  keyChange: "US checks on allied escalation stabilize the tactical front, while Pakistan's mediation offer opens diplomatic testing amid frozen talks; composite risk score prints at 70 (vs prior day +2); pre-adjustment model score 68 (staleDays≥4 与 OpenAI 副审逐维均值)",
  investmentSignal: "→ Maintain defensive positioning in energy and commodities to hedge tail risks while avoiding excessive beta exposure in risk assets.",
  change: "none",
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月4日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.272 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 70（↑2）：美方暂缓批准扩大打击促成战术平衡，巴基斯坦倡议美伊对话但实质谈判条件尚未弥合；综合风险分落盘 70（较昨日 +2）；调整前模型分 68（staleDays≥4 与 OpenAI 副审逐维均值）",
    bannerWarning: "→ 维持能源与大宗商品防御性配置，对冲地缘封锁溢价反复，审慎控制风险资产风险敞口。",
    deescalationIntent: "美国极限施压封锁要求与伊朗要求解除制裁赔偿损失之间的零和僵局",
    structuralRisk: "海峡通航处于联军联合护航与部分审查通行机制下，整体流量维系在常规水平的50%–90%。",
    contradictionNote: "美国极限施压封锁要求与伊朗要求解除制裁赔偿损失之间的零和僵局；海上封锁与反封锁的不对称消耗战长期化",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第279天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 4 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.272 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 70 (↑2): US checks on allied escalation stabilize the tactical front, while Pakistan's mediation offer opens diplomatic testing amid frozen talks; c…",
    bannerWarning: "→ Maintain defensive positioning in energy and commodities to hedge tail risks while avoiding excessive beta exposure i…",
    deescalationIntent: "Zero-sum deadlock between US maximum pressure blockade and Iranian demands for …",
    structuralRisk: "Transit operations remain restricted under naval convoy protection, with merchant volumes hovering …",
    contradictionNote: "Zero-sum deadlock between US maximum pressure blockade and Iranian demands for reparations and relief; Long-term asymmetric attrition between maritime blockade…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 279",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
