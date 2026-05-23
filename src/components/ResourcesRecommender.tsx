import React, { useState, useEffect } from "react";
import { UserProfile, SurveyAnswers, RecommendedResource } from "../types";
import { MOCK_RESOURCES } from "../data";
import { Film, BookOpen, Music, Sparkles, AlertCircle, RefreshCw, Compass, ArrowLeft } from "lucide-react";

interface ResourcesRecommenderProps {
  userProfile: UserProfile;
  surveyAnswers: SurveyAnswers;
  onBack: () => void;
}

export default function ResourcesRecommender({ userProfile, surveyAnswers, onBack }: ResourcesRecommenderProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [resources, setResources] = useState<RecommendedResource[]>(MOCK_RESOURCES);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [customQuery, setCustomQuery] = useState<string>("");

  const fetchRecommendations = async (queryText?: string) => {
    setLoading(true);
    setErrorNotice(null);
    try {
      const resp = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "recommendations",
          surveyAnswers,
          userProfile,
          textQuery: queryText || customQuery || "Comforting stories of courage and growth"
        })
      });

      const result = await resp.json();
      if (result && Array.isArray(result.data)) {
        setResources(result.data);
      } else if (result.error) {
        console.warn("Backend error returned, utilizing client fallback data.", result.error);
        setResources(MOCK_RESOURCES);
      }
    } catch (e: any) {
      console.error("Failed to query API proxy directly, falling back to local data.", e);
      setResources(MOCK_RESOURCES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [surveyAnswers]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchRecommendations(customQuery);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      {/* Intro Bannered Area */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#9D2235]/15 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#FFECE7]/30 rounded-full blur-2xl" />
        
        <div className="flex items-center space-x-3 mb-4">
          <button
            onClick={onBack}
            className="p-2.5 bg-[#FFECE7] hover:bg-[#FFECE7]/80 rounded-full transition-colors text-[#9D2235] cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="px-3.5 py-1 bg-[#FFECE7] text-[#9D2235] text-xs font-bold rounded-full border border-[#9D2235]/10 uppercase tracking-widest font-mono">
            Support Clinic Gateway
          </span>
        </div>

        <h2 className="font-sans font-bold text-3xl md:text-4xl text-[#2D3142] tracking-tight leading-none">
          "Why the hell is it me?"
        </h2>
        <p className="font-sans text-base text-slate-600 max-w-2xl mt-3 leading-relaxed">
          Anger, shock, and grief are deeply natural. Watching or reading stories of real survivors who wrestled with these same complex doubts provides serene, quiet comfort.
        </p>

        {/* Custom Search Filter */}
        <form onSubmit={handleSearchSubmit} className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-xl">
          <input
            id="rec_search"
            type="text"
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            placeholder="Type your current mood... e.g., 'Angry but need strength'"
            className="flex-1 px-4 py-3.5 rounded-2xl border border-[#9D2235]/15 focus:outline-none focus:ring-2 focus:ring-[#9D2235] bg-[#FAF8F5] text-slate-800 font-sans text-base"
          />
          <button
            id="rec_submit"
            type="submit"
            disabled={loading}
            className="px-6 py-3.5 bg-[#9D2235] hover:bg-[#9D2235]/90 text-white font-sans font-bold text-sm rounded-full shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            {loading ? <RefreshCw className="animate-spin" size={14} /> : <Sparkles size={14} />}
            <span>Get AI Curation</span>
          </button>
        </form>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-16 space-y-3">
          <RefreshCw className="animate-spin text-[#9D2235]" size={36} />
          <p className="font-sans text-base text-slate-500 italic animate-pulse">
            Consulting BraveBridge support archives...
          </p>
        </div>
      )}

      {/* Main Grid display of resources - strictly maximum 2 columns on desktop */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
          {resources.map((resItem, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#9D2235]/15 shadow-sm hover:shadow-md hover:border-[#9D2235]/35 transition-all p-6 md:p-8 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                    resItem.type === "Documentary" ? "bg-indigo-50 text-indigo-700 border border-indigo-100" :
                    resItem.type === "Podcast" || resItem.type === "Podcast Episode" ? "bg-violet-50 text-violet-700 border border-violet-100" :
                    "bg-[#FFECE7] text-[#9D2235] border border-[#9D2235]/10"
                  }`}>
                    {resItem.type}
                  </span>
                  <span className="text-sm font-mono text-slate-400 font-semibold">{resItem.duration}</span>
                </div>

                <div className="flex items-start gap-3">
                  {resItem.type === "Documentary" ? (
                    <Film className="text-indigo-600 shrink-0 mt-0.5" size={20} />
                  ) : resItem.type === "Movie" ? (
                    <Film className="text-[#9D2235] shrink-0 mt-0.5" size={20} />
                  ) : (
                    <BookOpen className="text-fuchsia-600 shrink-0 mt-0.5" size={20} />
                  )}
                  <h3 className="font-sans font-bold text-lg text-[#2D3142] leading-snug">
                    {resItem.title}
                  </h3>
                </div>

                <span className="text-xs font-bold text-[#E76F51] uppercase tracking-wider font-mono block">
                  Topic: {resItem.topic}
                </span>

                <p className="font-sans text-base text-slate-600 leading-relaxed italic">
                  "{resItem.summary}"
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5 mt-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-xs uppercase tracking-wider font-mono text-slate-400">Emotional Tone:</span>
                  <span className="font-bold text-[#E76F51] font-sans">{resItem.emotionalTone}</span>
                </div>
                <div className="bg-[#FAF8F5] p-3 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-sans text-slate-500 font-semibold truncate max-w-[200px]" title={resItem.citation}>
                    📌 {resItem.citation}
                  </span>
                  <span className="text-[#0C6A5A] font-bold uppercase shrink-0 bg-[#E2F0D9] px-2 py-0.5 rounded-full text-[10px]">CREdible</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
