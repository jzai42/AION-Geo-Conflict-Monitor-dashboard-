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
  date: "2026-12-21",
  version: "v2.290",
  riskScore: 66,
  keyChange: "霍尔木兹空域无人机拦截与商船遇袭事件共振，冲突在封锁与反封锁摩擦中维持高位僵局；综合风险分落盘 66（较昨日 持平（+0））",
  investmentSignal: "→ 维持能源与大宗商品的防御性多头配置，对权益等高贝塔风险资产采取中性对冲策略。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D296",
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
      value: "WTI $80.19–$81.97 · Brent $87.22–$88.85",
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
      description: "海域低空与防空交火持续，无人机袭扰与拦截频发。",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "商业通航持续受限，近两日两艘商船遇袭起火。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "原油高位窄幅震荡，WTI处于80-82美元，Brent逼近87-89美元。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军驱逐舰在关键海区持续前沿巡航，多边联盟加紧护航。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "多国外长呼吁维护海峡通航，但交战双方核心诉求距离过远。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "伊朗声称在霍尔木兹海峡击落第二架美军无人机",
      description: "伊朗军方防空系统在霍尔木兹东部及西部先后击落MQ-1与MQM-170无人机，前沿空中对抗升级（Anadolu Agency/Tasnim）。",
      verification: "partial",
      timestamp: "2026-12-21 14:00",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "霍尔木兹海峡连续发生两起商船中弹起火事件",
      description: "UKMTO通报一艘散货船与一艘油轮在海峡关键航道遭投射物击中引发火灾，已被扑灭，无人员伤亡（UKMTO/Gulf News）。",
      verification: "confirmed",
      timestamp: "2026-12-20 22:30",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-03",
      title: "柏林八国外长会议发表航运安全联合声明",
      description: "英、德、法、意与沙特、埃及、土耳其、巴基斯坦外长发布公报，呼吁立即停止针对海湾航道的袭击（German MFA）。",
      verification: "confirmed",
      timestamp: "2026-12-18 18:00",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "美国国务院更新阿联酋及海湾旅行安全警示",
      description: "美国国务院重申中东三级警示，警示伊朗与胡塞武装对关键能源港口和民用交通的袭击风险（US State Dept）。",
      verification: "confirmed",
      timestamp: "2026-12-21 16:30",
      significance: ""
    }
  ],
  warPhase: {
    level: "海上封锁对抗期",
    targetLevel: "脆弱平衡",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "伊朗在霍尔木兹海峡实施常态化准封锁与防空拦截打击。",
      "美军及多国联盟以穿梭护航维持基础能源外运通道。"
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
        "变化：伊朗宣布击落两架进入海峡空域的美军无人侦察机。",
        "延续：防空警戒与海上巡逻力量在波斯湾保持高负荷战备。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：两艘油轮与货轮中弹引发险情，船舶保费维持峰值压力。",
        "延续：非经批准商业船只被迫转向或依赖低效穿梭过驳模式。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：基准油价依托海峡安全溢价在80至89美元带震荡整固。",
        "延续：终端成品油裂解价差因运输瓶颈保持结构性坚挺。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：八国外长柏林集会呼吁克制并保障生命线通畅。",
        "延续：华盛顿与德黑兰官方表态均未表现出无条件停火意愿。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求彻底消除航道安全威胁与伊朗坚持以海峡为反制杠杆之间的博弈。"
    ],
    military: [
      "不对称反舰与防空袭扰手段对美军常规远洋制海控制体系的消耗拉锯。"
    ]
  },
  scoreTrend: [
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
      score: 66
    },
    {
      date: "12-20",
      score: 66
    },
    {
      date: "12-21",
      score: 66,
      active: true
    }
  ],
  change: "none",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-21",
  version: "v2.290",
  riskScore: 66,
  keyChange: "Drone shootdown claims over the Strait of Hormuz and fresh projectile hits on commercial vessels keep regional tension locked at 66.",
  investmentSignal: "→ Maintain structural hedging in energy and commodities while keeping defensive positioning across risk assets.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D296",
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
      value: "WTI $80.19–$81.97 · Brent $87.22–$88.85",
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
      description: "Active air defense engagements and drone skirmishes persist over littoral zones.",
      status: "FAST",
      sourceVerification: "partial"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Commercial traffic severely throttled following projectile attacks on two vessels.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Crude trades firmly within the $80-$89 corridor as geopolitical premium remains entrenched.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US 5th Fleet escort operations continue as multilateral naval presence sustains.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Multilateral foreign ministers push for open sea lanes, but direct dialogue remains deadlocked.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Iran Claims Second US Drone Downed Over Strait of Hormuz",
      description: "Iranian air defense units claimed the interception of MQ-1 and MQM-170 drones in eastern and western airspace of the Strait (Anadolu Agency/Tasnim).",
      verification: "partial",
      timestamp: "2026-12-21 14:00",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Two Commercial Vessels Struck by Projectiles in Hormuz Waters",
      description: "UKMTO confirmed an oil tanker and bulk carrier suffered projectile strikes and resulting fires, which were subsequently extinguished (UKMTO/Gulf News).",
      verification: "confirmed",
      timestamp: "2026-12-20 22:30",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-03",
      title: "Eight-Nation Berlin Ministerial Issues Freedom of Navigation Call",
      description: "Foreign ministers of R4 and E4 groups issued a joint statement demanding safe passage through Hormuz and Bab el-Mandeb (German MFA).",
      verification: "confirmed",
      timestamp: "2026-12-18 18:00",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "US State Department Renews Regional Travel Advisory",
      description: "US authorities updated travel guidance emphasizing continued threats against regional critical energy facilities and navigation (US State Dept).",
      verification: "confirmed",
      timestamp: "2026-12-21 16:30",
      significance: ""
    }
  ],
  warPhase: {
    level: "Maritime Blockade Confrontation",
    targetLevel: "Fragile Balance",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Iran enforces de facto interdiction and air defense perimeter around the Strait.",
      "US and allied escorts maintain guarded shuttle corridors under elevated risk."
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
        "Change: Iran announced the interception of two US reconnaissance UAVs over the Strait.",
        "Continue: Air defense radars and naval strike groups operate at maximum alert."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Fresh projectile impacts on commercial hulls sustain elevated war risk rates.",
        "Continue: Shuttle transfers and escorted convoys keep commercial flows below 50%."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Brent consolidates in the upper $80s buoyed by maritime chokepoint risks.",
        "Continue: Refined product crack spreads reflect elevated logistics friction."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Eight foreign ministers convened in Berlin calling for maritime restraint.",
        "Continue: Washington and Tehran exchange deterrence warnings with no talks scheduled."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "US enforcement of sea lane openness conflicting with Iranian leverage through strait blockades."
    ],
    military: [
      "Asymmetric coastal missile and drone attrition countering concentrated carrier and fleet defense."
    ]
  },
  scoreTrend: [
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
      score: 66
    },
    {
      date: "12-20",
      score: 66
    },
    {
      date: "12-21",
      score: 66,
      active: true
    }
  ],
  change: "none",
  prevRiskScore: 66,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月21日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.290 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 66（持平）：霍尔木兹空域无人机拦截与商船遇袭事件共振，冲突在封锁与反封锁摩擦中维持高位僵局；综合风险分落盘 66（较昨日 持平（+0））",
    bannerWarning: "→ 维持能源与大宗商品的防御性多头配置，对权益等高贝塔风险资产采取中性对冲策略。",
    deescalationIntent: "美方要求彻底消除航道安全威胁与伊朗坚持以海峡为反制杠杆之间的博弈。",
    structuralRisk: "商业通航持续受限，近两日两艘商船遇袭起火。",
    contradictionNote: "美方要求彻底消除航道安全威胁与伊朗坚持以海峡为反制杠杆之间的博弈。；不对称反舰与防空袭扰手段对美军常规远洋制海控制体系的消耗拉锯。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第296天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 21 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.290 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 66 (Flat): Drone shootdown claims over the Strait of Hormuz and fresh projectile hits on commercial vessels keep regional tension locked at 66.",
    bannerWarning: "→ Maintain structural hedging in energy and commodities while keeping defensive positioning across risk assets.",
    deescalationIntent: "US enforcement of sea lane openness conflicting with Iranian leverage through s…",
    structuralRisk: "Commercial traffic severely throttled following projectile attacks on two vessels.",
    contradictionNote: "US enforcement of sea lane openness conflicting with Iranian leverage through strait blockades.; Asymmetric coastal missile and drone attrition countering conc…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 296",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
