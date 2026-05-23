import React, { useState, useEffect } from "react";
import { UserProfile, SurveyAnswers, MotivationPayload } from "../types";
import { Sparkles, Play, RefreshCw, Volume2, Flame, Heart, Zap, ArrowLeft } from "lucide-react";

interface CrazyMotivationProps {
  userProfile: UserProfile;
  surveyAnswers: SurveyAnswers;
  onBack: () => void;
}

export default function CrazyMotivation({ userProfile, surveyAnswers, onBack }: CrazyMotivationProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [motivationLevel, setMotivationLevel] = useState<string>("Savage Warrior");
  const [showAura, setShowAura] = useState<boolean>(false);
  const [activeSongPlaying, setActiveSongPlaying] = useState<string | null>(null);

  const [payload, setPayload] = useState<MotivationPayload>({
    mantra: "I am not defined by the temporary battles; I am defined by the infinite warmth with which I hold my shield. I smile, look forward, and win today!",
    affirmations: [
      "Every cell in my body is backed by the absolute love and steady care of my amazing supporters.",
      "Losing hair is just making elegant room for my gorgeous face to catch the gorgeous sunlight.",
      "It is perfectly fine to have down days, but today we rise with high hope and an unstoppable spirit!",
      "Breast Cancer Foundation Singapore stands with me; BCF is a phone call away and my heart is completely connected."
    ],
    songSuggestions: [
      { track: "Roar - Katy Perry", vibe: "Fighter Vibe" },
      { track: "Fight Song - Rachel Platten", vibe: "Healing Anthem" },
      { track: "Stronger - Kelly Clarkson", vibe: "High Tempo Resilience" }
    ]
  });

  const fetchCrazyMotivation = async (level: string = motivationLevel) => {
    setLoading(true);
    try {
      const resp = await fetch("/api/gemini/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "motivation",
          surveyAnswers: { ...surveyAnswers, motivationType: level },
          userProfile
        })
      });

      const result = await resp.json();
      if (result && result.data && result.data.mantra) {
        setPayload(result.data);
      }
    } catch (e) {
      console.warn("Gemini API motivation error, utilizing energetic default values.", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrazyMotivation();
  }, [surveyAnswers]);

  const handleLevelChange = (newLevel: string) => {
    setMotivationLevel(newLevel);
    fetchCrazyMotivation(newLevel);
  };

  const handleSongPlay = (track: string) => {
    setActiveSongPlaying(track);
    setTimeout(() => {
      setActiveSongPlaying(null);
    }, 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto text-[#4E3E3D]">
      
      {/* Intro Bannered Aura - warm ivory themed gradient */}
      <div className="bg-gradient-to-br from-[#E05C71] to-[#FFA07A] rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -z-10" />
        
        <div className="flex items-center space-x-3 mb-4">
          <button
            onClick={onBack}
            className="p-2.5 bg-white/20 hover:bg-white/35 rounded-full transition-colors text-white cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="px-3.5 py-1 bg-white/25 text-white text-[10px] font-black rounded-full border border-white/20 uppercase tracking-widest font-mono">
            ★ HIGH POWER SPARK ENERGY ★
          </span>
        </div>

        <h2 className="font-sans font-black text-3.5xl text-white tracking-tight leading-none flex items-center gap-2">
          <Flame className="text-yellow-300 animate-pulse shrink-0" size={28} />
          <span>Vibrant Home Spirit Sparks! ✨</span>
        </h2>
        <p className="font-sans text-sm md:text-base text-[#FFECE8] max-w-2xl mt-3 leading-relaxed font-semibold">
          Need a burst of glorious raw courage? You are a vibrant warrior fighting for your beautiful tomorrow! Pick your favorite spirit dial, pop your favorite song suggestions, and let's smile through today!
        </p>

        {/* Motivation Dial level */}
        <div className="mt-6">
          <span className="text-xs uppercase tracking-wider font-mono text-[#FFECE8] font-bold block mb-2.5">Select Your Fighter Dial:</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {["Quiet Zen", "Sisterly Hug", "Warrior Spirit", "Savage Warrior"].map((lvl) => (
              <button
                id={`mot_lvl_${lvl.replace(/\s+/g, '_')}`}
                key={lvl}
                onClick={() => handleLevelChange(lvl)}
                className={`px-4 py-2.5 rounded-full text-xs font-sans font-black tracking-tight transition-all border text-center cursor-pointer ${
                  motivationLevel === lvl
                    ? "bg-white text-[#E05C71] border-white shadow-md scale-105"
                    : "bg-black/20 text-[#FFECE8] border-white/10 hover:bg-black/30"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-3">
          <RefreshCw className="animate-spin text-[#E05C71]" size={36} />
          <p className="font-sans text-base text-slate-500 italic animate-pulse">Forging custom combat mantras tailored to your brave energy...</p>
        </div>
      ) : (
        /* Strictly Maximum 2 Columns on Desktop Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">

          {/* Column 1: Active Combat Motto & Specific affirmations */}
          <div className="space-y-6">
            
            {/* Massive Mantra Card with Aura Trigger */}
            <div className="bg-white rounded-3xl border border-[#E05C71]/15 shadow-sm p-6 md:p-8 relative overflow-hidden flex flex-col justify-between h-full">
              <div>
                <span className="text-xs uppercase tracking-widest font-mono text-[#E05C71] font-black flex items-center gap-1.5 mb-3.5">
                  <Zap size={15} className="text-[#E05C71]" />
                  <span>Your Energy Mantra</span>
                </span>

                <blockquote className="font-sans font-black text-xl md:text-2xl text-[#4E3E3D] tracking-tight leading-relaxed italic bg-[#FFECE8]/40 border-l-4 border-[#E05C71] pl-4 py-2.5 mb-6 rounded-r-2xl">
                  "{payload.mantra}"
                </blockquote>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  id="aura_toggle"
                  onClick={() => setShowAura(!showAura)}
                  className="px-5 py-3 bg-[#E05C71] hover:bg-[#E05C71]/90 text-white font-sans font-black text-xs rounded-full shadow-md transition-all active:scale-95 cursor-pointer uppercase tracking-wider"
                >
                  Awaken Visual Aura! 🌟
                </button>
                <button
                  id="renew_mantra"
                  onClick={() => fetchCrazyMotivation()}
                  className="p-3 bg-[#FFECE8] hover:bg-[#FFECE8]/80 text-[#E05C71] rounded-full transition-colors cursor-pointer"
                  title="Renew Mantra"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Weekly Resistance Affirmations & Fighting Playlist */}
          <div className="space-y-6">
            {/* Playlist box */}
            <div className="bg-white rounded-3xl p-6 border border-[#E05C71]/15 shadow-sm relative overflow-hidden">
              <h3 className="font-sans font-black text-lg text-[#4E3E3D] mb-3 flex items-center gap-2">
                <Volume2 className="text-[#FFA07A]" size={18} />
                <span>The Outpatient Spirit Anthems! 🎵</span>
              </h3>
              
              <p className="font-sans text-xs text-slate-600 mb-4 leading-relaxed">
                Plug in your headphones and step outside. Let these beautiful survivor suggestions stream pure vibrant power!
              </p>

              {activeSongPlaying && (
                <div className="mb-4 p-3 bg-[#E4F5E8] border border-[#66B272]/35 text-[#66B272] text-xs font-bold rounded-2xl flex items-center gap-2 animate-pulse">
                  <span className="inline-block w-2.5 h-2.5 bg-[#66B272] rounded-full"></span>
                  <span>Streaming pure hope: {activeSongPlaying}! Let's smile! ✨</span>
                </div>
              )}

              <div className="space-y-2.5">
                {payload.songSuggestions.map((song, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 bg-[#FDFBF8] border border-slate-100 rounded-2xl flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <h4 className="font-sans font-bold text-xs text-[#4E3E3D] truncate">
                        {song.track}
                      </h4>
                      <span className="text-[10px] text-[#FFA07A] font-bold font-mono uppercase block mt-0.5">
                        {song.vibe}
                      </span>
                    </div>

                    <button
                      id={`song_play_${sIdx}`}
                      onClick={() => handleSongPlay(song.track)}
                      className="p-2.5 bg-[#FFECE8] hover:bg-[#FFECE8]/80 rounded-full text-[#E05C71] transition-colors cursor-pointer shrink-0"
                    >
                      <Play size={10} fill="currentColor" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Affirmations */}
            <div className="bg-white rounded-3xl border border-[#E05C71]/15 shadow-sm p-6">
              <h3 className="font-sans font-black text-lg text-[#4E3E3D] mb-3 flex items-center gap-2">
                <Heart size={18} className="text-[#E05C71]" />
                <span>Daily Hope Affirmations 🌸</span>
              </h3>

              <div className="space-y-3">
                {payload.affirmations.slice(0, 3).map((aff, i) => (
                  <div
                    key={i}
                    className="p-3 bg-[#FDFBF8] border border-slate-100 rounded-2xl flex items-start gap-2.5"
                  >
                    <span className="text-[#E05C71] font-sans font-black text-xs mt-0.5">0{i + 1}</span>
                    <p className="font-sans text-xs text-slate-700 leading-normal font-semibold">
                      {aff}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Fullscreen Aura HUD Modal overlay */}
      {showAura && (
        <div className="fixed inset-0 bg-gradient-to-tr from-[#E05C71] via-[#FFA07A] to-[#FFD393] text-[#4E3E3D] z-50 flex flex-col justify-between p-8 md:p-12 animate-fade-in">
          <div className="flex items-center justify-between pb-4 border-b border-[#4E3E3D]/10">
            <h3 className="font-sans font-black text-[#4E3E3D] text-base uppercase tracking-wider font-mono flex items-center gap-2">
              <Flame className="text-white animate-bounce" size={20} />
              <span>BraveBridge Solar Shield HUD 🌟</span>
            </h3>
            <button
              id="aura_close"
              onClick={() => setShowAura(false)}
              className="px-5 py-2.5 bg-white/40 hover:bg-white/60 border border-white/20 rounded-full transition-all cursor-pointer font-sans text-xs uppercase font-black"
            >
              Exit Quiet Mode
            </button>
          </div>

          <div className="max-w-4xl mx-auto my-auto text-center space-y-6">
            <span className="text-xl text-[#E05C71] font-mono tracking-widest uppercase font-black animate-pulse block">
              Active Healing Motto for {userProfile.name || "Warrior"} ✨
            </span>

            <h1 className="font-sans font-black text-4xl md:text-6xl text-[#4E3E3D] leading-tight tracking-tight drop-shadow-sm animate-fade-in-up py-4">
              "{payload.mantra}"
            </h1>

            <p className="font-sans text-base md:text-lg text-[#4E3E3D]/80 max-w-2xl mx-auto leading-relaxed">
              Dr. {userProfile.doctor || "Oncologist"} is planning inside the clinic. But out here, you hold the infinite warmth of life. Stand strong, warrior.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-4 border-t border-[#4E3E3D]/10 text-[#4E3E3D]/60 text-xs font-mono">
            <span>Hospital: {userProfile.hospital || "General Hospital"}</span>
            <span className="mt-1 md:mt-0">BCF Singapore Empathy Support Grid</span>
          </div>
        </div>
      )}
    </div>
  );
}
