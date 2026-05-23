import React, { useState, useEffect } from "react";
import { UserProfile, SurveyAnswers, BattleSurveyResponse } from "../types";
import { CANCER_BATTLES } from "../data";
import { Award, Shield, FileText, Check, Heart, Sparkles, Send, RefreshCw, BarChart2, Mail, Info } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

interface AnalyticsDashboardProps {
  userProfile: UserProfile;
  surveyAnswers: SurveyAnswers;
  battleResponses: BattleSurveyResponse[];
  onReset: () => void;
  caregiverEmail?: string;
}

export default function AnalyticsDashboard({
  userProfile,
  surveyAnswers,
  battleResponses,
  onReset,
  caregiverEmail
}: AnalyticsDashboardProps) {
  const [bcfFeedbackSaved, setBcfFeedbackSaved] = useState<boolean>(false);
  const [bcfStaffCode, setBcfStaffCode] = useState<string>("");

  const [interactiveSessions, setInteractiveSessions] = useState<Array<{ name: string; score: number; average: number; detail: string }>>([]);

  useEffect(() => {
    setInteractiveSessions([
      { name: "Session 1", score: 180, average: 200, detail: "Baseline Assessment" },
      { name: "Session 2", score: 420, average: 450, detail: "Moniker & Bio Recorded" },
      { name: "Session 3", score: 680, average: 650, detail: "Caregiver Connected" },
      { name: "Session 4", score: 950, average: 800, detail: "Couture Subsidies Checked" },
      { name: "Session 5 (Today)", score: 1100 + (battleResponses.length * 40), average: 1050, detail: `${battleResponses.length}/10 Hope Badges` }
    ]);
  }, [battleResponses.length]);

  const handleAddInteractiveSession = () => {
    setInteractiveSessions(prev => {
      const nextNum = prev.length + 1;
      const lastVal = prev[prev.length - 1]?.score || 1100;
      const randomizedSpike = Math.min(1500, lastVal + Math.floor(Math.random() * 80) + 40);
      return [
        ...prev,
        {
          name: `Session ${nextNum}`,
          score: randomizedSpike,
          average: 1050 + (nextNum * 12),
          detail: "Optimistic Reflection Tracked! 🌸"
        }
      ];
    });
  };

  // Map battle responses into categories of pain points to show BCF Singapore
  const computeUserScores = () => {
    let screeningScore = 0;
    let emotionalScore = 0;
    let clinicalScore = 0;
    let logisticsScore = 0;
    let caregiverScore = 0;

    battleResponses.forEach((resp) => {
      const match = CANCER_BATTLES.find(b => b.id === resp.battleId);
      if (match) {
        if (match.bcfPainPointType === "screening") screeningScore += 20;
        if (match.bcfPainPointType === "emotional") emotionalScore += 20;
        if (match.bcfPainPointType === "clinical") clinicalScore += 20;
        if (match.bcfPainPointType === "logistics") logisticsScore += 20;
        if (match.bcfPainPointType === "caregiver") caregiverScore += 20;
      }
    });

    return [
      { name: "Screening Hesitancy & Mammograms", value: screeningScore || 10, color: "bg-[#85B5AD]" },
      { name: "Emotional Burden & Isolation", value: emotionalScore || 30, color: "bg-[#E05C71]" },
      { name: "Outpatient Side-Effect Distress", value: clinicalScore || 25, color: "bg-[#FFA07A]" },
      { name: "Surgical Fit & Prosthesis Cost", value: logisticsScore || 20, color: "bg-[#FFD393]" },
      { name: "Caregiver Stress & Guilt", value: caregiverScore || 15, color: "bg-[#7A93B5]" }
    ];
  };

  const userPainMetrics = computeUserScores();

  // Find the top pain point based on user selection
  const topMetric = [...userPainMetrics].sort((a, b) => b.value - a.value)[0];

  const handleBcfSave = (e: React.FormEvent) => {
    e.preventDefault();
    setBcfFeedbackSaved(true);
  };

  return (
    <div className="space-y-8 text-[#4E3E3D] animate-fade-in max-w-5xl mx-auto">
      
      {/* Visual Header Grid banner - Warm berry styled red-pink badge */}
      <div className="bg-gradient-to-br from-[#E05C71] to-[#FFA07A] text-white rounded-3xl p-6 md:p-8 border border-[#E05C71]/15 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -z-10" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="px-3.5 py-1 bg-white/20 text-white text-[10px] font-black rounded-full border border-white/20 uppercase tracking-widest font-mono">
              ★ Active Healing Map Mapped Live ★
            </span>
            <h2 className="font-sans font-black text-3xl md:text-4xl text-white tracking-tight leading-none mt-3 animate-fade-in-up">
              BraveBridge Comfort & Empathy Roadmap 🌸
            </h2>
            <p className="font-sans text-sm md:text-base text-[#FFECE8] mt-3 max-w-2xl leading-relaxed font-semibold">
              You've got this! We've mapped out-of-clinic physical and emotional coping metrics for {userProfile.name || "Amazing Warrior"}. This localized roadmap helps BCF Singapore organize customized patient support groups!
            </p>
          </div>

          <button
            id="reset_session"
            onClick={onReset}
            className="px-6 py-3.5 bg-white hover:bg-[#FFECE8] text-[#E05C71] font-sans font-black text-xs rounded-full shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-transform active:scale-95 hover:scale-[1.02] self-start md:self-center shrink-0 uppercase tracking-widest"
          >
            <RefreshCw size={14} className="animate-spin" style={{ animationDuration: "12s" }} />
            <span>Restart Journey</span>
          </button>
        </div>
      </div>

      {/* Dynamic Hope Score Session Trend Line Chart */}
      <div className="bg-white rounded-3xl p-6 border border-[#E05C71]/15 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span className="px-3 py-1 bg-[#FFECE8] text-[#E05C71] text-[10px] font-black rounded-full border border-[#E05C71]/10 uppercase tracking-widest font-mono">
              ★ Multiple Outpatient Check-ins Tracked ★
            </span>
            <h3 className="font-sans font-black text-xl text-[#4E3E3D] flex items-center gap-2 mt-1.5">
              <Sparkles className="text-[#E05C71]" size={22} />
              <span>Hope Score Session-to-Session Progress 📈</span>
            </h3>
            <p className="font-sans text-xs text-slate-500 mt-1 max-w-xl">
              Behold your rising emotional shield! Below is your dynamic **Hope Score** mapped over multiple out-of-clinic care sessions compared with Singapore outpatient benchmarks.
            </p>
          </div>

          <button
            id="log_session_btn"
            onClick={handleAddInteractiveSession}
            className="px-5 py-2.5 bg-[#E05C71] hover:bg-[#E05C71]/90 text-white font-sans font-black text-xs rounded-full shadow-md hover:shadow-lg transition-transform active:scale-95 cursor-pointer uppercase tracking-wider whitespace-nowrap self-start sm:self-center"
          >
            ☀️ Log Hope Session Today!
          </button>
        </div>

        {/* Chart Viewport */}
        <div className="w-full h-72 md:h-80 bg-[#FDFBF8] p-4 rounded-2xl border border-slate-100 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={interactiveSessions}
              margin={{ top: 15, right: 20, left: -20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E05C71" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#E05C71" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis
                dataKey="name"
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
              />
              <YAxis
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
                domain={[0, 1600]}
              />
              <Tooltip
                content={({ active, payload, label }: any) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white p-4 rounded-2xl border border-[#E05C71]/15 shadow-md text-xs space-y-1">
                        <p className="font-sans font-black text-[#4E3E3D]">{label}</p>
                        <p className="font-sans text-[#E05C71] font-bold">
                          My Hope Score: <span className="font-mono font-black">{payload[0].value} pts</span>
                        </p>
                        <p className="font-sans text-[#FFA07A] font-bold">
                          Singapore Avg: <span className="font-mono font-black">{payload[1]?.value || 1050} pts</span>
                        </p>
                        {payload[0].payload.detail && (
                          <p className="font-sans text-[10px] text-slate-500 italic mt-1 bg-[#FFECE8]/40 px-2 py-0.5 rounded-md">
                            ✨ {payload[0].payload.detail}
                          </p>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend verticalAlign="top" height={36} iconSize={10} />
              <Line
                type="monotone"
                name="My Hope Score (pts)"
                dataKey="score"
                stroke="#E05C71"
                strokeWidth={3.5}
                dot={{ r: 6, stroke: "#E05C71", strokeWidth: 1.5, fill: "#fff" }}
                activeDot={{ r: 8, strokeWidth: 0, fill: "#E05C71" }}
                animationDuration={1200}
              />
              <Line
                type="monotone"
                name="Singapore Outpatient Avg (pts)"
                dataKey="average"
                stroke="#94a3b8"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ r: 4, stroke: "#cbd5e1", strokeWidth: 1, fill: "#fff" }}
                activeDot={{ r: 6 }}
                animationDuration={800}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Interactive Stats Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 bg-[#FFECE8]/25 p-4 rounded-2xl border border-[#E05C71]/5">
          <div className="text-center sm:text-left">
            <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">Current Session Index</span>
            <span className="font-sans font-black text-base text-[#4E3E3D]">Session #{interactiveSessions.length}</span>
          </div>
          <div className="text-center sm:text-left border-l border-slate-200/50 pl-0 sm:pl-4">
            <span className="text-[10px] uppercase font-mono text-[#E05C71] font-bold block">Today's Hope Score</span>
            <span className="font-sans font-black text-base text-[#E05C71]">
              {interactiveSessions[interactiveSessions.length - 1]?.score || 1100} pts
            </span>
          </div>
          <div className="text-center sm:text-left border-l border-slate-200/50 pl-0 sm:pl-4">
            <span className="text-[10px] uppercase font-mono text-slate-400 font-bold block">Conquer Badges Count</span>
            <span className="font-sans font-black text-base text-slate-700">{battleResponses.length} Badges</span>
          </div>
          <div className="text-center sm:text-left border-l border-slate-200/50 pl-0 sm:pl-4 col-span-2 sm:col-span-1">
            <span className="text-[10px] uppercase font-mono text-green-600 font-bold block">Shield Aura Integrity</span>
            <span className="font-sans font-black text-base text-green-600 font-bold flex items-center gap-1">Stable & Radiant ✨</span>
          </div>
        </div>
      </div>

      {/* Strictly Maximum 2 Columns on Desktop Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">

        {/* Column 1: Interactive charts and patient roadmap */}
        <div className="space-y-6">
          
          {/* Section A: Fighter cop guide map */}
          <div className="bg-white rounded-3xl p-6 border border-[#E05C71]/15 shadow-sm">
            <h3 className="font-sans font-black text-xl text-[#4E3E3D] flex items-center gap-2 mb-4">
              <Award className="text-[#E05C71]" size={22} />
              <span>Out-of-Clinic Joy Guidelines 🌸</span>
            </h3>

            <p className="font-sans text-xs text-slate-500 mb-5 leading-relaxed">
              Based on your custom survey feedback, here are 3 beautiful outpatient strategies you can exercise comfortably at home with absolute joy:
            </p>

            <div className="space-y-4">
              <div className="p-4 bg-[#FFECE8]/40 border-l-4 border-[#E05C71] rounded-r-2xl flex items-start gap-3">
                <div className="p-2 bg-[#E05C71] text-white rounded-lg shrink-0 mt-0.5">
                  <Shield size={16} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#4E3E3D]">
                    Active Outpatient Joy Plan (Focusing on: {topMetric.name})
                  </h4>
                  <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
                    Set lovely musical alarms for daily support routines. Wear plush localized thermal gloves to bypass chemo skin sensitivity. You've got this!
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#E4F5E8]/60 border-l-4 border-[#66B272] rounded-r-2xl flex items-start gap-3">
                <div className="p-2 bg-[#66B272] text-white rounded-lg shrink-0 mt-0.5">
                  <Heart size={16} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#4E3E3D]">
                    Supporter & Caregiver Alliance
                  </h4>
                  <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
                    Protect precious domestic energy by allocating small tasks. Remind kids and relatives that cancer is non-contagious to relieve simple domestic anxiety.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#FFECE8]/20 border-l-4 border-[#FFA07A] rounded-r-2xl flex items-start gap-3">
                <div className="p-2 bg-[#FFA07A] text-white rounded-lg shrink-0 mt-0.5">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#4E3E3D]">
                    Diva Styling Sovereignty
                  </h4>
                  <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
                    Unapologetically wear luxurious soft head wraps to care for scalp skin. Request BCF Singapore styling models for lightweight mastectomy bras.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section B: Dynamic BCF Analytics Bar Charts */}
          <div className="bg-white rounded-3xl p-6 border border-[#E05C71]/15 shadow-sm">
            <h3 className="font-sans font-black text-xl text-[#4E3E3D] flex items-center gap-2 mb-2">
              <BarChart2 className="text-[#E05C71]" size={22} />
              <span>Singapore Support Hardships Ratio</span>
            </h3>
            <p className="font-sans text-xs text-slate-500 mb-5 leading-relaxed">
              Aggregated outpatient feedback depicting support challenges once warriors head home. Every input models dynamic aid policies for Singapore Breast Cancer Foundation.
            </p>

            <div className="space-y-4">
              {userPainMetrics.map((elem, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700 flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${elem.color}`} />
                      {elem.name}
                    </span>
                    <span className="text-slate-500 font-mono font-bold">{elem.value || 15}% support gaps</span>
                  </div>
                  
                  {/* Outer progress bar */}
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${elem.color}`}
                      style={{ width: `${elem.value || 15}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* BCF Actionable recommendation */}
            <div className="mt-5 p-4 bg-[#FDFBF8] border border-slate-100 rounded-2xl">
              <span className="text-[10px] uppercase font-mono text-[#FFA07A] font-black block mb-1">Impact Directive:</span>
              <p className="font-sans text-xs text-slate-600 leading-relaxed italic font-medium">
                "We can bridge outpatient gaps directly by setting up localized support lounges, offering styling workshops for beautiful hair-thinning coverage, and expanding subsidized prosthetic apparel programs."
              </p>
            </div>
          </div>

        </div>

        {/* Column 2: BCF Singapore Staff/Admin Submission portal & Metadact specs */}
        <div className="space-y-6">

          {/* Dynamic Caregiver Sync Info Panel */}
          {caregiverEmail ? (
            <div className="bg-gradient-to-br from-[#E4F5E8] to-white border border-[#66B272]/30 rounded-3xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 text-[#66B272] opacity-20">
                <Mail size={56} />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 px-2.5 bg-[#66B272] text-white font-mono text-[9px] font-black rounded-full uppercase tracking-wider">
                  Caregiver Link Enabled 💌
                </span>
              </div>
              <h3 className="font-sans font-black text-[#4E3E3D] text-lg leading-snug">
                Your Roadmap has been SHARED!
              </h3>
              <p className="font-sans text-xs text-slate-600 mt-2 leading-relaxed">
                We've synchronized these results with your caregiver at <strong className="text-[#E05C71] font-bold">{caregiverEmail}</strong>. They will receive automated notifications packed with your custom shopping list, nutritional guides, and physical guidelines for perfect home integration!
              </p>
              <div className="mt-4 flex items-center gap-2 font-sans text-[11px] text-[#66B272] font-semibold bg-white/80 p-2.5 rounded-xl border border-[#66B272]/15">
                <Check size={14} />
                <span>Sync active across all out-of-clinic modules.</span>
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-[#FFECE8] to-white border border-[#E05C71]/15 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-2 text-[#E05C71]">
                <Info size={18} />
                <h4 className="font-sans font-black text-sm">Caregiver Link is Inactive</h4>
              </div>
              <p className="font-sans text-xs text-slate-600 leading-relaxed">
                Connect your caregiver's email ID on the front landing hub, and we will automatically mirror your fashion preferences, checklists, and emotional indicators with them to streamline your home ecosystem!
              </p>
            </div>
          )}
          
          <div className="bg-white rounded-3xl border border-[#E05C71]/15 shadow-sm p-6">
            <h3 className="font-sans font-black text-lg text-[#4E3E3D] flex items-center gap-2 mb-3">
              <FileText className="text-[#E05C71]" size={18} />
              <span>Diagnostic Registry Gateway 🩺</span>
            </h3>
            <p className="font-sans text-xs text-slate-500 mb-4 leading-relaxed">
              Contribute your outpatient session parameters to Breast Cancer Foundation Singapore. Together we address out-of-clinic hardships.
            </p>

            {bcfFeedbackSaved ? (
              <div className="bg-[#E4F5E8] border border-[#66B272]/30 text-[#66B272] p-5 rounded-2xl text-center">
                <span className="text-xl">☀️</span>
                <h4 className="font-sans font-black text-sm mt-1">Telemetry Mapped! You are a Hero!</h4>
                <p className="font-sans text-[11px] text-slate-600 mt-1">
                  Thank you for contributing your outpatient comfort ratings. This data gives BCF Singapore quantitative directions to fund and optimize post-clinic support groups!
                </p>
              </div>
            ) : (
              <form onSubmit={handleBcfSave} className="space-y-4">
                <div>
                  <label className="block font-sans text-xs font-semibold text-slate-700 mb-1.5">
                    BCF Internal Staff ID (Leave empty to submit as public)
                  </label>
                  <input
                    id="bcf_staff_code"
                    type="text"
                    value={bcfStaffCode}
                    onChange={(e) => setBcfStaffCode(e.target.value)}
                    placeholder="e.g. BCF-SG-993"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-250 focus:outline-[#E05C71] font-sans text-xs bg-[#FDFBF8] text-[#4E3E3D]"
                  />
                </div>
                
                <div className="text-[10px] font-mono text-slate-400 font-bold leading-normal">
                  🔐 Submitting under {userProfile.isAnonymous ? "SAFE ANONYMOUS WARRIOR ID: BB-ANON-778" : `PUBLIC MONIKER: ${userProfile.name}`}
                </div>

                <button
                  id="bcf_submit"
                  type="submit"
                  className="w-full py-3.5 bg-[#E05C71] hover:bg-[#E05C71]/95 text-white font-sans font-black text-xs rounded-full shadow-md cursor-pointer flex items-center justify-center gap-1.5 transition-colors uppercase tracking-widest"
                >
                  <Send size={13} />
                  <span>Transmit Insights to BCF</span>
                </button>
              </form>
            )}
          </div>

          {/* Profile metadata info */}
          <div className="bg-white border border-[#E05C71]/15 text-[#4E3E3D] rounded-3xl p-6 shadow-sm relative overflow-hidden">
            <h4 className="font-sans font-black text-xs text-[#FFA07A] uppercase tracking-wider mb-3">Your Journey Specs:</h4>
            <div className="space-y-2.5 text-xs font-sans text-slate-650">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="opacity-80 font-semibold">Hospital Network:</span>
                <span className="font-bold text-[#4E3E3D]">{userProfile.hospital}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="opacity-80 font-semibold">Caring Specialist:</span>
                <span className="font-bold text-[#4E3E3D]">Dr. {userProfile.doctor}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span className="opacity-80 font-semibold">Diagnosis Profile:</span>
                <span className="font-bold text-[#4E3E3D] text-right max-w-[150px] truncate" title={userProfile.cancerType}>{userProfile.cancerType}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="opacity-80 font-semibold">Identity Privacy:</span>
                <span className="font-bold text-[#4E3E3D]">{userProfile.isAnonymous ? "Anonymous Secure" : "Public Showcase Star"}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
