import React, { useState, useEffect } from "react";
import { UserProfile, SurveyAnswers, CaregiverFAQ } from "../types";
import { MOCK_FAQS } from "../data";
import { BookOpen, HelpCircle, Check, LifeBuoy, AlertCircle, RefreshCw, Bookmark, ArrowLeft } from "lucide-react";

interface AnythingEverythingHubProps {
  userProfile: UserProfile;
  surveyAnswers: SurveyAnswers;
  onUpdateSurvey: (fieldName: keyof SurveyAnswers, val: string) => void;
  onBack: () => void;
}

export interface HubQuestion {
  id: number;
  field: keyof SurveyAnswers;
  question: string;
  options: string[];
}

export const HUB_QUESTIONS: HubQuestion[] = [
  {
    id: 1,
    field: "caregiverFocus",
    question: "Which caregiving dimension away from the clinic do you currently find most perplexing or exhausting?",
    options: [
      "Securing appointment preparation checklists so we don't forget signs",
      "Handling erratic treatment side effects (nausea, cold neuropathy) at home",
      "Tracking symptoms without constant paranoia or emergency false-alarms",
      "Explaining chemotherapy and physical scar changes to small children",
      "Sustaining caregiver energy and avoiding absolute silent physical burnout"
    ]
  }
];

export default function AnythingEverythingHub({ userProfile, surveyAnswers, onUpdateSurvey, onBack }: AnythingEverythingHubProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [faqs, setFaqs] = useState<CaregiverFAQ[]>(MOCK_FAQS);
  const [selectedHubOption, setSelectedHubOption] = useState<string>("");
  const [activeFaq, setActiveFaq] = useState<CaregiverFAQ | null>(null);

  const fetchFaqs = async () => {
    setLoading(true);
    try {
      const resp = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "anythingEverything",
          surveyAnswers,
          userProfile
        })
      });

      const result = await resp.json();
      if (result && Array.isArray(result.data)) {
        setFaqs(result.data);
      } else {
        setFaqs(MOCK_FAQS);
      }
    } catch (e) {
      console.warn("Everything and Anything API proxy index error, falling back to local files.", e);
      setFaqs(MOCK_FAQS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, [surveyAnswers]);

  const handleSelectOption = (opt: string) => {
    setSelectedHubOption(opt);
    onUpdateSurvey("caregiverFocus", opt);
    
    // Choose the best match from FAQs depending on option keywords
    let matchedFaq = faqs[0];
    if (opt.includes("appointment")) {
      matchedFaq = faqs.find(f => f.question.toLowerCase().includes("appointment")) || faqs[0];
    } else if (opt.includes("side effect") || opt.includes("nausea")) {
      matchedFaq = faqs.find(f => f.question.toLowerCase().includes("chemo")) || faqs[1];
    } else if (opt.includes("symptom")) {
      matchedFaq = faqs.find(f => f.question.toLowerCase().includes("symptom")) || faqs[2];
    } else if (opt.includes("children") || opt.includes("child")) {
      matchedFaq = faqs.find(f => f.question.toLowerCase().includes("children")) || faqs[3];
    } else if (opt.includes("burnout") || opt.includes("caregiver")) {
      matchedFaq = faqs.find(f => f.question.toLowerCase().includes("caregiver")) || faqs[6];
    }
    
    setActiveFaq(matchedFaq);
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#2D3142] max-w-5xl mx-auto">
      
      {/* Page Header */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#9D2235]/15 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFECE7]/30 rounded-full blur-3xl -z-10" />
        
        <div className="flex items-center space-x-3 mb-4">
          <button
            onClick={onBack}
            className="p-2.5 bg-[#FFECE7] hover:bg-[#FFECE7]/85 rounded-full transition-colors text-[#9D2235] cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="px-3.5 py-1 bg-[#FFECE7] text-[#9D2235] text-xs font-semibold rounded-full border border-[#9D2235]/10 uppercase tracking-widest font-mono">
            Support Clinic Gateway
          </span>
        </div>

        <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#2D3142] tracking-tight leading-none animate-fade-in-up">
          Everything and Anything Hub
        </h2>
        <p className="font-sans text-base text-slate-600 max-w-2xl mt-3 leading-relaxed">
          The clinic handles medical records, but at home, millions of non-clinical questions plague your headspace. Get robust answers backed by authentic, credible Singapore cancer publications.
        </p>
      </div>

      {/* Strictly Maximum 2 Columns on Desktop Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
        
        {/* Left Column: Emotion need option choices & active guidelines advice */}
        <div className="space-y-6">
          
          {/* Active survey question */}
          <div className="bg-white rounded-2xl p-6 border border-[#9D2235]/15 shadow-sm">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-slate-400 block mb-2">Primary Caregiver Survey</span>
            <h3 className="font-sans font-bold text-base text-[#2D3142] leading-snug mb-4">
              {HUB_QUESTIONS[0].question}
            </h3>

            <div className="space-y-2.5">
              {HUB_QUESTIONS[0].options.map((opt, oIdx) => {
                const isSelected = selectedHubOption === opt || surveyAnswers.caregiverFocus === opt;
                return (
                  <button
                    id={`hub_opt_${oIdx}`}
                    key={oIdx}
                    onClick={() => handleSelectOption(opt)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs font-sans font-semibold transition-all flex items-start gap-3 ${
                      isSelected
                        ? "bg-[#FFECE7] border-[#9D2235] text-[#9D2235] shadow-sm"
                        : "bg-white border-slate-200 hover:border-[#9D2235]/30 hover:bg-[#FAF8F5] text-slate-700 cursor-pointer animate-fade-in"
                    }`}
                  >
                    <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected ? "border-[#9D2235] bg-[#9D2235] text-white" : "border-slate-300"
                    }`}>
                      {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                    <span className="leading-tight">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Answer Area with clickable citations */}
          {(activeFaq || surveyAnswers.caregiverFocus) ? (
            <div className="bg-white rounded-2xl p-6 border border-[#9D2235]/15 shadow-md relative overflow-hidden animate-fade-in">
              <span className="px-3.5 py-1 bg-[#E2F0D9] text-[#0C6A5A] text-xs font-bold rounded-full border border-green-200 uppercase tracking-widest font-mono inline-block mb-3.5">
                Verifiable Advisor Insights
              </span>

              <h3 className="font-sans font-bold text-lg text-[#2D3142] leading-snug mb-3">
                {activeFaq?.question || "Home Care Recommendation"}
              </h3>

              <p className="font-sans text-base text-slate-600 leading-relaxed mb-6">
                {activeFaq?.answer || "To prepare for outpatient chemotherapy, align with Singapore Cancer Society frameworks... Maintain quiet sleep cycles, hydrate continuously, and log symptoms with clinic counselors."}
              </p>

              {/* Citations Box */}
              <div className="border-t border-slate-100 pt-5 mt-5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#E76F51] block mb-2.5">Sources & Verifiable Citations</span>
                <div className="flex flex-wrap gap-2">
                  {(activeFaq?.citations || ["BCF Singapore Sin Ming", "SCS Oncology v3"]).map((cit, cIdx) => (
                    <div
                      key={cIdx}
                      className="px-3 py-1.5 bg-[#FAF8F5] text-slate-600 border border-slate-100 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5"
                    >
                      <Bookmark size={12} className="text-[#9D2235]" />
                      <span>{cit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#FAF8F5] rounded-2xl p-8 border border-dashed border-slate-300 text-center flex flex-col items-center justify-center min-h-[220px]">
              <HelpCircle className="text-slate-300 mb-2 animate-pulse" size={32} />
              <h4 className="font-sans font-bold text-sm text-slate-500">Pick a caretaking option above</h4>
              <p className="font-sans text-xs text-slate-400 max-w-[220px] mt-1 leading-normal">
                Selecting an option queries our knowledge model and unlocks Singapore coping guides.
              </p>
            </div>
          )}

        </div>

        {/* Right Column: Knowledge Directory list */}
        <div className="space-y-6">
          <div className="bg-white text-[#2D3142] rounded-2xl p-6 border border-[#9D2235]/15 shadow-sm">
            <h3 className="font-sans font-bold text-base text-[#2D3142] mb-3 flex items-center gap-2 pb-2.5 border-b border-slate-100">
              <BookOpen size={16} className="text-[#9D2235]" />
              <span>Caregiver Handbook Directory</span>
            </h3>
            
            <p className="font-sans text-sm text-slate-500 mb-4 leading-relaxed">
              Quickly browse and jump to pre-vetted, credible guides on cancer journey side-effects and family care.
            </p>

            {loading ? (
              <div className="flex justify-center p-6">
                <RefreshCw className="animate-spin text-[#9D2235]" size={24} />
              </div>
            ) : (
              <div className="space-y-2">
                {faqs.map((faq, fIdx) => (
                  <button
                    id={`faq_dir_${fIdx}`}
                    key={fIdx}
                    onClick={() => {
                      setActiveFaq(faq);
                      setSelectedHubOption("");
                    }}
                    className={`w-full text-left p-3 rounded-2xl text-xs transition-colors block truncate font-sans font-semibold border ${
                      activeFaq?.question === faq.question
                        ? "bg-[#9D2235] border-[#9D2235] text-white font-extrabold shadow"
                        : "bg-[#FAF8F5] border-transparent hover:bg-[#FFECE7]/30 text-slate-700"
                    }`}
                  >
                    ❓ {faq.question}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
