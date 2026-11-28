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
  date: "2026-11-28",
  version: "v2.267",
  riskScore: 68,
  change: "none",
  keyChange: "美军在阿曼湾动用精确制导武器瘫痪突破封锁商船，伊朗高层誓言绝不开放霍尔木兹海峡，地缘对峙锁定于海上封锁对抗期；综合风险分落盘 68（较昨日 -4）；调整前模型分 72（staleDays≥4 与 OpenAI 副审逐维均值）",
  investmentSignal: "→ 维持大宗商品与能源多头底仓，配置防御性资产并对冲航运供应链波动风险。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D273",
      unit: "2月28日起",
      color: "#ff851b"
    },
    {
      label: "评分变化",
      value: "↓4",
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
      description: "美军中央司令部出动战机向突破封锁商船发射精确弹药瘫痪动力，沙特境内炼化枢纽遭袭，战术交火持续保持高强度。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 3,
      prev: 4,
      weight: 0.2,
      description: "伊朗高级官员重申封控海峡且水雷与拦截威胁常态化，国际主要承运人通行受限，整体通航率仍低于基准水平50%。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Reuters与市场数据显示WTI运行于 $82.57–$86.60、布伦特运行于 $89.77–$93.14，布伦特稳居 $85–100 偏强风险档位；取舍偏向布伦特供应溢价。接地来源：https://www.reuters.com/markets/commodities/ 。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军主导阿曼湾与海峡周边的实质性海上封锁执法与伴随行动，大国力量处于局部战术遏制与封锁介入阶段。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "伊朗最高领袖顾问明确宣称将坚决反击封锁且拒不重开航道，美伊外交斡旋缺乏突破口，破裂风险依旧高企。",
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
      "美军战机直接瘫痪试图破封商船推进装置，封锁行动上升至战术交火级别。",
      "伊朗领袖顾问与军方强硬表态反封锁，拒绝无条件让步海峡通行权。",
      "沙特关键油气基础设施遇袭引发间歇性停运，区域外溢风险未被切断。"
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
        "变化：美军中央司令部出动战机向违规冲卡的帕劳籍商船发射精确弹药瘫痪其动力系统。",
        "延续：也门胡塞武装继续对沙特红海沿岸及内陆重要能源设施实施远程无人机与导弹突袭。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：伊朗最高领袖顾问正式宣布维持霍尔木兹海峡关闭状态并启动反封锁行动。",
        "延续：过境商船水雷损毁风险高企，商船综合保险费率居高不下且主要航司规避航行。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：沙特阿美吉赞炼油厂遇袭后临时减产，推动布伦特期货周线反弹收涨。",
        "延续：现货市场在短期断供恐慌与远期供给过剩预期中博弈，跨大西洋价差稳居高位。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：德黑兰多位高层与周五礼拜领袖联合表态将采取无限制手段对抗经济封锁。",
        "延续：华盛顿维持制裁铁门特别工作组执行力度，双边缺乏可信沟通渠道。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊朗无条件恢复霍尔木兹通行与停止代理人袭击，伊朗坚持美方必须首先彻底撤除海上禁运与单边制裁。"
    ],
    military: [
      "美军封锁部队对外围进出港船只的实弹拦截，与伊朗革命卫队及代理人水雷骚扰、岸舰打击形成直接战场交锋。"
    ]
  },
  scoreTrend: [
    {
      date: "11-24",
      score: 72
    },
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
      score: 68,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "美军在阿曼湾实弹瘫痪破封商船",
      description: "美军中央司令部证实向自伊朗出港并试图突破封锁的商船 M/V Pacific Archer 发射精确弹药并瘫痪其发动机，船员安全。",
      verification: "confirmed",
      timestamp: "2026-11-27 15:00 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "沙特吉赞炼油厂遭袭并部分停工",
      description: "沙特能源部报告吉赞炼油厂遭抛射物击中并致一名外籍工人死亡，部分装置暂停运作，胡塞武装宣称对袭击负责。",
      verification: "confirmed",
      timestamp: "2026-11-27 09:30 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "伊朗高层宣称将持续封锁海峡",
      description: "伊朗最高领袖顾问莫赫贝尔发表讲话，强调不会重新开放霍尔木兹海峡，并将采取一切手段打破美军海上经济封锁。",
      verification: "confirmed",
      timestamp: "2026-11-27 18:20 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "原油期货结束连跌震荡盘整",
      description: "受海峡封锁对抗与沙特炼油厂遇袭推动，布伦特周线录得近3%反弹，WTI震荡于83美元附近，市场权衡OPEC+政策前景。",
      verification: "confirmed",
      timestamp: "2026-11-28 07:15 UTC",
      significance: ""
    }
  ],
  prevRiskScore: 72,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-11-28",
  version: "v2.267",
  riskScore: 68,
  change: "none",
  keyChange: "US forces disabled a blockade-running vessel with precision munitions in the Gulf of Oman, while Iranian leadership vowed to keep the Strait of Hormuz shut, cementing maritime confrontation; composite risk score prints at 68 (vs prior day -4); pre-adjustment model score 72 (staleDays≥4 与 OpenAI 副审逐维均值)",
  investmentSignal: "→ Maintain core long positions in energy and commodities, allocate to defensive assets, and hedge against shipping supply chain volatility.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D273",
      unit: "Since Feb 28",
      color: "#ff851b"
    },
    {
      label: "Score Change",
      value: "↓4",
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
      description: "US CENTCOM carried out a precision strike disabling a merchant vessel breaching naval blockade; proxy strikes continue against Saudi refinery complexes.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 3,
      prev: 4,
      weight: 0.2,
      description: "Iranian leadership reaffirmed Hormuz transit closure amid ongoing sea mine risks, keeping commercial navigation restricted to below 50% of baseline.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Reuters and market data show WTI within $82.57–$86.60 and Brent within $89.77–$93.14, with Brent anchored in the $85–100 risk tier. Grounding source: https://www.reuters.com/markets/commodities/ .",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The US military actively enforces maritime interception operations and limited escort missions without expanding into large-scale boots-on-the-ground hostilities.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Tehran's top leadership publicly ruled out unilateral concessions on maritime access, leaving mediation channels stalled and deadlock entrenched.",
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
      "US aircraft disabled the propulsion of a commercial ship leaving Iran, marking a kinetic escalation in blockade enforcement.",
      "Iran reiterated that the Strait of Hormuz will not be reopened until the American blockade is dismantled.",
      "Attacks targeting Saudi refining assets threaten regional secondary energy infrastructure."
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
        "Change: US Central Command aircraft fired precision munitions disabling a Palau-flagged merchant ship breaching the blockade.",
        "Continue: Houthi forces continue launching long-range missile and drone attacks against Saudi energy complexes."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Iranian leadership officially reiterated that the Strait of Hormuz will remain sealed against unauthorized transit.",
        "Continue: Major international carriers maintain route diversions due to persistent sea mine threats and elevated war risk premiums."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Saudi Aramco's Jazan refinery temporarily suspended units following a projectile hit, lending support to prompt crude cracks.",
        "Continue: Physical supply concerns around Persian Gulf barrels remain counterbalanced by macroeconomic surplus expectations."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Senior Iranian advisors vowed to break the US maritime cordon by any means necessary.",
        "Continue: Washington maintains strict enforcement protocols under Task Force Iron Gate with no indications of sanctions relief."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands immediate, unhindered reopening of the Strait of Hormuz, while Tehran insists the US maritime embargo must be terminated first."
    ],
    military: [
      "Tactical kinetic interdiction of merchant vessels by US naval forces confronts asymmetric mine and missile deployment by Iran and allied groups."
    ]
  },
  scoreTrend: [
    {
      date: "11-24",
      score: 72
    },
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
      score: 68,
      active: true
    }
  ],
  events: [
    {
      id: "EVT-01",
      title: "US Military Disables Blockade-Running Ship in Gulf of Oman",
      description: "US CENTCOM confirmed striking the stern of the M/V Pacific Archer with precision munitions to disable its propulsion after departing Bandar Abbas, reporting no casualties.",
      verification: "confirmed",
      timestamp: "2026-11-27 15:00 UTC",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "EVT-02",
      title: "Saudi Aramco's Jazan Refinery Struck by Projectile",
      description: "Saudi Energy Ministry confirmed a projectile strike on the Jazan refinery killed one foreign worker and caused a temporary operational halt of certain units.",
      verification: "confirmed",
      timestamp: "2026-11-27 09:30 UTC",
      significance: ""
    },
    {
      id: "EVT-03",
      title: "Iranian Leadership Vows to Maintain Hormuz Closure",
      description: "An advisor to Supreme Leader Khamenei declared that the Strait of Hormuz will not reopen and vowed retaliation against the ongoing American naval blockade.",
      verification: "confirmed",
      timestamp: "2026-11-27 18:20 UTC",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Crude Benchmarks Post First Weekly Gain in November",
      description: "Brent crude snapped a three-week decline to settle around $90.84, with WTI trading around $83.08, balancing Hormuz supply risks with upcoming OPEC+ quota expectations.",
      verification: "confirmed",
      timestamp: "2026-11-28 07:15 UTC",
      significance: ""
    }
  ],
  prevRiskScore: 72,
  webSources: [],
  webSearchQueries: []
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "11月28日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.267 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 68（↓4）：美军在阿曼湾动用精确制导武器瘫痪突破封锁商船，伊朗高层誓言绝不开放霍尔木兹海峡，地缘对峙锁定于海上封锁对抗期；综合风险分落盘 68（较昨日 -4）；调整前模型分 72（staleDays≥4 与 OpenAI 副审逐维均值）",
    bannerWarning: "→ 维持大宗商品与能源多头底仓，配置防御性资产并对冲航运供应链波动风险。",
    deescalationIntent: "美方要求伊朗无条件恢复霍尔木兹通行与停止代理人袭击，伊朗坚持美方必须首先彻底撤除海上禁运与单边制裁。",
    structuralRisk: "伊朗高级官员重申封控海峡且水雷与拦截威胁常态化，国际主要承运人通行受限，整体通航率仍低于基准水平50%。",
    contradictionNote: "美方要求伊朗无条件恢复霍尔木兹通行与停止代理人袭击，伊朗坚持美方必须首先彻底撤除海上禁运与单边制裁。；美军封锁部队对外围进出港船只的实弹拦截，与伊朗革命卫队及代理人水雷骚扰、岸舰打击形成直接战场交锋。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第273天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Nov 28 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.267 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 68 (↓4): US forces disabled a blockade-running vessel with precision munitions in the Gulf of Oman, while Iranian leadership vowed to keep the Strai…",
    bannerWarning: "→ Maintain core long positions in energy and commodities, allocate to defensive assets, and hedge against shipping supp…",
    deescalationIntent: "Washington demands immediate, unhindered reopening of the Strait of Hormuz, whi…",
    structuralRisk: "Iranian leadership reaffirmed Hormuz transit closure amid ongoing sea mine risks, keeping commercia…",
    contradictionNote: "Washington demands immediate, unhindered reopening of the Strait of Hormuz, while Tehran insists the US maritime embargo must be terminated first.; Tactical ki…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 273",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
