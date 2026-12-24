import type {
  AuditEntry,
  CommitmentItem,
  DecisionAction,
  DecisionBrief,
  DivisionRisk,
  NationalIssue,
  SectorMetric,
  SimulationInput,
  SimulationResult,
} from "./types";

export const SECTORS: SectorMetric[] = [
  {
    id: "economy",
    name: { bn: "অর্থনীতি ও জাতীয় বাজেট", en: "Economy & National Budget" },
    shortName: { bn: "অর্থনীতি ও বাজেট", en: "Economy & Budget" },
    leadMinistry: { bn: "অর্থ মন্ত্রণালয়", en: "Ministry of Finance" },
    score: 64,
    trend: "down",
    delta: "-2.1 pts (QoQ)",
    headlineMetric: {
      label: { bn: "বার্ষিক উন্নয়ন কর্মসূচি (ADP) বাস্তবায়ন", en: "ADP Budget Execution" },
      value: "58.4%",
      target: "72.0%",
    },
    confidence: 91,
    sourceTag: "SRC-iBAS-2026 / BBS",
    dataConflictFlag: {
      bn: "iBAS++ ব্যয়ের তথ্য ও মন্ত্রণালয়ের মাসিক প্রতিবেদনে ৩.২% সময়গত পার্থক্য শনাক্ত",
      en: "3.2% timing variance flagged between iBAS++ disbursement and ministry reports",
    },
    sparkline: [71, 69, 68, 67, 66, 64],
    subIndicators: [
      {
        label: { bn: "সার্বিক মূল্যস্ফীতি (পয়েন্ট-টু-পয়েন্ট)", en: "Headline Inflation (YoY)" },
        value: "9.4%",
        status: "critical",
        source: "BBS-CPI-2026",
        updatedAt: "2026-12-15",
      },
      {
        label: { bn: "রাজস্ব আদায় অগ্রগতি", en: "Revenue Collection vs Target" },
        value: "81.2%",
        status: "warn",
        source: "NBR-REV-2026",
        updatedAt: "2026-12-18",
      },
      {
        label: { bn: "সামাজিক সুরক্ষা বাজেট ছাড়", en: "Social Safety Net Disbursement" },
        value: "88.5%",
        status: "good",
        source: "iBAS-SSN-2026",
        updatedAt: "2026-12-20",
      },
    ],
  },
  {
    id: "food_agri",
    name: { bn: "কৃষি ও খাদ্য নিরাপত্তা", en: "Agriculture & Food Security" },
    shortName: { bn: "কৃষি ও খাদ্য", en: "Agriculture & Food" },
    leadMinistry: { bn: "খাদ্য ও কৃষি মন্ত্রণালয়", en: "Ministries of Food & Agriculture" },
    score: 59,
    trend: "down",
    delta: "-4.3 pts (30d)",
    headlineMetric: {
      label: { bn: "খাদ্য মূল্যস্ফীতি চাপ সূচক", en: "Food Inflation Pressure" },
      value: "11.2%",
      target: "< 7.5%",
    },
    confidence: 87,
    sourceTag: "SRC-DAM-2026 / DG-FOOD",
    dataConflictFlag: {
      bn: "পাইকারি ও খুচরা বাজারদরে ১৪–২২% মধ্যস্বত্বভোগী ব্যবধান চিহ্নিত",
      en: "14–22% wholesale-to-retail spread variance detected across 14 districts",
    },
    sparkline: [69, 67, 65, 63, 61, 59],
    subIndicators: [
      {
        label: { bn: "সরকারি খাদ্য মজুত (চাল ও গম)", en: "Public Food Grain Stock" },
        value: "14.8L MT",
        status: "good",
        source: "DGFOOD-2026",
        updatedAt: "2026-12-21",
      },
      {
        label: { bn: "খুচরা চাল ও সবজি মূল্য সূচক", en: "Essential Food Basket Variance" },
        value: "+14.6%",
        status: "critical",
        source: "DAM-MKT-2026",
        updatedAt: "2026-12-22",
      },
      {
        label: { bn: "সার ও সেচ ডিজেল প্রাপ্যতা", en: "Fertilizer & Irrigation Supply" },
        value: "92.0%",
        status: "good",
        source: "DAE-2026",
        updatedAt: "2026-12-19",
      },
    ],
  },
  {
    id: "health",
    name: { bn: "স্বাস্থ্য ও জনস্বাস্থ্য সেবা", en: "Health & Public Healthcare" },
    shortName: { bn: "স্বাস্থ্য", en: "Health" },
    leadMinistry: { bn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়", en: "Ministry of Health & Family Welfare" },
    score: 68,
    trend: "stable",
    delta: "+0.6 pts (QoQ)",
    headlineMetric: {
      label: { bn: "উপজেলা স্বাস্থ্য কমপ্লেক্সে অপরিহার্য ওষুধ", en: "Upazila Essential Medicine Stock" },
      value: "74.5%",
      target: "92.0%",
    },
    confidence: 84,
    sourceTag: "SRC-DGHS-2026 / EDCL",
    sparkline: [65, 66, 66, 67, 68, 68],
    subIndicators: [
      {
        label: { bn: "কমিউনিটি ক্লিনিক সক্রিয়তা", en: "Active Community Clinics" },
        value: "89.4%",
        status: "good",
        source: "DGHS-CC-2026",
        updatedAt: "2026-12-17",
      },
      {
        label: { bn: "প্রান্তিক জেলায় চিকিৎসক উপস্থিতি", en: "Rural Physician Staffing" },
        value: "63.8%",
        status: "warn",
        source: "DGHS-HR-2026",
        updatedAt: "2026-12-14",
      },
      {
        label: { bn: "ব্যক্তিগত চিকিৎসা ব্যয় (Out-of-Pocket)", en: "Out-of-Pocket Health Burden" },
        value: "67.0%",
        status: "critical",
        source: "BNHA-2026",
        updatedAt: "2026-11-30",
      },
    ],
  },
  {
    id: "education",
    name: { bn: "শিক্ষা ও মানবসম্পদ দক্ষতা", en: "Education & Skills" },
    shortName: { bn: "শিক্ষা", en: "Education" },
    leadMinistry: { bn: "শিক্ষা ও প্রাথমিক গণশিক্ষা মন্ত্রণালয়", en: "Ministries of Education & Primary" },
    score: 71,
    trend: "up",
    delta: "+1.4 pts (QoQ)",
    headlineMetric: {
      label: { bn: "মাধ্যমিক পর্যায়ে ঝরে পড়ার হার", en: "Secondary Dropout Rate" },
      value: "18.7%",
      target: "< 12.0%",
    },
    confidence: 89,
    sourceTag: "SRC-BANBEIS-2026",
    sparkline: [67, 68, 69, 69, 70, 71],
    subIndicators: [
      {
        label: { bn: "প্রাথমিক উপস্থিতি (নিম্ন-আয় অঞ্চল)", en: "Primary Attendance (Low-Income)" },
        value: "83.2%",
        status: "warn",
        source: "DPE-2026",
        updatedAt: "2026-12-16",
      },
      {
        label: { bn: "কারিগরি ও আইসিটি দক্ষতা নিবন্ধন", en: "TVET & Digital Skills Enrollment" },
        value: "+12.4%",
        status: "good",
        source: "NSDA-2026",
        updatedAt: "2026-12-18",
      },
      {
        label: { bn: "শিক্ষক-শিক্ষার্থী অনুপাত (মাধ্যমিক)", en: "Student-Teacher Ratio" },
        value: "38:1",
        status: "warn",
        source: "BANBEIS-2026",
        updatedAt: "2026-12-10",
      },
    ],
  },
  {
    id: "admin",
    name: { bn: "জনপ্রশাসন ও বাস্তবায়ন জবাবদিহি", en: "Public Administration & Delivery" },
    shortName: { bn: "জনপ্রশাসন", en: "Public Admin" },
    leadMinistry: { bn: "মন্ত্রিপরিষদ বিভাগ ও জনপ্রশাসন", en: "Cabinet Division & MoPA" },
    score: 66,
    trend: "up",
    delta: "+2.8 pts (30d)",
    headlineMetric: {
      label: { bn: "সময়মতো প্রকল্প মাইলস্টোন সম্পন্ন", en: "On-Time Milestone Delivery" },
      value: "62.5%",
      target: "85.0%",
    },
    confidence: 93,
    sourceTag: "SRC-IMED-2026 / PMO",
    sparkline: [58, 60, 61, 63, 64, 66],
    subIndicators: [
      {
        label: { bn: "আন্তঃমন্ত্রণালয় ফাইল নিষ্পত্তি গতি", en: "Inter-Ministry File Turnaround" },
        value: "11.4 Days",
        status: "warn",
        source: "E-NOTHI-2026",
        updatedAt: "2026-12-22",
      },
      {
        label: { bn: "ডিজিটাল নাগরিক সেবা গ্রহণ", en: "Digital Citizen Service Uptake" },
        value: "78.0%",
        status: "good",
        source: "A2I-2026",
        updatedAt: "2026-12-21",
      },
      {
        label: { bn: "নিরীক্ষা আপত্তি নিষ্পত্তি", en: "Audit Observation Resolution" },
        value: "54.0%",
        status: "critical",
        source: "OCAG-2026",
        updatedAt: "2026-12-12",
      },
    ],
  },
];

// Clean schematic topology of Bangladesh's 8 divisions in SVG space (360 x 440)
export const DIVISION_RISKS: DivisionRisk[] = [
  {
    id: "rangpur",
    name: { bn: "রংপুর", en: "Rangpur" },
    riskScore: 76,
    foodInflation: "11.8%",
    healthReadiness: 64,
    schoolRetention: 77,
    activeProjects: 14,
    topAlert: {
      bn: "পরিবহন খরচ ও হিমাগার সংকটে কৃষি সরবরাহ চাপ",
      en: "Agri supply pressure from freight cost & cold storage gap",
    },
    cx: 112,
    cy: 74,
    path: "M68,36 L142,24 L168,78 L142,118 L82,114 L56,74 Z",
  },
  {
    id: "rajshahi",
    name: { bn: "রাজশাহী", en: "Rajshahi" },
    riskScore: 68,
    foodInflation: "10.6%",
    healthReadiness: 71,
    schoolRetention: 82,
    activeProjects: 18,
    topAlert: {
      bn: "পাইকারি সবজি ও চাল পরিবহনে মধ্যস্বত্বভোগী মার্জিন বৃদ্ধি",
      en: "Wholesale-retail margin widening in rice & vegetables",
    },
    cx: 92,
    cy: 162,
    path: "M48,122 L138,122 L144,196 L84,212 L42,172 Z",
  },
  {
    id: "mymensingh",
    name: { bn: "ময়মনসিংহ", en: "Mymensingh" },
    riskScore: 72,
    foodInflation: "11.1%",
    healthReadiness: 61,
    schoolRetention: 78,
    activeProjects: 11,
    topAlert: {
      bn: "উপজেলা স্বাস্থ্য কমপ্লেক্সে অ্যান্টিবায়োটিক ও মৌলিক ওষুধ ঘাটতি",
      en: "Essential medicine stock shortfall in upazila clinics",
    },
    cx: 186,
    cy: 118,
    path: "M146,84 L228,88 L224,148 L152,146 Z",
  },
  {
    id: "sylhet",
    name: { bn: "সিলেট", en: "Sylhet" },
    riskScore: 74,
    foodInflation: "11.4%",
    healthReadiness: 63,
    schoolRetention: 75,
    activeProjects: 13,
    topAlert: {
      bn: "হাওর অঞ্চলে সরবরাহ খরচ ও প্রাথমিক স্কুলে ঝরে পড়ার ঝুঁকি",
      en: "Haor logistics cost & primary attendance vulnerability",
    },
    cx: 282,
    cy: 132,
    path: "M234,88 L328,92 L316,174 L242,166 L230,132 Z",
  },
  {
    id: "dhaka",
    name: { bn: "ঢাকা", en: "Dhaka" },
    riskScore: 79,
    foodInflation: "11.9%",
    healthReadiness: 78,
    schoolRetention: 85,
    activeProjects: 32,
    topAlert: {
      bn: "নিম্ন-আয়ের শহুরে পরিবারে খাদ্যব্যয় চাপ সর্বাধিক; OMS চাহিদা +৩৮%",
      en: "Highest urban low-income food cost pressure; OMS demand +38%",
    },
    cx: 182,
    cy: 204,
    path: "M146,152 L226,154 L234,244 L162,254 L138,202 Z",
  },
  {
    id: "khulna",
    name: { bn: "খুলনা", en: "Khulna" },
    riskScore: 65,
    foodInflation: "10.2%",
    healthReadiness: 69,
    schoolRetention: 83,
    activeProjects: 16,
    topAlert: {
      bn: "উপকূলীয় লবণাক্ততায় বিশুদ্ধ পানি ও কৃষি উৎপাদন ব্যয় বৃদ্ধি",
      en: "Coastal salinity driving higher water & farming input costs",
    },
    cx: 102,
    cy: 274,
    path: "M58,218 L142,216 L152,326 L88,348 L54,292 Z",
  },
  {
    id: "barishal",
    name: { bn: "বরিশাল", en: "Barishal" },
    riskScore: 70,
    foodInflation: "10.9%",
    healthReadiness: 62,
    schoolRetention: 80,
    activeProjects: 12,
    topAlert: {
      bn: "নদীপথ পরিবহন বিলম্ব ও প্রান্তিক ক্লিনিকে চিকিৎসক শূন্যতা",
      en: "River freight delays & rural physician vacancy gaps",
    },
    cx: 184,
    cy: 304,
    path: "M156,260 L224,256 L216,342 L158,334 Z",
  },
  {
    id: "chattogram",
    name: { bn: "চট্টগ্রাম", en: "Chattogram" },
    riskScore: 73,
    foodInflation: "11.3%",
    healthReadiness: 72,
    schoolRetention: 81,
    activeProjects: 24,
    topAlert: {
      bn: "বন্দর খালাস ও মহাসড়ক জটে আমদানিকৃত পণ্যের সরবরাহ ধীর",
      en: "Port clearance & highway bottlenecks slowing import supply",
    },
    cx: 282,
    cy: 278,
    path: "M232,172 L306,184 L326,386 L282,394 L256,304 L230,248 Z",
  },
];

export const NATIONAL_ISSUES: NationalIssue[] = [
  {
    id: "food-price-pressure",
    title: {
      bn: "জাতীয় খাদ্যমূল্য চাপ ও সরবরাহ-শৃঙ্খল অসামঞ্জস্য",
      en: "National Food Price Pressure & Supply-Chain Friction",
    },
    sectorIds: ["food_agri", "economy", "admin"],
    category: "urgent",
    severity: 86,
    urgency: 92,
    deteriorationRate: { bn: "+১.৪% (গত ৩০ দিনে)", en: "+1.4% over last 30 days" },
    affectedPopulation: {
      bn: "প্রায় ৪.২ কোটি নিম্ন ও মধ্য-আয়ের নাগরিক",
      en: "~42M low and lower-middle income citizens",
    },
    confidence: 89,
    summary: {
      bn: "কৃষি উৎপাদন স্থিতিশীল থাকা সত্ত্বেও ডিজেল-পরিবহন খরচ, আমদানি শুল্ক এবং পাইকারি-খুচরা মধ্যস্বত্বের কারণে ১৪ জেলায় খাদ্যদাম ১১%+ স্তরে রয়েছে।",
      en: "Despite stable domestic harvest, freight costs, import duties, and wholesale-retail spreads keep food inflation above 11% across 14 districts.",
    },
  },
  {
    id: "rural-health-medicine",
    title: {
      bn: "উপজেলা ও কমিউনিটি ক্লিনিকে অপরিহার্য ওষুধ ও চিকিৎসক ঘাটতি",
      en: "Upazila Essential Medicine & Physician Staffing Gap",
    },
    sectorIds: ["health", "admin", "economy"],
    category: "urgent",
    severity: 74,
    urgency: 81,
    deteriorationRate: { bn: "-৩.৮% ওষুধ মজুত (২১ জেলা)", en: "-3.8% stock coverage in 21 districts" },
    affectedPopulation: {
      bn: "প্রায় ২.১ কোটি প্রান্তিক গ্রামীণ রোগী",
      en: "~21M rural primary healthcare seekers",
    },
    confidence: 84,
    summary: {
      bn: "কেন্দ্রীয় ক্রয়চক্রে বিলম্ব এবং ডিজিটাল ইনভেন্টরি সিঙ্ক না থাকায় ২৫% উপজেলা স্বাস্থ্য কমপ্লেক্সে জীবনরক্ষাকারী ওষুধের ঘাটতি ও ব্যক্তিগত চিকিৎসা ব্যয় বাড়ছে।",
      en: "Procurement cycle lag and unsynced digital inventory leave 25% of upazila clinics short of essential medicines, driving up out-of-pocket costs.",
    },
  },
  {
    id: "secondary-dropout-skills",
    title: {
      bn: "তাপপ্রবাহ ও অর্থনৈতিক চাপে মাধ্যমিক ঝরে পড়া ও দক্ষতা ঘাটতি",
      en: "Secondary School Dropout & Youth Skills Mismatch",
    },
    sectorIds: ["education", "economy", "food_agri"],
    category: "long_term",
    severity: 69,
    urgency: 64,
    deteriorationRate: { bn: "+০.৯% ঝরে পড়া (হাওর ও চর অঞ্চল)", en: "+0.9% dropout in Haor & Char belts" },
    affectedPopulation: {
      bn: "১৮.৭% মাধ্যমিক শিক্ষার্থী ও শ্রমবাজারে প্রবেশোন্মুখ যুবক",
      en: "18.7% secondary students & youth labor entrants",
    },
    confidence: 88,
    summary: {
      bn: "পরিবারের খাদ্য-চিকিৎসা ব্যয় বৃদ্ধির পরোক্ষ প্রভাবে নিম্ন-আয়ের পরিবারে কিশোর শ্রম ও বিদ্যালয় ত্যাগের প্রবণতা বাড়ছে।",
      en: "Household food and health cost stress is indirectly pushing adolescents into informal labor, elevating secondary dropout rates.",
    },
  },
];

export const INITIAL_COMMITMENTS: CommitmentItem[] = [
  {
    id: "COM-01",
    title: {
      bn: "নিত্যপ্রয়োজনীয় খাদ্যপণ্যের মূল্যস্ফীতি ৭.৫%-এর নিচে নামিয়ে আনা",
      en: "Bring Essential Food Inflation Below 7.5% via Supply Reform",
    },
    sectorId: "food_agri",
    ministry: { bn: "খাদ্য, বাণিজ্য ও কৃষি মন্ত্রণালয়", en: "Food, Commerce & Agriculture" },
    budgetAllocatedCr: 4850,
    budgetUtilizedCr: 3120,
    progress: 54,
    status: "needs_coordination",
    evidenceStatus: "verified",
    sourceRef: "NP-MANIFESTO-2026 §4.2 / iBAS++",
    lastUpdated: "2026-12-22",
    outcomeNote: {
      bn: "মজুত লক্ষ্যমাত্রা পূরণ হলেও পরিবহন ও বাজার তদারকি সমন্বয়ে ঘাটতি",
      en: "Buffer grain stock achieved; freight & market monitoring coordination lagging",
    },
    publicVisible: true,
  },
  {
    id: "COM-02",
    title: {
      bn: "জেলা-উপজেলা পর্যায়ে ৫০০টি সক্রিয় OMS ও টিসিবি স্মার্ট কার্ড পয়েন্ট",
      en: "500 Active District-Upazila OMS & Smart Card TCB Hubs",
    },
    sectorId: "food_agri",
    ministry: { bn: "বাণিজ্য ও খাদ্য মন্ত্রণালয়", en: "Commerce & Food Ministries" },
    budgetAllocatedCr: 2100,
    budgetUtilizedCr: 1640,
    progress: 76,
    status: "on_track",
    evidenceStatus: "verified",
    sourceRef: "TCB-OPS-2026",
    lastUpdated: "2026-12-21",
    outcomeNote: {
      bn: "৩৮২টি হাব ডিজিটাল এনআইডি যাচাইয়ে চালু; ১১৮টি প্রক্রিয়াধীন",
      en: "382 hubs active with digital NID verification; 118 in rollout",
    },
    publicVisible: true,
  },
  {
    id: "COM-03",
    title: {
      bn: "সকল উপজেলা স্বাস্থ্য কমপ্লেক্সে ৯২% অপরিহার্য ওষুধের প্রাপ্যতা",
      en: "92% Essential Medicine Availability in All Upazila Hospitals",
    },
    sectorId: "health",
    ministry: { bn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়", en: "Ministry of Health" },
    budgetAllocatedCr: 3200,
    budgetUtilizedCr: 1890,
    progress: 58,
    status: "delayed",
    evidenceStatus: "partial",
    sourceRef: "DGHS-PROC-2026",
    lastUpdated: "2026-12-19",
    outcomeNote: {
      bn: "EDCL উৎপাদন ও জেলা স্টোর অটোমেশনে ৩ মাসের বিলম্ব",
      en: "3-month lag in EDCL supply & district warehouse digitization",
    },
    publicVisible: true,
  },
  {
    id: "COM-04",
    title: {
      bn: "বার্ষিক উন্নয়ন কর্মসূচি (ADP) বাস্তবায়ন ন্যূনতম ৮৫% নিশ্চিতকরণ",
      en: "Ensure Minimum 85% Annual Development Program (ADP) Execution",
    },
    sectorId: "economy",
    ministry: { bn: "অর্থ ও পরিকল্পনা মন্ত্রণালয়", en: "Finance & Planning Ministries" },
    budgetAllocatedCr: 265000,
    budgetUtilizedCr: 154760,
    progress: 58,
    status: "needs_coordination",
    evidenceStatus: "verified",
    sourceRef: "iBAS-ADP-2026 / IMED",
    lastUpdated: "2026-12-20",
    outcomeNote: {
      bn: "Q2 শেষে ৫৮.৪% ব্যয়; ধীরগতির ১২টি মেগা প্রকল্প চিহ্নিত",
      en: "58.4% spent at Q2 close; 12 slow-moving mega projects flagged",
    },
    publicVisible: true,
  },
  {
    id: "COM-05",
    title: {
      bn: "মাধ্যমিক ঝরে পড়া ১২%-এর নিচে নামানো ও উপবৃত্তি ডিজিটালাইজেশন",
      en: "Reduce Secondary Dropout Below 12% via Targeted Stipends",
    },
    sectorId: "education",
    ministry: { bn: "শিক্ষা মন্ত্রণালয়", en: "Ministry of Education" },
    budgetAllocatedCr: 1850,
    budgetUtilizedCr: 1410,
    progress: 74,
    status: "on_track",
    evidenceStatus: "verified",
    sourceRef: "BANBEIS-STIPEND-2026",
    lastUpdated: "2026-12-18",
    outcomeNote: {
      bn: "শহরে অগ্রগতি ভালো; হাওর ও চরাঞ্চলে অতিরিক্ত সহায়তা প্রয়োজন",
      en: "Urban targets met; Haor and Char belts require targeted top-up",
    },
    publicVisible: true,
  },
  {
    id: "COM-06",
    title: {
      bn: "মন্ত্রণালয়ের ফাইল নিষ্পত্তি ৫ কর্মদিবসের মধ্যে সীমাবদ্ধ করা",
      en: "Cap Inter-Ministry File Turnaround Within 5 Working Days",
    },
    sectorId: "admin",
    ministry: { bn: "মন্ত্রিপরিষদ বিভাগ", en: "Cabinet Division" },
    budgetAllocatedCr: 420,
    budgetUtilizedCr: 295,
    progress: 64,
    status: "needs_coordination",
    evidenceStatus: "pending_audit",
    sourceRef: "CAB-ENOTHI-2026",
    lastUpdated: "2026-12-22",
    outcomeNote: {
      bn: "গড় সময় ১৪ দিন থেকে ১১.৪ দিনে নেমেছে; অডিট যাচাই চলমান",
      en: "Average turnaround dropped from 14 to 11.4 days; audit pending",
    },
    publicVisible: false,
  },
];

export const INITIAL_DECISIONS: DecisionAction[] = [
  {
    id: "DEC-2026-104",
    issueId: "food-price-pressure",
    title: {
      bn: "ঢাকা ও চট্টগ্রামে ১৮০টি অতিরিক্ত মোবাইল OMS ট্রাক ও শুল্ক ছাড় প্যাকেজ",
      en: "180 Additional Mobile OMS Trucks & Port Duty Relief in Dhaka-Ctg",
    },
    selectedOption: {
      bn: "বিকল্প-২: লক্ষ্যভিত্তিক ভর্তুকি + বন্দর খালাস অগ্রাধিকার",
      en: "Option 2: Targeted OMS Expansion + Priority Port Clearance",
    },
    approvedBy: "PMO Economic Coordination Cell",
    approvedAt: "2026-12-10",
    leadMinistry: { bn: "খাদ্য মন্ত্রণালয়", en: "Ministry of Food" },
    supportingMinistries: [
      { bn: "বাণিজ্য মন্ত্রণালয়", en: "Ministry of Commerce" },
      { bn: "নৌপরিবহন মন্ত্রণালয়", en: "Ministry of Shipping" },
    ],
    budgetCr: 640,
    deadline: "2027-01-31",
    progress: 65,
    status: "active",
    expectedOutcome: {
      bn: "৩০ দিনের মধ্যে খুচরা চাল-ডাল-তেলের দাম ৬–৮% স্থিতিশীল হওয়া",
      en: "Stabilize retail rice, lentil & oil prices by 6–8% within 30 days",
    },
    actualOutcome: {
      bn: "১১০টি ট্রাক চালু; ঢাকায় খুচরা চাপে ২.১% হ্রাস পরিলক্ষিত",
      en: "110 trucks deployed; 2.1% retail relief observed in Dhaka",
    },
    publicVisible: true,
    milestones: [
      {
        id: "M-104-1",
        title: { bn: "অর্থ মন্ত্রণালয় থেকে ৬৪০ কোটি টাকা ছাড়", en: "BDT 640 Cr Emergency Allocation Released" },
        dueDate: "2026-12-14",
        completed: true,
      },
      {
        id: "M-104-2",
        title: { bn: "১১০টি মোবাইল OMS পয়েন্ট সক্রিয়করণ", en: "Activate First 110 Mobile OMS Hubs" },
        dueDate: "2026-12-20",
        completed: true,
      },
      {
        id: "M-104-3",
        title: { bn: "বাকি ৭০টি ট্রাক ও চট্টগ্রাম পোর্ট গ্রিন-লেন চালু", en: "Remaining 70 Trucks & Chattogram Port Green-Lane" },
        dueDate: "2026-12-30",
        completed: false,
        delayed: true,
      },
    ],
  },
  {
    id: "DEC-2026-098",
    issueId: "rural-health-medicine",
    title: {
      bn: "১২৫টি উপজেলা হাসপাতালে কেন্দ্রীয় ডিজিটাল ওষুধ রিস্টক ড্রাইভ",
      en: "Central Digital Medicine Restock Across 125 Upazila Hospitals",
    },
    selectedOption: {
      bn: "বিকল্প-১: EDCL ফাস্ট-ট্র্যাক সরবরাহ ও অটোমেটেড অ্যালার্ট",
      en: "Option 1: EDCL Fast-Track Dispatch + Automated Stock Alerts",
    },
    approvedBy: "Inter-Ministerial Health Taskforce",
    approvedAt: "2026-12-02",
    leadMinistry: { bn: "স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়", en: "Ministry of Health" },
    supportingMinistries: [
      { bn: "অর্থ বিভাগ", en: "Finance Division" },
      { bn: "স্থানীয় সরকার বিভাগ", en: "Local Government Division" },
    ],
    budgetCr: 410,
    deadline: "2027-01-15",
    progress: 33,
    status: "delayed",
    delayReason: {
      bn: "জেলা মেডিকেল স্টোরের ইনভেন্টরি এপিআই সংযোগ ও পরিবহন টেন্ডারে ৮ দিন বিলম্ব",
      en: "8-day delay in district store inventory API sync & logistics tender",
    },
    expectedOutcome: {
      bn: "উপজেলা পর্যায়ে অপরিহার্য ওষুধ প্রাপ্যতা ৭৪% থেকে ৯০% এ উন্নীতকরণ",
      en: "Lift upazila essential medicine availability from 74% to 90%",
    },
    actualOutcome: {
      bn: "৪১টি উপজেলায় সরবরাহ সম্পন্ন; বাকিগুলোতে ব্যয় চলমান কিন্তু ডেলিভারি ধীর",
      en: "41 upazilas restocked; budget spent but delivery lagging in 84",
    },
    publicVisible: true,
    milestones: [
      {
        id: "M-098-1",
        title: { bn: "ঘাটতিপূর্ণ ১২৫টি উপজেলার তালিকা চূড়ান্ত", en: "Finalize 125 Deficit Upazila Priority List" },
        dueDate: "2026-12-06",
        completed: true,
      },
      {
        id: "M-098-2",
        title: { bn: "EDCL ব্যাচ-২ সরবরাহ (৮৪ উপজেলা)", en: "EDCL Batch-2 Dispatch (84 Upazilas)" },
        dueDate: "2026-12-20",
        completed: false,
        delayed: true,
      },
      {
        id: "M-098-3",
        title: { bn: "স্বাধীন সিভিল সার্জন ও নাগরিক এসএমএস যাচাই", en: "Independent Audit & Citizen SMS Verification" },
        dueDate: "2027-01-15",
        completed: false,
      },
    ],
  },
];

export const INITIAL_AUDIT_LOGS: AuditEntry[] = [
  {
    id: "AUD-901",
    timestamp: "2026-12-23 20:40",
    actor: "PMO-Data-Ingestion-Bot",
    zone: "SYSTEM",
    action: {
      bn: "DAM ও iBAS++ থেকে দৈনিক সূচক সিঙ্ক সম্পন্ন (কনফিডেন্স: ৮৯%)",
      en: "Synced daily indicators from DAM & iBAS++ (Confidence: 89%)",
    },
    targetId: "food_agri",
  },
  {
    id: "AUD-902",
    timestamp: "2026-12-23 19:15",
    actor: "Audit-Cell-Analyst-04",
    zone: "AUDIT",
    action: {
      bn: "উপজেলা ওষুধ সরবরাহ প্রকল্প DEC-2026-098-এ ৮ দিনের বিলম্ব পতাকাঙ্কিত",
      en: "Flagged 8-day supply variance on DEC-2026-098 Upazila Restock",
    },
    targetId: "DEC-2026-098",
  },
];

export function generateDeterministicBrief(issueId: string, focusNote?: string): DecisionBrief {
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");

  if (issueId === "rural-health-medicine") {
    return {
      issueId,
      generatedAt: now,
      title: {
        bn: "প্রাথমিক স্বাস্থ্যকেন্দ্রে অপরিহার্য ওষুধ ঘাটতি ও ক্রয়-শৃঙ্খল সংস্কার",
        en: "Upazila Essential Medicine Deficit & Procurement Reform",
      },
      disclaimer: {
        bn: "ডেমো বিশ্লেষণ · সংখ্যাগুলো নির্ধারিত ডেটা ইঞ্জিন থেকে গণনাকৃত (LLM দ্বারা তৈরি নয়)",
        en: "Simulated Demo · Metrics computed deterministically from verified tables (zero LLM math)",
      },
      problemStatement: {
        bn: `দেশের ২৫% উপজেলা স্বাস্থ্য কমপ্লেক্সে অপরিহার্য ওষুধের মজুত ৭৫%-এর নিচে নেমেছে, যা ২.১ কোটি প্রান্তিক নাগরিকের ব্যক্তিগত চিকিৎসা ব্যয় (৬৭%) বাড়িয়ে দিচ্ছে।${focusNote ? ` [ফোকাস: ${focusNote}]` : ""}`,
        en: `25% of Upazila Health Complexes are below 75% essential medicine stock, pushing out-of-pocket costs to 67% for 21M rural citizens.${focusNote ? ` [Focus: ${focusNote}]` : ""}`,
      },
      confidenceScore: 84,
      dataGaps: [
        {
          bn: "১৪টি চরাঞ্চল ও পার্বত্য উপজেলার সাপ্তাহিক ডিসপেনসারি লগ এখনো অফলাইন",
          en: "Weekly dispensary logs from 14 Char & Hill Tracts upazilas remain offline",
        },
      ],
      evidenceMetrics: [
        {
          label: { bn: "উপজেলা অপরিহার্য ওষুধ মজুত", en: "Upazila Essential Stock Coverage" },
          value: "74.5% (Target: 92%)",
          sourceId: "SRC-DGHS-2026",
          publishedDate: "2026-12-17",
          period: "Q2 FY26-27",
          reliability: "high",
        },
        {
          label: { bn: "ব্যক্তিগত চিকিৎসা ব্যয় (OOP)", en: "Out-of-Pocket Expenditure" },
          value: "67.0%",
          sourceId: "SRC-BNHA-2026",
          publishedDate: "2026-11-30",
          period: "Annual Est.",
          reliability: "medium",
        },
      ],
      rootCauses: [
        {
          cause: { bn: "কেন্দ্রীয় ক্রয় ও ডিসপ্যাচ চক্রের ম্যানুয়াল বিলম্ব", en: "Manual Central Procurement & Dispatch Lag" },
          sector: "health",
          weightPct: 48,
          evidenceFor: {
            bn: "EDCL অনুমোদন ও জেলা স্টোরে পৌঁছাতে গড়ে ৩৪ দিন সময় লাগছে (DGHS-2026)",
            en: "Average 34-day cycle from EDCL requisition to district warehouse (DGHS-2026)",
          },
          evidenceAgainst: {
            bn: "ঢাকা বিভাগের ৮টি জেলায় একই প্রক্রিয়ায় ১৭ দিনে পৌঁছেছে",
            en: "8 districts in Dhaka division completed restock in 17 days",
          },
        },
        {
          cause: { bn: "রোগীর চাপ অনুযায়ী ডাইনামিক বরাদ্দ না থাকা", en: "Static Allocation vs Seasonal Disease Spikes" },
          sector: "admin",
          weightPct: 32,
          evidenceFor: {
            bn: "মৌসুমি ডেঙ্গু/শ্বাসকষ্ট প্রবণ উপজেলায় সমান হারে ওষুধ পাঠানো হচ্ছে",
            en: "Flat per-capita allocation ignores seasonal dengue/respiratory spikes",
          },
          evidenceAgainst: {
            bn: "কিছু জেলায় স্টোরেজ সক্ষমতার অভাবে অতিরিক্ত বরাদ্দ নষ্ট হয়েছে",
            en: "Excess buffer spoiled in districts lacking cold/dry storage",
          },
        },
      ],
      frameworkChecks: [
        { key: "legal", label: { bn: "আইনগত সামঞ্জস্য (PPR-2008)", en: "Legal (PPR-2008 Emergency)" }, status: "verified", note: { bn: "সরকারি প্রতিষ্ঠান EDCL সরাসরি ক্রয়ে অনুমোদিত", en: "Direct EDCL state procurement legally permitted" } },
        { key: "fiscal", label: { bn: "আর্থিক প্রভাব", en: "Fiscal Impact" }, status: "ready", note: { bn: "৪১০ কোটি টাকা (স্বাস্থ্য থোক বরাদ্দ থেকে সমন্বয়যোগ্য)", en: "BDT 410 Cr (Reallocable within MoHFW block)" } },
        { key: "capacity", label: { bn: "বাস্তবায়ন সক্ষমতা", en: "Implementation Capacity" }, status: "attention", note: { bn: "জেলা স্টোরে QR-ভিত্তিক রিয়েল-টাইম ট্র্যাকিং চালু জরুরি", en: "Requires QR inventory sync at 64 district stores" } },
        { key: "equity", label: { bn: "দরিদ্র ও প্রান্তিক সুরক্ষা", en: "Vulnerable Population Impact" }, status: "verified", note: { bn: "গ্রামীণ নিম্ন-আয়ের পরিবারের মাসিক ব্যয় ১২–১৫% কমবে", en: "Reduces rural low-income household medical spend by 12–15%" } },
      ],
      policyOptions: [
        {
          id: "opt-health-1",
          title: {
            bn: "EDCL জরুরি ডিরেক্ট ডিসপ্যাচ + ৬৪ জেলায় QR লাইভ স্টক ট্র্যাকিং",
            en: "EDCL Fast-Track Direct Dispatch + 64-District QR Live Stock Sync",
          },
          estimatedCostCr: 410,
          timeToImpactDays: 21,
          projectedRelief: { bn: "ওষুধ প্রাপ্যতা ৭৪.৫% → ৯০.৫%", en: "Availability 74.5% → 90.5%" },
          socialImpact: { bn: "১.৮ কোটি গ্রামীণ রোগী সরাসরি উপকৃত", en: "18M rural patients directly protected" },
          riskLevel: "low",
          recommended: true,
        },
        {
          id: "opt-health-2",
          title: {
            bn: "জেলা পর্যায়ে স্থানীয় ফার্মেসি ভাউচার পাইলট (২০ উপজেলা)",
            en: "District Local Pharmacy Voucher Pilot (20 Deficit Upazilas)",
          },
          estimatedCostCr: 290,
          timeToImpactDays: 14,
          projectedRelief: { bn: "জরুরি ঘাটতি ৪০% তাৎক্ষণিক হ্রাস", en: "40% immediate relief on acute deficits" },
          socialImpact: { bn: "মাঠপর্যায়ে অডিট ও মূল্য নিয়ন্ত্রণ চ্যালেঞ্জ রয়েছে", en: "Requires strict price-cap audit controls" },
          riskLevel: "medium",
        },
      ],
      proposedNextSteps: [
        { bn: "স্বাস্থ্য ও অর্থ মন্ত্রণালয়ের যৌথ অনুমোদনে ৪১০ কোটি টাকার রি-অ্যালোকেশন জারি", en: "Issue joint MoHFW–MoF reallocation order of BDT 410 Cr" },
        { bn: "৭ দিনের মধ্যে অগ্রাধিকার ১২৫ উপজেলায় EDCL ব্যাচ-২ প্রেরণ ও নাগরিক এসএমএস অডিট চালু", en: "Dispatch EDCL Batch-2 within 7 days with citizen SMS verification" },
      ],
    };
  }

  if (issueId === "secondary-dropout-skills") {
    return {
      issueId,
      generatedAt: now,
      title: {
        bn: "মাধ্যমিক বিদ্যালয়ে ঝরে পড়া রোধ ও জলবায়ু-সহনশীল উপবৃত্তি প্যাকেজ",
        en: "Secondary Dropout Prevention & Climate-Adaptive Stipend Reform",
      },
      disclaimer: {
        bn: "ডেমো বিশ্লেষণ · সংখ্যাগুলো নির্ধারিত ডেটা ইঞ্জিন থেকে গণনাকৃত (LLM দ্বারা তৈরি নয়)",
        en: "Simulated Demo · Metrics computed deterministically from verified tables",
      },
      problemStatement: {
        bn: `হাওর, চর ও শহুরে বস্তি এলাকায় পরিবারের আয়চাপ ও তাপপ্রবাহের কারণে মাধ্যমিক ঝরে পড়ার হার ১৮.৭%-এ অবস্থান করছে (লক্ষ্যমাত্রা <১২%)।${focusNote ? ` [ফোকাস: ${focusNote}]` : ""}`,
        en: `Secondary dropout remains at 18.7% (target <12%) driven by household income stress and extreme heat disruptions in Haor/Char belts.${focusNote ? ` [Focus: ${focusNote}]` : ""}`,
      },
      confidenceScore: 88,
      dataGaps: [
        {
          bn: "বেসরকারি ও কারিগরি মাদ্রাসা স্তরের মাসিক উপস্থিতি তথ্য প্রান্তিকে একবার হালনাগাদ হয়",
          en: "Non-government & Madrasah attendance data updates quarterly instead of monthly",
        },
      ],
      evidenceMetrics: [
        {
          label: { bn: "মাধ্যমিক ঝরে পড়ার হার", en: "Secondary Dropout Rate" },
          value: "18.7%",
          sourceId: "SRC-BANBEIS-2026",
          publishedDate: "2026-12-10",
          period: "FY26 Mid-Year",
          reliability: "high",
        },
        {
          label: { bn: "নিম্ন-আয় প্রাথমিক উপস্থিতি", en: "Low-Income Primary Attendance" },
          value: "83.2%",
          sourceId: "SRC-DPE-2026",
          publishedDate: "2026-12-16",
          period: "Dec 2026",
          reliability: "high",
        },
      ],
      rootCauses: [
        {
          cause: { bn: "খাদ্য মূল্যস্ফীতির কারণে পরিবারের কিশোর-শ্রমে নির্ভরতা", en: "Food Inflation Pushing Youth into Informal Labor" },
          sector: "economy",
          weightPct: 52,
          evidenceFor: { bn: "মূল্যস্ফীতি ১০%+ জেলাগুলোতে অনুপস্থিতি ৪.৬% বেশি", en: "Attendance is 4.6% lower in districts with >10% food inflation" },
          evidenceAgainst: { bn: "উপবৃত্তি পাওয়া ছাত্রীদের ঝরে পড়া তুলনামূলক ৩% কম", en: "Female stipend recipients show 3% higher retention" },
        },
        {
          cause: { bn: "তাপপ্রবাহ ও বন্যাপ্রবণ এলাকায় শ্রেণিকক্ষ বন্ধ হওয়া", en: "Heatwave & Flood Classroom Closures" },
          sector: "education",
          weightPct: 28,
          evidenceFor: { bn: "গত বছরে ২২ কর্মদিবস আবহাওয়াজনিত কারণে নষ্ট হয়েছে", en: "22 instructional days lost to climate disruptions last cycle" },
          evidenceAgainst: { bn: "মর্নিং শিফট চালুকৃত স্কুলগুলোতে ক্ষতি ৪০% কম", en: "Morning-shift schools retained 40% more instructional hours" },
        },
      ],
      frameworkChecks: [
        { key: "legal", label: { bn: "আইনগত ও নীতিগত মিল", en: "Legal & Policy Alignment" }, status: "verified", note: { bn: "জাতীয় শিক্ষানীতি ও সামাজিক সুরক্ষা কৌশলের সাথে সামঞ্জস্যপূর্ণ", en: "Aligned with National Education Policy & Social Protection" } },
        { key: "fiscal", label: { bn: "আর্থিক প্রভাব", en: "Fiscal Impact" }, status: "ready", note: { bn: "৫২০ কোটি টাকা (বিদ্যমান উপবৃত্তি ফান্ডের সাথে টপ-আপ)", en: "BDT 520 Cr top-up over existing mobile-banking stipend rails" } },
        { key: "capacity", label: { bn: "বাস্তবায়ন সক্ষমতা", en: "Implementation Capacity" }, status: "verified", note: { bn: "G2P মোবাইল ফাইন্যান্সিয়াল সার্ভিস অবকাঠামো প্রস্তুত", en: "G2P MFS disbursement rails already operational nationwide" } },
        { key: "equity", label: { bn: "ঝুঁকিপূর্ণ জনগোষ্ঠী", en: "Equity Impact" }, status: "verified", note: { bn: "দরিদ্র ও হাওর-চর অঞ্চলের ৩.৮ লক্ষ শিক্ষার্থী সুরক্ষিত হবে", en: "Protects 380K at-risk students in Haor, Char & urban slums" } },
      ],
      policyOptions: [
        {
          id: "opt-edu-1",
          title: {
            bn: "অতি-ঝুঁকিপূর্ণ ৫০ উপজেলায় ইনফ্লেশন-ইন্ডেক্সড উপবৃত্তি + মিড-ডে মিল পাইলট",
            en: "Inflation-Indexed Stipend Top-Up + Mid-Day Meal in 50 High-Risk Upazilas",
          },
          estimatedCostCr: 520,
          timeToImpactDays: 30,
          projectedRelief: { bn: "ঝরে পড়া ১৮.৭% → ১৪.১% (১ শিক্ষাবর্ষে)", en: "Dropout 18.7% → 14.1% within 1 academic cycle" },
          socialImpact: { bn: "খাদ্য নিরাপত্তা ও শিক্ষা ধরে রাখা—দ্বৈত সুফল", en: "Dual nutrition & school retention gain" },
          riskLevel: "low",
          recommended: true,
        },
        {
          id: "opt-edu-2",
          title: {
            bn: "অষ্টম–দশম শ্রেণিতে ব্যবহারিক কারিগরি (TVET) ও ভাতা সংযুক্তি",
            en: "Grade 8–10 Applied TVET Track with Skill Allowance",
          },
          estimatedCostCr: 690,
          timeToImpactDays: 60,
          projectedRelief: { bn: "কর্মসংস্থান-সংযুক্ত ধরে রাখা +৫.৫%", en: "+5.5% employment-linked retention" },
          socialImpact: { bn: "ল্যাব অবকাঠামো প্রস্তুতিতে অতিরিক্ত সময় লাগবে", en: "Requires workshop readiness lead time" },
          riskLevel: "medium",
        },
      ],
      proposedNextSteps: [
        { bn: "মহিলা ও শিশু, খাদ্য এবং শিক্ষা মন্ত্রণালয়ের যৌথ ডেটা-ভিত্তিক ৫০ উপজেলা তালিকা অনুমোদন", en: "Approve data-targeted 50-upazila list across Education, Food & MoWCA" },
        { bn: "G2P মোবাইল ওয়ালেটে ২৫% মুদ্রাস্ফীতি সমন্বয় ভাতা চালু", en: "Activate 25% inflation-indexed top-up via existing G2P wallets" },
      ],
    };
  }

  // Default Flagship Demo Issue: National Food Price Pressure
  return {
    issueId: "food-price-pressure",
    generatedAt: now,
    title: {
      bn: "জাতীয় খাদ্যমূল্য চাপ নিয়ন্ত্রণ ও বহুমাত্রিক সরবরাহ হস্তক্ষেপ",
      en: "National Food Price Pressure & Cross-Sector Supply Intervention",
    },
    disclaimer: {
      bn: "কাল্পনিক ডেমো ডেটা · বাস্তব সরকারি সিদ্ধান্ত নয় · সব সংখ্যা ডেটা ইঞ্জিনে যাচাইকৃত",
      en: "Simulated Demo Data · Not an official govt directive · All metrics computed deterministically",
    },
    problemStatement: {
      bn: `দেশব্যাপী কৃষি উৎপাদন স্থিতিশীল (খাদ্য মজুত ১৪.৮ লক্ষ মেট্রিক টন) হওয়া সত্ত্বেও ১৪টি জেলায় নিত্যপণ্যের খুচরা মূল্যস্ফীতি ১১.২%-এ পৌঁছেছে—যা প্রায় ৪.২ কোটি নিম্ন ও মধ্য-আয়ের নাগরিকের ক্রয়ক্ষমতা সংকুচিত করছে।${focusNote ? ` [প্রধানমন্ত্রীর কার্যালয় ফোকাস: ${focusNote}]` : ""}`,
      en: `Despite adequate public grain reserves (14.8L MT), retail food inflation stands at 11.2% across 14 districts—compressing purchasing power for ~42M citizens.${focusNote ? ` [PMO Focus: ${focusNote}]` : ""}`,
    },
    confidenceScore: 89,
    dataGaps: [
      {
        bn: "গ্রামীণ অপ্রাতিষ্ঠানিক হাট-বাজারের দৈনিক মজুত তথ্য রিয়েল-টাইমে অনুপস্থিত (৩ দিন বিলম্বিত)",
        en: "Rural informal haat inventory feeds lag by 72 hours",
      },
      {
        bn: "কোল্ড স্টোরেজ পর্যায়ের বেসরকারি মজুতের ওপর পূর্ণাঙ্গ ডিজিটাল অডিট বাকি",
        en: "Private cold-storage stock audit remains incomplete in 6 northern districts",
      },
    ],
    evidenceMetrics: [
      {
        label: { bn: "খাদ্য মূল্যস্ফীতি (পয়েন্ট-টু-পয়েন্ট)", en: "Food Inflation (YoY)" },
        value: "11.2% (Target < 7.5%)",
        sourceId: "SRC-BBS-CPI-2026",
        publishedDate: "2026-12-15",
        period: "Nov–Dec 2026",
        reliability: "high",
      },
      {
        label: { bn: "সরকারি খাদ্য মজুত", en: "Public Grain Buffer" },
        value: "14.8 Lakh MT",
        sourceId: "SRC-DGFOOD-2026",
        publishedDate: "2026-12-21",
        period: "Live Stock",
        reliability: "high",
      },
      {
        label: { bn: "পাইকারি–খুচরা মূল্য ব্যবধান", en: "Wholesale-Retail Spread" },
        value: "+18.4% (Norm: 10%)",
        sourceId: "SRC-DAM-MKT-2026",
        publishedDate: "2026-12-22",
        period: "Weekly Avg",
        reliability: "medium",
      },
    ],
    rootCauses: [
      {
        cause: { bn: "পরিবহন ও জ্বালানি ব্যয় এবং সড়কপথে অতিরিক্ত টোল/চাঁদাবাজি চাপ", en: "Freight, Diesel Cost & Transit Friction" },
        sector: "economy",
        weightPct: 38,
        evidenceFor: {
          bn: "উত্তরবঙ্গ থেকে ঢাকায় ট্রাক ভাড়া গত ৬ মাসে ১৯% বেড়েছে (DAM-Freight-2026)",
          en: "North-to-Dhaka agri freight rates rose 19% over 6 months (DAM-Freight-2026)",
        },
        evidenceAgainst: {
          bn: "রেলওয়ে কার্গো রুটে ব্যয় স্থিতিশীল থাকলেও সক্ষমতা মাত্র ৪% ব্যবহৃত",
          en: "Rail agri-cargo remained stable but underutilized at 4% share",
        },
      },
      {
        cause: { bn: "পাইকারি-খুচরা মধ্যস্বত্বভোগী মার্জিন ও সরবরাহ ধীরগতি", en: "Wholesale-Retail Intermediary Markup & Port Lag" },
        sector: "food_agri",
        weightPct: 41,
        evidenceFor: {
          bn: "উৎপাদন পর্যায়ে দাম স্থিতিশীল থাকলেও শহুরে খুচরা বাজারে ব্যবধান ১৮.৪%",
          en: "Farmgate prices stable while urban retail spread widened to 18.4%",
        },
        evidenceAgainst: {
          bn: "টিসিবি স্মার্ট-কার্ড এলাকায় মূল্য পার্থক্য তুলনামূলক ৬% কম",
          en: "Spread was 6% narrower in active TCB Smart-Card wards",
        },
      },
      {
        cause: { bn: "আমদানিকৃত ভোজ্যতেল ও ডালে শুল্ক ও এলসি নিষ্পত্তি বিলম্ব", en: "Import Tariff & Port Clearance Delay (Oil/Lentils)" },
        sector: "admin",
        weightPct: 21,
        evidenceFor: {
          bn: "চট্টগ্রাম বন্দরে পচনশীল ও খাদ্যপণ্য খালাসে গড় ৪.৮ দিন বেশি সময় লাগছে",
          en: "Chattogram port dwell time for food imports averaged +4.8 days",
        },
        evidenceAgainst: {
          bn: "আন্তর্জাতিক বাজারে অপরিশোধিত পাম তেলের দাম স্থিতিশীল",
          en: "Global FOB edible oil index remained flat",
        },
      },
    ],
    frameworkChecks: [
      { key: "commitment", label: { bn: "প্রতিশ্রুতি সামঞ্জস্য", en: "Commitment Alignment" }, status: "verified", note: { bn: "জাতীয় অগ্রাধিকার COM-01 ও COM-02 এর সাথে সরাসরি যুক্ত", en: "Directly tied to Commitments COM-01 & COM-02" } },
      { key: "legal", label: { bn: "আইনগত সক্ষমতা", en: "Legal Feasibility" }, status: "verified", note: { bn: "অত্যাবশ্যকীয় পণ্য নিয়ন্ত্রণ আইন ও শুল্ক এসআরও-তে অনুমোদনযোগ্য", en: "Executable under Essential Commodities Act & NBR SRO" } },
      { key: "fiscal", label: { bn: "আর্থিক প্রভাব", en: "Fiscal Impact" }, status: "attention", note: { bn: "৭৮০–১,১২০ কোটি টাকা/ত্রৈমাসিক; রাজস্ব ছাড়ের বিপরীতে ভর্তুকি সমন্বয় প্রয়োজন", en: "BDT 780–1,120 Cr/quarter; requires Finance concurrence" } },
      { key: "capacity", label: { bn: "বাস্তবায়ন সক্ষমতা", en: "Delivery Capacity" }, status: "ready", note: { bn: "খাদ্য, বাণিজ্য, সড়ক ও ভোক্তা অধিকার অধিদপ্তরের যৌথ টাস্কফোর্স প্রয়োজন", en: "Needs joint Food–Commerce–Transport–DNCRP taskforce" } },
    ],
    policyOptions: [
      {
        id: "opt-food-1",
        title: {
          bn: "সমন্বিত প্যাকেজ (প্রস্তাবিত): ২৫০ মোবাইল OMS বৃদ্ধি + কৃষি পরিবহনে ডিজেল রিবেট + পোর্ট গ্রিন-লেন",
          en: "Integrated Package (Recommended): +250 Mobile OMS + Agri-Freight Rebate + Port Green-Lane",
        },
        estimatedCostCr: 920,
        timeToImpactDays: 18,
        projectedRelief: { bn: "৩০–৪৫ দিনে খাদ্য মূল্যস্ফীতি ২.৬–৩.৪% হ্রাস", en: "2.6–3.4% food inflation reduction in 30–45 days" },
        socialImpact: { bn: "৫৮ লক্ষ ঝুঁকিপূর্ণ পরিবার সুরক্ষিত + পরিবহন ব্যয় ১২% হ্রাস", en: "5.8M vulnerable households protected; freight cost -12%" },
        riskLevel: "low",
        recommended: true,
      },
      {
        id: "opt-food-2",
        title: {
          bn: "আমদানি শুল্ক ৫০% হ্রাস ও সরাসরি বেসরকারি কোটা অনুমোদন",
          en: "50% Essential Import Tariff Cut & Fast-Track Private Quotas",
        },
        estimatedCostCr: 1180,
        timeToImpactDays: 35,
        projectedRelief: { bn: "১.৮–২.৩% মূল্য হ্রাস (আমদানিনির্ভর পণ্যে)", en: "1.8–2.3% relief concentrated on imported staples" },
        socialImpact: { bn: "রাজস্ব ঘাটতি ও দেশীয় কৃষকের দামের ওপর ঝুঁকি থাকতে পারে", en: "Higher revenue loss; risk of depressing domestic farmgate prices" },
        riskLevel: "medium",
      },
      {
        id: "opt-food-3",
        title: {
          bn: "কেবল প্রশাসনিক বাজার তদারকি (বাজেট-নিরপেক্ষ)",
          en: "Administrative Market Enforcement Only (Budget-Neutral)",
        },
        estimatedCostCr: 45,
        timeToImpactDays: 10,
        projectedRelief: { bn: "স্বল্পমেয়াদে ০.৫–০.৯% হ্রাস (সরবরাহ না বাড়লে টেকসই নয়)", en: "0.5–0.9% short-lived dip; risks temporary supply withdrawal" },
        socialImpact: { bn: "মূল কারণ (পরিবহন ও সরবরাহ) সমাধান হয় না", en: "Does not resolve structural freight or supply drivers" },
        riskLevel: "high",
      },
    ],
    proposedNextSteps: [
      { bn: "প্রধানমন্ত্রীর কার্যালয়ে খাদ্য, অর্থ, বাণিজ্য ও পরিবহন সচিবদের সমন্বয়ে ৪৮ ঘণ্টার মধ্যে বাস্তবায়ন আদেশ জারি", en: "Issue 48-hour joint directive across Food, Finance, Commerce & Transport" },
      { bn: "রেলওয়ে কৃষি-কার্গো স্পেশাল ও মহাসড়কে চাঁদাবাজি-মুক্ত করিডোর মনিটরিং শুরু", en: "Launch dedicated agri-rail cargo & toll-free highway monitoring corridor" },
      { bn: "সাপ্তাহিক DAM বাজারদর ও নাগরিক এসএমএস ফিডব্যাকের মাধ্যমে BNDIP Action Tracker-এ ফলাফল যাচাই", en: "Verify weekly retail price impact via DAM & Citizen SMS in Action Tracker" },
    ],
  };
}

export function runPolicySimulation(input: SimulationInput): SimulationResult {
  const { omsExpansionPct, fuelDutyCutPct, importTariffCutPct, marketMonitoringPct } = input;

  // Deterministic policy economics model (Demo parameters)
  const omsCost = Math.round(omsExpansionPct * 6.4); // up to 640 Cr
  const fuelCost = Math.round(fuelDutyCutPct * 9.5); // up to 475 Cr
  const tariffCost = Math.round(importTariffCutPct * 7.2); // up to 720 Cr
  const monitorCost = Math.round(marketMonitoringPct * 0.6); // up to 60 Cr
  const fiscalCostCr = omsCost + fuelCost + tariffCost + monitorCost;

  // Diminishing returns & synergy factor when supply + monitoring combine
  const synergyBonus =
    omsExpansionPct > 25 && marketMonitoringPct > 30 ? 0.55 : 0;

  const rawRelief =
    omsExpansionPct * 0.016 +
    fuelDutyCutPct * 0.028 +
    importTariffCutPct * 0.014 +
    marketMonitoringPct * 0.009 +
    synergyBonus;

  const priceReliefPct = Number(Math.min(4.8, rawRelief).toFixed(2));
  const householdsProtectedLakhs = Number(
    (12 + omsExpansionPct * 0.44 + fuelDutyCutPct * 0.18 + importTariffCutPct * 0.12).toFixed(1)
  );
  const leadTimeDays = Math.max(
    10,
    Math.round(36 - marketMonitoringPct * 0.12 - omsExpansionPct * 0.08 + importTariffCutPct * 0.07)
  );

  const baselineRiskIndex = 86;
  const riskIndexAfter = Math.max(28, Math.round(baselineRiskIndex - priceReliefPct * 10.5));

  const months: { bn: string; en: string }[] = [
    { bn: "জানু", en: "Jan" },
    { bn: "ফেব্রু", en: "Feb" },
    { bn: "মার্চ", en: "Mar" },
    { bn: "এপ্রিল", en: "Apr" },
    { bn: "মে", en: "May" },
    { bn: "জুন", en: "Jun" },
  ];

  const baseInflation = 11.2;
  const monthlyProjection = months.map((m, idx) => {
    const baselinePriceIndex = Number((baseInflation + idx * 0.18).toFixed(2));
    // Ramp-up curve based on leadTimeDays
    const ramp = Math.min(1, (idx + 1) / Math.max(1.5, leadTimeDays / 12));
    const simulatedPriceIndex = Number(
      Math.max(5.8, baselinePriceIndex - priceReliefPct * ramp).toFixed(2)
    );
    return {
      month: m,
      baselinePriceIndex,
      simulatedPriceIndex,
    };
  });

  return {
    fiscalCostCr,
    priceReliefPct,
    householdsProtectedLakhs,
    leadTimeDays,
    riskIndexAfter,
    baselineRiskIndex,
    monthlyProjection,
    crossSectorImpact: [
      {
        sector: { bn: "কৃষি ও খাদ্য", en: "Agriculture & Food" },
        deltaLabel: {
          bn: `খুচরা দাম -${priceReliefPct}% · ঝুঁকি সূচক ${baselineRiskIndex} → ${riskIndexAfter}`,
          en: `Retail price -${priceReliefPct}% · Risk ${baselineRiskIndex} → ${riskIndexAfter}`,
        },
        effect: priceReliefPct >= 1.5 ? "positive" : "neutral",
      },
      {
        sector: { bn: "অর্থনীতি ও বাজেট", en: "Economy & Budget" },
        deltaLabel: {
          bn: `আর্থিক চাহিদা ৳${fiscalCostCr} কোটি`,
          en: `Fiscal allocation BDT ${fiscalCostCr} Cr`,
        },
        effect: fiscalCostCr > 1100 ? "fiscal_load" : "neutral",
      },
      {
        sector: { bn: "স্বাস্থ্য ও শিক্ষা", en: "Health & Education" },
        deltaLabel: {
          bn: `${householdsProtectedLakhs} লক্ষ পরিবারের পুষ্টি ও স্কুল উপস্থিতি সুরক্ষিত`,
          en: `${householdsProtectedLakhs}L households shielded from nutrition/school stress`,
        },
        effect: "positive",
      },
    ],
    summary: {
      bn: `৳${fiscalCostCr} কোটি ব্যয়ে ১৮–${leadTimeDays} দিনের মধ্যে খাদ্য মূল্যস্ফীতি ${priceReliefPct}% হ্রাস এবং ${householdsProtectedLakhs} লক্ষ ঝুঁকিপূর্ণ পরিবার সুরক্ষার সম্ভাবনা রয়েছে।`,
      en: `Projected ${priceReliefPct}% food inflation relief within ${leadTimeDays} days at BDT ${fiscalCostCr} Cr fiscal outlay, shielding ${householdsProtectedLakhs}L vulnerable households.`,
    },
  };
}
