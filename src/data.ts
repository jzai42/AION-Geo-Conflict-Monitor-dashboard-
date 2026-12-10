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
  date: "2026-12-09",
  version: "v2.277",
  riskScore: 70,
  keyChange: "美伊海峡对抗进入持久相持期，五角大楼披露近470亿美元巨额战费审计，霍尔木兹连续水雷事件与原油累库形成溢价拉锯；综合风险分落盘 70（较昨日 持平（+0））",
  investmentSignal: "→ 维持能源商品与霍尔木兹航运风险对冲，配置防御资产并防范高溢价投机反噬。",
  keyStats: [
    {
      label: "冲突天数",
      value: "D284",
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
      value: "WTI $82.14–$82.38 · Brent $87.99–$88.22",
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
      description: "美国国防部监察长报告与军方声明证实美军在霍尔木兹维持航母打击群与驱逐舰直接参战及拦截行动，前线高强度对峙并未消退。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "霍尔木兹航运扰动",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "五角大楼IG官方报告证实海峡日均商船仅13艘（较战前降幅近90%），伊朗海军连续两日通报油轮触雷起火，通航处于严重受限档位。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "能源冲击",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "WTI区间运行于$82.14–$82.38、Brent运行于$87.99–$88.22，中枢落在$85–100显著偏强区间保守档，美油库存累库与海峡风险溢价拉锯。URL: https://energynow.com/2026/12/oil-prices-hold-steady/",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "大国介入深度",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "美军直接维持海空护航联盟与航母打击群战役部署，五角大楼报告披露巨额军事维持开支，大国前沿介入维持3档深度。",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "降级/谈判前景",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "多哈与阿曼非直接外交沟通渠道保持存在，但美伊就浓缩铀处置与解除封锁立场对立严重，停火谈判仍处停滞胶着阶段。",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "霍尔木兹危机",
    targetLevel: "结构性紧张",
    title: "美伊地缘风险监测",
    subTitle: "基于公开报道综合研判",
    points: [
      "美军霍尔木兹护航战费披露超460亿美元，消耗战态势加深",
      "伊朗维持水雷拒止与管制通航，商业船只日通行量不足战前一成",
      "多哈外交接触缺乏互信基础，双方核心诉求严重对立"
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
        "延续：美军航母打击群与第五舰队持续在海峡周边实施防御性护航与空域战备巡逻。",
        "变化：五角大楼监察长季度报告正式披露美军对伊行动累计开支已超过460亿美元。"
      ]
    },
    {
      title: "航运 / 霍尔木兹",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：霍尔木兹海峡过境船舶维持在日均13艘左右，主要航运集团维持绕行好望角。",
        "变化：伊朗海军连续第二日在海峡东侧通报违规油轮触雷受损，通航风险保持极高。"
      ]
    },
    {
      title: "能源市场",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：国际原油基准价格在82至88美元窄幅波动，地缘风险溢价受到长期库存压制。",
        "变化：美国原油及燃料库存连续五周超预期累积，部分对冲了霍尔木兹供给中断溢价。"
      ]
    },
    {
      title: "领导层信号",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "延续：美伊双方均未关闭第三方间接传话渠道，但公开威慑与条件预设立场极其强硬。",
        "变化：多哈论坛期间双方均未就铀浓缩限制与封锁解除做出让步，多边调停陷入僵局。"
      ]
    }
  ],
  coreContradiction: {
    political: [
      "美方要求伊方彻底放弃高丰度铀浓缩，而德黑兰坚持解除封锁与承认海峡管辖权为首要前提。"
    ],
    military: [
      "美军高成本航母与护航部署面临预算消耗压力，而伊方依托低成本水雷与无人机维持长效不对称威慑。"
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "美五角大楼监察长披露美伊战争已耗资近470亿美元",
      description: "美国国防部监察长（DoD IG）12月9日发布季度报告，披露自6月至9月美军在对伊行动（Operation Epic Fury）已累计支出近470亿美元，海峡护航与封锁开支沉重，日均通行商船仅13艘，较战前骤降约90%。（Military Times、DoD IG报告）",
      verification: "confirmed",
      timestamp: "2026-12-09T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "霍尔木兹东部连续两日发生油轮触雷起火事件",
      description: "伊朗海军12月9日通报一艘油轮在霍尔木兹海峡东部因偏离航线并关闭定位系统而触雷起火，为连续第二日报告触雷事件，并重申在诉求满足前海峡不会恢复通行。（Anadolu Agency、IRNA）",
      verification: "confirmed",
      timestamp: "2026-12-09T11:45:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "多哈调解斡旋受制于核浓缩与解封核心分歧",
      description: "针对多哈论坛期间传出的斡旋渠道，伊朗外长阿拉格齐重申对话需美方展现严肃诚意，美方与联合国就海峡通行权与浓缩铀权益的诉求对立仍深，未现突破迹象。（Al Jazeera、The Guardian）",
      verification: "confirmed",
      timestamp: "2026-12-09T14:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "国际原油在供应累库预期与地缘溢价拉锯中企稳",
      description: "WTI围绕82美元、Brent围绕88美元运行，美国原油库存连续累库压制上行空间，但海峡持续水雷威胁与护航高成本维持了地缘溢价。（EnergyNow、EIA STEO）",
      verification: "confirmed",
      timestamp: "2026-12-09T17:00:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-09",
      score: 70,
      active: true
    }
  ],
  change: "none",
  prevRiskScore: 70,
  webSources: [
    {
      title: "militarytimes.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHWt6GsXjPBsubukZBK3KCDV-tEu-3fwMr8-WyJgrtTVqxCFPs5fvojoUPl7CVwlSLb10P6s_pAVeSi4IR8blXkkafDaXIBYWf9RmSX_lf6uDjwr--g2AWkokxIX-nQmc1Xn7vvlAEKpxB_14x3qsGEQ9_grFzVzN9YFYXTMyTmRXpGZ4Kz2xUNj0xUTaYDik5p9l95QjmWIB2x7RtzKUmThh2R8HGe0eKb0UVYS8o3Dkl03vpw8gc="
    },
    {
      title: "aa.com.tr",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEvYeK7dJlathpPkUrYCjMtQ6D_LV3kklMjd4Q9B6IpI8qhady6r2VnO9NLZCkvAhUZCqV8yoygHWKqGbpA4KTUnc5QFfHQ3E3dMWnk_zISiGDF2p2im8cff-QP0gmyQXEfcH1ZLxn1uIwIDQf9LPLb-u8SvBNyVzU7Utp89RICCHQcsSlVq3cNOs3-hOKQ_HS4YjhppTSg9QBcU8z58psDrciV7rlwU4RX"
    },
    {
      title: "understandingwar.org",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFR-tKdEsfzX8KtBHFbDRo7Y4rDxa8vw16NVhFEP44mR_hL6PhXkqkDJotWQ156TdrBiM85VALs680oB2jI_-HLonI2RZbF-KvhRYgT4nTn_DU_oTZ-RL-UPJVUVxeGx08ANVzGHs2nAggTI99VTkAes7eoxEwsoHWH535x9fIwbhekgg=="
    },
    {
      title: "cgtn.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGS7l_7MGjO1EseGwAFnrww1uFXkNkYoEpFEq7y7t0jacrMLrOr2Ba6q23nsvWFaCpzi6x_6n2YbiugjmpN-l_JCH8pKuVj_I3SwXOUPm9tb7DL4tAFECS5TPZGJ7THDZz5GJcRbUCAJFvBcb0JqIuXwZmO0JLiFix7qCCBp4sWTgdH1Ppd0pABTWGXBDYivf7w3isO_7BXzxgzFD-AYvtC0t6DAYOshdrP5E5V4dUaS8vY4A=="
    },
    {
      title: "theguardian.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGiilOD733G3lLnbaqRqE7qSMHaisbhhHsIlhyJIOOkmTdlQse9vKgFnwG83r79Y8MvS0kIopMudhDxUcEUP23gomiFixmAHb8Cae6MlLvsHbpFOtV4QkJCsvqWVcFcTWmVlT8U2qUJhqLHeq6S7baYGmwftTSm9phOSXWB-vvxp3vSn0iOxDlBIM88CYAxq9eIJsqeHTQ9tPXaGJzkG_0LlARD0XdLTl2InoqGQ6Sh8XCN8w=="
    },
    {
      title: "youtube.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFhY7gfW_heSjAmlPrJ71eR21wtYb0Ak8pTSefE6w_RHe9akmbA5crja-Kk6Tau3UlnmAKEv2b9HcT_iO3c5P1JEivw7QHpFQJiAfwVH3-OEahPhAyqiwY5fmymHb34NFM="
    },
    {
      title: "commodity-board.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEM09JxHO03V85OQWacPdh5TPvz4lVt6I2Uwu8iTet1bluLkn-_P3AapGuDH0fH4OS2ndoDvPk1_sIaQegOvLAB82A_wTkobTDF5jMVvl7a6-QUXHzkTyScVNPT82bMNKOGrovNHRYOEsAerbUEKG37SKQNmPrEQgEjqnx-bge3ctam3vTZfKPa1GMU1ptQCg=="
    },
    {
      title: "dtnpf.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG5S8DvO8y0W9FpHpfD_YM6P0hRdQMrQbvXuPr9q1anppfahPXYXTPM27GKppJBTw81vxToBgSlNv2b2kT3eGTDA8nmtHRyTIo-3N6CuOdbH3kYMfXXzMTXMiWlrB948CJbrzC-wAAnqoBtUK-klJZsaoeuscH4sAGfgcGNbR7XmorPdREMYZ8uZNnUjjrPRlsitlNW-lifo59V03wgswllVvHmCbjj8A=="
    },
    {
      title: "energynow.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHdq3vwGvpqA-FaRfMHLLgMGYdQ80iu50RBoM3V92xHa0tki35p6ZLcNaIrIyDsoqNpQaRyL5kFRss5pVe164ZtxekkpsQoUWKvscPXzrUn4QUSsq8mHe9qgiBz2Qz-UOBwxaxJzGw3-TUzObYigZ_l2MHWb7LYe7zy1eYAJ6bBB_BrYPa6aG92XI3whLqko2efC77bg4z7Vh-FKHs-VCDNo-Av6CbwtpwVKPjRBGTkOXtW5wKoPU1hmGI="
    },
    {
      title: "eia.gov",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE2W4JNit5BAxY1O__v_bHrWAclR9JrGaPcQfmIcLZ3-HY38wnWu4ff-9-l6sM_01sxDRlkFyzjsyygWaoGomIhJAV6LLK6FKvmvlf83JxgmwNch9t2AKE="
    },
    {
      title: "time.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFrYEHpw6v7Mgsu8jYUP6bQA28QK2yr1GrHPgtykVjfCenfJdVVxzWRCfU_GEbeJ8MavYKpbzpEz0twGBxtxbOd8j5F-1bqxbdyrr9_oM9pxSuRrxvz4wV9swC31eyRbSt-ce8_YIL8VTJ2Je7o_YYf73N728Ytp3-FoDZTzyn8QsoFRC6GY_XywPhs"
    }
  ],
  webSearchQueries: [
    "Iran US military Hormuz tension news December 2026",
    "oil prices Brent WTI market news December 2026 OR December 9"
  ]
};

export const DATA_EN: DashboardData = {
  date: "2026-12-09",
  version: "v2.277",
  riskScore: 70,
  keyChange: "US-Iran standoff enters an entrenched war of attrition as the Pentagon discloses nearly $47B in operation costs while repeated naval mine strikes in Hormuz clash with US inventory builds, keeping composite; composite risk score prints at 70 (vs prior day flat (+0))",
  investmentSignal: "→ Maintain hedges on crude oil and maritime choke points while holding defensive allocations against structural standoff risks.",
  keyStats: [
    {
      label: "Conflict Days",
      value: "D284",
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
      value: "WTI $82.14–$82.38 · Brent $87.99–$88.22",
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
      description: "US DoD Inspector General report and military releases confirm continuous active combat deployment of carrier strike groups and destroyers maintaining blockade escort in Hormuz.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Hormuz Disruption",
      score: 4,
      prev: 4,
      weight: 0.2,
      description: "Pentagon IG report confirms commercial traffic collapsed to ~13 vessels/day (down ~90% vs pre-war 138), while Iranian Navy reported consecutive days of tanker mine strikes, matching level 4.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Energy Shock",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "WTI trading in $82.14–$82.38 and Brent in $87.99–$88.22 range, tracking the conservative upper bound of $85–100 tier as US crude builds counter Hormuz shipping risk premia. URL: https://energynow.com/2026/12/oil-prices-hold-steady/",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "Great Power Involvement",
      score: 3,
      prev: 3,
      weight: 0.2,
      description: "US military maintains direct carrier strike group deployment and escort coalition operations with billions in dedicated funding, solidifying active power presence at tier 3.",
      status: "FAST",
      sourceVerification: "confirmed"
    },
    {
      name: "De-escalation Probability",
      score: 3.5,
      prev: 3.5,
      weight: 0.2,
      description: "Indirect dialogue via Doha and Oman remains open, but deep disagreements over uranium enrichment stockpiles and naval blockade removal keep talks in deadlock.",
      status: "FAST",
      sourceVerification: "confirmed"
    }
  ],
  warPhase: {
    level: "Chokepoint Crisis",
    targetLevel: "Structural Tension",
    title: "US–Iran geo-risk snapshot",
    subTitle: "Synthesized from public sources",
    points: [
      "Pentagon IG audit reveals over $46B spent on Iran operations, highlighting mounting war costs",
      "Iran sustains naval mine deterrent with commercial transit depressed below 10% of pre-war volume",
      "Doha mediation fails to bridge core deadlock on nuclear enrichment and maritime rights"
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
        "Continue: US carrier strike group and Fifth Fleet naval assets maintain escort patrols and air defense alert around the Strait.",
        "Change: Defense Department Inspector General quarterly report officially reveals war expenditures exceeding $46 billion."
      ]
    },
    {
      title: "Shipping / Hormuz",
      icon: "Shipping",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Strait transit volume remains depressed at ~13 ships per day with major carriers maintaining Cape of Good Hope detours.",
        "Change: Iranian Navy reports second consecutive day of an unauthorized tanker catching fire after hitting a naval mine."
      ]
    },
    {
      title: "Energy Market",
      icon: "Energy",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Benchmark crude fluctuates in the $82–$88 zone as geopolitical risk premium meets structural inventory resistance.",
        "Change: Consecutive weekly US commercial crude inventory builds partially mitigate supply disruption anxiety."
      ]
    },
    {
      title: "Leadership Signals",
      icon: "Leadership",
      tag: "",
      tagColor: "orange",
      points: [
        "Continue: Indirect diplomatic backchannels persist while public rhetoric remains combative with zero bilateral trust.",
        "Change: Doha Forum discussions conclude without concessions on uranium stockpiles or blockade lifting, stalling mediator efforts."
      ]
    }
  ],
  coreContradiction: {
    political: [
      "Washington demands the complete cessation of enrichment while Tehran conditions any passage on lifting sanctions and recognizing strait jurisdiction."
    ],
    military: [
      "High-cost US carrier deployments face budgetary attrition against Iran's low-cost naval mine and drone asymmetric strategy."
    ]
  },
  events: [
    {
      id: "EVT-01",
      title: "Pentagon Watchdog Discloses Iran War Costs Surpassed $46 Billion",
      description: "A quarterly report by the US Defense Department Inspector General released Dec 9 reveals over $46B spent on Operation Epic Fury, with naval escort costs mounting and Hormuz commercial traffic down ~90% to 13 ships/day. (Military Times, DoD IG)",
      verification: "confirmed",
      timestamp: "2026-12-09T08:30:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-02",
      title: "Tanker Catches Fire After Striking Mine in Eastern Hormuz Strait",
      description: "Iran's Navy reported on Dec 9 that an oil tanker caught fire after striking a naval mine in the eastern strait after disabling its transponder, marking the second mine incident in 48 hours. (Anadolu Agency, IRNA)",
      verification: "confirmed",
      timestamp: "2026-12-09T11:45:00Z",
      significance: "",
      highlight: true
    },
    {
      id: "EVT-03",
      title: "Doha Mediation Channels Weaken Amid Nuclear and Blockade Deadlock",
      description: "Iranian FM Araghchi noted talks remain contingent on genuine US seriousness, but fundamental impasses regarding uranium enrichment and blockade lifting prevent diplomatic breakthrough. (Al Jazeera, The Guardian)",
      verification: "confirmed",
      timestamp: "2026-12-09T14:15:00Z",
      significance: ""
    },
    {
      id: "EVT-04",
      title: "Crude Benchmarks Hold Steady as Inventory Builds Counter Risk Premium",
      description: "WTI stabilizes around $82 and Brent around $88 as consecutive US inventory builds balance against ongoing maritime mine threats and high escort costs in Hormuz. (EnergyNow, EIA STEO)",
      verification: "confirmed",
      timestamp: "2026-12-09T17:00:00Z",
      significance: ""
    }
  ],
  scoreTrend: [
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
      score: 70
    },
    {
      date: "12-09",
      score: 70,
      active: true
    }
  ],
  change: "none",
  prevRiskScore: 70,
  webSources: [
    {
      title: "militarytimes.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHWt6GsXjPBsubukZBK3KCDV-tEu-3fwMr8-WyJgrtTVqxCFPs5fvojoUPl7CVwlSLb10P6s_pAVeSi4IR8blXkkafDaXIBYWf9RmSX_lf6uDjwr--g2AWkokxIX-nQmc1Xn7vvlAEKpxB_14x3qsGEQ9_grFzVzN9YFYXTMyTmRXpGZ4Kz2xUNj0xUTaYDik5p9l95QjmWIB2x7RtzKUmThh2R8HGe0eKb0UVYS8o3Dkl03vpw8gc="
    },
    {
      title: "aa.com.tr",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEvYeK7dJlathpPkUrYCjMtQ6D_LV3kklMjd4Q9B6IpI8qhady6r2VnO9NLZCkvAhUZCqV8yoygHWKqGbpA4KTUnc5QFfHQ3E3dMWnk_zISiGDF2p2im8cff-QP0gmyQXEfcH1ZLxn1uIwIDQf9LPLb-u8SvBNyVzU7Utp89RICCHQcsSlVq3cNOs3-hOKQ_HS4YjhppTSg9QBcU8z58psDrciV7rlwU4RX"
    },
    {
      title: "understandingwar.org",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFR-tKdEsfzX8KtBHFbDRo7Y4rDxa8vw16NVhFEP44mR_hL6PhXkqkDJotWQ156TdrBiM85VALs680oB2jI_-HLonI2RZbF-KvhRYgT4nTn_DU_oTZ-RL-UPJVUVxeGx08ANVzGHs2nAggTI99VTkAes7eoxEwsoHWH535x9fIwbhekgg=="
    },
    {
      title: "cgtn.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGS7l_7MGjO1EseGwAFnrww1uFXkNkYoEpFEq7y7t0jacrMLrOr2Ba6q23nsvWFaCpzi6x_6n2YbiugjmpN-l_JCH8pKuVj_I3SwXOUPm9tb7DL4tAFECS5TPZGJ7THDZz5GJcRbUCAJFvBcb0JqIuXwZmO0JLiFix7qCCBp4sWTgdH1Ppd0pABTWGXBDYivf7w3isO_7BXzxgzFD-AYvtC0t6DAYOshdrP5E5V4dUaS8vY4A=="
    },
    {
      title: "theguardian.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGiilOD733G3lLnbaqRqE7qSMHaisbhhHsIlhyJIOOkmTdlQse9vKgFnwG83r79Y8MvS0kIopMudhDxUcEUP23gomiFixmAHb8Cae6MlLvsHbpFOtV4QkJCsvqWVcFcTWmVlT8U2qUJhqLHeq6S7baYGmwftTSm9phOSXWB-vvxp3vSn0iOxDlBIM88CYAxq9eIJsqeHTQ9tPXaGJzkG_0LlARD0XdLTl2InoqGQ6Sh8XCN8w=="
    },
    {
      title: "youtube.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFhY7gfW_heSjAmlPrJ71eR21wtYb0Ak8pTSefE6w_RHe9akmbA5crja-Kk6Tau3UlnmAKEv2b9HcT_iO3c5P1JEivw7QHpFQJiAfwVH3-OEahPhAyqiwY5fmymHb34NFM="
    },
    {
      title: "commodity-board.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEM09JxHO03V85OQWacPdh5TPvz4lVt6I2Uwu8iTet1bluLkn-_P3AapGuDH0fH4OS2ndoDvPk1_sIaQegOvLAB82A_wTkobTDF5jMVvl7a6-QUXHzkTyScVNPT82bMNKOGrovNHRYOEsAerbUEKG37SKQNmPrEQgEjqnx-bge3ctam3vTZfKPa1GMU1ptQCg=="
    },
    {
      title: "dtnpf.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG5S8DvO8y0W9FpHpfD_YM6P0hRdQMrQbvXuPr9q1anppfahPXYXTPM27GKppJBTw81vxToBgSlNv2b2kT3eGTDA8nmtHRyTIo-3N6CuOdbH3kYMfXXzMTXMiWlrB948CJbrzC-wAAnqoBtUK-klJZsaoeuscH4sAGfgcGNbR7XmorPdREMYZ8uZNnUjjrPRlsitlNW-lifo59V03wgswllVvHmCbjj8A=="
    },
    {
      title: "energynow.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHdq3vwGvpqA-FaRfMHLLgMGYdQ80iu50RBoM3V92xHa0tki35p6ZLcNaIrIyDsoqNpQaRyL5kFRss5pVe164ZtxekkpsQoUWKvscPXzrUn4QUSsq8mHe9qgiBz2Qz-UOBwxaxJzGw3-TUzObYigZ_l2MHWb7LYe7zy1eYAJ6bBB_BrYPa6aG92XI3whLqko2efC77bg4z7Vh-FKHs-VCDNo-Av6CbwtpwVKPjRBGTkOXtW5wKoPU1hmGI="
    },
    {
      title: "eia.gov",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE2W4JNit5BAxY1O__v_bHrWAclR9JrGaPcQfmIcLZ3-HY38wnWu4ff-9-l6sM_01sxDRlkFyzjsyygWaoGomIhJAV6LLK6FKvmvlf83JxgmwNch9t2AKE="
    },
    {
      title: "time.com",
      uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFrYEHpw6v7Mgsu8jYUP6bQA28QK2yr1GrHPgtykVjfCenfJdVVxzWRCfU_GEbeJ8MavYKpbzpEz0twGBxtxbOd8j5F-1bqxbdyrr9_oM9pxSuRrxvz4wV9swC31eyRbSt-ce8_YIL8VTJ2Je7o_YYf73N728Ytp3-FoDZTzyn8QsoFRC6GY_XywPhs"
    }
  ],
  webSearchQueries: [
    "Iran US military Hormuz tension news December 2026",
    "oil prices Brent WTI market news December 2026 OR December 9"
  ]
};

export const TRANSLATIONS = {
  zh: {
    title: "AION 地缘冲突监测系统",
    realtime: "实时",
    phaseTransition: "阶段过渡",
    node406: "12月9日节点",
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
    systemInfo: "AION 智能分析系统 · 地缘冲突模块 v2.277 · Daily",
    sources: "来源",
    searchCitations: "当日搜索引用（Google 接地）",
    searchQueriesUsed: "检索词",
    vs: "较",
    bannerSignal: "综合评分 70（持平）：美伊海峡对抗进入持久相持期，五角大楼披露近470亿美元巨额战费审计，霍尔木兹连续水雷事件与原油累库形成溢价拉锯；综合风险分落盘 70（较昨日 持平（+0））",
    bannerWarning: "→ 维持能源商品与霍尔木兹航运风险对冲，配置防御资产并防范高溢价投机反噬。",
    deescalationIntent: "美方要求伊方彻底放弃高丰度铀浓缩，而德黑兰坚持解除封锁与承认海峡管辖权为首要前提。",
    structuralRisk: "五角大楼IG官方报告证实海峡日均商船仅13艘（较战前降幅近90%），伊朗海军连续两日通报油轮触雷起火，通航处于严重受限档位。",
    contradictionNote: "美方要求伊方彻底放弃高丰度铀浓缩，而德黑兰坚持解除封锁与承认海峡管辖权为首要前提。；美军高成本航母与护航部署面临预算消耗压力，而伊方依托低成本水雷与无人机维持长效不对称威慑。",
    energyDeadline: "能源基础设施打击截止日",
    negotiationValidity: "谈判框架有效期",
    signalConfirmation: "此后信号方向才能确认",
    clickExpand: "点击展开详情",
    eventDetails: "详情",
    noEventDescription: "暂无详细说明。",
    conflictName: "美伊冲突",
    dayCount: "第284天",
    weightedFormula: "Σ (评分 × 权重)",
    compositeScore: "加 权 综 合 评 分"
  },
  en: {
    title: "AION Geo-Conflict Monitor",
    realtime: "LIVE",
    phaseTransition: "Phase Transition",
    node406: "Dec 9 Node",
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
    systemInfo: "AION Intelligence System · Geo-Conflict Module v2.277 · Daily",
    sources: "Sources",
    searchCitations: "Grounding sources (Google Search)",
    searchQueriesUsed: "Queries used",
    vs: "vs",
    bannerSignal: "Composite 70 (Flat): US-Iran standoff enters an entrenched war of attrition as the Pentagon discloses nearly $47B in operation costs while repeated naval mine s…",
    bannerWarning: "→ Maintain hedges on crude oil and maritime choke points while holding defensive allocations against structural standof…",
    deescalationIntent: "Washington demands the complete cessation of enrichment while Tehran conditions…",
    structuralRisk: "Pentagon IG report confirms commercial traffic collapsed to ~13 vessels/day (down ~90% vs pre-war 1…",
    contradictionNote: "Washington demands the complete cessation of enrichment while Tehran conditions any passage on lifting sanctions and recognizing strait jurisdiction.; High-cos…",
    energyDeadline: "Energy infrastructure strike deadline",
    negotiationValidity: "Negotiation framework validity",
    signalConfirmation: "Signal direction confirmed thereafter",
    clickExpand: "Click to expand details",
    eventDetails: "Details",
    noEventDescription: "No detailed description available.",
    conflictName: "US-Iran Conflict",
    dayCount: "Day 284",
    weightedFormula: "Σ (Score × Weight)",
    compositeScore: "WEIGHTED COMPOSITE SCORE"
  }
};

export const INITIAL_DATA = DATA_ZH;
