import React, { useState } from "react";
import { motion } from "motion/react";
import { UserProfile, SurveyAnswers, BattleSurveyResponse } from "./types";
import { CANCER_BATTLES } from "./data";
import UserProfileForm from "./components/UserProfileForm";
import CancerBattlesGame from "./components/CancerBattlesGame";
import ResourcesRecommender from "./components/ResourcesRecommender";
import DivaMarketplace from "./components/DivaMarketplace";
import CrazyMotivation from "./components/CrazyMotivation";
import AnythingEverythingHub from "./components/AnythingEverythingHub";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import VoiceToneAnalyser from "./components/VoiceToneAnalyser";
import { Heart, Shield, Sparkles, LayoutDashboard, Calendar, ShoppingBag, Flame, Layers, Award, Info, Swords } from "lucide-react";

const gridContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const gridItemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

export default function App() {
  // 1. Core Profile states
  const [profileCompleted, setProfileCompleted] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "",
    bio: "",
    cancerType: "Triple Negative Breast Cancer (TNBC)",
    isAnonymous: true,
    hospital: "National Cancer Centre Singapore (NCCS)",
    doctor: "Valerie Koh",
    age: 42
  });

  // Caregiver Direct Connection hooks
  const [caregiverEmail, setCaregiverEmail] = useState<string>("");
  const [caregiverInput, setCaregiverInput] = useState<string>("");
  const [caregiverSynced, setCaregiverSynced] = useState<boolean>(false);

  // 2. Initial 5 Questions survey responses
  const [surveyAnswers, setSurveyAnswers] = useState<SurveyAnswers>({
    fightBlocker: "Fear of regular mammogram clinical discomfort",
    emotionalStage: "Initial anger, disbelief & social retreat",
    divaPriority: "Bamboo chemo cooling caps & mastectomy bras",
    motivationType: "Savage Warrior Energy Boost",
    caregiverFocus: "Appointment prep checklist guides"
  });

  // 3. Batled 10 Cancer journey questions
  const [battleAnswers, setBattleAnswers] = useState<BattleSurveyResponse[]>([]);

  // 4. Client View controller
  const [currentView, setCurrentView] = useState<
    "profile" | "landing" | "fight" | "why_me" | "diva_shop" | "motivation" | "everything_anything" | "analytics"
  >("profile");

  const [showEmpathyTips, setShowEmpathyTips] = useState<boolean>(false);

  const updateSurveyField = (fieldName: keyof SurveyAnswers, val: string) => {
    setSurveyAnswers(prev => ({
      ...prev,
      [fieldName]: val
    }));
  };

  const handleSaveBattleAnswer = (resp: BattleSurveyResponse) => {
    setBattleAnswers(prev => {
      const filtered = prev.filter(item => item.battleId !== resp.battleId);
      return [...filtered, resp];
    });
  };

  const handleResetSession = () => {
    setBattleAnswers([]);
    setProfileCompleted(false);
    setUserProfile({
      name: "",
      bio: "",
      cancerType: "Triple Negative Breast Cancer (TNBC)",
      isAnonymous: true,
      hospital: "National Cancer Centre Singapore (NCCS)",
      doctor: "Valerie Koh",
      age: 42
    });
    setCurrentView("profile");
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] selection:bg-[#FFECE7] selection:text-[#9D2235]">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#9D2235]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between relative bg-gradient-to-r from-transparent via-rose-50/15 to-transparent border-b-2 border-rose-200/40 shadow-xs rounded-b-xl transition-all hover:bg-rose-50/5">
          
          {/* Brand Logo with BCF Pink Ribbon */}
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-rose-500/20">
              <span className="font-serif font-black text-xl italic select-none">B</span>
            </div>
            <div>
              <span className="text-xl font-sans font-black tracking-tight text-slate-800">
                Brave<span className="text-rose-500">Bridge</span>
              </span>
              <span className="block text-[10px] text-rose-500 font-bold font-mono uppercase tracking-widest mt-0.5">
                Lets deal with this together!
              </span>
            </div>
          </div>

          {/* User profile avatar / status ticker */}
          {profileCompleted && (
            <div className="flex items-center space-x-3">
              <div className="hidden md:block text-right">
                <span className="block text-xs font-sans font-extrabold text-slate-700">
                  {userProfile.isAnonymous ? "Anonymous Warrior" : userProfile.name}
                </span>
                <span className="text-[10px] text-rose-500 font-mono font-bold block">
                  🛡️ {battleAnswers.length}/10 Battles Conquered
                </span>
              </div>

              {/* View Analytics shortcut */}
              <button
                id="header_analytics_btn"
                onClick={() => setCurrentView("analytics")}
                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 border border-rose-150 rounded-xl font-sans text-xs font-bold text-rose-600 cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <LayoutDashboard size={14} className="shrink-0" />
                <span>BCF Analytics Dashboard</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 1: PROFILE SETUP */}
        {!profileCompleted && currentView === "profile" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-center space-y-2 mb-8 flex flex-col items-center justify-center p-6 bg-white/45 rounded-3xl border border-rose-100/60 shadow-xs"
            >
              <span className="px-3 py-1 bg-rose-100 text-rose-600 text-xs font-semibold rounded-full border border-rose-200 uppercase tracking-widest font-mono">
                BCF Singapore Hackathon Project
              </span>
              <h1 className="font-sans font-black text-4xl text-[#E05C71] tracking-tight leading-none mt-2 animate-fade-in-up">
                You Got This! We Are In This Together!
              </h1>
              <div className="font-sans text-sm text-[#4E3E3D] max-w-lg mx-auto font-bold uppercase tracking-wider bg-[#FFECE8] text-[#E05C71] px-4 py-1.5 rounded-full mt-2.5 shadow-xs border border-[#E05C71]/10">
                Choose your battle. Earn strength, find direction. 🛡️✨
              </div>
              <p
                id="empathy_tips_toggle_p"
                onClick={() => setShowEmpathyTips(!showEmpathyTips)}
                className="font-sans text-base text-slate-600 max-w-xl mx-auto leading-relaxed mt-4 cursor-pointer transition-all hover:text-[#E05C71] hover:scale-[1.01] bg-rose-50/50 hover:bg-rose-50/80 p-5 rounded-3xl border-2 border-dashed border-[#E05C71]/30 text-center select-none shadow-sm flex flex-col items-center justify-center gap-2 group animate-fade-in"
                title="Click to reveal contextual outpatient empathy resources"
                role="button"
                aria-expanded={showEmpathyTips}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setShowEmpathyTips(!showEmpathyTips);
                  }
                }}
              >
                <span>
                  Welcome to <strong className="font-bold text-[#E05C71] group-hover:underline">BraveBridge</strong>, your companion in this journey!
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#E05C71] font-black group-hover:scale-105 transition-transform flex items-center gap-1 mt-1 bg-white px-3 py-1 rounded-full border border-[#E05C71]/15 shadow-xs">
                  {showEmpathyTips ? "▲ Click to hide outpatient help info" : "▼ Click to reveal contextual empathy & BCF tips!"}
                </span>
              </p>

              {showEmpathyTips && (
                <div
                  id="empathy_tips_card"
                  className="bg-white p-6 md:p-8 rounded-3xl border border-[#E05C71]/25 shadow-md space-y-5 animate-fade-in-up md:max-w-2xl mx-auto text-left mt-4"
                >
                  <div className="flex items-center gap-2.5 border-b border-rose-100 pb-3">
                    <div className="p-2 bg-[#FFECE8] text-[#E05C71] rounded-full">
                      <Heart size={18} fill="currentColor" />
                    </div>
                    <div>
                      <h3 className="font-sans font-black text-base text-[#4E3E3D]">
                        BraveBridge Empathy Companion Guide 🌸
                      </h3>
                      <p className="text-[10px] text-rose-500 font-mono font-bold uppercase tracking-wider">
                        Out-of-Clinic Healing Compass
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-xs leading-relaxed text-[#4E3E3D]">
                    <div className="p-3.5 bg-[#FFECE8]/25 border-l-4 border-[#E05C71] rounded-r-2xl shadow-xs">
                      <h4 className="font-sans font-extrabold text-slate-800 flex items-center gap-1.5 text-sm">
                        <Shield size={14} className="text-[#E05C71]" />
                        <span>Empathy Focus: Honor Your Pace & Path</span>
                      </h4>
                      <p className="text-slate-650 mt-1 leading-relaxed">
                        Transitioning from clinical control to outpatient lifestyle changes is a major journey. Give yourself full permission to have down days, move slowly, rest without guilt, and cherish simple moments. Self-kindness is active bravery!
                      </p>
                    </div>

                    <div className="p-3.5 bg-[#E4F5E8]/60 border-l-4 border-[#66B272] rounded-r-2xl shadow-xs">
                      <h4 className="font-sans font-extrabold text-slate-800 flex items-center gap-1.5 text-sm">
                        <Sparkles size={14} className="text-[#66B272]" />
                        <span>Comfort Sanctuary: Tender-Loving Care</span>
                      </h4>
                      <p className="text-slate-650 mt-1 leading-relaxed">
                        Prepare warm comfort tools: use delicate lavender extracts to nurture dry skin, wear ultra-soft bamboo hats to soothe high scalp sensitivity during chemo shedding, and source feather-light mastectomy intimates direct from supporting grants.
                      </p>
                    </div>

                    <div className="p-3.5 bg-[#FFD393]/20 border-l-4 border-[#FFA07A] rounded-r-2xl shadow-xs">
                      <h4 className="font-sans font-extrabold text-slate-800 flex items-center gap-1.5 text-sm">
                        <Info size={14} className="text-[#FFA07A]" />
                        <span>Brave Sisters & BCF Support Networks</span>
                      </h4>
                      <p className="text-slate-650 mt-1 leading-relaxed">
                        You are never traveling alone. Reach out directly to Breast Cancer Foundation Singapore (+65 6352 6560) to unlock specialized wig sharing loans, prosthetic apparel sponsorships, customized group therapy, and companion matching programs.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#FAF8F5] p-3 rounded-2xl border border-slate-100/90 text-[10px] font-mono text-slate-500 font-bold leading-normal flex items-center justify-between">
                    <span>✨ In community with Singapore BCF — Warm Companion</span>
                    <button
                      id="close_empathy_tips_btn"
                      onClick={() => setShowEmpathyTips(false)}
                      className="text-[#E05C71] font-black underline hover:no-underline cursor-pointer uppercase tracking-wider"
                    >
                      Close Guide
                    </button>
                  </div>
                </div>
              )}
            </motion.div>

            <UserProfileForm
              profile={userProfile}
              onUpdate={(updatedProfile) => {
                setUserProfile(updatedProfile);
                if (updatedProfile.caregiverEmail) {
                  setCaregiverEmail(updatedProfile.caregiverEmail);
                  setCaregiverInput(updatedProfile.caregiverEmail);
                  setCaregiverSynced(true);
                }
              }}
              onContinue={() => {
                setProfileCompleted(true);
                setCurrentView("landing");
              }}
            />
          </div>
        )}

        {/* VIEW 2: 5-CHOICE LANDING HUB */}
        {profileCompleted && currentView === "landing" && (
          <div className="space-y-8 animate-fade-in">
            {/* Dynamic Intro Welcome banner with subtle slide-in animation */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="bg-gradient-to-br from-[#FFECE8] via-[#FFECE8] to-[#FFD393]/40 rounded-3xl p-6 md:p-8 border-2 border-[#E05C71]/25 shadow-md relative overflow-hidden transition-all hover:border-[#E05C71]/40 hover:shadow-lg"
            >
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFD393]/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-3">
                <span className="px-3.5 py-1.5 bg-white text-[#E05C71] text-xs font-black rounded-full uppercase tracking-wider font-mono shadow-xs border border-rose-100 inline-block animate-pulse">
                  🌸 BraveBridge Shelter
                </span>
                
                <h2 className="font-sans font-black text-3.5xl text-[#4E3E3D] tracking-tight leading-none">
                  You got this, {userProfile.isAnonymous ? "amazing warrior" : userProfile.name}! We're in this together! 💕🌸
                </h2>

                <div className="p-4 bg-white/70 backdrop-blur-xs rounded-2xl border border-[#E05C71]/15 max-w-2xl mt-4">
                  <p className="font-sans text-base font-black text-[#E05C71] flex items-center gap-1.5">
                    <span>Choose your battle. Earn strength, find direction. 🌈🛡️</span>
                  </p>
                  <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
                    This is your warm, cozy bubble where you control the pace. Pick an activity card below to power up your vibe, explore lovely styles, get expert-backed checklists, and let's conquer today with a smile! ☀️
                  </p>
                </div>
              </div>

              {/* Progress box */}
              <div className="mt-6 flex flex-col md:flex-row md:items-center gap-4 bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-white/50 justify-between relative z-10">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#E05C71] block">My Triumphs & Hope Indices</span>
                  <p className="font-sans text-xs text-slate-700 font-bold">
                    {battleAnswers.length > 0 ? `🌈 You have conquered ${battleAnswers.length} challenges! Your feedback helps BCF design superior outpatient care.` : "Ready to share your insights? Answer the 10 mini-challenges below to unlock hope shields!"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    id="land_play_btn"
                    onClick={() => setCurrentView("fight")}
                    className="px-5 py-2.5 bg-[#E05C71] hover:bg-[#E05C71]/90 text-white font-sans font-bold text-xs rounded-full shadow-md hover:shadow-lg transition-transform active:scale-95 cursor-pointer uppercase tracking-wider"
                  >
                    Start Game! 🎮
                  </button>
                  <button
                    id="land_eval_btn"
                    onClick={() => setCurrentView("analytics")}
                    className="px-5 py-2.5 bg-[#4E3E3D] hover:bg-[#4E3E3D]/90 text-white font-sans font-bold text-xs rounded-full cursor-pointer uppercase tracking-wider"
                  >
                    Check Results! 📊
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Caregiver Love-Sync Hub */}
            <div className="bg-gradient-to-br from-[#E4F5E8] to-white p-6 rounded-3xl border border-[#66B272]/20 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:shadow-md">
              <div className="space-y-2">
                <span className="px-3.5 py-1 bg-white text-[#66B272] text-[10px] font-black rounded-full uppercase tracking-wider font-mono shadow-sm border border-[#66B272]/10 inline-block">
                  Caregiver Direct Support Sync 🌸
                </span>
                <h3 className="font-sans font-black text-[#4E3E3D] text-lg leading-tight">
                  Share Your Wellness & Distress Roadmap with Your Caregiver! Link them now!
                </h3>
                <p className="font-sans text-xs text-slate-600 max-w-2xl leading-relaxed">
                  We are in this together! Enter your caregiver's email below, and BraveBridge will keep them in the loop with your physical victories, helpful checklists, and styles so you have smooth, perfect support at home.
                </p>
              </div>

              <div className="w-full md:w-auto shrink-0">
                {caregiverSynced ? (
                  <div className="bg-white/90 p-4 rounded-2xl border border-[#66B272]/30 text-center flex flex-col items-center shadow-xs">
                    <span className="text-[#66B272] text-xs font-bold flex items-center gap-1">✓ Connection Active! 💌</span>
                    <p className="font-sans text-xs text-slate-700 font-semibold mt-1">
                      Caregiver: <span className="text-[#E05C71] font-bold">{caregiverEmail}</span>
                    </p>
                    <button
                      onClick={() => {
                        setCaregiverSynced(false);
                        setCaregiverEmail("");
                        setCaregiverInput("");
                      }}
                      className="text-[10px] text-slate-400 underline mt-2 hover:text-[#E05C71] cursor-pointer"
                    >
                      Disconnect or Change Email
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (caregiverInput.trim()) {
                        setCaregiverEmail(caregiverInput.trim());
                        setCaregiverSynced(true);
                      }
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      type="email"
                      required
                      placeholder="Enter caregiver's email ID..."
                      value={caregiverInput}
                      onChange={(e) => setCaregiverInput(e.target.value)}
                      className="px-4 py-2.5 rounded-full border border-slate-250 focus:outline-[#66B272] font-sans text-xs bg-[#FDFBF8] text-[#4E3E3D] w-full sm:w-64"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#66B272] hover:bg-[#66B272]/90 text-white font-sans font-bold text-xs rounded-full shadow-sm cursor-pointer whitespace-nowrap transition-transform active:scale-95 uppercase tracking-wide"
                    >
                      Connect Sync 💌
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Live Distress Therapy Oasis: Speak Your Heart Out */}
            <VoiceToneAnalyser userProfile={userProfile} />
            
            {/* The 5 Symbolic Choice Cards Grid */}
            <motion.div
              variants={gridContainerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              
              {/* Option 1.1: I Want to fight off this */}
              <motion.div
                variants={gridItemVariants}
                id="card_fight"
                className="bg-white rounded-2xl border border-rose-100 shadow-md hover:shadow-xl hover:border-[#E05C71]/50 transition-all p-6 flex flex-col justify-between cursor-pointer group"
                onClick={() => setCurrentView("fight")}
              >
                <div>
                  <div className="w-12 h-12 bg-[#FFECE8] rounded-xl flex items-center justify-center text-[#E05C71] group-hover:scale-110 transition-transform mb-4 shadow-sm">
                    <Swords size={20} />
                  </div>
                  <h3 className="font-sans font-black text-[#E05C71] text-lg uppercase tracking-wider font-mono">
                    1.1 We Got This! Let's Conquer! ⚔️
                  </h3>
                  <h4 className="font-sans font-black text-slate-800 text-xl leading-tight mt-1 mb-2">
                    Fight the 10 Journey Battles
                  </h4>
                  <p className="font-sans text-slate-600 text-xs leading-relaxed">
                    Overcome physical hurdles and symptom tracking together! Answer cheerful prompts, gain beautiful Hope Badges, and design custom outpatient roadmaps.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-6 md:mt-12">
                  <span className="text-[10px] font-mono text-[#E05C71] font-bold uppercase tracking-widest">Always with You</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">Happy Survey Game</span>
                </div>
              </motion.div>

              {/* Option 1.2: Why the hell its me */}
              <motion.div
                variants={gridItemVariants}
                id="card_why_me"
                className="bg-white rounded-2xl border border-rose-100 shadow-md hover:shadow-xl hover:border-[#E05C71]/50 transition-all p-6 flex flex-col justify-between cursor-pointer group"
                onClick={() => setCurrentView("why_me")}
              >
                <div>
                  <div className="w-12 h-12 bg-fuchsia-100 rounded-xl flex items-center justify-center text-fuchsia-600 group-hover:scale-110 transition-transform mb-4 shadow-sm">
                    <Heart size={20} />
                  </div>
                  <h3 className="font-sans font-black text-fuchsia-600 text-lg uppercase tracking-wider font-mono">
                    1.2 We're In This Together! 💕
                  </h3>
                  <h4 className="font-sans font-black text-slate-800 text-xl leading-tight mt-1 mb-2">
                    Joyful Hope Media Curations
                  </h4>
                  <p className="font-sans text-slate-600 text-xs leading-relaxed">
                    Soothe any temporary blues! Access cheerful and life-affirming movie, book, and podcast recommendations recommended by survivors who navigated your exact path with a smile.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-6 md:mt-12">
                  <span className="text-[10px] font-mono text-fuchsia-500 font-bold uppercase tracking-widest">Cozy Vibe Dial</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">Lovely Recs</span>
                </div>
              </motion.div>

              {/* Option 1.3: I want to shop like a diva */}
              <motion.div
                variants={gridItemVariants}
                id="card_diva"
                className="bg-white rounded-2xl border border-rose-100 shadow-md hover:shadow-xl hover:border-[#E05C71]/50 transition-all p-6 flex flex-col justify-between cursor-pointer group"
                onClick={() => setCurrentView("diva_shop")}
              >
                <div>
                  <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center text-[#E05C71] group-hover:scale-110 transition-transform mb-4 shadow-sm">
                    <ShoppingBag size={20} className="text-[#FFD393]" />
                  </div>
                  <h3 className="font-sans font-black text-[#FFA07A] text-lg uppercase tracking-wider font-mono">
                    1.3 Let's Shop Like A Diva! 👑✨
                  </h3>
                  <h4 className="font-sans font-black text-slate-800 text-xl leading-tight mt-1 mb-2">
                    Fighter Souls Curated Care & Style
                  </h4>
                  <p className="font-sans text-slate-600 text-xs leading-relaxed">
                    Designed in harmony with heroic fighter souls! Discover gorgeous headwraps, organic skin mists, and custom comfort support wear. Claim styling subsidies direct from BCF Singapore!
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-6 md:mt-12">
                  <span className="text-[10px] font-mono text-[#FFA07A] font-bold uppercase tracking-widest">Reclaim Your Style</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">Happy subsidies</span>
                </div>
              </motion.div>

              {/* Option 1.4: I want some crazy motivation */}
              <motion.div
                variants={gridItemVariants}
                id="card_motivation"
                className="bg-white rounded-2xl border border-rose-100 shadow-md hover:shadow-xl hover:border-[#E05C71]/50 transition-all p-6 flex flex-col justify-between cursor-pointer group"
                onClick={() => setCurrentView("motivation")}
              >
                <div>
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform mb-4 shadow-sm">
                    <Flame size={20} className="text-pink-500" />
                  </div>
                  <h3 className="font-sans font-black text-pink-500 text-lg uppercase tracking-wider font-mono">
                    1.4 Ultimate Energy Sparks! 🚀🔥
                  </h3>
                  <h4 className="font-sans font-black text-slate-800 text-xl leading-tight mt-1 mb-2">
                    High-Voltage Vibe Mottos
                  </h4>
                  <p className="font-sans text-slate-600 text-xs leading-relaxed">
                    Gain rapid confidence boosts! Generate high-voltage affirmations and upbeat survivor soundtracks designed to trigger absolute power and resilience.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-6 md:mt-12">
                  <span className="text-[10px] font-mono text-pink-500 font-bold uppercase tracking-widest">Power Dial</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">Spirit Ignite</span>
                </div>
              </motion.div>

              {/* Option 1.5: Everything and Anything */}
              <motion.div
                variants={gridItemVariants}
                id="card_anything"
                className="bg-white rounded-2xl border border-rose-100 shadow-md hover:shadow-xl hover:border-[#E05C71]/50 transition-all p-6 flex flex-col justify-between cursor-pointer group"
                onClick={() => setCurrentView("everything_anything")}
              >
                <div>
                  <div className="w-12 h-12 bg-[#E4F5E8] rounded-xl flex items-center justify-center text-[#66B272] group-hover:scale-110 transition-transform mb-4 shadow-sm">
                    <Layers size={20} className="text-[#66B272]" />
                  </div>
                  <h3 className="font-sans font-black text-[#66B272] text-lg uppercase tracking-wider font-mono">
                    1.5 Everything We Need! 📚🌸
                  </h3>
                  <h4 className="font-sans font-black text-slate-800 text-xl leading-tight mt-1 mb-2">
                    Home Companion Companion
                  </h4>
                  <p className="font-sans text-slate-600 text-xs leading-relaxed">
                    Easy answers about schedules, family chats, specific nutritious insights, and caregiver self-care tips. Credible outpatient guidelines built with deep tenderness.
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-6 md:mt-12">
                  <span className="text-[10px] font-mono text-[#66B272] font-bold uppercase tracking-widest">Full Guidance</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 rounded">Cheerful Guides</span>
                </div>
              </motion.div>

              {/* Direct Path to Analytics Dashboard */}
              <motion.div
                variants={gridItemVariants}
                id="card_analytics"
                className="bg-gradient-to-br from-[#E05C71] to-[#FFA07A] text-white rounded-2xl p-6 flex flex-col justify-between cursor-pointer relative overflow-hidden shadow-md hover:shadow-xl transition-all group"
                onClick={() => setCurrentView("analytics")}
              >
                <div>
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform mb-4 shadow-sm">
                    <LayoutDashboard size={20} />
                  </div>
                  <h3 className="font-sans font-black text-[#FFECE8] text-lg uppercase tracking-wider font-mono">
                    Outcome Summary Portal
                  </h3>
                  <h4 className="font-sans font-black text-white text-xl leading-tight mt-1 mb-2">
                    Comfort & Empathy Dashboard
                  </h4>
                  <p className="font-sans text-[#FFECE8]/90 text-xs leading-relaxed">
                    View active breast cancer support benchmarks, generate real-time roadmaps, and instantly sync distress insights with BCF and your linked caregiver!
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-white/20 mt-6 md:mt-12">
                  <span className="text-[10px] font-mono text-[#FFECE8] font-bold uppercase tracking-widest font-extrabold">Uplifting Outcomes</span>
                  <span className="text-[10px] font-mono text-[#FAF8F5] bg-white/20 px-2 py-0.5 rounded">Joy Tickers</span>
                </div>
              </motion.div>

            </motion.div>
          </div>
        )}

        {/* VIEW 3: CANCER BATTLES (1.1) */}
        {profileCompleted && currentView === "fight" && (
          <CancerBattlesGame
            answers={battleAnswers}
            onSaveAnswer={handleSaveBattleAnswer}
            onFinish={() => setCurrentView("analytics")}
            onBack={() => setCurrentView("landing")}
          />
        )}

        {/* VIEW 4: MEDIA RECOMMANDER (1.2) */}
        {profileCompleted && currentView === "why_me" && (
          <ResourcesRecommender
            userProfile={userProfile}
            surveyAnswers={surveyAnswers}
            onBack={() => setCurrentView("landing")}
          />
        )}

        {/* VIEW 5: DIVA MARKETPLACE (1.3) */}
        {profileCompleted && currentView === "diva_shop" && (
          <DivaMarketplace
            userProfile={userProfile}
            surveyAnswers={surveyAnswers}
            onBack={() => setCurrentView("landing")}
          />
        )}

        {/* VIEW 6: CRAZY MOTIVATION (1.4) */}
        {profileCompleted && currentView === "motivation" && (
          <CrazyMotivation
            userProfile={userProfile}
            surveyAnswers={surveyAnswers}
            onBack={() => setCurrentView("landing")}
          />
        )}

        {/* VIEW 7: EVERYTHING & ANYTHING HUB (1.5) */}
        {profileCompleted && currentView === "everything_anything" && (
          <AnythingEverythingHub
            userProfile={userProfile}
            surveyAnswers={surveyAnswers}
            onUpdateSurvey={updateSurveyField}
            onBack={() => setCurrentView("landing")}
          />
        )}

        {/* VIEW 8: ANALYTICS DASHBOARD */}
        {profileCompleted && currentView === "analytics" && (
          <AnalyticsDashboard
            userProfile={userProfile}
            surveyAnswers={surveyAnswers}
            battleResponses={battleAnswers}
            onReset={handleResetSession}
            caregiverEmail={caregiverEmail}
          />
        )}

      </main>

      {/* Footer Info Statement */}
      <footer className="mt-16 bg-white/40 border-t border-rose-100/60 py-6 text-center select-none">
        <div className="max-w-7xl mx-auto px-4 text-[11px] font-mono text-slate-400 space-y-1">
          <p>BraveBridge — Lets deal with this together!</p>
          <p>Proposed for BCF Singapore Outpatient Healthcare Gaps. Grounded & Empathetic UI Development.</p>
        </div>
      </footer>

    </div>
  );
}
