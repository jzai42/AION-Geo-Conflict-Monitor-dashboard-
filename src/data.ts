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
  date: "2026-12-30",
  version: "v2.299",
  riskScore: 62,
  keyChange: "美军霍尔木兹海峡摧毁布雷无人艇，美情报披露伊朗地下重组无人机生产，油价受原油超预期累库压制",
  investmentSignal: "→ 维持组合防御与对冲配置，关注能源板块库存超预期波动并规避高溢价海运资产",
  change: "none",
  keyStats: [
    {
      label: "冲突天数",
      value: "D305",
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
      description: "华盛顿邮报援引情报披露伊朗保存70%导弹库存并地下量产无人机，交火与隐蔽军事活动维持高烈度",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "CENTCOM证实击毁伊朗布雷无人艇，IMO统计显示12月商船遇袭总数攀升，海峡维持限制性受控通行",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "路透社报道API原油库存激增850万桶压制油价，参考上期收盘区间且系统行情降级，维持中性偏紧档位",
      status: "FAST",
      sourceVerification: "unverified"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美以安全高层进行跨部门联合研判，美军中东前沿力量保持直接威慑与拦截作业",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "各方缺乏实质性接触机制，双方安全底线对立，脆弱停火或缓和缺乏官方实质推进",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军空袭摧毁霍尔木兹海峡布雷无人艇",
      description: "美军中央司令部（CENTCOM）发布通报，美空军战机使用精准弹药消灭一艘伊朗革命卫队部署的无人水面艇，该艇企图于狭窄航道实施布雷作业。",
      verification: "confirmed",
      timestamp: "2026-12-30（当日公开报道）",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "情报显示伊朗保留大部导弹产能并转入地下生产",
      description: "《华盛顿邮报》披露美国防情报局最新报告，指出伊朗在地下工厂恢复了沙赫德无人机量产，且七成以上预备导弹储备未受损伤。",
      verification: "single",
      timestamp: "2026-12-30（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "API原油库存大增超预期压制原油地缘溢价",
      description: "路透社援引美国石油协会（API）数据，上周全美原油库存意外大增850万桶，引发供给宽松担忧，WTI与Brent盘中承压下滑逾2%。",
      verification: "confirmed",
      timestamp: "2026-12-30（当日公开报道）",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "美以举行高级安全磋商并发布中东安全预警",
      description: "美国副总统万斯与以色列国家安全顾问阿隆在辛辛那提举行战略会谈，美国国务院与各使馆随后向在海湾地区公民发布防范报复的安全警示。",
      verification: "confirmed",
      timestamp: "2026-12-30（当日公开报道）",
      significance: ""
    }
  ],
  warPhase: {
    level: "高压对峙",
    targetLevel: "结构性紧张",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "战场转入非对称对抗，伊朗借地下工厂重组无人机与导弹武库",
      "海峡封锁与反潜反水面巡防常态化，区域航运受限维持高位"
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
        "变化：美情报评估显示伊朗保留70%导弹并在地下设施恢复沙赫德无人机生产。",
        "延续：美军维持前沿无人艇侦搜与区域防空戒备。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美战机在海峡击毁一艘企图布雷的伊朗无人水面艇，拦截强度提升。",
        "延续：商业航线绕行好望角或依赖内陆管网，海峡通航量仍大幅受挫。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：API原油库存骤增850万桶压制近月买盘，地缘风险溢价出现短期回吐。",
        "延续：红海及海峡双重绕行成本高企，基准原油仍处高位黏滞区间。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：美以高层启动对伊长期战略磋商，美官方针对海湾发布安全警戒通告。",
        "延续：双方拒绝对等外交让步，停火谈判窗口依然封闭。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美以谋求彻底瓦解伊朗军工体系与伊朗地下重组非对称打击力量的冲突"
    ],
    military: [
      "霍尔木兹通道海上封锁与反封锁布雷防御之间的动态拉锯"
    ]
  },
  scoreTrend: [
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
      score: 62
    },
    {
      date: "12-30",
      score: 62,
      active: true
    }
  ],
  prevRiskScore: 62,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-30",
  version: "v2.299",
  riskScore: 62,
  keyChange: "US forces neutralize mine-laying USV in Hormuz, intel reveals Iranian drone reconstitution, and crude surplus tempers oil risk",
  investmentSignal: "→ Maintain defensive positioning and hedge energy portfolios against inventory surprises while avoiding high-risk shipping equities",
  change: "none",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D305",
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
      unit: "Status",
      color: "#ffdc00"
    }
  ],
  riskFactors: [
    {
      name: "Military Escalation Intensity",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "US intelligence reveals Iran retained 70% of missile assets and resumed subterranean Shahed drone output, maintaining intense standoff",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "CENTCOM neutralizes IRGC mine-laying drone vessel as IMO reports record-high monthly incident numbers across regional transit routes",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "API reports massive 8.5M barrel US crude inventory build, depressing crude benchmarks against degraded live price feeds",
      status: "FAST",
      sourceVerification: "unverified"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US and Israeli security leadership conduct deep strategic consultations while CENTCOM maintains frontline deterrence and interception ops",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Absence of viable diplomatic channels and hardened redlines preclude any formal or structural easing of hostilities",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US Forces Destroy Iranian Mine-Laying USV in Hormuz",
      description: "US CENTCOM aircraft struck and destroyed an unmanned surface vessel launched by the IRGC, thwarting an attempt to deploy naval mines in the Strait of Hormuz.",
      verification: "confirmed",
      timestamp: "2026-12-30 (same-day reporting)",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Intel Shows Iran Retaining Heavy Missile Stash and Underground UAV Hubs",
      description: "A Washington Post investigative report reveals classified DIA findings that Iran preserved 70% of prewar mobile missile launchers and resumed drone manufacturing underground.",
      verification: "single",
      timestamp: "2026-12-30 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Surprise 8.5M Barrel US Crude Build Caps Geopolitical Risk",
      description: "Reuters notes that an unexpectedly high API crude build of 8.5 million barrels pushed WTI and Brent down over 2%, counteracting Middle Eastern security premia.",
      verification: "confirmed",
      timestamp: "2026-12-30 (same-day reporting)",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "US-Israel High-Level Strategic Talks Prompt Middle East Warning",
      description: "Vice President Vance and Israeli NSA Alon held strategic security talks in Ohio as Washington issued updated regional vigilance warnings for US citizens.",
      verification: "confirmed",
      timestamp: "2026-12-30 (same-day reporting)",
      significance: ""
    }
  ],
  warPhase: {
    level: "High-Pressure Standoff",
    targetLevel: "Structural Tension",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Conflict transitions into asymmetric attritional warfare via underground rearmament",
      "Maritime chokepoint interdiction and aerial containment become persistent operational baselines"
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
        "Change: Classified assessments uncover Iranian reconstitution of subterranean Shahed drone production lines.",
        "Continue: US and partner forces maintain round-the-clock air and maritime surveillance."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: US aircraft eliminate mine-laying drone boat in Hormuz amid rising monthly disruption metrics.",
        "Continue: Major commercial carriers maintain rerouting strategies outside the strait."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Substantial 8.5M barrel API stockpile build creates near-term drag on crude benchmarks.",
        "Continue: Bypass pipelines continue to run near capacity as shipping risk premia linger."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: US and Israeli leadership hold closed-door consultations on long-term posture.",
        "Continue: Iranian administration rejects unreciprocated international inspection regimes."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US-Israeli objective of neutralizing regional strike capacity vs. Iranian covert underground rearmament"
    ],
    military: [
      "Strait of Hormuz naval blockade enforcement vs. irregular asymmetric mine and drone warfare"
    ]
  },
  scoreTrend: [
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
      score: 62
    },
    {
      date: "12-30",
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
    node406: "12月30日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.299 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 62（持平）：美军霍尔木兹海峡摧毁布雷无人艇，美情报披露伊朗地下重组无人机生产，油价受原油超预期累库压制",
    bannerWarning: "→ 维持组合防御与对冲配置，关注能源板块库存超预期波动并规避高溢价海运资产",
    deescalationIntent: "美以谋求彻底瓦解伊朗军工体系与伊朗地下重组非对称打击力量的冲突",
    structuralRisk: "CENTCOM证实击毁伊朗布雷无人艇，IMO统计显示12月商船遇袭总数攀升，海峡维持限制性受控通行",
    contradictionNote: "美以谋求彻底瓦解伊朗军工体系与伊朗地下重组非对称打击力量的冲突；霍尔木兹通道海上封锁与反封锁布雷防御之间的动态拉锯",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第305天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 30 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.299 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 62 (Flat): US forces neutralize mine-laying USV in Hormuz, intel reveals Iranian drone reconstitution, and crude surplus tempers oil risk",
    bannerWarning: "→ Maintain defensive positioning and hedge energy portfolios against inventory surprises while avoiding high-risk shipp…",
    deescalationIntent: "US-Israeli objective of neutralizing regional strike capacity vs. Iranian cover…",
    structuralRisk: "CENTCOM neutralizes IRGC mine-laying drone vessel as IMO reports record-high monthly incident numbe…",
    contradictionNote: "US-Israeli objective of neutralizing regional strike capacity vs. Iranian covert underground rearmament; Strait of Hormuz naval blockade enforcement vs. irregu…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 305",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
