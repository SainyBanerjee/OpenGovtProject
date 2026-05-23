export interface UserProfile {
  name: string;
  bio: string;
  cancerType: string;
  isAnonymous: boolean;
  hospital: string;
  doctor: string;
  age: number;
  caregiverEmail?: string;
}

export interface SurveyAnswers {
  fightBlocker: string;      // Survey data for 1.1: e.g., screening fear, scheduling, cost, symptom absence
  emotionalStage: string;    // Survey data for 1.2: e.g., anger, disbelief, fear, action mode
  divaPriority: string;      // Survey data for 1.3: e.g., hair solutions, skin cooling, post-op fashion
  motivationType: string;    // Survey data for 1.4: e.g., wild rock energy, peaceful zen, sisterhood bond
  caregiverFocus: string;    // Survey data for 1.5: e.g., appointment guide, chemo symptoms, talk to children, caregiver self-care
}

export interface BattleSurveyResponse {
  battleId: number;
  battleName: string;
  choice: string;
}

export interface RecommendedResource {
  title: string;
  type: string;
  duration: string;
  topic: string;
  summary: string;
  citation: string;
  emotionalTone: string;
}

export interface DivaProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  benefits: string;
  citation: string;
  empowermentQuote: string;
}

export interface MotivationPayload {
  mantra: string;
  affirmations: string[];
  songSuggestions: Array<{
    track: string;
    vibe: string;
  }>;
}

export interface CaregiverFAQ {
  question: string;
  answer: string;
  citations: string[];
}

export interface LocalStats {
  bcfSubmissionsCount: number;
  totalFightersLoggedIn: number;
  averageHopeScore: number;
  topPainPoint: string;
}
