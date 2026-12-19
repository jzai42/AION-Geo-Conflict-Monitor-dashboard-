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
  date: "2026-12-19",
  version: "v2.288",
  keyStats: [
    {
      label: "冲突天数",
      value: "D294",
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
  riskScore: 66,
  keyChange: "海上封锁与反封锁对峙格局牢固形成，美伊均维持强硬威慑，油价承压震荡；综合风险分落盘 66（较昨日 +2）；调整前模型分 64（staleDays≥4 与 OpenAI 副审逐维均值）",
  investmentSignal: "→ 维持防御资产底仓配置，对冲海峡封锁长尾风险，保持能源与大宗商品中性仓位以应对脉冲式溢价震荡。",
  riskFactors: [
    {
      name: "军事升级烈度",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "美军海空封锁特遣部队与伊朗伊斯兰革命卫队在霍尔木兹外围处于高压临界对峙，直接交火风险居高不下。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "封锁令与高危通航警告阻断主流商业班轮，通行量长期被压制在正常水准50%以下。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2,
      weight: 0.2,
      description: "WTI与Brent盘中波动偏弱，价格区间主体稳定在$75–85温和带，尚未外溢至$100以上危机带。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军保持战区级作战部署执行护航与临检，盟国情报支持到位，但域外大国均克制未走向正面全面冲突。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "非正式沟通机制维持运转，但美伊对解除封锁与安全担保的前提条件存在根本分歧，停火极度脆弱。",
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
      "对峙形态固化为海上封锁与反封锁博弈，冲突烈度维持在受控高压线内。",
      "海运阻滞与护航机制长期并存，缺乏引爆全面战争或彻底停火的决定性变量。"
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
        "延续：美军海空力量持续对进出霍尔木兹海峡实施高警戒临检。",
        "延续：伊朗伊斯兰革命卫队快艇与岸基导弹部队维持全天候开火备战。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：海峡商业流量维持在历史常态50%以下的严重受限状态。",
        "变化：多国油轮改道与美军护航作业形成常态化轮换班次。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：国际油价在地缘溢价与弱宏观需求预期博弈中维持区间震荡。",
        "变化：WTI与Brent盘中承压小幅回落，未见恐慌性抢购溢价扩散。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美伊双方最高决策层维持强硬口径，未释放战略妥协信号。",
        "延续：外交低阶穿梭接触依然受限于核心诉求不可调和。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方封锁目标在于切断伊朗能源外运，与伊朗要求无条件保障通航权不可调和。"
    ],
    military: [
      "美军前沿临检压迫与伊朗岸基反舰导弹威慑形成零和高危平衡。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "伊朗最高国安会重申反封锁打击指令",
      description: "伊朗高级安全官员莫森·雷扎伊通过官方渠道宣布，武装部队第一阶段破封指令有效，任何侵入危险距离的美舰都将遭到直接打击（Reuters, AP）。",
      verification: "confirmed",
      timestamp: "2026-12-18T18:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "美军中央司令部加强阿曼湾海空反潜反布雷巡航",
      description: "美军特遣编队增派巡逻机与无人侦察力量，在霍尔木兹外侧水域遏制伊朗海上布雷与无人艇骚扰行动（U.S. Central Command, Bloomberg）。",
      verification: "confirmed",
      timestamp: "2026-12-19T06:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "国际基准油价震荡整理于高位窄幅区间",
      description: "WTI波动于$79.85–$81.53，Brent处于$86.64–$88.57，市场消化中东航运扰动的同时受全球库存与过剩预期压制（Trading Economics, Reuters）。",
      verification: "confirmed",
      timestamp: "2026-12-19T14:00:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "多边外交穿梭陷入原则性条件僵局",
      description: "第三方斡旋方通报美伊在封锁合法性与制裁减免议题上互不让步，政治解套谈判在技术层面停滞不前（Financial Times, Al Jazeera English）。",
      verification: "confirmed",
      timestamp: "2026-12-19T10:45:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 64
    },
    {
      date: "12-19",
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-19",
  version: "v2.288",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D294",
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
  riskScore: 66,
  keyChange: "Maritime blockade standoff remains entrenched with persistent deterrence from both sides; crude prices consolidate in range, holding the compositeutive sessions; composite risk score prints at 66 (vs prior day +2); pre-adjustment model score 64 (staleDays≥4 与 OpenAI 副审逐维均值)",
  investmentSignal: "→ Maintain defensive macro asset allocation, hedge against tail risks of the strait blockade, and preserve neutral positioning in energy and commodities amid potential pulse volatility.",
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "US naval blockade forces and Iran's IRGC remain locked in a high-alert confrontation around Hormuz with elevated risk of direct engagement.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Blockade enforcement and high-risk navigation advisories keep commercial liner traffic suppressed below 50% of peacetime baselines.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2,
      weight: 0.2,
      description: "WTI and Brent futures remain contained in the moderate $75–85 band, held back by macroeconomic demand headwinds despite localized logistics risks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US Central Command maintains active theater deployments for interdiction and escort operations while broader external powers avoid direct battlefield escalation.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Backchannel communication links remain open, but conflicting redlines over lifting the naval blockade prevent substantive de-escalation.",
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
      "Confrontation has settled into an entrenched maritime blockade and counter-blockade operational pattern.",
      "Transit bottlenecks and military escorts coexist without a decisive trigger toward either total war or formal peace."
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
        "Continue: US naval and air forces maintain rigorous maritime interdiction operations around Hormuz approaches.",
        "Continue: IRGC fast attack craft and coastal anti-ship missile units remain on constant ready-to-fire alert."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Strait commercial volume stays severely restricted below 50% of historical averages.",
        "Change: Tanker convoy protocols and military-escorted passage establish a routine operational cadence."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Benchmark crude holds range-bound as geopolitical premia battle weak demand indicators.",
        "Change: WTI and Brent edge marginally lower within session bands without triggering panic buying spikes."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Executive leadership in Washington and Tehran sustains unyielding deterrence rhetoric.",
        "Continue: Low-level diplomatic consultations stay paralyzed over non-negotiable core demands."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "The US objective to stifle Iranian maritime commerce directly clashes with Tehran's demand for unrestricted navigation."
    ],
    military: [
      "Forward US interdiction maneuvers and Iranian coastal anti-ship strike capabilities remain locked in a volatile tactical standoff."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Iran National Security Council Reaffirms Strike Orders to Break Blockade",
      description: "Senior security official Mohsen Rezaei stated armed forces have authorization to target US warships approaching within interdiction distance (Reuters, AP).",
      verification: "confirmed",
      timestamp: "2026-12-18T18:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "US CENTCOM Expands Air and Naval Counter-Mine Sweeps in Gulf of Oman",
      description: "US forces deployed maritime patrol aircraft and unmanned reconnaissance to track and neutralize prospective sea drone and mine-laying activity (U.S. Central Command, Bloomberg).",
      verification: "confirmed",
      timestamp: "2026-12-19T06:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Global Crude Benchmarks Trade Range-Bound in Tight Session Spans",
      description: "WTI oscillated within $79.85–$81.53 while Brent remained between $86.64–$88.57, balancing chokepoint transit delays against 2027 surplus projections (Trading Economics, Reuters).",
      verification: "confirmed",
      timestamp: "2026-12-19T14:00:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Multilateral Mediation Stalls Over Blockade Preconditions",
      description: "Regional and European intermediaries reported no movement on core demands as Washington and Tehran maintain reciprocal preconditions for talks (Financial Times, Al Jazeera English).",
      verification: "confirmed",
      timestamp: "2026-12-19T10:45:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 64
    },
    {
      date: "12-19",
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月19日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.288 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（↑2）：海上封锁与反封锁对峙格局牢固形成，美伊均维持强硬威慑，油价承压震荡；综合风险分落盘 66（较昨日 +2）；调整前模型分 64（staleDays≥4 与 OpenAI 副审逐维均值）",
    bannerWarning: "→ 维持防御资产底仓配置，对冲海峡封锁长尾风险，保持能源与大宗商品中性仓位以应对脉冲式溢价震荡。",
    deescalationIntent: "美方封锁目标在于切断伊朗能源外运，与伊朗要求无条件保障通航权不可调和。",
    structuralRisk: "封锁令与高危通航警告阻断主流商业班轮，通行量长期被压制在正常水准50%以下。",
    contradictionNote: "美方封锁目标在于切断伊朗能源外运，与伊朗要求无条件保障通航权不可调和。；美军前沿临检压迫与伊朗岸基反舰导弹威慑形成零和高危平衡。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第294天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 19 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.288 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (↑2): Maritime blockade standoff remains entrenched with persistent deterrence from both sides; crude prices consolidate in range, holding the co…",
    bannerWarning: "→ Maintain defensive macro asset allocation, hedge against tail risks of the strait blockade, and preserve neutral posi…",
    deescalationIntent: "The US objective to stifle Iranian maritime commerce directly clashes with Tehr…",
    structuralRisk: "Blockade enforcement and high-risk navigation advisories keep commercial liner traffic suppressed b…",
    contradictionNote: "The US objective to stifle Iranian maritime commerce directly clashes with Tehran's demand for unrestricted navigation.; Forward US interdiction maneuvers and …",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 294",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
