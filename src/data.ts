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
  date: "2026-12-29",
  version: "v2.298",
  riskScore: 62,
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D304",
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
      value: "WTI $79.05–$81.18 · Brent $87.31–$89.13",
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
      description: "美军中央司令部证实对霍尔木兹海峡内伊朗伊斯兰革命卫队的布雷无人艇实施定点空袭，多战线交火维持在高位受控状态。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "关键航道在多国护航下维持受限通行，商业船舶通行量保持在基准运力的50%–90%之间。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "国际基准油价在WTI $79–81与Brent $87–89区间偏强震荡，地缘溢价抵消基本面疲软。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接维持海上封锁执法与定点威慑，中东盟友协同提供后勤和情报支持。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "区域间接接触机制维持运转，但伊朗坚持要求取消制裁与海上封锁，双边停火窗口依然脆弱。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  keyChange: "美军空袭拦截霍尔木兹伊朗布雷无人艇，油价持稳于WTI $79–81/Brent $87–89区间，综合风险黏滞于平台；综合风险分落盘 62（较昨日 持平（+0））",
  investmentSignal: "→ 维持大宗商品与能源多头对冲组合，在海上封锁实质解除或和谈取得突破前对风险资产保持防御配置。",
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军加强反布雷巡航并空袭摧毁伊朗无人海空威胁源",
      "伊朗将解除海上封锁与全面解除制裁作为直接谈判的不可协商前提",
      "油运航线依托护航维持受限通航，地缘溢价维持在中高水平区间"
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
        "变化：美军中央司令部出动战机空袭摧毁伊朗伊斯兰革命卫队在霍尔木兹海峡部署的一艘布雷无人艇。",
        "延续：美伊双方在波斯湾及霍尔木兹外围维持无人机侦察与海空对峙，未发生陆上纵深打击扩大化。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：UKMTO持续对霍尔木兹及阿曼湾商船发布安全预警，商业通行量维持在正常水平的50%–70%受控区间。",
        "延续：国际油轮船东普遍采取联合护航或绕行策略，航运保险战险附加费率处于高位平台。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：基准油价整体保持震荡偏强，WTI交投于$79.05–$81.18，Brent交投于$87.31–$89.13。",
        "延续：美国战略石油储备（SPR）处于历史低位，限制了市场通过释放储备平抑地缘断供风险的弹性。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：伊朗外交部发言人公开拒绝美方无先决条件的直接对话倡议，坚持以终止封锁为首要条件。",
        "延续：美国行政当局维持对伊朗海上运输网络的高压执法态势，并未放弃威慑手段。"
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军中央司令部定点空袭摧毁伊朗布雷无人艇",
      description: "美军中央司令部通报，美军在霍尔木兹海峡上空实施精准防卫性打击，摧毁了一艘伊朗革命卫队操纵的布雷无人艇，防止其破坏国际商船通航安全（来源：DoD/CENTCOM、Reuters）。",
      verification: "confirmed",
      timestamp: "2026-12-29 04:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "UKMTO通报霍尔木兹周边商船受袭与水雷险情",
      description: "英国海上贸易行动办公室（UKMTO）与多方航运消息显示，阿曼湾与海峡交汇处发生商船受损事件并造成船员伤亡，多艘油轮因水雷警报推迟过境（来源：UKMTO、AP）。",
      verification: "confirmed",
      timestamp: "2026-12-29 08:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "伊朗外交部严正拒绝美方直接接触提议",
      description: "伊朗外交部发言人埃斯梅尔·巴加埃在德黑兰重申，在美方解除单边制裁并完全结束针对伊朗港口的海上封锁前，双边直接对话毫无意义（来源：伊朗外交部、Al Jazeera）。",
      verification: "confirmed",
      timestamp: "2026-12-29 10:00 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "国际油价在霍尔木兹风险溢价支撑下维持区间震荡",
      description: "交易数据显示，受海峡航道安全担忧及美国SPR处于低位支撑，WTI与Brent分别企稳于$79–81及$87–89价格带，维持高位黏滞态势（来源：Bloomberg、Reuters）。",
      verification: "confirmed",
      timestamp: "2026-12-29 14:00 UTC",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊方无条件进入直接谈判以换取危机降级，德黑兰则坚持将解除封锁与制裁设为接触的不可逾越前提。"
    ],
    military: [
      "美军依托海上护航与外科手术式打击遏制伊朗布雷，伊朗则利用非对称无人装备和区域代理对国际航道维持常态化威慑。"
    ]
  },
  scoreTrend: [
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
      score: 62
    },
    {
      date: "12-28",
      score: 62
    },
    {
      date: "12-29",
      score: 62,
      active: true
    }
  ],
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-29",
  version: "v2.298",
  riskScore: 62,
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D304",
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
      value: "WTI $79.05–$81.18 · Brent $87.31–$89.13",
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
      description: "US CENTCOM confirmed precision airstrikes destroying an IRGC mine-laying USV in the Strait of Hormuz, maintaining high-intensity controlled confrontation.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Strategic maritime corridor functions under escort regimes with commercial throughput suppressed to 50%–90% of peacetime baselines.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Crude benchmarks oscillate with WTI in the $79–81 band and Brent in the $87–89 band, reflecting a persistent geopolitical risk premium.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The United States maintains direct operational blockade enforcement and naval strikes, supported logistically by regional allies.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Indirect diplomatic tracks remain open via regional intermediaries, but substantive negotiations remain blocked by rigid preconditions.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  keyChange: "US CENTCOM eliminated an Iranian mine-laying drone in Hormuz as crude holds between WTI $79–81 and Brent $87–89, anchoring the; composite risk score prints at 62 (vs prior day flat (+0))",
  investmentSignal: "→ Maintain defensive hedges in energy and commodities while avoiding unhedged exposure to risk assets until structural blockade risks ease.",
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "US forces conduct counter-mine strikes against IRGC autonomous maritime systems in Hormuz",
      "Tehran conditions any direct diplomatic track on the lifting of naval blockades and unilateral sanctions",
      "Commercial tanker flows rely on naval escorts, sustaining an elevated geopolitical premium in energy benchmarks"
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
        "Change: US Central Command carried out an airstrike destroying an IRGC mine-laying drone boat in the Strait of Hormuz.",
        "Continue: US and Iranian forces sustain air and naval reconnaissance patrols across the Persian Gulf without deep inland expansion."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: UKMTO maintains active navigational warnings as commercial transits remain constrained within 50%–70% of normal volumes.",
        "Continue: Commercial maritime operators mandate war-risk insurance surcharges and naval convoy support for transits."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Benchmark crude holds firm in established bands, with WTI trading $79.05–$81.18 and Brent $87.31–$89.13.",
        "Continue: Historically depleted US Strategic Petroleum Reserve inventory limits institutional capacity to buffer supply disruptions."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Iranian Foreign Ministry spokespersons reaffirmed that direct negotiations with Washington require terminating the blockade.",
        "Continue: The US administration maintains diplomatic and economic pressure, rejecting unilateral concessions prior to verifiable de-escalation."
      ]
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US CENTCOM Conducts Precision Strike on Iranian Mine-Laying Drone",
      description: "US Central Command confirmed an airstrike neutralizing an IRGC unmanned surface vessel actively deploying naval mines in the Strait of Hormuz (Sources: DoD/CENTCOM, Reuters).",
      verification: "confirmed",
      timestamp: "2026-12-29 04:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "UKMTO Alerts Commercial Shipping to Hormuz Mine and Projectile Hazards",
      description: "UK maritime authorities issued safety advisories following damage to a commercial bulk carrier near Oman and reports of drifting mines (Sources: UKMTO, Associated Press).",
      verification: "confirmed",
      timestamp: "2026-12-29 08:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Iran Rejects US Proposal for Unconditional Direct Negotiations",
      description: "Iranian Foreign Ministry spokesperson Esmaeil Baghaei stated talks remain impossible until the US lifts its naval blockade and unilateral economic measures (Sources: Iranian MFA, Al Jazeera).",
      verification: "confirmed",
      timestamp: "2026-12-29 10:00 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Crude Benchmarks Hold Steady Amid Persistent Chokepoint Risk Premium",
      description: "WTI traded between $79–81 and Brent between $87–89 as tanker security concerns balanced broader global macroeconomic headwinds (Sources: Bloomberg, Reuters).",
      verification: "confirmed",
      timestamp: "2026-12-29 14:00 UTC",
      significance: ""
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands direct talks without preconditions, while Tehran makes lifting maritime blockades and sanctions a strict prerequisite."
    ],
    military: [
      "US forces employ naval escorts and surgical kinetic strikes against mine threats, while Iran maintains asymmetric disruption capabilities."
    ]
  },
  scoreTrend: [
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
      score: 62
    },
    {
      date: "12-28",
      score: 62
    },
    {
      date: "12-29",
      score: 62,
      active: true
    }
  ],
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月29日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.298 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 62（持平）：美军空袭拦截霍尔木兹伊朗布雷无人艇，油价持稳于WTI $79–81/Brent $87–89区间，综合风险黏滞于平台；综合风险分落盘 62（较昨日 持平（+0））",
    bannerWarning: "→ 维持大宗商品与能源多头对冲组合，在海上封锁实质解除或和谈取得突破前对风险资产保持防御配置。",
    deescalationIntent: "美方要求伊方无条件进入直接谈判以换取危机降级，德黑兰则坚持将解除封锁与制裁设为接触的不可逾越前提。",
    structuralRisk: "关键航道在多国护航下维持受限通行，商业船舶通行量保持在基准运力的50%–90%之间。",
    contradictionNote: "美方要求伊方无条件进入直接谈判以换取危机降级，德黑兰则坚持将解除封锁与制裁设为接触的不可逾越前提。；美军依托海上护航与外科手术式打击遏制伊朗布雷，伊朗则利用非对称无人装备和区域代理对国际航道维持常态化威慑。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第304天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 29 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.298 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 62 (Flat): US CENTCOM eliminated an Iranian mine-laying drone in Hormuz as crude holds between WTI $79–81 and Brent $87–89, anchoring the; composite r…",
    bannerWarning: "→ Maintain defensive hedges in energy and commodities while avoiding unhedged exposure to risk assets until structural …",
    deescalationIntent: "Washington demands direct talks without preconditions, while Tehran makes lifti…",
    structuralRisk: "Strategic maritime corridor functions under escort regimes with commercial throughput suppressed to…",
    contradictionNote: "Washington demands direct talks without preconditions, while Tehran makes lifting maritime blockades and sanctions a strict prerequisite.; US forces employ nav…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 304",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
