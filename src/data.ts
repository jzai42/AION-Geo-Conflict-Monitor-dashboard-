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
  date: "2026-12-06",
  version: "v2.274",
  riskScore: 70,
  change: "none",
  keyChange: "美军F-16战机阿曼海域坠毁飞行员获救，霍尔木兹航道袭扰与护航拉锯僵持；综合风险分落盘 70（较昨日 持平（+0））",
  investmentSignal: "→ 维持能源与大宗商品防御性配置以对冲海峡航运风险，适度减持高波动风险资产敞口。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D281",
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
      value: "WTI $81.65–$84.58 · Brent $90.00–$93.13",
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
      description: "直接交火与前沿部署活跃，美军F-16战机在阿曼近海坠毁获救，对抗烈度处于高位。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "通航严重受限且风险持续，商业班轮高度依赖军舰护航与特定窗口排队通行。",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "区间主体落在$85–100偏强地带，海峡运输受阻支撑风险溢价，供应担忧显著。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "大国保持实质军事部署与护航作业，情报支持与联合海空防务行动持续。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "谈判渠道停滞，美伊双方维持强硬对立立场，短期内缺乏实质和谈契机。",
      status: "FAST",
      sourceVerification: "partial"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军F-16战机阿曼近海坠毁，CENTCOM确认飞行员获救",
      description: "美国中央司令部（CENTCOM）与白宫确认，一架执行护航警戒任务的美军F-16战机在阿曼海岸附近弹射坠毁，飞行员已被成功搜救且身体状况稳定，美方正调查具体事故原因。",
      verification: "confirmed",
      timestamp: "2026-12-06 08:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "伊朗宣称霍尔木兹海峡发生多起油轮爆燃险情",
      description: "伊朗革命卫队（IRGC）海军通报多艘油轮在海峡偏航区域发生爆炸起火，国际航运公会及外媒监测显示过境商船绕行和保险附加费攀升，通航阻滞依然显著。",
      verification: "partial",
      timestamp: "2026-12-06 05:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "国际基准原油处于$90–$93偏强震荡区间",
      description: "Brent原油在$90.00–$93.13高位交投，WTI位于$81.65–$84.58区间；地缘护航溢价抵消了部分库存增长与过剩预期，市场整体维持中高风险定价。",
      verification: "confirmed",
      timestamp: "2026-12-06 18:34 UTC",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "结构性紧张",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "霍尔木兹海峡通航与护航处于高风险相持，护航舰队与伊朗前沿轻型力量持续对抗。",
      "油价稳定在偏强带，地缘风险溢价对实体经济与大宗商品供应链构成持续压制。"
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
        "变化：美军一架F-16战机在阿曼近海坠毁，CENTCOM通报飞行员获救且坠因待查。",
        "延续：美伊海空力量在霍尔木兹海峡周边保持日常接触与防空对峙。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗宣称海峡非管制水域多起油轮起火，过境保险费率维持高位。",
        "延续：商业通行量较常态下降逾45%，民用船舶高度依赖编队护送。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：Brent与WTI原油在$90及$81关口获得支撑，高位收敛震荡。",
        "延续：油运物流附加费与霍尔木兹中断溢价维持在主力合约估值中。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：白宫声明近期无全面停火协议框架，美方重申反封锁护航承诺。",
        "延续：伊朗领导层强调自卫权利与打破封锁意图，外交谈判窗口未启。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "华盛顿要求无条件保障海峡航行自由与防扩散对峙，德黑兰将海峡通行与解除全面制裁及封锁深度捆绑。"
    ],
    military: [
      "美军护航防空网的高耗能与常态战损风险，同伊朗不对称水雷、无人装备低成本游击袭扰之间的消耗矛盾。"
    ]
  },
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-05",
      score: 70
    },
    {
      date: "12-06",
      score: 70,
      active: true
    }
  ],
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-06",
  version: "v2.274",
  riskScore: 70,
  change: "none",
  keyChange: "US F-16 crashes near Oman with pilot rescued; standoff in Hormuz persists, keeping the; composite risk score prints at 70 (vs prior day flat (+0))",
  investmentSignal: "→ Maintain defensive allocations in energy and commodities against chokepoint transit risks while paring high-beta assets.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D281",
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
      value: "WTI $81.65–$84.58 · Brent $90.00–$93.13",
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
      description: "Direct skirmishes and active deployments remain elevated following a US F-16 crash near Oman with the pilot safely recovered.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Commercial transits remain severely constrained below 50% of peacetime baselines under sustained military convoy reliance.",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The benchmark price band resides in the elevated $85–100 territory with Brent above $90, sustaining significant supply anxiety.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Major military power maintains direct naval escorts, aerial intelligence coverage, and combat-ready posture.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Negotiation channels remain stalled with conflicting leadership rhetoric and absent diplomatic frameworks.",
      status: "FAST",
      sourceVerification: "partial"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US F-16 fighter jet crashes off Oman, CENTCOM confirms pilot rescued",
      description: "US Central Command (CENTCOM) and the White House confirmed that an F-16 fighter jet on a regional escort mission crashed off the coast of Oman; the pilot successfully ejected and is in good condition.",
      verification: "confirmed",
      timestamp: "2026-12-06 08:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Iran claims tanker fires in the Strait of Hormuz amid transit warnings",
      description: "The IRGC naval forces announced explosions aboard tankers attempting unauthorized transfers in the strait, keeping commercial transit flows constricted and war-risk premiums elevated.",
      verification: "partial",
      timestamp: "2026-12-06 05:15 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Crude benchmarks hold elevated trading ranges between $81 and $93",
      description: "Brent crude trades firmly in the $90.00–$93.13 band while WTI holds $81.65–$84.58 as chokepoint security risks counterbalance inventory builds.",
      verification: "confirmed",
      timestamp: "2026-12-06 18:34 UTC",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Structural Tension",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Naval escort forces and Iranian asymmetric coastal units remain locked in high-friction standoff in Hormuz.",
      "Crude prices remain elevated within the $85–$100 range, keeping ongoing risk premiums priced into global logistics."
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
        "Change: A US F-16 fighter jet crashed off Oman with the pilot successfully recovered as investigations proceed.",
        "Continue: Air combat patrols and naval escort engagements maintain steady posture around the chokepoint."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Iran reported tanker fire incidents in outer waters, keeping insurance surcharges elevated.",
        "Continue: Commercial vessel traffic remains down over 45% compared to pre-war baselines."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Brent and WTI stabilized above $90 and $81 support levels in consolidated range trading.",
        "Continue: War risk premiums and rerouting costs remain firmly priced into front-month contracts."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Washington reiterated no imminent diplomatic breakthrough while committing to naval passage operations.",
        "Continue: Tehran reiterated its sovereign transit claims and vowed continued counter-blockade measures."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US insistence on unconditional freedom of navigation vs. Iranian linkage of strait transit to the complete lifting of maritime and economic blockades."
    ],
    military: [
      "The high logistical cost of sustained US carrier strike group escorts vs. low-cost, persistent asymmetric harassment by Iranian naval and missile units."
    ]
  },
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-05",
      score: 70
    },
    {
      date: "12-06",
      score: 70,
      active: true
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
    node406: "12月6日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.274 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 70（持平）：美军F-16战机阿曼海域坠毁飞行员获救，霍尔木兹航道袭扰与护航拉锯僵持；综合风险分落盘 70（较昨日 持平（+0））",
    bannerWarning: "→ 维持能源与大宗商品防御性配置以对冲海峡航运风险，适度减持高波动风险资产敞口。",
    deescalationIntent: "华盛顿要求无条件保障海峡航行自由与防扩散对峙，德黑兰将海峡通行与解除全面制裁及封锁深度捆绑。",
    structuralRisk: "通航严重受限且风险持续，商业班轮高度依赖军舰护航与特定窗口排队通行。",
    contradictionNote: "华盛顿要求无条件保障海峡航行自由与防扩散对峙，德黑兰将海峡通行与解除全面制裁及封锁深度捆绑。；美军护航防空网的高耗能与常态战损风险，同伊朗不对称水雷、无人装备低成本游击袭扰之间的消耗矛盾。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第281天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 6 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.274 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 70 (Flat): US F-16 crashes near Oman with pilot rescued; standoff in Hormuz persists, keeping the; composite risk score prints at 70 (vs prior day fla…",
    bannerWarning: "→ Maintain defensive allocations in energy and commodities against chokepoint transit risks while paring high-beta asse…",
    deescalationIntent: "US insistence on unconditional freedom of navigation vs. Iranian linkage of str…",
    structuralRisk: "Commercial transits remain severely constrained below 50% of peacetime baselines under sustained mi…",
    contradictionNote: "US insistence on unconditional freedom of navigation vs. Iranian linkage of strait transit to the complete lifting of maritime and economic blockades.; The hig…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 281",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
