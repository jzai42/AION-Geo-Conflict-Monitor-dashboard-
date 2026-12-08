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
  date: "2026-12-08",
  version: "v2.276",
  riskScore: 70,
  change: "none",
  keyChange: "美伊维持海空封锁与对等截击拉锯，卡塔尔高价值LNG船遭射弹袭击但油价在宏观压制下企稳区间，综合风险黏滞于；综合风险分落盘 70（较昨日 持平（+0））",
  investmentSignal: "→ 维持高风险对冲与防御性配置，能源与大宗资产逢低布局保护性头寸，严控非合规中东航运及高贝塔敞口。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D283",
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
      value: "WTI $80.80–$82.61 · Brent $89.16–$90.93",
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
      description: "美伊在波斯湾海空域持续发生防空交火与无人侦察对抗，美方高层明确表态暂不发起全域主要进攻。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "海峡通航依然受限于美军护航走廊，袭扰延伸至大型LNG运输船，阿曼湾海事安全等级上升至实质威胁级别。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "原油基准价格窄幅盘整，WTI与Brent分别运行于$80–82及$89–91区间，宏观需求担忧与局部袭船地缘溢价相互对冲。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接维持波斯湾护航、截停违规油轮并出台航运封锁制裁，第三方大国保持外交跟踪未直接介入军力交锋。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "美方采纳战略耐心并指望经济封锁收尾，伊方维持强硬威慑表态，双方缺乏实质性框架接触。",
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
      "美军中央司令部锁定波斯湾防空与防布雷走廊，暂缓发起战役级大规模地面或纵深突击。",
      "伊朗及其盟友转向对经由阿曼湾和海峡的关键能源载具（含LNG）进行偶发精准击打。",
      "宏观原油供应过剩担忧与封锁带来的高额战争险保费相互博弈，地缘溢价呈现黏滞性震荡。"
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
        "延续：美伊维持海峡空域无人侦察与防空反导对峙，美军CENTCOM持续复盘F-16坠落及敌我识别流程。",
        "延续：红海及也门方向零星无人机对抗持续，多国拦截系统维持高戒备但未爆发集群突防。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "变化：卡塔尔Nakilat旗下一艘大型LNG运输船在海峡附近遭不明射弹击中并引发局部火情，未造成人员伤亡。",
        "延续：联合海事信息中心维持阿曼湾高风险评级，商业油轮仍高度依附南部护航路线。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：WTI运行于$80.80–$82.61，Brent运行于$89.16–$90.93，现货市场对实际断供仍持审慎态度。",
        "变化：沙特扩大对亚洲长协原油官方折扣，非OPEC稳健供给对冲了航道受阻的突发风险溢价。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美副总统万斯重申当前无意发起主要主力作战行动，华盛顿着眼于经济窒息策略。",
        "延续：伊朗外交部门坚持要求美方撤销封锁作为谈判前提，双方高层暂未启动直通接洽。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "白宫依赖海上封锁与二次制裁企图零成本迫降对手，与伊朗抵抗既定封锁的生存政治存在零和矛盾。"
    ],
    military: [
      "美军保持防区外护航与防空压制但不愿卷入地面战，与伊朗常态化低成本水下及空中袭扰形成长周期消耗胶着。"
    ]
  },
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-07",
      score: 70
    },
    {
      date: "12-08",
      score: 70,
      active: true
    }
  ],
  events: [
    {
      id: "ev-20261208-01",
      title: "卡塔尔大型LNG船在霍尔木兹海峡遭射弹击中起火",
      description: "UKMTO与卡塔尔Nakilat通报Q-Max型LNG运输船「Umm Slal」在阿曼哈萨卜东北海域遭不明射弹打击并发生火灾，火势已受控且无人员伤亡，卡塔尔外交部严厉谴责威胁国际能源供应的行为。",
      verification: "confirmed",
      timestamp: "2026-12-08T06:30:00Z",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "ev-20261208-02",
      title: "美国副总统证实目前无意发起主要作战行动",
      description: "美国副总统万斯公开表示美军当前在霍尔木兹海峡面临的威胁不构成展开主要作战行动的理由，同时CENTCOM正就日前F-16战机坠海一案排查防空交火中疑似友军误击的成因。",
      verification: "confirmed",
      timestamp: "2026-12-08T02:15:00Z",
      significance: ""
    },
    {
      id: "ev-20261208-03",
      title: "美国财政部出台新一轮针对涉伊航运制裁",
      description: "美财政部OFAC宣布制裁涉及协助伊朗规避海上封锁与转运原油的多艘油轮及境外实体，进一步收紧波斯湾对伊封锁网络。",
      verification: "confirmed",
      timestamp: "2026-12-08T14:00:00Z",
      significance: ""
    },
    {
      id: "ev-20261208-04",
      title: "原油基准在宏观疲软与海峡袭扰拉锯中于两周低位震荡",
      description: "受全球宏观供需预期和沙特调降对亚官方售价压制，WTI（$80.80–$82.61）与Brent（$89.16–$90.93）保持区间震荡，市场吸收了海峡袭击事件的短线冲击。",
      verification: "confirmed",
      timestamp: "2026-12-08T20:00:00Z",
      significance: ""
    }
  ],
  prevRiskScore: 70,
  webSources: [],
  webSearchQueries: []
};

export const DATA_EN: DashboardData = {
  date: "2026-12-08",
  version: "v2.276",
  riskScore: 70,
  change: "none",
  keyChange: "US-Iran standoff remains locked in maritime blockade enforcement and tit-for-tat skirmishes; a high-value Qatari LNG carrier was struck off Hormuz while crude stabilized within ranges amid macro headwinds, pinning composite risk at 70; composite risk score prints at 70 (vs prior day flat (+0))",
  investmentSignal: "→ Maintain high-risk hedging and defensive positioning, protect energy and commodity allocations on dips, and avoid unescorted Middle East shipping exposure.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D283",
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
      value: "WTI $80.80–$82.61 · Brent $89.16–$90.93",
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
      description: "US and Iranian forces continue standoff air defense and drone interdictions across the Persian Gulf, while Washington affirms it is not launching major combat offensives.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Commercial navigation remains severely constrained along protected southern channels as attacks expand to LNG carriers and maritime threat levels rise.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "Crude benchmarks traded within steady ranges as macro demand headwinds balanced persistent geopolitical supply concerns.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "The US military maintains naval interdictions and enforces secondary sanctions against blockade-running networks, without drawing rival great powers into direct kinetic clashes.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Washington maintains strategic patience relying on blockade pressure, while Tehran conditions talks on sanction relief, keeping formal negotiations stalled.",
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
      "US CENTCOM prioritizes defensive aerial patrols and corridor escorts, refraining from theater-wide deep offensive ground campaigns.",
      "Iranian-aligned forces continue targeted asymmetric strikes against high-value commercial and energy vessels around the Strait of Hormuz.",
      "Energy risk premiums remain constrained by broader surplus expectations despite elevated maritime insurance rates and sporadic projectile strikes."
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
        "Continue: US and Iranian forces exchange drone and electronic warfare skirmishes in the Gulf, while CENTCOM reviews air defense coordination protocols.",
        "Continue: Coalition air defenses maintain heightened alert across Red Sea and Gulf approaches against sporadic drone sorties."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Change: Qatari state shipper Nakilat confirmed a projectile strike on the Q-Max LNG carrier Umm Slal near the strait, causing fire damage without casualties.",
        "Continue: Joint Maritime Information Center maintains substantial threat advisories as commercial traffic remains clustered under naval surveillance."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: WTI traded between $80.80 and $82.61 while Brent moved between $89.16 and $90.93, anchored by demand moderation.",
        "Change: Aramco expanded January discounts for Asian buyers, mitigating upward price spikes from localized tanker incidents."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Vice President Vance reiterated that the US is not planning major combat operations, emphasizing targeted deterrence.",
        "Continue: Iranian officials insist that any cessation of hostile actions requires lifting unilateral maritime blockades."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "The White House strategy of forcing economic capitulation via naval blockade directly clashes with Tehran's non-negotiable regime security doctrines."
    ],
    military: [
      "US stand-off naval interdictions and mine countermeasures face perpetual low-cost asymmetric drone and projectile harassment from coastal batteries."
    ]
  },
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-07",
      score: 70
    },
    {
      date: "12-08",
      score: 70,
      active: true
    }
  ],
  events: [
    {
      id: "ev-20261208-01",
      title: "Qatari Q-Max LNG Carrier Struck by Projectile Near Hormuz",
      description: "UKMTO and Nakilat reported that the LNG carrier Umm Slal was hit by an unidentified projectile off Khasab, Oman, causing an onboard fire that was extinguished without crew injuries; Qatar condemned the attack as a grave threat to global supplies.",
      verification: "confirmed",
      timestamp: "2026-12-08T06:30:00Z",
      significance: "",
      highlight: true,
      critical: true
    },
    {
      id: "ev-20261208-02",
      title: "US Vice President Affirms No Major Combat Operations Planned",
      description: "Vice President JD Vance stated the current threat level near Hormuz does not justify major military combat operations, as CENTCOM investigates a potential friendly-fire factor in a recent F-16 crash.",
      verification: "confirmed",
      timestamp: "2026-12-08T02:15:00Z",
      significance: ""
    },
    {
      id: "ev-20261208-03",
      title: "US Treasury Imposes Fresh Sanctions on Iranian Maritime Networks",
      description: "The US Department of the Treasury's OFAC sanctioned dozens of entities and vessels facilitating illicit oil exports and evading the naval blockade.",
      verification: "confirmed",
      timestamp: "2026-12-08T14:00:00Z",
      significance: ""
    },
    {
      id: "ev-20261208-04",
      title: "Crude Benchmarks Consolidate Near Two-Week Lows",
      description: "Oil futures traded in narrow bands (WTI $80.80–$82.61, Brent $89.16–$90.93) as broader market supply expectations counterbalanced localized Hormuz shipping attacks.",
      verification: "confirmed",
      timestamp: "2026-12-08T20:00:00Z",
      significance: ""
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
    node406: "12月8日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.276 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 70（持平）：美伊维持海空封锁与对等截击拉锯，卡塔尔高价值LNG船遭射弹袭击但油价在宏观压制下企稳区间，综合风险黏滞于；综合风险分落盘 70（较昨日 持平（+0））",
    bannerWarning: "→ 维持高风险对冲与防御性配置，能源与大宗资产逢低布局保护性头寸，严控非合规中东航运及高贝塔敞口。",
    deescalationIntent: "白宫依赖海上封锁与二次制裁企图零成本迫降对手，与伊朗抵抗既定封锁的生存政治存在零和矛盾。",
    structuralRisk: "海峡通航依然受限于美军护航走廊，袭扰延伸至大型LNG运输船，阿曼湾海事安全等级上升至实质威胁级别。",
    contradictionNote: "白宫依赖海上封锁与二次制裁企图零成本迫降对手，与伊朗抵抗既定封锁的生存政治存在零和矛盾。；美军保持防区外护航与防空压制但不愿卷入地面战，与伊朗常态化低成本水下及空中袭扰形成长周期消耗胶着。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第283天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 8 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.276 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 70 (Flat): US-Iran standoff remains locked in maritime blockade enforcement and tit-for-tat skirmishes; a high-value Qatari LNG carrier was struck off…",
    bannerWarning: "→ Maintain high-risk hedging and defensive positioning, protect energy and commodity allocations on dips, and avoid une…",
    deescalationIntent: "The White House strategy of forcing economic capitulation via naval blockade di…",
    structuralRisk: "Commercial navigation remains severely constrained along protected southern channels as attacks exp…",
    contradictionNote: "The White House strategy of forcing economic capitulation via naval blockade directly clashes with Tehran's non-negotiable regime security doctrines.; US stand…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 283",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
