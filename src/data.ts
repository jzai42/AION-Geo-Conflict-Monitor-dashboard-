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
  version: "v2.282",
  riskScore: 66,
  keyChange: "霍尔木兹海峡阿曼侧商船遭抛射物袭击起火，但原油市场受2027年供应过剩预期压制未现恐慌飙升；综合风险分落盘 66（较昨日 持平（+0））",
  investmentSignal: "→ 维持能源与大宗商品的防御性战术对冲，逢高减持高贝塔风险资产并防范航道突发脉冲。",
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D290",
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
      value: "WTI $76.91–$78.05 · Brent $84.04–$85.21",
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
      description: "公开报道显示美军海空力量持续拦截伊朗无人机与突防飞行器，阿曼湾海域发生商船遇袭，未达全面陆海决战（来源：Reuters, CENTCOM）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO与行业机构证实至少两艘油轮在海峡咽喉遭遇袭击并导致船员弃船，主流商船流量压制在正常水准50%以下（来源：UKMTO, Bloomberg）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "WTI运行于$76.91–$78.05且Brent运行于$84.04–$85.21，主体处于$75–85温和偏强区间，过剩预期限制了涨幅（来源：Bloomberg，https://financefeeds.com/oil-price-today-brent-85-as-two-tankers-hit-off-oman/）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军维持舰队护航与区域驻军反导掩护，国会两党就万亿美元国防授权案激烈角力（来源：AP, The Hill）。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "美众院通过战争权力限制修正案展现政治博弈，但交战双方缺乏实质接触，停火谈判机制处于事实停滞（来源：Reuters, The Hill）。",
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
        "变化：阿曼湾及霍尔木兹外围商船遭遇轻型抛射物打击，战术袭扰范围有向外延伸迹象。",
        "延续：美军战区巡航编队执行高频反无人机与航道监控任务，总体态势维持受控交火。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：UKMTO连续通报两起商船被击中起火事件，保险商进一步调高海湾附加战险费率。",
        "延续：国际主要集装箱与原油班轮维持好望角绕航方案，海峡商业日通航量维持重度折价。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：地缘袭击对盘面溢价拉动有限，年底空头回补与2027年过剩预期主导宽幅拉锯。",
        "延续：WTI与Brent主力价格带稳固在75–85美元区间，未见恐慌性非理性冲高。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美国国会跨党派力量推动对伊军事行动审查，万亿级军费法案面临表决阻力。",
        "延续：伊朗军政层持续释放封锁海峡反制信号，美伊高层仍无公开直接对话渠道。"
      ]
    }
  ],
  warPhase: {
    level: "霍尔木兹危机",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "海上封锁与袭船战术维持常态化骚扰，双方防空反导对抗激烈。",
      "供求过剩预期对冲了战争风险溢价，能源市场形成结构性钝化。"
    ],
    note: "监测用途，不构成投资建议。"
  },
  coreContradiction: {
    political: [
      "美伊高层战略互信彻底破裂与美内部对长期军事开支的立法分歧加剧",
      "地区盟友对航运安全的迫切需求与美国国内厌战情绪之间的战略错配"
    ],
    military: [
      "伊朗不对称水雷、无人机袭船战术与美军护航防空资源高成本消耗之间的矛盾"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "UKMTO通报阿曼外海两艘油轮遇袭，美伊通报差异显著",
      description: "UKMTO确认利马与海萨卜外海两艘商船遭袭击起火，船员撤离；伊朗宣称五艘油轮触雷，美军中央司令部明确驳斥并表示国际航道安全畅通。",
      verification: "confirmed",
      timestamp: "2026-12-15（当日公开报道）",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "国际基准油价维持温和区间，供应过剩预期抑制涨幅",
      description: "受IEA及EIA关于2027年供应过剩预期影响，WTI维持在$76.91–$78.05、Brent在$84.04–$85.21，袭船消息未引发恐慌买盘。",
      verification: "confirmed",
      timestamp: "2026-12-15（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "美国众议院就对伊战争权限决议投票引发政策争论",
      description: "美众院以微弱优势通过限制对伊作战决议案，民主党与部分共和党人要求重新评估涉伊拨款，导致万亿国防法案审议延迟。",
      verification: "confirmed",
      timestamp: "2026-12-15（当日公开报道）",
      significance: ""
    }
  ],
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
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-15",
  version: "v2.282",
  riskScore: 66,
  keyChange: "Commercial tankers were struck by projectiles off Oman in the Hormuz vicinity, but crude markets were held in check by 2027 surplus projections, keeping the composite risk score unchanged at 66.",
  investmentSignal: "→ Maintain defensive tactical hedging in energy and commodities while trimming exposure to high-beta risk assets amid lingering Hormuz risks.",
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D290",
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
      value: "WTI $76.91–$78.05 · Brent $84.04–$85.21",
      unit: "Ref.",
      color: "#ff4136",
      layout: "unitPrimary"
    },
    {
      label: "Hormuz",
      value: "严重受限",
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
      description: "Public reports confirm active naval interceptions and projectile attacks against vessels near the Gulf of Oman, remaining below all-out kinetic land war (Sources: Reuters, CENTCOM).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "UKMTO confirmed two tankers struck and damaged off Oman forcing crew abandonments, keeping commercial transits curtailed below 50% of capacity (Sources: UKMTO, Bloomberg).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "WTI traded within $76.91–$78.05 and Brent within $84.04–$85.21, centered firmly inside the $75–85 moderate zone on structural oversupply sentiment (Sources: Bloomberg, https://financefeeds.com/oil-price-today-brent-85-as-two-tankers-hit-off-oman/).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US military forces maintain continuous escort operations and naval air patrols, while Congress disputes multi-billion defense allocations (Sources: AP, The Hill).",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "US House vote on war-powers limits highlights political resistance, yet official diplomatic negotiation channels between Washington and Tehran remain frozen (Sources: Reuters, The Hill).",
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
        "Change: Asymmetric drone and projectile strikes expanded toward the outer perimeter of the Strait near Oman.",
        "Continue: US naval task forces sustain high-readiness aerial interception and defensive escort protocols."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: UKMTO verified two outbound tankers catching fire from hostile hits, prompting additional marine war risk surcharges.",
        "Continue: Major international container and tanker operators maintain long-distance Cape of Good Hope rerouting."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Crude futures showed minimal upside sensitivity to tanker attacks due to heavy pre-holiday liquidity drain.",
        "Continue: WTI and Brent benchmarks stay anchored within the $75–85 band on lingering 2027 surplus projections."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: US House approved a narrow war-powers resolution seeking to constrain executive war expenditures on Iran.",
        "Continue: Tehran leadership maintains combative posture without formal bilateral communication channels."
      ]
    }
  ],
  warPhase: {
    level: "Chokepoint Crisis",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Protracted merchant vessel attrition persists alongside active carrier escort defenses.",
      "Macro oversupply prospects balance out geopolitical disruption surcharges."
    ],
    note: "For monitoring only; not investment advice."
  },
  coreContradiction: {
    political: [
      "Complete erosion of US-Iran diplomatic trust coinciding with growing US legislative resistance against war spending",
      "Regional allies demanding maritime guarantees against US domestic fatigue over foreign intervention"
    ],
    military: [
      "Iranian asymmetric mining and projectile harassment versus expensive carrier air-wing patrol attrition"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "UKMTO Confirms Tankers Hit Off Oman as US and Iran Trade Counterclaims",
      description: "UKMTO verified two commercial vessels struck by projectiles off Limah and Khasab; Iran's IRGC claimed five mine blasts, which US CENTCOM strongly refuted as baseless.",
      verification: "confirmed",
      timestamp: "2026-12-15 (same-day reporting)",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "Crude Benchmarks Hold Near Multi-Month Lows on Surplus Forecasts",
      description: "IEA and EIA projections of an expanding 2027 supply surplus keep Brent near $84–85 and WTI near $77–78, offsetting supply disruption concerns.",
      verification: "confirmed",
      timestamp: "2026-12-15 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "US House Approves War-Powers Measure Amid Defense Budget Deadlock",
      description: "Lawmakers narrowly passed a resolution seeking to rein in military operations against Iran, complicating bipartisan approval of the trillion-dollar defense policy bill.",
      verification: "confirmed",
      timestamp: "2026-12-15 (same-day reporting)",
      significance: ""
    }
  ],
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
      score: 66,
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.282 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：霍尔木兹海峡阿曼侧商船遭抛射物袭击起火，但原油市场受2027年供应过剩预期压制未现恐慌飙升；综合风险分落盘 66（较昨日 持平（+0））",
    bannerWarning: "→ 维持能源与大宗商品的防御性战术对冲，逢高减持高贝塔风险资产并防范航道突发脉冲。",
    deescalationIntent: "美伊高层战略互信彻底破裂与美内部对长期军事开支的立法分歧加剧",
    structuralRisk: "UKMTO与行业机构证实至少两艘油轮在海峡咽喉遭遇袭击并导致船员弃船，主流商船流量压制在正常水准50%以下（来源：UKMTO, Bloomberg）。",
    contradictionNote: "美伊高层战略互信彻底破裂与美内部对长期军事开支的立法分歧加剧；伊朗不对称水雷、无人机袭船战术与美军护航防空资源高成本消耗之间的矛盾",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.282 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): Commercial tankers were struck by projectiles off Oman in the Hormuz vicinity, but crude markets were held in check by 2027 surplus project…",
    bannerWarning: "→ Maintain defensive tactical hedging in energy and commodities while trimming exposure to high-beta risk assets amid l…",
    deescalationIntent: "Complete erosion of US-Iran diplomatic trust coinciding with growing US legisla…",
    structuralRisk: "UKMTO confirmed two tankers struck and damaged off Oman forcing crew abandonments, keeping commerci…",
    contradictionNote: "Complete erosion of US-Iran diplomatic trust coinciding with growing US legislative resistance against war spending; Iranian asymmetric mining and projectile h…",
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
