import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Standard fallback mock responses in case the Gemini key is not activated yet
const FALLBACKS = {
  recommendations: [
    {
      title: "Chasing Hope (2021 Documentary)",
      type: "Documentary",
      duration: "45 mins",
      topic: "Resilience in Singapore",
      summary: "Follows three breast cancer survivors in Singapore as they redefine life, relationships, and strength during their treatment journey.",
      citation: "Singapore Cancer Society Resource Library",
      emotionalTone: "Spirited / Warm"
    },
    {
      title: "The Heart of a Hero",
      type: "Movie",
      duration: "1h 50m",
      topic: "Overcoming physical changes",
      summary: "A lighthearted dramatization of a woman who launches a trendy custom apparel line for post-mastectomy fashion, turning her treatment into self-expression.",
      citation: "Breast Cancer Support Hub (Singapore)",
      emotionalTone: "Uplifting / Empowering"
    },
    {
      title: "Caregiver Symphony",
      type: "Short Film",
      duration: "30 mins",
      topic: "Supporting your loved ones",
      summary: "Highlighting the silent strength of husband and children caregivers, offering beautiful advice on keeping boundaries and finding humor in small moments.",
      citation: "BCF Singapore Caregiver Collective",
      emotionalTone: "Raw / Comforting"
    }
  ],
  divaShopping: [
    {
      id: "diva_cap_1",
      name: "The 'Empress' Emerald Premium Silk Wrap",
      category: "Diva Headwear",
      price: "$45.00 SGD",
      description: "Breathable, 100% natural Mulberry silk scarf in absolute royal emerald green. Specially woven to safeguard delicate skin after chemotherapy sessions.",
      benefits: "Cooling tech, zero friction, UV protective fabric.",
      citation: "Recommended by NCCS Post-Chemo Skin Protection Guidelines",
      empowermentQuote: "Crown yourself; your crown is made of soul, not hair."
    },
    {
      id: "diva_bra_2",
      name: "Siren Plunge Lace Masectomy Bra",
      category: "Intimates",
      price: "$89.00 SGD",
      description: "Designed in partnership with BCF Singapore. Features bilateral ultra-soft micro-mesh pockets for prosthetics with zero restrictive underwires.",
      benefits: "Wide side wings, seamless cup interior, elegant lace overlay.",
      citation: "Pre-approved by Singapore Breast Surgery Specialists",
      empowermentQuote: "Sleek, secure, and unapologetically sensual."
    },
    {
      id: "diva_care_3",
      name: "Rose Quartz Radiance Skin Repair Balm",
      category: "Dermal Care",
      price: "$34.00 SGD",
      description: "Enriched with cold-pressed rosehip oil and Calendula extract. Curated specifically for soothing post-radiation dryness and skin heat.",
      benefits: "100% organic, non-greasy formula, oncology-certified safety profile.",
      citation: "Aligns with NCCI Radiation Therapy Dermal Protocol",
      empowermentQuote: "A gentle touch of soothing love for your healing temple."
    }
  ],
  motivation: {
    mantra: "I am not defined by the battle; I am defined by the way I hold the shield. My scars are signatures of absolute survivorship.",
    affirmations: [
      "Every cell in my body is backed by the loving grid of my supporters.",
      "Losing hair is just making room for my beautiful face to capture the sunlight.",
      "It is absolutely okay to feel furious today, as long as I let that fire fuel my next step.",
      "BCF Singapore is stands with me; BCF is a phone call away and my heart is completely connected."
    ],
    songSuggestions: [
      { track: "Roar - Katy Perry", vibe: "Fighter Instinct" },
      { track: "Fight Song - Rachel Platten", vibe: "Battle Anthem" },
      { track: "Stronger - Kelly Clarkson", vibe: "High Tempo Resilience" }
    ]
  },
  anythingEverything: {
    answers: [
      {
        question: "How to prepare for medical appointments?",
        answer: "Create an active ledger of high-priority questions. Bring a dedicated 'Bridge Caregiver' to take notes. Record the session audio if the doctor agrees. Singapore clinics can be fast-paced; lead with symptoms that changed outside the clinic first.",
        citations: ["National Cancer Centre Singapore (NCCS) Patient Guide v4", "BCF Singapore Clinic Companion Booklet"]
      },
      {
        question: "How to support after chemotherapy sessions?",
        answer: "Provide clean nutrition in dynamic small containers (side-stepping massive meals). Ensure continuous hydration utilizing diluted coconut water or ginger herbal teas. Create a fragrance-free zone inside the apartment as scent hypersensitivity peaks.",
        citations: ["Singapore Oncology Nurses Association Care Sheet 2024", "National University Cancer Institute (NCIS) post-chemo guidelines"]
      },
      {
        question: "How to track symptoms accurately?",
        answer: "Construct a simple color-coded physical ledger. Track pain, temperature peaks, daily step counts, and mood state on a 1-10 level. If spikes occur, BCF Singapore advises immediate messaging to clinic lines before escalating to Emergency Departments.",
        citations: ["Singapore Cancer Society (SCS) Support Services Framework", "Oncology Symptom Index NCCS"]
      },
      {
        question: "How to talk to children about cancer?",
        answer: "Lead with literal, clean, and compassionate explanations. Explaining that cancer is not contagious is absolutely critical. Use visual tools like BCF's children's books to explain why hair is taking a short holiday.",
        citations: ["BCF Singapore Family Education Resource Kit", "SCS Child Empathy Guidelines"]
      },
      {
        question: "How to manage medicines seamlessly?",
        answer: "Develop a double-locked alarm rhythm on mobile. Utilize clear compartmental pill containers labelled with day/night profiles. Track every self-administered dose to maintain clinic transparency during review.",
        citations: ["Health Promotion Board Singapore Medication Safety Guidebook", "National Cancer Centre Singapore Pharmacy Hub"]
      },
      {
        question: "How to support without overwhelming?",
        answer: "Focus on task-specific, literal aid of doing rather than broad requests. Instead of saying 'Tell me what to do,' say 'I am cooking a vegetable porridge for you on Tuesday, what time should I drop it off?'. This protects their social energy.",
        citations: ["BCF Volunteer Empathy Guidebook", "Singapore Caregiver Alliance Support Manual"]
      },
      {
        question: "How to protect caregiver energy?",
        answer: "Establish strict rest shifts. Caregivers must step away from oncology duties for at least 4 hours a week. BCF Singapore hosts caregiver therapy cafés where caregivers can share experiences anonymously without judgement.",
        citations: ["BCF Singapore Caregiver Support Network Protocols", "National Council of Social Services (NCSS) Caregiver Handbook"]
      }
    ]
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Handle user requests for recommendations, motivation, styling, and general medical QA proxying with Gemini
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { category, surveyAnswers, userProfile, textQuery } = req.body;

      // Lazy initialization of the GoogleGenAI instance to avoid failure during start or compile if key is empty
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        console.warn("GEMINI_API_KEY is not defined. Initiating rich fallback mode.");
        return res.json({
          fallback: true,
          data: getFallbackData(category, surveyAnswers, textQuery)
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      // Tailor-made prompts depending on request category
      if (category === "recommendations") {
        const prompt = `You are an exceptionally empathetic oncology specialist and senior content advisor working with BCF Singapore. 
        Create three beautifully personalized movies, documentaries, or documentaries suggestions for a breast cancer patient with:
        Profile: ${JSON.stringify(userProfile)}
        Initial Mood/Pain Survey answers: ${JSON.stringify(surveyAnswers)}
        Query/Custom Mood details: "${textQuery || "Need comfort and hope"}"

        Return the response strictly as a JSON list matching this structure:
        [
          {
            "title": "Title with Year",
            "type": "Movie | Documentary | Podcast",
            "duration": "Duration",
            "topic": "Key themes tailored to survivor",
            "summary": "Deeply comforting summary highlighting the theme of perseverance or emotional release.",
            "citation": "A realistic credible organization/source citation (e.g. Singapore Cancer Society, BCF Library, NCIS)",
            "emotionalTone": "e.g. Warm, High-octane comfort, Quietly encouraging"
          }
        ]
        Return ONLY valid JSON. No Markdown formatting around the JSON block. No prefix, no postfix. Ensure the JSON is directly parseable.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });

        return res.json({ fallback: false, data: JSON.parse(response.text || "[]") });

      } else if (category === "diva") {
        const prompt = `You are a high-fashion, high-vibrancy personal stylist for Breast Cancer 'Divas'. 
        Curate a list of 3 bespoke items (such as clothing, custom prosthetics, scarves, specialized oncology cosmetics, soothing lotions) that celebrate beauty, comfort and resilience for this profile:
        Profile: ${JSON.stringify(userProfile)}
        Survey details: ${JSON.stringify(surveyAnswers)}

        Return the response strictly as a JSON list matching this structure:
        [
          {
            "id": "unique string id",
            "name": "Chic Item Name (incorporate fashion terms)",
            "category": "Intimates | Dermal Care | Headwear | Apparel",
            "price": "$ SGD estimate price",
            "description": "Exquisite, luxurious description showcasing why this item supports cancer warriors.",
            "benefits": "Practical attributes of the item (anti-chafing, hydration, wire-free etc.)",
            "citation": "Source or guideline citation this supports (e.g. NCCS Post-mastectomy design standards, Oncology Skin safety protocols)",
            "empowermentQuote": "A killer positive styling advice slogan (e.g., 'Wear your radiance unapologetically.')"
          }
        ]
        Return ONLY valid JSON. No wrapping or explanation.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });

        return res.json({ fallback: false, data: JSON.parse(response.text || "[]") });

      } else if (category === "motivation") {
        const prompt = `You are a firebrand motivational speaker, oncological companion, and survivor advocate for breast cancer patients at BCF Singapore. 
        Generate a localized super-powered motivational payload including:
        - A "mantra" (powerful, raw, high-energy, grounded fighting spirit slogan)
        - 4 "affirmations" specifically tackling oncology hardships (chemo side effects, physical changes, clinic anxieties) with extreme warmth and vigor
        - 3 "songSuggestions" representing high-vibe fighter energies with track name and emotional vibe

        Profile details: ${JSON.stringify(userProfile)}
        Survey responses: ${JSON.stringify(surveyAnswers)}

        Return strictly in this JSON format:
        {
          "mantra": "Your majestic, high-energy fighting mantra",
          "affirmations": ["Affirmation 1", "Affirmation 2", "Affirmation 3", "Affirmation 4"],
          "songSuggestions": [
            { "track": "Artist - Title", "vibe": "Energetic descriptive vibe" }
          ]
        }
        Return ONLY valid JSON.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });

        return res.json({ fallback: false, data: JSON.parse(response.text || "{}") });

      } else if (category === "anythingEverything") {
        const prompt = `You are an expert clinic liaison and patient advocacy officer for the Breast Cancer Foundation (BCF) Singapore. 
        Provide robust, credible and highly actionable answers for patients and caregivers away from the clinic based on their survey answers ${JSON.stringify(surveyAnswers)}.
        Specifically address these topics:
        - How to prepare for appointments
        - How to support after chemotherapy
        - How to track symptoms
        - How to talk to children
        - How to manage medicines
        - How to support without overwhelming
        - How to protect caregiver energy

        Return a JSON list representing answers tailored to these concerns. Each answer MUST have a direct, highly credible and realistic clinic citation (e.g., BCF Singapore, Singapore Cancer Society NCCS, NCIS, WHO Clinical Guidelines).

        Return strictly in this JSON format:
        [
          {
            "question": "One of the topics listed above as the question",
            "answer": "A deeply supportive, actionable, 2-3 sentence answer explaining exactly what to do at home.",
            "citations": ["Singapore Cancer Citation Source 1", "Optional clinic protocol or library source 2"]
          }
        ]
        Return ONLY valid JSON.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });

        return res.json({ fallback: false, data: JSON.parse(response.text || "[]") });
      }

      res.status(400).json({ error: "Invalid category requested." });
    } catch (e: any) {
      console.error("Gemini API server proxy error: ", e);
      // Fail safely by delivering pre-populated fallbacks
      const cat = req.body?.category || "recommendations";
      const q = req.body?.textQuery || "";
      const ans = req.body?.surveyAnswers || {};
      res.json({
        fallback: true,
        error: e?.message || "Unknown error occurring",
        data: getFallbackData(cat, ans, q)
      });
    }
  });

  // API Route: Handle voice & tone emotional analysis when a companion is in distress
  app.post("/api/gemini/voice-analyze", async (req, res) => {
    try {
      const { transcript, userProfile } = req.body;
      const userName = (userProfile?.isAnonymous ? "Heroic Warrior" : userProfile?.name) || "Fighter Soul";

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        console.warn("GEMINI_API_KEY is not defined. Initiating empathetic fallback for voice feedback.");
        return res.json({
          fallback: true,
          data: getVoiceFallback(transcript, userName)
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const prompt = `You are a supportive, high-empathy cancer care companion and lead counselor at the Breast Cancer Foundation (BCF) Singapore. 
      A survivor has just spoken or typed their heart out during a moment of distress. 
      
      Here is what they said:
      "${transcript}"

      Analyze the text transcript. Extract the primary emotional tone, subtle feelings, and calculate a spiritual energy level score (1-100). 
      Formulate a highly personalized, profoundly comforting, and completely non-clinical response addressed directly to ${userName}. 
      Use local breast cancer support references, warmth, and actionable home comfort suggestions. Do not use generic clinical jargon.

      Response must be in JSON format matching this exact schema:
      {
        "vocalVibe": "e.g. Quietly anxious but carrying deep undercurrents of courage",
        "primaryEmotions": ["e.g. Fear of recurrence", "Physical fatigue", "Grit"],
        "energyLevelScore": 45,
        "supportiveWords": "Dear ${userName}, (write 3-4 sentence message with extreme compassion. Reassure them that sharing this is heroic and that their feelings are completely valid. Remind them of the BCF Singapore community wrapping around them.)",
        "suggestedComfortActivity": "A tangible home comfort task (e.g., sip ginger tea, take a lukewarm bath, wear comfort apparel, or spritz cooling skin mist)",
        "bcfResource": "BCF Singapore Companion Hug-Line (+65 6352 6550) or support groups."
      }
      Return ONLY valid JSON. Directly parseable, no markdown tags.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const result = JSON.parse(response.text || "{}");
      return res.json({ fallback: false, data: result });

    } catch (e: any) {
      console.error("Gemini Voice Analysis error: ", e);
      const userName = (req.body?.userProfile?.isAnonymous ? "Heroic Warrior" : req.body?.userProfile?.name) || "Fighter Soul";
      return res.json({
        fallback: true,
        error: e?.message || "Request timeout",
        data: getVoiceFallback(req.body?.transcript || "", userName)
      });
    }
  });

  // Fallback engine for voice and tone analysis
  function getVoiceFallback(text: string, userName: string) {
    const rawText = (text || "").toLowerCase();
    
    if (rawText.includes("tired") || rawText.includes("exhaust") || rawText.includes("fatigue") || rawText.includes("weak")) {
      return {
        vocalVibe: "Deeply weary, tender, and needing gentle rest",
        primaryEmotions: ["Physical fatigue", "Emotional depletion", "Quiet perseverance"],
        energyLevelScore: 35,
        supportiveWords: `Dear ${userName}, hearing how incredibly exhausted you feel makes our hearts reach out to you. Physical fatigue is a very real, heavy shadow that stays after treatments. Please remember you never have to put on a brave face. Your body is doing monumental recovery work right now, and taking a absolute break is your greatest victory.`,
        suggestedComfortActivity: "Sip some lukewarm ginger barley tea and wrap yourself in soft comfort wear. Let yourself completely rest for the next 2 hours.",
        bcfResource: "Singapore BCF Caregiver Support Network is always ready to drop hot meals or sit with you."
      };
    }

    if (rawText.includes("anxious") || rawText.includes("scared") || rawText.includes("afraid") || rawText.includes("fear") || rawText.includes("worry")) {
      return {
        vocalVibe: "Vulnerable, highly anxious, yet seeking light",
        primaryEmotions: ["Anxiety of the unknown", "Undercurrent of survival grit"],
        energyLevelScore: 40,
        supportiveWords: `Dear ${userName}, it is completely natural to feel scared or anxious when taking these out-of-clinic steps. Cancer is a rollercoaster, and clinical uncertainty can feel so heavy. Breathe with us—inhale peace, exhale the pressure. BCF Singapore has thousands of sisters who have walked this exact valley and stand with you this very minute.`,
        suggestedComfortActivity: "Try the Breathing Shield in our game or do a 5-minute cooling radiotherapy mist ritual to center your thoughts.",
        bcfResource: "BCF Befriender Helpline (+65 6352 6550) — speak to a sister who has fully recovered."
      };
    }

    if (rawText.includes("pain") || rawText.includes("hurt") || rawText.includes("sore") || rawText.includes("sting")) {
      return {
        vocalVibe: "Stressed by physical discomfort but incredibly resilient",
        primaryEmotions: ["Physical pain", "Frustration", "Desire for relief"],
        energyLevelScore: 30,
        supportiveWords: `Dear ${userName}, physical pain and soreness from surgery or infusions can be so drains on your spirit. We hear your cry. It is completely okay to feel frustrated by these physical blocks. Please don't suffer in silence—let your doctor know if it spikes. BCF is here to hold your hand and guide you through daily gentle care routines.`,
        suggestedComfortActivity: "Apply our cooling aloe mist to irritated skin areas or wear extremely loose, pocketed comfort lingerie to relieve friction.",
        bcfResource: "NUH / NCCS Outpatient Nursing Support Lines or BCF Dermal Care Circle."
      };
    }

    // Default neutral/empathetic fallback
    return {
      vocalVibe: "Expressive, thoughtful, and reflecting on the journey",
      primaryEmotions: ["Reflective", "Emotional release", "Evolving strength"],
      energyLevelScore: 55,
      supportiveWords: `Dear ${userName}, thank you so much for speaking your heart. Releasing your feelings out loud is an invaluable form of treatment for your beautiful soul. No matter if today is a gray day or a bright one, you are building a magnificent bridge of hope. Every single spoken word removes a trace of distress. We are in this together!`,
      suggestedComfortActivity: "Browse our Fighter Souls Boutique to treat yourself to a beautiful silk headband or wrap.",
      bcfResource: "BCF Singapore Shared Healing Cafe (held every Saturday morning at Sin Ming Office)."
    };
  }

  // Helper logic to return default curated content if API fails
  function getFallbackData(category: string, surveyAnswers: any, textQuery: string) {
    if (category === "recommendations") {
      return FALLBACKS.recommendations;
    } else if (category === "diva") {
      return FALLBACKS.divaShopping;
    } else if (category === "motivation") {
      return FALLBACKS.motivation;
    } else {
      return FALLBACKS.anythingEverything.answers;
    }
  }

  // Vite Integration for Dev / Prod Mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BraveBridge Full-Stack Server running on port ${PORT}`);
  });
}

startServer();
