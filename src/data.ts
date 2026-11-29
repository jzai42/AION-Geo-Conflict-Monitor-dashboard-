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
  date: "2026-11-29",
  version: "v2.268",
  riskScore: 68,
  keyStats: [
    {
      label: "冲突天数",
      value: "D274",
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
      value: "WTI $82.57–$86.60 · Brent $89.77–$93.14",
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
      description: "美军直接对进出伊朗商船动用精确打击武器，胡塞武装持续向沙特能源枢纽发射无人机与导弹，多战线交火持续活跃。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "霍尔木兹海峡及邻近水域水雷威胁与登临警告频繁，航行流量维持在50%–90%的严重受限受挫区间。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "国际原油主力合约落在 $82.57–$93.14 宽幅震荡区间，主体重叠于 $85–100 偏强带，炼厂遭袭与供应阻断忧虑提供下行托底。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美国海空军力全面主导并执行对伊朗海上封锁，域外大国持续提供后勤与情报共享支援。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "伊朗军方公开表态准备采取军事突围打破封锁，美伊双方在解除封锁先决条件上立场高度对立，谈判破裂风险维持高位。",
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
      "美军战机与舰艇持续精准失能进出伊朗港口商船，全面海上封锁压制态势坚定。",
      "伊朗军方高层释放武力突围准备信号，谈判核心分歧短期内难以弥合。"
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
        "延续：美军中央司令部在阿曼湾维持海上封锁拦截行动，对闯关船舶实施精准火力瘫痪。",
        "变化：伊朗陆军高层公开表态已在最高层指示下评估军事突围方案，警告无法无限期等待外交斡旋。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡受水雷与未知抛射物风险笼罩，常规商业航运维持严格避险路线。",
        "变化：悬挂帕劳旗帜的闯关货轮被美军战机直接瘫痪动力，强化了商业船队远离封锁防线的意愿。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：沙特炼化设施受损与油轮安全隐患为原油市场构筑地缘风险溢价垫。",
        "变化：WTI与Brent主力价格带分别于 $82.57–$86.60 及 $89.77–$93.14 宽幅震荡，交易员等待欧佩克+会议定调。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：白宫坚持在伊朗实质性让步前不解除封锁，双方通过第三方的间接对话进展缓慢。",
        "变化：德黑兰新领导核心将打破海上封锁列为最高军事优先事项，对美强硬威慑表态明显加码。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊朗以停止区域袭击为解封前提，而德黑兰坚持解除封锁并解冻资产为谈判底线。"
    ],
    military: [
      "美军常规海空优势主导的高压封锁圈，与伊朗依托导弹、无人机和水雷的非对称突围冲动之间的物理对抗。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "伊朗军方表态评估武力打破美军海上封锁",
      description: "伊朗陆军地面部队副司令诺扎尔·内马蒂于11月29日表示，最高领袖哈梅内伊指示必须打破封锁，军方正在制定军事行动预案，无法无限期等待外交进展。",
      verification: "confirmed",
      timestamp: "2026-11-29T08:30:00Z",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "美军在阿曼湾瘫痪试图违规进出伊朗港口的商船",
      description: "美军中央司令部发布官方通报，美军战机向离开伊朗阿巴斯港的帕劳籍M/V Pacific Archer号发射精确制导弹药并瘫痪其动力系统，船员无人员伤亡。",
      verification: "confirmed",
      timestamp: "2026-11-27T19:39:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "国际基准油价于85至93美元宽幅区间受阻震荡",
      description: "因中东炼厂遇袭与霍尔木兹海峡受限扰动，布伦特原油在89.77至93.14美元/桶波动，WTI在82.57至86.60美元/桶运行，呈现偏强抗跌格局。",
      verification: "confirmed",
      timestamp: "2026-11-29T18:33:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "胡塞武装对沙特重要基础设施持续实施跨境打击",
      description: "胡塞武装向沙特中部与南部发射弹道导弹与无人机，沙特防空部队实施拦截，沙特空军随后对也门贝达省胡塞武装通讯节点展开空袭报复。",
      verification: "confirmed",
      timestamp: "2026-11-28T22:00:00Z",
      significance: ""
    }
  ],
  keyChange: "美军持续对闯关伊朗港口的船只实施精确打击，伊朗军方公开警告评估军事突围方案，油价在85-93美元区间受地缘风险支撑高位胶着。",
  investmentSignal: "→ 维持 能源与大宗商品防御性配置，对冲 海上封锁摩擦带来的尾部波动风险。",
  change: "none",
  scoreTrend: [
    {
      date: "11-25",
      score: 72
    },
    {
      date: "11-26",
      score: 72
    },
    {
      date: "11-27",
      score: 72
    },
    {
      date: "11-28",
      score: 68
    },
    {
      date: "11-29",
      score: 68,
      active: true
    }
  ],
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-11-29",
  version: "v2.268",
  riskScore: 68,
  keyStats: [
    {
      label: "Conflict Days",
      value: "D274",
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
      value: "WTI $82.57–$86.60 · Brent $89.77–$93.14",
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
      description: "US forces engage in precision kinetic actions against blockade runners, while Houthi cross-border strikes against Saudi infrastructure keep multi-theater clashes elevated.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Strait passage remains partially throttled at 50% to 90% of capacity due to mine threats and boarding risks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Crude benchmark pricing fluctuates within a wide band of $82.57 to $93.14, heavily overlapping the $85–100 rubric range on enduring geopolitical risk premiums.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The US military directly enforces naval perimeter blockades with kinetic aerial interdictions, supported by intelligence networks.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Iranian commanders signal readiness for military breakout rather than waiting for diplomacy, while precondition gaps stall indirect channels.",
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
      "US forces consistently disable vessels breaching the naval blockade, keeping enforcement pressure elevated.",
      "Iranian leadership signals readiness for military breakout options as diplomatic negotiations stall over irreconcilable terms."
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
        "Continue: US Central Command maintains naval blockade enforcement in the Gulf of Oman, disabling vessels running the Iranian maritime perimeter.",
        "Change: Senior Iranian army commanders publicly announce operational planning for military options to break the US naval blockade."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Hormuz commercial transits remain constrained under persistent mine hazards and elevated maritime insurance premiums.",
        "Change: Precision kinetic targeting of blockade-running merchant ships solidifies high risk aversion across Gulf shipping lanes."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Supply disruption risks from Persian Gulf infrastructure strikes balance against non-Iranian production expansion, keeping Brent supported above $90.",
        "Change: WTI and Brent trade within wide bands of $82.57–$86.60 and $89.77–$93.14 as refinery strike headlines clash with OPEC+ quota discipline."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Backchannel diplomatic exchanges via Qatar persist, but deep divergence on preconditions prevents substantive progress.",
        "Change: Iranian supreme leadership prioritizes lifting the naval blockade, authorizing commanders to prepare coercive military contingencies."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington conditions relief on security guarantees while Tehran demands unconditional lifting of the naval blockade and asset unfreezing."
    ],
    military: [
      "High-pressure conventional naval blockade enforced by US forces versus asymmetric breakout attempts by Iran using mines, missiles, and regional proxies."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Iranian military considers armed breakout to lift US naval blockade",
      description: "Deputy Commander of Iranian Army Ground Forces Nozar Nemati announced that military plans to break the blockade are under active consideration per leadership orders.",
      verification: "confirmed",
      timestamp: "2026-11-29T08:30:00Z",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "US military disables another merchant ship breaching naval blockade",
      description: "US Central Command confirmed an aircraft fired precision munitions at the Palau-flagged M/V Pacific Archer after it exited Bandar Abbas, disabling its propulsion without casualties.",
      verification: "confirmed",
      timestamp: "2026-11-27T19:39:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "Crude benchmarks consolidate in wide $85-$93 band amid conflict friction",
      description: "Brent trades between $89.77–$93.14 and WTI between $82.57–$86.60 as persistent Gulf shipping attacks and refinery strikes sustain geopolitical risk premiums.",
      verification: "confirmed",
      timestamp: "2026-11-29T18:33:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Cross-border strikes between Houthi forces and Saudi Arabia persist",
      description: "Houthi forces launched missile and drone salvos targeting Saudi Arabian critical infrastructure, prompting retaliatory airstrikes on Houthi C2 nodes in Yemen.",
      verification: "confirmed",
      timestamp: "2026-11-28T22:00:00Z",
      significance: ""
    }
  ],
  keyChange: "US forces maintain precision kinetic strikes on blockade runners, while Iranian commanders threaten military breakouts, keeping crude prices supported within the $85–$93 band.",
  investmentSignal: "→ Maintain defensive allocations in energy and commodities, employing targeted hedges against tail-risk escalation from the naval blockade.",
  change: "none",
  scoreTrend: [
    {
      date: "11-25",
      score: 72
    },
    {
      date: "11-26",
      score: 72
    },
    {
      date: "11-27",
      score: 72
    },
    {
      date: "11-28",
      score: 68
    },
    {
      date: "11-29",
      score: 68,
      active: true
    }
  ],
  prevRiskScore: 68,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "11月29日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.268 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 68（持平）：美军持续对闯关伊朗港口的船只实施精确打击，伊朗军方公开警告评估军事突围方案，油价在85-93美元区间受地缘风险支撑高位胶着。",
    bannerWarning: "→ 维持 能源与大宗商品防御性配置，对冲 海上封锁摩擦带来的尾部波动风险。",
    deescalationIntent: "美方要求伊朗以停止区域袭击为解封前提，而德黑兰坚持解除封锁并解冻资产为谈判底线。",
    structuralRisk: "霍尔木兹海峡及邻近水域水雷威胁与登临警告频繁，航行流量维持在50%–90%的严重受限受挫区间。",
    contradictionNote: "美方要求伊朗以停止区域袭击为解封前提，而德黑兰坚持解除封锁并解冻资产为谈判底线。；美军常规海空优势主导的高压封锁圈，与伊朗依托导弹、无人机和水雷的非对称突围冲动之间的物理对抗。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第274天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Nov 29 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.268 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 68 (Flat): US forces maintain precision kinetic strikes on blockade runners, while Iranian commanders threaten military breakouts, keeping crude price…",
    bannerWarning: "→ Maintain defensive allocations in energy and commodities, employing targeted hedges against tail-risk escalation from…",
    deescalationIntent: "Washington conditions relief on security guarantees while Tehran demands uncond…",
    structuralRisk: "Strait passage remains partially throttled at 50% to 90% of capacity due to mine threats and boardi…",
    contradictionNote: "Washington conditions relief on security guarantees while Tehran demands unconditional lifting of the naval blockade and asset unfreezing.; High-pressure conve…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 274",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
