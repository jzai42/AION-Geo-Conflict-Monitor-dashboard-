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
  date: "2026-12-13",
  version: "v2.281",
  riskScore: 66,
  keyChange: "美伊海上封锁对抗与海峡受限通行惯性延续，国际原油价格在75-85美元温和区间震荡整理，综合风险高位黏滞。",
  investmentSignal: "→ 维持宏观中性与防御性配置，对冲地缘尾部风险并紧密跟踪大宗与能源波动。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D288",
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
      value: "WTI $76.80–$78.10 · Brent $82.59–$84.08",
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
      description: "美军巡逻力量与伊朗海空力量持续保持直接接触，代理人冲突零星发生，未见全线突防式扩大。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "海峡通航依然受限于伊朗水路管制及美军护航框架，主要商业航运流量不足战前50%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "WTI与Brent主力价格区间落在$75–85美元，供应端担忧暂被宏观过剩预期吸收，整体处于温和区间。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军以海上经济封锁与驻军警戒为主，盟友提供防空及情报支持，暂未投入地面正规作战。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "第三方斡旋渠道虽在运转，但双方围绕解除封锁和恢复海峡通行的前置条件分歧尖锐，谈判前景脆弱。",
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
      "美军对伊朗能源出港执行常态化封锁，伊朗对海峡商业船舶实施强力准入管制与威胁。",
      "高烈度空袭转为消耗性海上经济封锁与局部对峙，战局陷入相持阶段。",
      "双方处于通过间接谈判探底但战备毫不松懈的脆弱平衡状态。"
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
        "延续：美军中央司令部保持高频海空战备巡逻与护航，未发起新增纵深打击。",
        "延续：伊朗革命卫队海空力量在波斯湾关键水域开展警戒，维持不对称反制态势。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡常规商船日通行量维持在战前40%–50%的低位抑制水平。",
        "变化：伊朗水道监管机构重申针对特定航运关联方的通行限制令，航运保费居高不下。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：WTI与Brent主力合约在$75–85区间运行，地缘恐慌溢价受到全球需求弱化抑制。",
        "延续：波斯湾替代管线出口维持运转，短期内未出现物理断供恶化。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美方高层表态强调以经济和海上极限施压迫使伊朗妥协的既定战略。",
        "延续：伊朗外交部门坚持以解除制裁和封锁作为恢复海峡完全通行的前置条件。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "华盛顿要求彻底封堵伊朗核与导弹威慑能力并无条件放行航运，德黑兰要求全面解除经济封锁与制裁。"
    ],
    military: [
      "美军维持常态化海空封锁阻截，与伊朗依托反舰导弹及无人机构建的不对称反封锁威慑形成对峙。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "国际原油基准在75-85美元温和区间盘整",
      description: "随着中东原油部分替代通道运行平稳且全球宏观预期偏弱，WTI位于$76.80–$78.10/桶，Brent位于$82.59–$84.08/桶，地缘溢价保持温和受控状态。",
      verification: "confirmed",
      timestamp: "2026-12-13T01:30:00Z",
      significance: ""
    },
    {
      id: "EVT-02",
      title: "伊朗监管机构重申对特定船只海峡限行令",
      description: "伊朗海峡监管机构通过官方通报确认继续禁止涉以船只通航，商业船东大面积绕道好望角以规避被截风险。",
      verification: "confirmed",
      timestamp: "2026-12-12T18:00:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "美军中央司令部执行常态化海域反扩散封锁",
      description: "美军在阿曼湾与波斯湾出口部署兵力对伊朗石油出口实施严密监控，五角大楼重申维护航行自由承诺。",
      verification: "confirmed",
      timestamp: "2026-12-12T22:00:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
    {
      date: "12-09",
      score: 70
    },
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
      score: 66,
      active: true
    }
  ],
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-13",
  version: "v2.281",
  riskScore: 66,
  keyChange: "US-Iran maritime blockade confrontation and restricted Strait of Hormuz transit persist; oil prices trade sideways in a moderate $75-85 range, keeping composite risk score sticky.",
  investmentSignal: "→ Maintain a defensive macro posture, hedge geopolitical tail risks, and monitor commodities and energy volatility.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D288",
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
      value: "WTI $76.80–$78.10 · Brent $82.59–$84.08",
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
      description: "US naval blockade forces and Iranian anti-ship forces remain in direct standoff, with low-level proxy engagement and no all-out deep strike operations.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Passage through the strait remains strictly constrained by Iranian maritime regulations and US naval escorts, keeping commercial throughput well below 50%.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2,
      prev: 2,
      weight: 0.2,
      description: "WTI and Brent remain within the moderate $75–85 band, as broader global surplus expectations and alternative pipeline flows offset supply panic.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The US maintains forward naval blockade groups and strike assets in theater, while regional partners provide intelligence and base access.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Backchannel diplomatic contacts mediated via Qatar continue, but deep discrepancies on lifting sanctions versus reopening maritime chokepoints stall breakthroughs.",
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
      "US forces enforce strict maritime economic interdiction against Iranian exports while Iran imposes coercive passage regulations in the strait.",
      "The conflict posture has transitioned from intensive air strikes into sustained naval blockade and counter-blockade friction.",
      "Both parties occupy a fragile balance driven by economic endurance rather than diplomatic breakthroughs."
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
        "Continue: US CENTCOM conducts steady maritime interdiction and defensive air combat patrols in the Persian Gulf.",
        "Continue: IRGC coastal and naval units maintain asymmetric defense readiness along Hormuz shoreline positions."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Daily commercial vessel volume across Hormuz remains heavily depressed between 40% and 50% of peacetime baselines.",
        "Change: Iranian waterway regulatory authorities reiterated transit bans on vessels linked to hostile entities, keeping war-risk insurance premiums elevated."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: WTI and Brent contracts oscillate within the $75–85 band as broader supply buffers temper immediate crisis pricing.",
        "Continue: Saudi and UAE alternative export pipelines operate at high throughput, avoiding localized supply bottlenecks."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: US administration reiterates strategic patience to choke Iranian revenue streams through the maritime blockade.",
        "Continue: Iranian officials insist that full relief from economic sanctions remains a non-negotiable prerequisite for maritime security."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands permanent curbs on Iranian ballistic and nuclear programs, while Tehran conditions maritime cooperation on an end to economic sanctions."
    ],
    military: [
      "US conventional maritime interdiction capabilities square off against Iranian asymmetric missile and naval drone denial tactics."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Crude benchmarks consolidate in moderate $75-85 range",
      description: "With regional oil exports bypassing Hormuz showing operational resilience, WTI trades at $76.80–$78.10 and Brent at $82.59–$84.08, keeping risk premia restrained.",
      verification: "confirmed",
      timestamp: "2026-12-13T01:30:00Z",
      significance: ""
    },
    {
      id: "EVT-02",
      title: "Iranian regulatory body reaffirms Hormuz exclusion rules",
      description: "Iran's waterway authority issued directives reaffirming transit prohibitions on vessels associated with Israeli ports, forcing commercial liners to continue Cape diversions.",
      verification: "confirmed",
      timestamp: "2026-12-12T18:00:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "US CENTCOM sustains maritime enforcement posture",
      description: "US naval units maintain interdiction patrols across the Gulf of Oman and Strait approaches, upholding operational containment against illicit tanker transits.",
      verification: "confirmed",
      timestamp: "2026-12-12T22:00:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
    {
      date: "12-09",
      score: 70
    },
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
    node406: "12月13日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.281 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：美伊海上封锁对抗与海峡受限通行惯性延续，国际原油价格在75-85美元温和区间震荡整理，综合风险高位黏滞。",
    bannerWarning: "→ 维持宏观中性与防御性配置，对冲地缘尾部风险并紧密跟踪大宗与能源波动。",
    deescalationIntent: "华盛顿要求彻底封堵伊朗核与导弹威慑能力并无条件放行航运，德黑兰要求全面解除经济封锁与制裁。",
    structuralRisk: "海峡通航依然受限于伊朗水路管制及美军护航框架，主要商业航运流量不足战前50%。",
    contradictionNote: "华盛顿要求彻底封堵伊朗核与导弹威慑能力并无条件放行航运，德黑兰要求全面解除经济封锁与制裁。；美军维持常态化海空封锁阻截，与伊朗依托反舰导弹及无人机构建的不对称反封锁威慑形成对峙。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第288天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 13 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.281 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): US-Iran maritime blockade confrontation and restricted Strait of Hormuz transit persist; oil prices trade sideways in a moderate $75-85 ran…",
    bannerWarning: "→ Maintain a defensive macro posture, hedge geopolitical tail risks, and monitor commodities and energy volatility.",
    deescalationIntent: "Washington demands permanent curbs on Iranian ballistic and nuclear programs, w…",
    structuralRisk: "Passage through the strait remains strictly constrained by Iranian maritime regulations and US nava…",
    contradictionNote: "Washington demands permanent curbs on Iranian ballistic and nuclear programs, while Tehran conditions maritime cooperation on an end to economic sanctions.; US…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 288",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
