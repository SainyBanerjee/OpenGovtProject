import React, { useState } from "react";
import { CANCER_BATTLES, BattleInfo } from "../data";
import { BattleSurveyResponse } from "../types";
import { Shield, Award, Swords, ChevronRight, Sparkles, CheckCircle, Heart, Info, ArrowLeft } from "lucide-react";

interface CancerBattlesGameProps {
  answers: BattleSurveyResponse[];
  onSaveAnswer: (response: BattleSurveyResponse) => void;
  onFinish: () => void;
  onBack: () => void;
}

export default function CancerBattlesGame({ answers, onSaveAnswer, onFinish, onBack }: CancerBattlesGameProps) {
  const [currentBattleIndex, setCurrentBattleIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [battleWon, setBattleWon] = useState<boolean>(false);

  const battle: BattleInfo = CANCER_BATTLES[currentBattleIndex];
  const totalBattles = CANCER_BATTLES.length;

  // Let's check if there is an existing stored answer for the current battle
  const existingAnswer = answers.find(a => a.battleId === battle.id);

  const handleOptionSelect = (opt: string) => {
    if (battleWon || existingAnswer) return;
    setSelectedOption(opt);
  };

  const handleConquer = () => {
    if (!selectedOption) return;
    
    // Save to the parent action ledger
    onSaveAnswer({
      battleId: battle.id,
      battleName: battle.title,
      choice: selectedOption
    });

    setBattleWon(true);
  };

  const handleNext = () => {
    setSelectedOption("");
    setBattleWon(false);
    
    if (currentBattleIndex < totalBattles - 1) {
      setCurrentBattleIndex(prev => prev + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto text-[#4E3E3D]">
      {/* Header Panel */}
      <div className="bg-white border border-[#E05C71]/15 text-[#4E3E3D] rounded-3xl p-6 relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFECE8]/45 rounded-full blur-3xl -z-10 animate-pulse" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <button
              onClick={onBack}
              className="p-2.5 bg-[#FFECE8] hover:bg-[#FFECE8]/85 rounded-full transition-colors text-[#E05C71] cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <span className="px-3.5 py-1 bg-[#FFECE8] text-[#E05C71] text-xs font-black rounded-full border border-[#E05C71]/10 uppercase tracking-widest font-mono">
                Level {currentBattleIndex + 1} of 10 ✨ Beautiful Journey
              </span>
              <h2 className="font-sans font-black text-2.5xl mt-1 text-[#4E3E3D] tracking-tight flex items-center gap-2">
                <Swords className="text-[#E05C71] shrink-0 animate-bounce" size={24} />
                <span>The 10 Journeys of Healing & Hope! 🌈</span>
              </h2>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-[#FDFBF8] border border-slate-100 rounded-2xl px-4 py-2 text-center min-w-[100px] shadow-xs">
              <div className="text-[10px] text-slate-400 uppercase font-mono tracking-widest font-bold">Hope Score ☀️</div>
              <div className="text-xl font-sans font-black text-[#E05C71]">
                {answers.length * 150} pts
              </div>
            </div>
            <div className="bg-[#FDFBF8] border border-slate-100 rounded-2xl px-4 py-2 text-center min-w-[100px] shadow-xs">
              <div className="text-[10px] text-slate-400 uppercase font-mono tracking-widest font-bold">Hope Shields 🛡️</div>
              <div className="text-xl font-sans font-black text-[#FFA07A] flex items-center justify-center gap-1">
                <Shield size={18} className="text-[#FFD393] shrink-0" />
                <span>{answers.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Level Pips */}
        <div className="mt-6 flex gap-1.5 bg-[#FDFBF8] p-2 rounded-2xl border border-slate-100 overflow-x-auto">
          {CANCER_BATTLES.map((b, idx) => {
            const isCompleted = answers.some(ans => ans.battleId === b.id);
            const isCurrent = currentBattleIndex === idx;
            return (
              <button
                key={b.id}
                onClick={() => {
                  setCurrentBattleIndex(idx);
                  setBattleWon(isCompleted);
                  if (isCompleted) {
                    const matchAns = answers.find(ans => ans.battleId === b.id);
                    setSelectedOption(matchAns ? matchAns.choice : "");
                  } else {
                    setSelectedOption("");
                  }
                }}
                className={`flex-1 min-w-[32px] h-3.5 rounded-full transition-all cursor-pointer ${
                  isCurrent ? "bg-[#E05C71] ring-2 ring-[#FFECE8]" : isCompleted ? "bg-[#66B272]" : "bg-slate-200 hover:bg-slate-350"
                }`}
                title={b.title}
              />
            );
          })}
        </div>
      </div>

      {/* Primary Battle Interface - strictly maximum 2 columns on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Column 1: Battle Sandbox */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#E05C71]/15 shadow-md relative overflow-hidden">
            {/* Difficulty Badge */}
            <span className={`absolute top-4 right-4 px-3 py-1 text-[10px] font-mono uppercase tracking-wider font-extrabold rounded-full ${
              battle.difficulty === "Easy" ? "bg-green-50 text-green-700 border border-green-100" :
              battle.difficulty === "Medium" ? "bg-blue-50 text-blue-700 border border-blue-100" :
              battle.difficulty === "Hard" ? "bg-amber-50 text-yellow-800 border border-yellow-250" : "bg-[#FFECE8] text-[#E05C71] border border-[#E05C71]/13"
            }`}>
              {battle.difficulty} Target
            </span>

            <div className="mb-4">
              <span className="text-xs font-bold text-[#FFA07A] uppercase tracking-widest font-mono">
                {battle.subtitle}
              </span>
              <h3 className="font-sans font-black text-2.5xl text-[#4E3E3D] tracking-tight mt-1 leading-tight">
                {battle.title}
              </h3>
            </div>

            <div className="mb-6 flex items-start gap-3 bg-[#FFECE8]/40 p-4 rounded-2xl border border-[#E05C71]/10 animate-fade-in">
              <Info className="text-[#E05C71] shrink-0 mt-0.5" size={18} />
              <p className="font-sans text-sm text-slate-700 leading-relaxed italic">
                "{battle.empathyIntro}"
              </p>
            </div>

            {/* Micro survey Question */}
            <div className="space-y-4">
              <div className="p-4 bg-[#FDFBF8] border border-slate-100 rounded-xl">
                <h4 className="font-sans font-bold text-base text-[#4E3E3D] leading-snug">
                  {battle.surveyQuestion}
                </h4>
              </div>

              {/* Multi-choice options */}
              <div className="space-y-2.5">
                {battle.surveyOptions.map((opt, oIdx) => {
                  const isChecked = selectedOption === opt || (existingAnswer && existingAnswer.choice === opt);
                  const isLocked = battleWon || !!existingAnswer;

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleOptionSelect(opt)}
                      className={`w-full text-left p-3.5 rounded-2xl border text-xs font-sans font-medium transition-all flex items-start gap-3 ${
                        isChecked
                          ? "bg-[#FFECE8] border-[#E05C71] text-[#E05C71] shadow"
                          : isLocked
                          ? "bg-slate-50 border-slate-100 text-slate-400 cursor-not-allowed"
                          : "bg-white border-slate-200 hover:border-[#E05C71]/30 hover:bg-[#FDFBF8] text-slate-700 cursor-pointer"
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                        isChecked 
                          ? "border-[#E05C71] bg-[#E05C71] text-white" 
                          : "border-slate-300"
                      }`}>
                        {isChecked && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 pt-6">
              <span className="font-sans text-xs text-slate-400 italic">
                {battleWon || existingAnswer ? "🏆 Conquered! Click 'Next' to continue" : "⚔️ Commit your choice to unlock nice home rewards!"}
              </span>

              {battleWon || existingAnswer ? (
                <button
                  id="game_next"
                  onClick={handleNext}
                  className="px-6 py-3.5 bg-[#4E3E3D] hover:bg-[#4E3E3D]/90 font-sans font-bold text-sm text-white rounded-full shadow transition-all hover:translate-x-1 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>{currentBattleIndex === totalBattles - 1 ? "Finish & Get Coping Guide!" : "Next Healing Step 🚀"}</span>
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  id="game_fight"
                  onClick={handleConquer}
                  disabled={!selectedOption}
                  className={`px-6 py-3.5 font-sans font-black text-sm text-white rounded-full shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider ${
                    selectedOption 
                      ? "bg-[#E05C71] hover:bg-[#E05C71]/95 transform active:scale-95 animate-pulse" 
                      : "bg-slate-250 border border-slate-300 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  <Sparkles size={16} />
                  <span>Conquer Obstacle with Joy! 💖</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Column 2: Victory Reward and Progress Badges */}
        <div className="space-y-6">
          
          {/* Conquest State Card */}
          {(battleWon || existingAnswer) ? (
            <div className="bg-gradient-to-br from-[#FFD393] to-[#FFA07A] text-slate-800 rounded-3xl p-6 border border-[#FFD393]/20 shadow-md relative overflow-hidden animate-fade-in flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-white animate-bounce" size={24} />
                  <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#4E3E3D]">Victory Reward Acquired 🏆</span>
                </div>
                <h4 className="font-sans font-black text-xl leading-tight text-[#4E3E3D] mb-2">
                  {battle.victoryRewardName}
                </h4>
                <p className="font-sans text-sm text-[#4E3E3D]/90 leading-relaxed mb-4">
                  "{battle.victoryRewardDesc}"
                </p>
              </div>
              
              <div className="bg-white/40 border border-white/40 p-4 rounded-2xl mt-4">
                <span className="text-[10px] uppercase tracking-widest font-mono text-[#4E3E3D] font-extrabold block mb-1">Empowering Outpatient Guide:</span>
                <p className="font-sans text-xs text-slate-800 leading-relaxed">
                  BCF Singapore advises practicing this guideline at home. It acts as an energetic safety bubble away from clinic walls!
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-[#FDFBF8] rounded-3xl p-8 border border-dashed border-rose-200 text-center flex flex-col items-center justify-center min-h-[220px]">
              <div className="w-16 h-16 rounded-full bg-white border border-rose-100 flex items-center justify-center text-[#E05C71] mb-4 animate-bounce">
                <Shield size={28} />
              </div>
              <h4 className="font-sans font-black text-sm text-slate-700">Nice Option Ahead!</h4>
              <p className="font-sans text-xs text-slate-500 max-w-[200px] mt-1.5 leading-relaxed">
                We're in this together! Choose an option and earn your colorful reward badge!
              </p>
            </div>
          )}

          {/* Badge grid */}
          <div className="bg-white rounded-3xl p-6 border border-[#E05C71]/15 shadow-sm">
            <h4 className="font-sans font-black text-sm text-[#4E3E3D] mb-3.5 flex items-center gap-1.5">
              <CheckCircle size={16} className="text-[#E05C71]" />
              <span>Your Shield Collection ({answers.length}/10)</span>
            </h4>
            
            {answers.length === 0 ? (
              <p className="font-sans text-xs text-slate-400 italic">No victories achieved yet. Play the first level to build your beautiful armor! ✨</p>
            ) : (
              <div className="grid grid-cols-5 gap-2">
                {CANCER_BATTLES.map((b) => {
                  const isWon = answers.some(ans => ans.battleId === b.id);
                  return (
                    <div
                      key={b.id}
                      className={`aspect-square rounded-2xl border flex flex-col items-center justify-center transition-all ${
                        isWon 
                          ? "bg-[#FFECE8] border-[#E05C71]/30 text-[#E05C71] shadow" 
                          : "bg-slate-50 border-slate-100 text-slate-350"
                      }`}
                      title={b.title}
                    >
                      <Shield size={18} className={isWon ? "text-[#E05C71]" : "text-slate-300"} />
                      <span className="text-[9px] font-mono font-bold mt-0.5">{b.id}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
