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
  date: "2026-12-16",
  version: "v2.284",
  riskScore: 64,
  change: "none",
  keyChange: "伊朗高层发布先发制人打击美舰警告，双方海上封锁博弈胶着，油价在 $75–85 区间温和偏强震荡。",
  investmentSignal: "→ 维持大宗与能源资产结构性对冲，防范海峡突发事件脉冲，审慎增持避险防御端敞口。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D291",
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
      value: "WTI $75.81–$78.32 · Brent $81.68–$84.27",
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
      description: "双方军事互动态势保持严峻戒备，伊朗公开警告存在先发制人打击可能，但尚未爆发大范围本土交火。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "海峡通航依然受到严重阻滞，通行量维持在历史均值 50% 以下，伊朗严格执行无许可扣押警告。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "国际基准油价整体保持在 75 至 85 美元温和偏强区间，海峡地缘溢价与 2027 年全球供需过剩预期相互抵消。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军航母战斗群与特遣舰队维持前沿部署与战术护航，盟国提供后勤与情报支援，并未卷入多国直接混战。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "多哈间接接触渠道维持低限度运作，但美伊两方在解除封锁先决条件上立场对立，停火缺乏实质进展。",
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
      "美军维持对伊特定港口周边海空监控，伊朗以海峡通行管制与先发制人打击威胁对抗。",
      "国际油运虽然严重承压但未全面归零，供需基本面与地缘溢价在 $80 前后博弈平衡。"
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
        "变化：伊朗将领公开宣称武装力量已做好对实施封锁的美军舰船进行先发制人打击预案。",
        "延续：美伊前线兵力维持防空巡航与反水雷戒备，未发生双方本土正规军的大规模直接交火。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：伊朗伊斯兰革命卫队海军维持无许可禁止通行禁令，海峡实际通航量低于基准 50%。",
        "延续：主要商业集装箱与原油班轮继续保持好望角绕航方案，区域航运保费处于高位。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：WTI 与 Brent 价格运行于 $75–85 美元区间，市场情绪在中东风险与过剩预期中取得临时平衡。",
        "变化：交易商关注库存反弹与 2027 年需求预期，油价上行动能受到供给弹性抑制。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：华盛顿表态坚持自由航行与对伊安全威慑，德黑兰强调打破封锁为国家核心安全利益。",
        "延续：多哈间接外交渠道保留接触，但双方均未释放实质性妥协让步信号。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求确保海峡无条件绝对自由航行，而德黑兰坚持将航行安全与解除全面封锁挂钩。"
    ],
    military: [
      "美军区域前沿拒止反制能力与伊朗岸基反舰导弹、水雷战不对称威慑手段之间的对抗胶着。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "伊朗高级将领警告将对美军舰艇采取先发制人行动",
      description: "伊朗陆军战略研究中心主任普尔达斯坦准将与安全官员警告称，若美方持续海上封锁，伊方已准备好实施先发制人打击以打破封锁。（来源：WANA、DNE Africa）",
      verification: "confirmed",
      timestamp: "2026-12-16T12:45:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "美军中央司令部重申海峡主航道通航监控与伴随护航",
      description: "美军中央司令部（CENTCOM）发布通告指出，联合舰队持续维持指定航道的清障作业与战略巡航，确保商船安全穿行。（来源：CENTCOM、Reuters）",
      verification: "confirmed",
      timestamp: "2026-12-16T10:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "原油基准于 $75–85 区间震荡整理",
      description: "受美伊海峡僵局与远期供求过剩预期双重拉锯，WTI 运行于 $75.81–$78.32，Brent 运行于 $81.68–$84.27，处于温和偏强态势。（来源：FinanceFeeds、Invezz）",
      verification: "confirmed",
      timestamp: "2026-12-16T14:50:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 64
    },
    {
      date: "12-16",
      score: 64,
      active: true
    }
  ],
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-16",
  version: "v2.284",
  riskScore: 64,
  change: "none",
  keyChange: "Iranian officials issue pre-emptive strike threats against US vessels; standoff over the naval blockade persists while crude trades in the $75–85 band.",
  investmentSignal: "→ Maintain structural hedges across energy and commodities, guarding against chokepoint flashpoints while keeping defensive asset exposure.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D291",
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
      value: "WTI $75.81–$78.32 · Brent $81.68–$84.27",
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
      description: "High combat readiness and explicit warnings of pre-emptive strikes on naval units, without full-scale direct territorial invasions.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Maritime transit remains severely constrained below 50% of historical volumes with mandatory permit regimes enforced by Tehran.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "Crude benchmarks consolidate moderately firm in the $75–85 range as physical supply disruption risks are counterbalanced by 2027 surplus projections.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US naval groups maintain operational deployments and task force escorts, with partner intelligence sharing active but no multi-national escalation.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Indirect diplomatic tracks remain open in Doha, yet both sides remain far apart on conditions regarding the blockade and maritime security.",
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
      "US maintains maritime monitoring of Iranian ports while Iran enforces permit-only passage through the chokepoint.",
      "Global energy markets balance geopolitical premiums against medium-term surplus projections around $80/bbl."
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
        "Change: Senior Iranian commanders warn armed forces are prepared to conduct pre-emptive operations against US vessels.",
        "Continue: Air-defense readiness and counter-mine patrols remain elevated while avoiding direct deep-strike escalations."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: IRGC Navy enforces strict restrictions, keeping commercial throughput well below 50% of normalized capacity.",
        "Continue: Major shipping lines maintain rerouting around the Cape of Good Hope amid sustained war-risk insurance premiums."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Benchmarks fluctuate between $75 and $85 per barrel as geopolitical risks clash with macroeconomic inventory forecasts.",
        "Change: Traders increasingly price in 2027 inventory builds, capping upside momentum near recent highs."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Washington reaffirms freedom of navigation and containment, while Tehran states breaking the blockade is non-negotiable.",
        "Continue: Indirect talks in Doha maintain operational contact without producing a breakthrough framework."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US insistence on unconditional freedom of navigation versus Iran's demand to tie maritime security to the lifting of naval blockades."
    ],
    military: [
      "US naval forward projection and mine-clearing assets versus Iranian coastal asymmetric anti-ship and mine warfare capabilities."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Iranian Military Official Warns of Pre-emptive Action Against US Vessels",
      description: "Brigadier General Pourdastan and security officials stated Tehran has prepared operational plans to break the blockade and may launch pre-emptive strikes on US vessels. (Sources: WANA, DNE Africa)",
      verification: "confirmed",
      timestamp: "2026-12-16T12:45:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "US CENTCOM Affirms Transit Lane Monitoring and Escorts",
      description: "US Central Command reaffirmed that coalition forces are maintaining mine-countermeasure surveillance and transit security across designated maritime lanes. (Sources: CENTCOM, Reuters)",
      verification: "confirmed",
      timestamp: "2026-12-16T10:15:00Z",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude Benchmarks Trade in $75–85 Consolidation Band",
      description: "WTI ($75.81–$78.32) and Brent ($81.68–$84.27) trade moderately firm as regional friction offsets longer-term inventory surplus forecasts. (Sources: FinanceFeeds, Invezz)",
      verification: "confirmed",
      timestamp: "2026-12-16T14:50:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 64
    },
    {
      date: "12-16",
      score: 64,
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
    node406: "12月16日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.284 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（持平）：伊朗高层发布先发制人打击美舰警告，双方海上封锁博弈胶着，油价在 $75–85 区间温和偏强震荡。",
    bannerWarning: "→ 维持大宗与能源资产结构性对冲，防范海峡突发事件脉冲，审慎增持避险防御端敞口。",
    deescalationIntent: "美方要求确保海峡无条件绝对自由航行，而德黑兰坚持将航行安全与解除全面封锁挂钩。",
    structuralRisk: "海峡通航依然受到严重阻滞，通行量维持在历史均值 50% 以下，伊朗严格执行无许可扣押警告。",
    contradictionNote: "美方要求确保海峡无条件绝对自由航行，而德黑兰坚持将航行安全与解除全面封锁挂钩。；美军区域前沿拒止反制能力与伊朗岸基反舰导弹、水雷战不对称威慑手段之间的对抗胶着。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第291天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 16 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.284 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (Flat): Iranian officials issue pre-emptive strike threats against US vessels; standoff over the naval blockade persists while crude trades in the …",
    bannerWarning: "→ Maintain structural hedges across energy and commodities, guarding against chokepoint flashpoints while keeping defen…",
    deescalationIntent: "US insistence on unconditional freedom of navigation versus Iran's demand to ti…",
    structuralRisk: "Maritime transit remains severely constrained below 50% of historical volumes with mandatory permit…",
    contradictionNote: "US insistence on unconditional freedom of navigation versus Iran's demand to tie maritime security to the lifting of naval blockades.; US naval forward project…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 291",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
