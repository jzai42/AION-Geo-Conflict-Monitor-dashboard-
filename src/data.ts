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
  date: "2026-12-07",
  version: "v2.275",
  riskScore: 70,
  change: "none",
  keyChange: "美军定性战机坠毁为友军误击且白宫表态暂不扩大陆空全面作战，富查伊拉外锚地遇袭显示骚扰战常态化；综合风险分落盘 70（较昨日 持平（+0））",
  investmentSignal: "→ 维持能源商品波动率对冲并增持大宗防御底仓，防范海峡灰色袭击外溢对风险资产流动性的持续压制。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D282",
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
      value: "WTI $81.17–$81.33 · Brent $89.44–$89.53",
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
      description: "美伊海空力量在阿曼湾与海峡空域持续交火，联军拦截多批无人机但双方仍将交战面限定在拒止与反封锁维度。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "主航道商业货运流量维持在战前50%以下，周末针对阿联酋富查伊拉外锚地商船的弹丸与水雷袭击加剧了船运改道与保险溢价。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "油价呈现冲高回落震荡走势，Brent落在$85–100显著偏强区间，IEA预期明年过剩与美库存上升对地缘溢价形成顶部压制。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军全面执行海上封锁与针对性防空压制，同时积极协调地区盟友防御，但白宫明确拒绝投入地面部队或全面作战。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "多哈多边调解渠道虽维持运转并探讨核权益与海峡复航对价，但美伊双方核心安全诉求对立严重，停滞风险居高不下。",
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
      "美军对伊海上封锁步入相持阶段，战术交火从主峡口外溢至阿联酋东部外海过驳锚地。",
      "美白宫定调暂不展开大规模作战行动，为局势设定了不演变为全面战争的防御性上限。",
      "能源基本面宽松预期与海运脆弱性形成动态对冲，维系着高危对峙下的脆弱平衡。"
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
        "变化：CENTCOM证实F-16战机坠毁系美战机在交火混乱中误击所致，排除了伊军突破联军防空纵深的重大战力质变。",
        "延续：美军持续拦截胡塞与伊朗在阿曼湾方向发射的多型单向攻击无人机与反舰巡航导弹。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：阿联酋富查伊拉与霍尔法坎船对船转运锚地连续出现3至5艘油轮遭损，灰色袭击外延至海峡外围。",
        "延续：主要跨国集装箱及大型原油承运商维持改道好望角决策，海峡内通行量低于正常水准50%。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：WTI与Brent盘中冲高后受IEA供过于求预测压制，Brent未能守住$90大关，呈现高位疲弱震荡。",
        "延续：沙特阿美对亚洲官方售价下调至数十年低位，供给端韧性继续平抑霍尔木兹保费溢价。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美副总统万斯向媒体确认目前不存在开启全面重大军事行动的紧迫计划，释放战术克制意图。",
        "延续：伊朗外长在多哈论坛重申在封锁完全解除前将保留对海峡航运施加主权反制的权利。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方欲通过封锁切断伊朗财政来源，而德黑兰通过骚扰外围海运推升全球通胀向美施加政治反制。",
      "双方均需向国内展现强硬威慑，但在大选与经济压力下均不愿承担全面大战的系统性代价。"
    ],
    military: [
      "美军具备局部精确压制优势，但面对广泛分散的低成本无人机与巡飞弹陷入防空拦截资源消耗战。",
      "伊朗难以正面突破联军海上封锁线，转而采取针对外围锚地与软目标的分布式不对称袭扰。"
    ]
  },
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-06",
      score: 70
    },
    {
      date: "12-07",
      score: 70,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军定性F-16战机坠海为友军误击",
      description: "美中央司令部公布初步调查结论，称12月4日在海峡坠毁的F-16并非被伊军击落，而是交火时友军飞机误瞄所致，飞行员已被救起。",
      verification: "confirmed",
      timestamp: "2026-12-06T18:00:00Z",
      significance: ""
    },
    {
      id: "EVT-02",
      title: "万斯表态美军暂不考虑重大战斗行动",
      description: "美副总统万斯对记者表示，当前霍尔木兹周边威胁尚未达到白宫下达大规模作战指令的门槛，军方将保持战术防御与护航。",
      verification: "confirmed",
      timestamp: "2026-12-07T14:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "富查伊拉锚地多艘商船遭袭引发改道恐慌",
      description: "阿曼湾富查伊拉外海船对船过驳区连续发生油轮遭不明弹体袭击事件，包括印度籍Desh Viraat号受损，袭击范围显现外溢。",
      verification: "confirmed",
      timestamp: "2026-12-07T10:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "油价受累供应过剩预期震荡收低",
      description: "WTI震荡于$81.17–$81.33区间，Brent回落至$89.44–$89.53，IEA库存盈余报告和沙特降价抵消了地缘袭击溢价。",
      verification: "confirmed",
      timestamp: "2026-12-07T21:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-07",
  version: "v2.275",
  riskScore: 70,
  change: "none",
  keyChange: "US military confirmed F-16 crash was caused by friendly fire while White House ruled out major combat operations; tanker strikes outside Hormuz keep; composite risk score prints at 70 (vs prior day flat (+0))",
  investmentSignal: "→ Maintain hedging exposure on energy volatility and commodities while adopting a tactical defense posture on high-beta risk assets amid structural standoff.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D282",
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
      value: "WTI $81.17–$81.33 · Brent $89.44–$89.53",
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
      description: "US and Iranian naval-air forces maintain high-pressure standoff with regular drone and missile interceptions across the Persian Gulf and Gulf of Oman.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Strait transit remains below 50% of peacetime volume as asymmetric projectile strikes expand outward toward UAE ship-to-ship transfer anchorages.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Crude benchmarks traded choppy as Brent held in the $85–100 tier while persistent 2027 surplus forecasts and rising US inventories capped geopolitical risk premiums.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US continues targeted naval blockade enforcement and escort operations without committing ground troops or transitioning to full-scale offensive campaigns.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Diplomatic mediation in Doha under UN and regional auspices remains active but fundamentally stalled over enrichment rights and blockade termination.",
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
      "The US naval blockade of Iranian exports has settled into a protracted attritional phase with skirmishes expanding to the Gulf of Oman.",
      "The White House's public restraint on major combat operations sets a firm upper ceiling on near-term geopolitical escalation.",
      "Macro crude surplus projections counterweigh physical shipping hazards, maintaining a fragile balance in asset pricing."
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
        "Change: CENTCOM confirmed that the F-16 loss near the Strait of Hormuz was due to friendly fire, ruling out an Iranian air-defense breakthrough.",
        "Continue: US forces continue daily drone interceptions and defensive perimeter patrols across the Strait of Hormuz and Gulf of Oman."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Weekend projectile strikes hit several tankers anchored off Fujairah and Khor Fakkan, extending maritime risks outside the narrow strait.",
        "Continue: Major commercial fleets continue avoiding unescorted transit, keeping commercial flow below 50% of pre-war norms."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Benchmark crude failed to sustain morning gains as IEA supply glut warnings pulled Brent back under $90 a barrel.",
        "Continue: Saudi Aramco's steep Asia price reductions and rising US crude stocks maintain downward pressure against conflict risk premiums."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: US Vice President JD Vance stated the administration is not considering major combat operations at current threat levels.",
        "Continue: Iranian officials in Doha reiterated that shipping disruption will continue until the naval blockade is fully lifted."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington seeks economic exhaustion of Tehran via blockade, while Iran deploys maritime harassment to impose political and inflationary costs on the West.",
      "Both governments require visible deterrence for domestic constituencies while actively avoiding the catastrophic costs of full-scale war."
    ],
    military: [
      "US technological and naval superiority is strained by asymmetric attritional defense against low-cost unmanned aerial and naval drones.",
      "Iran lacks conventional naval capacity to break the US cordon, relying on decentralized gray-zone strikes on vulnerable merchant vessels."
    ]
  },
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-06",
      score: 70
    },
    {
      date: "12-07",
      score: 70,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "CENTCOM Confirms F-16 Downed by Friendly Fire",
      description: "US Central Command stated preliminary findings show the USAF F-16 lost on Dec 4 was downed due to incorrect targeting by another US aircraft; pilot safely recovered.",
      verification: "confirmed",
      timestamp: "2026-12-06T18:00:00Z",
      significance: ""
    },
    {
      id: "EVT-02",
      title: "Vance Rejects Immediate Major Combat Operations",
      description: "US Vice President Vance affirmed the administration sees no justification for major combat operations despite heightened drone and missile incidents near Hormuz.",
      verification: "confirmed",
      timestamp: "2026-12-07T14:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "Tanker Attacks Spread to Fujairah Anchorage",
      description: "Multiple tankers, including the Indian-flagged Desh Viraat, were struck by unidentified projectiles off UAE's east coast, expanding risks into ship-to-ship transfer zones.",
      verification: "confirmed",
      timestamp: "2026-12-07T10:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Oil Slips as Supply Surplus Fears Offset Geopolitical Risk",
      description: "WTI hovered at $81.17–$81.33 while Brent settled near $89.44–$89.53 as IEA oversupply projections and Aramco discounts outweighed tanker attack headlines.",
      verification: "confirmed",
      timestamp: "2026-12-07T21:00:00Z",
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
    node406: "12月7日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.275 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 70（持平）：美军定性战机坠毁为友军误击且白宫表态暂不扩大陆空全面作战，富查伊拉外锚地遇袭显示骚扰战常态化；综合风险分落盘 70（较昨日 持平（+0））",
    bannerWarning: "→ 维持能源商品波动率对冲并增持大宗防御底仓，防范海峡灰色袭击外溢对风险资产流动性的持续压制。",
    deescalationIntent: "美方欲通过封锁切断伊朗财政来源，而德黑兰通过骚扰外围海运推升全球通胀向美施加政治反制。",
    structuralRisk: "主航道商业货运流量维持在战前50%以下，周末针对阿联酋富查伊拉外锚地商船的弹丸与水雷袭击加剧了船运改道与保险溢价。",
    contradictionNote: "美方欲通过封锁切断伊朗财政来源，而德黑兰通过骚扰外围海运推升全球通胀向美施加政治反制。；美军具备局部精确压制优势，但面对广泛分散的低成本无人机与巡飞弹陷入防空拦截资源消耗战。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第282天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 7 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.275 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 70 (Flat): US military confirmed F-16 crash was caused by friendly fire while White House ruled out major combat operations; tanker strikes outside Ho…",
    bannerWarning: "→ Maintain hedging exposure on energy volatility and commodities while adopting a tactical defense posture on high-beta…",
    deescalationIntent: "Washington seeks economic exhaustion of Tehran via blockade, while Iran deploys…",
    structuralRisk: "Strait transit remains below 50% of peacetime volume as asymmetric projectile strikes expand outwar…",
    contradictionNote: "Washington seeks economic exhaustion of Tehran via blockade, while Iran deploys maritime harassment to impose political and inflationary costs on the West.; US…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 282",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
