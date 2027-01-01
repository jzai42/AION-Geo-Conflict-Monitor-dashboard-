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
  date: "2027-01-01",
  version: "v2.301",
  riskScore: 64,
  keyChange: "美伊元旦保持口头威慑与代理交火，特朗普澄清暂无迫在眉睫打击但维持全面封锁；综合风险分落盘 64（较昨日 持平（+0））",
  investmentSignal: "→ 维持对冲地缘尾部风险仓位，防御性配置能源与大宗商品资产，保持战术流动性。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D307",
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
      description: "美军在海湾维持全面打击预案，红海及也门方向巡航导弹与无人艇交火持续，战备水平处于高位。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "霍尔木兹海峡受限管制与水雷风险并存，商船绕行与护航机制维持，运力通行量维持在受限区间。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "未证实：当日实时行情接口获取失败，沿用上一期收盘区间WTI $79.05–$81.18与Brent $87.31–$89.13，处于温和偏强至中等波动带。",
      status: "FAST",
      sourceVerification: "unverified"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接参与海上封锁监控与区域盟友联合防空反导，未升级为直接联合全面地面交火。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "间接接触受制于解封前置条件与制裁分歧，双方均维持强硬抗衡底线，和平窗口停滞。",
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
      "特朗普表态暂缓即刻突发空袭，但美军保持全面封锁施压",
      "霍尔木兹与红海关键水道维持高压防范与水雷隐患",
      "外交谈判前提条件尖锐对立，局势缺乏自发降级动力"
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
        "变化：特朗普澄清暂无即刻空袭伊朗决定，美军保持威慑打击预案准备。",
        "变化：沙特联军在红海南部与境内成功拦截胡塞巡航导弹与爆炸遥控艇。",
        "延续：伊朗武装力量加固重要防空与导弹掩体，重申不对打击设限。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡受限管制维持，过境船舶实行严格防务报备。",
        "变化：也门与红海航道监测到新漂浮水雷活动，航运安全警报延长。",
        "延续：国际油轮继续支付高额战争险，主要航运集团维持绕行方案。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：波斯湾原油外运受海上封锁制约，地缘风险溢价对价格形成托底。",
        "变化：元旦行情接口未核实当日现价，价格基准按上一期区间存档观察。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：特朗普在海湖庄园公开指责伊朗挑衅，但释放无紧迫打击的节奏把控信号。",
        "延续：德黑兰坚持解除封锁与取消制裁方可展开对话，强硬立场未见松动。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美国极限施压封锁与伊朗政权生存底线之间的零和博弈无法调和",
      "双方均将先决让步视为政治溃败，缺乏促成直接妥协的政治抓手"
    ],
    military: [
      "美军区域防空反导护航体系与伊朗非对称无人机/水雷消耗战术长期拉锯",
      "战术偶发袭击（如油轮触雷或港口受损）易引燃更大规模报复循环"
    ]
  },
  scoreTrend: [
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
      score: 62
    },
    {
      date: "12-31",
      score: 64
    },
    {
      date: "01-01",
      score: 64,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "特朗普就对伊打击表态称无即刻行动",
      description: "美总统特朗普在佛州海湖庄园指出尚无针对伊朗的即刻军事行动，但指责德黑兰举动不端，美军各打击选项均在备选清单中维持待命。",
      verification: "confirmed",
      timestamp: "2027-01-01 02:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "沙特联军拦截胡塞巡航导弹与炸药无人艇",
      description: "沙特主导的联军宣布在红海南部及境内成功拦截一枚巡航导弹、两架无人机及一艘携带炸药的无人艇，化解了对航运和陆上设施的袭击威胁。",
      verification: "confirmed",
      timestamp: "2027-01-01 05:00 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "伊朗军方警告若受袭将发动全面回击",
      description: "伊朗军方发言人公开强调拒绝接受美方设想的所谓有限打击，重申任何进攻将招致全面严厉报复，卫星显示纳坦兹防务加固工程持续推进。",
      verification: "confirmed",
      timestamp: "2027-01-01 08:15 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "霍尔木兹及周边航道维持水雷与航行预警",
      description: "海事安全机构通报红海南部发现漂浮水雷，霍尔木兹海峡受限管制态势持续，多艘油轮因安全顾虑继续避开受控通道或暂泊观望。",
      verification: "confirmed",
      timestamp: "2027-01-01 10:40 UTC",
      significance: ""
    },
    {
      id: "EVT-05",
      title: "美伊外交接触持续受阻于前置诉求对立",
      description: "伊朗外交部坚持要求先解除海运封锁并解冻海外资产方可开启实质谈判，美方官员重申不接受带前提让步，双方间接沟通陷入僵局。",
      verification: "confirmed",
      timestamp: "2027-01-01 12:00 UTC",
      significance: ""
    }
  ],
  prevRiskScore: 64,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2027-01-01",
  version: "v2.301",
  riskScore: 64,
  keyChange: "US and Iran maintain verbal deterrence and proxy exchanges on New Year's Day; Trump clarifies strikes are not imminent while naval blockade persists, keeping composite risk stable at 64.",
  investmentSignal: "→ Maintain geopolitical tail-risk hedges with defensive positioning in energy and commodities amid strike uncertainty.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D307",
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
      description: "US military maintains high strike readiness while Saudi coalition intercepts cruise missiles and drone boats in the Red Sea theater.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Restricted transit protocols and drifting naval mines sustain operational impediments across Hormuz and the southern Red Sea corridor.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 2.5,
      prev: 2.5,
      weight: 0.2,
      description: "Unverified: Real-time price API returned holiday feed errors; referencing prior close range WTI $79.05–$81.18 and Brent $87.31–$89.13.",
      status: "FAST",
      sourceVerification: "unverified"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US forces execute naval blockade supervision and allied integrated air defense without committing to a full-scale multinational ground offensive.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Diplomatic deadlock persists as Washington and Tehran clash over preconditions regarding blockade termination and sanctions relief.",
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
      "Trump administration signals no imminent strike but maintains the naval blockade",
      "Hormuz and Red Sea transit routes remain under persistent naval mine risk",
      "Diplomatic talks remain paralyzed by mutually incompatible preconditions"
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
        "Change: Trump clarifies that renewed military strikes against Iran are not imminent while maintaining full readiness.",
        "Change: Saudi-led coalition successfully intercepts Houthi cruise missile and explosives boat in the Red Sea sector.",
        "Continue: Iranian armed forces reinforce underground defensive sites and maintain multi-front deterrent posture."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Passage restrictions and vessel hailings persist along the primary Strait of Hormuz international channels.",
        "Change: New naval drifting mine hazards reported in the southern Red Sea, extending regional maritime transit warnings.",
        "Continue: Commercial shipping operators maintain heightened security surcharges and route diversions."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Middle Eastern crude maritime deliveries face friction, underpinning geopolitical risk premia.",
        "Change: Live trading feed unverified on New Year holiday; price benchmark maintained at prior archived close range."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Trump public comments calibrate rhetoric by avoiding imminent strike ultimatums while citing Iranian defiance.",
        "Continue: Tehran leadership maintains firm stance demanding complete blockade removal before engaging in formal talks."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Irreconcilable clash between US maximum enforcement blockade and Iranian regime survival objectives",
      "Neither leadership can accept unilateral compromises without facing severe domestic and regional political costs"
    ],
    military: [
      "Attrition dynamic pitting high-cost US/coalition missile defenses against low-cost Iranian-aligned drones and naval mines",
      "Tactical incidents at sea retain persistent potential to trigger unintended escalation loops"
    ]
  },
  scoreTrend: [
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
      score: 62
    },
    {
      date: "12-31",
      score: 64
    },
    {
      date: "01-01",
      score: 64,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "Trump remarks downplay imminent strikes while warning Iran",
      description: "US President Trump stated at Mar-a-Lago that no strike is imminent but described Iran as misbehaving, with Pentagon operational options remaining fully primed.",
      verification: "confirmed",
      timestamp: "2027-01-01 02:30 UTC",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Saudi coalition intercepts Houthi missile and explosive boat",
      description: "The Saudi-led coalition confirmed destroying a cruise missile, two drones, and an explosive remote-controlled vessel launched toward the Red Sea and kingdom territory.",
      verification: "confirmed",
      timestamp: "2027-01-01 05:00 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Iran warns against attacks and fortifies key facilities",
      description: "Iranian military officials warned of immediate, unlimited retaliation to any strike, while commercial satellite imagery documented ongoing fortification at Natanz.",
      verification: "confirmed",
      timestamp: "2027-01-01 08:15 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Maritime alerts sustained over drifting mine threats",
      description: "Maritime security advisories noted floating mines recovered in the southern Red Sea and continued transit restrictions around Hormuz, driving tanker caution.",
      verification: "confirmed",
      timestamp: "2027-01-01 10:40 UTC",
      significance: ""
    },
    {
      id: "EVT-05",
      title: "Diplomatic impasse continues over preconditions",
      description: "Iran's foreign ministry reiterated demands for naval blockade removal and asset unfreezing prior to talks, while US officials refused precondition concessions.",
      verification: "confirmed",
      timestamp: "2027-01-01 12:00 UTC",
      significance: ""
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
    node406: "1月1日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.301 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 64（持平）：美伊元旦保持口头威慑与代理交火，特朗普澄清暂无迫在眉睫打击但维持全面封锁；综合风险分落盘 64（较昨日 持平（+0））",
    bannerWarning: "→ 维持对冲地缘尾部风险仓位，防御性配置能源与大宗商品资产，保持战术流动性。",
    deescalationIntent: "美国极限施压封锁与伊朗政权生存底线之间的零和博弈无法调和",
    structuralRisk: "霍尔木兹海峡受限管制与水雷风险并存，商船绕行与护航机制维持，运力通行量维持在受限区间。",
    contradictionNote: "美国极限施压封锁与伊朗政权生存底线之间的零和博弈无法调和；美军区域防空反导护航体系与伊朗非对称无人机/水雷消耗战术长期拉锯",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第307天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Jan 1 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.301 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 64 (Flat): US and Iran maintain verbal deterrence and proxy exchanges on New Year's Day; Trump clarifies strikes are not imminent while naval blockade…",
    bannerWarning: "→ Maintain geopolitical tail-risk hedges with defensive positioning in energy and commodities amid strike uncertainty.",
    deescalationIntent: "Irreconcilable clash between US maximum enforcement blockade and Iranian regime…",
    structuralRisk: "Restricted transit protocols and drifting naval mines sustain operational impediments across Hormuz…",
    contradictionNote: "Irreconcilable clash between US maximum enforcement blockade and Iranian regime survival objectives; Attrition dynamic pitting high-cost US/coalition missile d…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 307",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
