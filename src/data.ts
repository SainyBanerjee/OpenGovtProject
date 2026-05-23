import { DivaProduct, RecommendedResource, CaregiverFAQ } from "./types";

export interface BattleInfo {
  id: number;
  title: string;
  subtitle: string;
  opponent: string; // The specific cancer-journey monster/inhibition
  difficulty: "Easy" | "Medium" | "Hard" | "Epic";
  empathyIntro: string;
  surveyQuestion: string;
  surveyOptions: string[];
  victoryRewardName: string;
  victoryRewardDesc: string;
  bcfPainPointType: "screening" | "emotional" | "logistics" | "clinical" | "caregiver";
}

export const CANCER_BATTLES: BattleInfo[] = [
  {
    id: 1,
    title: "Battle the Screen",
    subtitle: "Confronting Mammogram Inhibitions",
    opponent: "Screening Hesitancy & Fear of Results",
    difficulty: "Medium",
    empathyIntro: "Before a single medical file is opened, taking the screening step is the highest visual block. Standard mammograms are often delayed out of quiet internal fear.",
    surveyQuestion: "What is the primary factor that holds you (or other women in Singapore) back most from completing regular mammograms?",
    surveyOptions: [
      "Deep fear of a positive diagnosis / Preferring not to know",
      "Fear of physical discomfort or pain during mammograms",
      "Perceived high cost & confusion about Merdeka/CHAS subsidies",
      "Absence of active symptoms (thinking 'I feel completely fine')",
      "Lack of time due to family care or career responsibilities"
    ],
    victoryRewardName: "The Shield of Early Detection",
    victoryRewardDesc: "Empowers you with the absolute knowledge that finding cancer early unlocks the gentlest treatment routes.",
    bcfPainPointType: "screening"
  },
  {
    id: 2,
    title: "Battle the Wait",
    subtitle: "Calming Pathology Panic",
    opponent: "Pathology Results Anxiety",
    difficulty: "Medium",
    empathyIntro: "The two weeks spent waiting for biopsy reports can feel like an eternity. Your mind naturally drafts the worst scenarios while you sit alone outside the clinic.",
    surveyQuestion: "What would provide the most profound relief during the high-anxiety waiting window for lab reports?",
    surveyOptions: [
      "Access to an on-demand virtual chat line with a BCF breast cancer survivor",
      "A simplified jargon-free guidebook explaining the pathologist's language",
      "A secure, anonymous message board to sound out raw emotions with modern fighters",
      "Guided mindfulness practices geared for deep respiratory anchoring"
    ],
    victoryRewardName: "Mindful Anchor Stone",
    victoryRewardDesc: "Gives you a physical totem of serene breathing, anchoring your consciousness in the current day.",
    bcfPainPointType: "emotional"
  },
  {
    id: 3,
    title: "Battle the Check-Up",
    subtitle: "Reclaiming Your Voice in Brief Consultations",
    opponent: "Consultation Brain-Freeze",
    difficulty: "Easy",
    empathyIntro: "Clinic reviews are fast. It's incredibly easy to freeze, nod along with the doctor, and remember all your burning questions only once you're on the train ride home.",
    surveyQuestion: "What is the primary stumbling block you face during oncology consultations?",
    surveyOptions: [
      "Sudden brain-freeze: forgetting symptom logs under pressure",
      "Reluctance to ask 'minor' questions for fear of wasting the doctor's time",
      "Diverging opinions between patient and family caregiver causing noise",
      "Understanding doctors when they use dense, rapid-fire clinical abbreviations"
    ],
    victoryRewardName: "The Companion Ledger",
    victoryRewardDesc: "A structured questions blueprint designed to safely hold your clinical thoughts in one place.",
    bcfPainPointType: "clinical"
  },
  {
    id: 4,
    title: "Battle the Port",
    subtitle: "Slaying the Infusion Side Effects",
    opponent: "The Red Devil & Chemotherapy Panic",
    difficulty: "Hard",
    empathyIntro: "Stepping inside the chemo suite requires heroic bravery. But managing the volatile spikes of fatigue, mouth sores, and nausea at home is where the true fight happens.",
    surveyQuestion: "Which oncology treatment side effect causes the most distress when you are resting at home?",
    surveyOptions: [
      "Severe or persistent metallic taste and loss of nutritious appetite",
      "Chemo-Brain: sudden slips in memory and intense brain fog",
      "Intolerable nerve pain, tingling, and coldness in fingers & toes",
      "Daily hygiene anxiety about infection risks due to crashed white counts"
    ],
    victoryRewardName: "The Healing Elixir",
    victoryRewardDesc: "A tailored post-infusion recovery guide designed by Singapore's leading oncology nurse networks.",
    bcfPainPointType: "clinical"
  },
  {
    id: 5,
    title: "Battle the Hair Loss",
    subtitle: "Honoring Your Royal Crown",
    opponent: "The Grief of the Shedding Locks",
    difficulty: "Epic",
    empathyIntro: "Watching hair fall in the shower is a raw, heart-wrenching confrontation with cancer. It is a visual label that can make you feel stripped of identity.",
    surveyQuestion: "How do you feel most comfortable and empowered when reclaiming control over hair thinning?",
    surveyOptions: [
      "Shaving it bold at a dynamic 'Shave and Shine' salon event with girl bosses",
      "Vibrant designer silk scarves and protective bamboo beanies",
      "A premium, highly-natural wig modeled after my favorite hairstyle",
      "Walking proudly uncovered and showing my scalp as a badge of war"
    ],
    victoryRewardName: "The Halo of Empress",
    victoryRewardDesc: "Unlocks elegant, high-contrast, modern hair-loss resources. Bold expression is beauty.",
    bcfPainPointType: "emotional"
  },
  {
    id: 6,
    title: "Battle the Scars",
    subtitle: "Embracing Your Surgical Body",
    opponent: "Mastectomy Dysphoria",
    difficulty: "Hard",
    empathyIntro: "Mastectomy, lumpectomy, or reconstruction scars represent profound stories of physical survival. Yet, finding comfortable garments that fit is a source of persistent home frustration.",
    surveyQuestion: "What makes shopping for post-mastectomy wear most frustrating in Singapore?",
    surveyOptions: [
      "Massive lack of trendy, youthful designs (most look overly medicinal)",
      "Rough inner stitching that aggravates sensitive post-operative scars",
      "Difficulty finding precise bilateral prosthesis inserts that sit securely",
      "Extravagantly high costs and limited local subsidy access for post-op bras"
    ],
    victoryRewardName: "The Venus Gown of Silk",
    victoryRewardDesc: "Bespoke styling metrics that prioritize scar relief without sacrificing high-fashion diva desires.",
    bcfPainPointType: "logistics"
  },
  {
    id: 7,
    title: "Battle the Solitude",
    subtitle: "Breaking the Chemo-break Isolation",
    opponent: "Low-Neutrophil Confinement",
    difficulty: "Medium",
    empathyIntro: "When your blood cell counts plummet, you are often advised to stay indoors. While physically safe, this confinement can trigger devastating loneliness.",
    surveyQuestion: "How do you prefer to keep connected to the BCF community when isolated physically at home?",
    surveyOptions: [
      "Virtual creative tea circles and live audio mindfulness meetups online",
      "Receiving a scheduled one-on-one call from a BCF Survivor Buddy",
      "Playing simple collaborative web games or shared online puzzles",
      "Listening to honest, unfiltered Singapore survivor stories in digital audio form"
    ],
    victoryRewardName: "The Bridge of Whispers",
    victoryRewardDesc: "A direct link to Singapore's most active survivor chat circles, welcoming you at any midnight hour.",
    bcfPainPointType: "emotional"
  },
  {
    id: 8,
    title: "Battle the Ledger",
    subtitle: "Navigating Medical Bills and Career Shocks",
    opponent: "Financial and Employment Stress",
    difficulty: "Hard",
    empathyIntro: "Treatment in Singapore is world-class, but the bills can trigger immense dread. Worrying about losing your job or exhausting MediShield caps compounds physical exhaustion.",
    surveyQuestion: "What is your primary source of financial or work-related anxiety during ongoing treatment?",
    surveyOptions: [
      "Apprehension about disclosing to HR and losing active career opportunities",
      "Confusing insurance processes & fear of hitting outpatient limits",
      "The massive hidden cost of special oncology milk, taxis, and supplements",
      "Funding child-care or home helper expenses while physically disabled"
    ],
    victoryRewardName: "The Golden Compass",
    victoryRewardDesc: "A compiled directory of CHAS, Merdeka, Pioneer, and BCF financial-aid grants.",
    bcfPainPointType: "logistics"
  },
  {
    id: 9,
    title: "Battle the Burnout",
    subtitle: "Sharing Caregiver Emotional Weight",
    opponent: "The Guilt of Overwhelming Your Loved Ones",
    difficulty: "Medium",
    empathyIntro: "Watching your spouse, parent, or child work themselves to absolute exhaustion for your sake is one of the hardest silent weights. Pain feeds guilt.",
    surveyQuestion: "What structural offering would protect your caregiver's mental energy most?",
    surveyOptions: [
      "Engaging a mobile BCF volunteer to take over home cooking/grocery errands weekly",
      "Creating caregiver-only support circles where they can express frustration",
      "An automated text-log checking program that answers basic non-emergency symptoms",
      "Guided workshops to practice hard conversations together without tears"
    ],
    victoryRewardName: "The Laurel of Mutual Rest",
    victoryRewardDesc: "A gift coupon for a caregiver stress-relief café meetup hosted at BCF's Sin Ming office.",
    bcfPainPointType: "caregiver"
  },
  {
    id: 10,
    title: "Battle the Echo",
    subtitle: "Extinguishing Recurrence Alarmism",
    opponent: "Hypersensitive Phantom Pain Triggering",
    difficulty: "Epic",
    empathyIntro: "Every minor cough, backache, or neck stiffening can trigger an icy wash of horror: has the cancer returned? Taming your nervous system is a daily mental martial art.",
    surveyQuestion: "What resets your baseline state most effectively when a phantom pain triggers recurrence fears?",
    surveyOptions: [
      "An instant, clinical checklist to verify symptoms logically",
      "Immediate phone reassurance from a certified BCF oncology nurse",
      "A breathing pacing app that anchors heart-rate variability mechanically",
      "Engaging in restorative, mindful movement (low-stress yoga or walks)"
    ],
    victoryRewardName: "The Temple of Saffron Peace",
    victoryRewardDesc: "An ongoing mindfulness tracker and immediate clinical validation framework.",
    bcfPainPointType: "emotional"
  }
];

export const MOCK_AGGREGATE_ANALYTICS = {
  totalFightersSurveyed: 412,
  primaryPainCategoryDistribution: [
    { name: "Emotional Burden (Fear, Isolation)", value: 38, color: "#f43f5e" }, // Rose 500
    { name: "Treatment Side Effects (Clinical)", value: 24, color: "#ec4899" }, // Pink 500
    { name: "Surgical Fit & Logistics", value: 16, color: "#d946ef" }, // Fuchsia 500
    { name: "Caregiver Burnout", value: 12, color: "#8b5cf6" }, // Violet 500
    { name: "Screening Inhibitions", value: 10, color: "#6366f1" } // Indigo 500
  ],
  painPointsByAge: [
    { ageGroup: "20-35", emotional: 45, clinical: 30, logistics: 15, caregiver: 10 },
    { ageGroup: "36-50", emotional: 40, clinical: 25, logistics: 20, caregiver: 15 },
    { ageGroup: "51-65", emotional: 32, clinical: 22, logistics: 24, caregiver: 22 },
    { ageGroup: "66+", emotional: 25, clinical: 18, logistics: 32, caregiver: 25 }
  ],
  specificPainSpikes: [
    { title: "Mastectomy Fit Cost", count: 189, tag: "Logistics" },
    { title: "Mammogram Fear of Pain", count: 154, tag: "Screening" },
    { title: "Chemo neuropathy", count: 134, tag: "Clinical" },
    { title: "Caregiver silent Guilt", count: 122, tag: "Caregiver" }
  ]
};

export const MOCK_RESOURCES: RecommendedResource[] = [
  {
    title: "Brave Hearts: The Journey Forward (2022)",
    type: "Documentary",
    duration: "52 mins",
    topic: "Survival & Singapore Community Networks",
    summary: "A heartfelt examination of four Singaporean women navigating chemotherapy and their subsequent healing, finding sisterhood within BCF initiatives.",
    citation: "Breast Cancer Foundation Singapore Video Collection",
    emotionalTone: "Highly Uplifting"
  },
  {
    title: "The Anatomy of Hope Podcast",
    type: "Podcast Episode",
    duration: "38 mins",
    topic: "Managing Chemo Brain & Side Effects",
    summary: "Clinical psychologists and oncology nurses outline practical, localized hacks to handle memory slips and post-infusion fatigue at home.",
    citation: "National Cancer Centre Singapore (NCCS) Audio Archives",
    emotionalTone: "Empowering / Practical"
  },
  {
    title: "Dear Caregiver",
    type: "Short Film",
    duration: "25 mins",
    topic: "Preventing silent caregiver burnout",
    summary: "Showcases the tender and raw moments of a daughter caring for her breast cancer fighter mother in Ang Mo Kio, addressing setting boundaries lovingly.",
    citation: "Singapore Caregiver Alliance Resource Catalog",
    emotionalTone: "Raw / Immensely Cathantic"
  }
];

export const MOCK_DIVA_PRODUCTS: DivaProduct[] = [
  {
    id: "diva_scarf_1",
    name: "The 'Mulan' Saffron Silk Crown Wrap",
    category: "Diva Headwear",
    price: "$48.00 SGD",
    description: "A gorgeous luxury Mulberry silk scarf tinted in elegant saffron orange. Designed with an ultra-soft bamboo interior liner that cushions sensitive hair follicles during active chemotherapy hair loss.",
    benefits: "Anti-friction, stays beautifully secure without tight elastic, highly breathable formulation.",
    citation: "Recommended by Singapore Dermatology & Scalp Care Guidelines v3",
    empowermentQuote: "Hair comes and goes. This radiant aura is eternal."
  },
  {
    id: "diva_bra_1",
    name: "Aura Lace Post-Mastectomy Empress Bra",
    category: "Intimates",
    price: "$82.00 SGD",
    description: "Visually stunning plunge lace bra offering bilateral pockets constructed of cloud-soft cooling modal fabric. Designed in absolute collaboration with BCF surgical liaisons.",
    benefits: "Extra wide wing support, zero painful underwire, adjustable straps avoiding scar pressure.",
    citation: "Approved by National University Cancer Institute (NCIS) Patient Outreach",
    empowermentQuote: "Sensual, highly secure, and fitting your natural body with supreme honor."
  },
  {
    id: "diva_skincare_1",
    name: "Cooling Aloe & Calendula Radiance Mist",
    category: "Skin Care",
    price: "$29.00 SGD",
    description: "Dermal spray designed specifically to soothe hot, dry, and irritated skin areas receiving precision radiotherapy treatments in Singapore hospitals.",
    benefits: "100% organic hydrosol, alcohol-free, fast drying without sticky residue.",
    citation: "Aligns with NCCS Radiation Skin Relief Protocols",
    empowermentQuote: "A cooling breeze of absolute love for your healing skin."
  },
  {
    id: "diva_comfort_1",
    name: "Signature 'Fighter Soul' Linen Kimono Robe",
    category: "Comfort Wear",
    price: "$75.00 SGD",
    description: "Featherlight, loose-fitting organic linen kimono robe in a gorgeous serene blush color. Handcrafted with magnetic easy-front closures to accommodate limited arm movement post-surgery.",
    benefits: "Friction-free, elegant draping, effortless to wear and style.",
    citation: "Designed in collaboration with Singapore Breast Cancer Advocacy group",
    empowermentQuote: "Elegant ease. Your grace carries you through every horizon."
  },
  {
    id: "diva_nutrition_1",
    name: "Double-Boiled Imperial Bird's Nest Gel",
    category: "Nutrition Support",
    price: "$89.00 SGD",
    description: "Golden premium bird's nest enriched with ginger hydrosol and non-acidic cellular nutrients to help boost outpatient energy & soothe sensitive stomachs.",
    benefits: "Combats infusion-related appetite loss, 100% organic sweeteners.",
    citation: "Approved by Singapore Outpatient Nutritionists Advisory Circle",
    empowermentQuote: "Sip with love. Every drop re-energizes your core."
  },
  {
    id: "diva_fashion_1",
    name: "Graceful Empower-Silk Headband Classic",
    category: "Fashion",
    price: "$39.00 SGD",
    description: "Multi-style signature stretch-silk headband in pastel cherry-blossom finish. Designed to frame the face beautifully, with or without wig coordinates.",
    benefits: "Ultra elastic, zero temporal bone tension, hypoallergenic silk material.",
    citation: "As curated by BCF Style Ambassadors for active community life",
    empowermentQuote: "Crowning your beauty with comfort that turns heads."
  }
];

export const MOCK_FAQS: CaregiverFAQ[] = [
  {
    question: "How to prepare for medical appointments?",
    answer: "Compile your ledger of hot questions in advance. Bring a dedicated companion to capture detailed notes. Prioritize presenting any symptoms that altered when you were away from the clinic.",
    citations: ["National Cancer Centre Singapore (NCCS) Care Guide Chapter 2", "Breast Cancer Foundation Singapore Clinic Prep Sheet"]
  },
  {
    question: "How to support after chemotherapy?",
    answer: "Keep meals small, simple and dynamic. Ensure high levels of hydration with coconut water or ginger tea. Completely clear the house of strong perfumes or chemical sprays, as chemotherapy triggers high fragrance aversion.",
    citations: ["Singapore Oncology Nurse Council Chemotherapy At-Home Care Manual", "NUH Cancer Center Support Guidelines"]
  },
  {
    question: "How to track symptoms accurately?",
    answer: "Use a simple metric to log temperature spikes, changes in physical fatigue, and numbness in limbs daily. If any spike occurs outside standard limits, call the clinic companion line rather than rushing directly to generic non-cancer Emergency Rooms.",
    citations: ["Singapore Cancer Society Symptom Mapping Framework v5", "NCCS Symptom Management Protocol"]
  },
  {
    question: "How to talk to children about cancer?",
    answer: "Keep explanations simple, clear, and age-appropriate. Express that cancer is not contagious to alleviate pediatric anxiety. Assure them that physical changes like hair-loss are normal treatment indicators and hair is just on a brief holiday.",
    citations: ["BCF Singapore Family Support Booklet", "Singapore Cancer Society Pediatric Counselling Kit"]
  },
  {
    question: "How to manage medicines seamlessly?",
    answer: "Utilize distinct, labeled pill-boxes partitioned for daily periods. Pair pill administration with standard daily alarms. Log completed dosages on a simple printable charts to maintain clinic alignment.",
    citations: ["Health Promotion Board Singapore Medicine Safety Manual", "SCS Patient Medication Integrity Guide"]
  },
  {
    question: "How to support without overwhelming?",
    answer: "Offer specific action-oriented tasks rather than vague requests. For instance, say 'I am grocery shopping for your favorite dumplings this Tuesday, can I bring them by at 4 PM?' instead of 'Let me know if you need anything'. This preserves their cognitive energy.",
    citations: ["Breast Cancer Foundation Caregiver Empathy Blueprint", "National University Hospital Social Work Circulars"]
  },
  {
    question: "How to protect caregiver energy?",
    answer: "Ensure strict rotational support shifts. Caregivers must carve out at least 4 consecutive hours per week entirely for personal replenishment. Encourage them to attend caregiver network tea gatherings at BCF's Sin Ming headquarters.",
    citations: ["BCF Singapore Caregiver Wellness Protocol", "Singapore National Council of Social Service (NCSS) Respite Framework"]
  }
];
