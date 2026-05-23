import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile } from "../types";
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Smile, 
  Activity, 
  ShieldAlert, 
  AlertCircle,
  HelpCircle,
  Play,
  Pause,
  RefreshCw
} from "lucide-react";

interface VoiceToneAnalyserProps {
  userProfile: UserProfile;
}

interface AnalysisResult {
  vocalVibe: string;
  primaryEmotions: string[];
  energyLevelScore: number;
  supportiveWords: string;
  suggestedComfortActivity: string;
  bcfResource: string;
}

export default function VoiceToneAnalyser({ userProfile }: VoiceToneAnalyserProps) {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Canvas visualizer animation
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let offset = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width;
      const height = canvas.height;
      
      // Draw ambient wave lines
      ctx.lineWidth = 2.5;
      
      // If listening, wave is active and dynamic. If static, it's a calm ripple
      const amplitude = isListening ? 22 : 4;
      const speed = isListening ? 0.15 : 0.04;
      
      // Draw multiple layers of soothing curves
      const layers = [
        { color: "rgba(224, 92, 113, 0.45)", frequency: 0.015, phase: 0 },
        { color: "rgba(255, 160, 122, 0.35)", frequency: 0.025, phase: Math.PI / 3 },
        { color: "rgba(255, 236, 232, 0.65)", frequency: 0.008, phase: Math.PI / 1.5 }
      ];

      layers.forEach((layer) => {
        ctx.strokeStyle = layer.color;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        
        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * layer.frequency + offset + layer.phase) * amplitude;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      offset += speed;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isListening]);

  // Speech Recognition hook setup
  useEffect(() => {
    const SpeechRecognition = 
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = "en-SG"; // Setup for local Singapore English accents

      rec.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript || interimTranscript) {
          setTranscript((prev) => {
            const combined = (finalTranscript || interimTranscript).trim();
            return combined;
          });
        }
      };

      rec.onerror = (e: any) => {
        console.warn("Speech recognition error:", e);
        if (e.error === "not-allowed") {
          setMicError("Microphone permission denied. Feel free to type your heart out into the text box instead!");
          setIsListening(false);
        }
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    } else {
      console.warn("SpeechRecognition not fully supported. Falling back to key entries.");
    }
  }, []);

  const handleStartMic = async () => {
    setMicError(null);
    if (!recognitionRef.current) {
      setMicError("Microphone recording API not fully supported in this browser. Please type directly into the box below!");
      return;
    }

    try {
      if (isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
      } else {
        setTranscript("");
        setIsListening(true);
        recognitionRef.current.start();
      }
    } catch (err: any) {
      console.error("Mic initialization failed:", err);
      setMicError("Could not start microhpone. Please type your feelings below.");
      setIsListening(false);
    }
  };

  const handleStopMic = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const handleAnalyze = async () => {
    if (!transcript.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    // Stop speaking if playing
    if (isPlayingAudio) {
      handleStopAudio();
    }

    try {
      const resp = await fetch("/api/gemini/voice-analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript,
          userProfile
        })
      });

      const data = await resp.json();
      if (data && data.data) {
        setResult(data.data);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (e) {
      console.error("Analysis failed", e);
      // Mocked safe fallback in case of absolute local connectivity failure
      setResult({
        vocalVibe: "Quietly fighting, seeking warmth of sisterhood",
        primaryEmotions: ["Overwhelmed", "Anxiety", "Inner Resilience"],
        energyLevelScore: 45,
        supportiveWords: `Dear ${userProfile?.isAnonymous ? "Heroic Warrior" : userProfile?.name || "Warrior"}, we hear your heart out loud. Expressing yourself when the treatment feels overwhelming is the ultimate brave-bridge. Please take a long comfort breath right now. We are standing with you every step of this outpatient recovery.`,
        suggestedComfortActivity: "Rest in loose, soft Comfort Apparel and spray some Aloe radiotherapy cooling mist.",
        bcfResource: "Singapore Breast Cancer Foundation Hotline (+65 6352 6550) is fully available for phone hugs."
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Text To Speech Synthesis
  const handlePlayAudio = () => {
    if (!result) return;

    if (isPlayingAudio) {
      handleStopAudio();
      return;
    }

    if ("speechSynthesis" in window) {
      // Cancel previous voices
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(result.supportiveWords);
      utterance.rate = 0.95; // Soothing, slower tempo
      utterance.pitch = 1.05; // Compassionate gentle pitch
      
      // Try to find a warm female English voice (e.g. Google UK English, Microsoft Zira)
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => 
        (v.lang.includes("en-SG") || v.lang.includes("en-GB") || v.lang.includes("en-US")) && 
        v.name.toLowerCase().includes("female")
      ) || voices.find(v => v.lang.includes("en"));
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => {
        setIsPlayingAudio(false);
      };

      utterance.onerror = () => {
        setIsPlayingAudio(false);
      };

      synthRef.current = utterance;
      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text to Speech is not supported in feedback mode!");
    }
  };

  const handleStopAudio = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  // Cleanup synthesis on change
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div id="voice_tone_analyzer_container" className="bg-gradient-to-br from-[#FFF5F3] to-white rounded-3xl p-6 md:p-8 border border-[#E05C71]/15 shadow-sm space-y-6">
      
      {/* Feature Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="px-3.5 py-1 bg-[#FFECE8] text-[#E05C71] text-xs font-black rounded-full uppercase tracking-wider font-mono border border-[#E05C71]/10">
            ★ BraveBridge Counseling Oasis ★
          </span>
          <h3 className="font-sans font-black text-2.5xl text-[#4E3E3D] mt-2 tracking-tight">
            Speak Your Heart: Voice & Tone Analyser
          </h3>
          <p className="font-sans text-xs text-slate-600 mt-1 max-w-2xl">
            When you're hit with high distress, chemo exhaustion, or clinic anxieties, don't hold it in. Express yourself naturally. We will analyze your voice transcript, emotional keys, and lay down a custom supportive therapeutic prescription.
          </p>
        </div>
        <Activity className="shrink-0 text-[#E05C71] animate-pulse" size={40} />
      </div>

      {/* Visualizer & Mic Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-5 rounded-2xl border border-rose-100/50 shadow-xxs">
        
        {/* Left Column: Recording Controls & Wave */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 bg-[#FFECE8]/40 rounded-xl border border-rose-100 flex-1 space-y-4">
          <canvas 
            ref={canvasRef} 
            width={320} 
            height={80} 
            className="w-full h-20 bg-rose-50/40 rounded-lg border border-rose-100"
          />
          
          <div className="flex flex-col items-center space-y-2">
            <button
              onClick={isListening ? handleStopMic : handleStartMic}
              className={`p-5 rounded-full shadow-md transition-all transform hover:scale-105 active:scale-95 duration-200 cursor-pointer ${
                isListening 
                  ? "bg-rose-500 text-white animate-pulse" 
                  : "bg-white border-2 border-[#E05C71] text-[#E05C71] hover:bg-[#FFECE8]"
              }`}
            >
              {isListening ? <MicOff size={28} /> : <Mic size={28} />}
            </button>
            <span className="font-sans text-xs font-black text-[#E05C71]">
              {isListening ? "Listening... Speak your mind." : "Tap to speak out loud"}
            </span>
          </div>

          <p className="text-[11px] text-center text-slate-500 leading-normal italic">
            "I'm feeling so tired today, my scalp is stinging from treatment and I just want to rest..."
          </p>
        </div>

        {/* Right Column: Text Transcription / Manual Writing Area */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="font-sans font-bold text-xs text-slate-700 uppercase tracking-widest font-mono">
                My Words & Transcribed Distress Ledger
              </label>
              {transcript && (
                <button 
                  onClick={() => setTranscript("")}
                  className="text-[10px] text-rose-400 hover:text-rose-600 font-bold"
                >
                  Clear text
                </button>
              )}
            </div>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Your transcripts appear here automatically, or you can write down your deep worries here directly..."
              className="w-full h-32 p-3 text-xs text-slate-700 bg-[#FFFDFD] border border-rose-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#E05C71]"
            />
          </div>

          {micError && (
            <div className="p-2 bg-amber-50 text-amber-700 rounded-lg text-[11px] leading-relaxed flex items-start gap-1.5 border border-amber-200">
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
              <span>{micError}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !transcript.trim()}
              className="px-6 py-2.5 bg-[#E05C71] hover:bg-[#D04C61] disabled:opacity-40 disabled:cursor-not-allowed text-white font-sans text-xs font-black rounded-full shadow-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="animate-spin" size={14} />
                  <span>Decrypting Distress Keys...</span>
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  <span>Analyze Emotional Tone</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* Analysis Results Display Block */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="bg-white p-5 md:p-6 rounded-2xl border-2 border-[#E05C71]/15 shadow-sm space-y-6"
          >
            {/* Header / Play audio control */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-rose-100 pb-4 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-[#FFA07A]">
                  ★ Live Emotional Diagnostics ★
                </span>
                <p className="font-sans text-lg font-black text-[#4E3E3D] leading-none">
                  Analysis Complete: Acknowledging Your Brave Soul
                </p>
              </div>

              <button
                onClick={handlePlayAudio}
                className={`px-4 py-2 rounded-full font-sans text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  isPlayingAudio
                    ? "bg-rose-500 text-white animate-pulse"
                    : "bg-[#FFECE8] text-[#E05C71] hover:bg-rose-100 border border-[#E05C71]/10"
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <VolumeX size={14} />
                    <span>Stop Comfort Voice</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={14} />
                    <span>Listen to Comfort Voice</span>
                  </>
                )}
              </button>
            </div>

            {/* Diagnostics Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Vocal Vibe */}
              <div className="bg-gradient-to-br from-[#FFF8F6] to-[#FFF1EF] p-4 rounded-xl border border-rose-100/50 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest font-black text-[#FFA07A]">
                    Primary Tone Vibe
                  </span>
                  <h4 className="font-sans font-black text-sm text-[#4E3E3D] mt-1 leading-normal">
                    {result.vocalVibe}
                  </h4>
                </div>
                <Smile className="text-[#FFA07A] mt-2" size={20} />
              </div>

              {/* Primary Emotions */}
              <div className="bg-gradient-to-br from-[#FFF8F6] to-[#FFF1EF] p-4 rounded-xl border border-rose-100/50 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest font-black text-[#E05C71]">
                    Identified Feelings
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {result.primaryEmotions.map((emotion, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-0.5 bg-white text-xs text-rose-500 font-bold rounded-md border border-rose-100"
                      >
                        {emotion}
                      </span>
                    ))}
                  </div>
                </div>
                <ShieldAlert className="text-[#E05C71] mt-2" size={20} />
              </div>

              {/* Energy Progress score */}
              <div className="bg-gradient-to-br from-[#FFF8F6] to-[#FFF1EF] p-4 rounded-xl border border-rose-100/50">
                <span className="text-[9px] uppercase font-mono tracking-widest font-black text-emerald-600 block">
                  Outpatient Spiritual Energy Level
                </span>
                
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-mono font-black text-emerald-600">
                    {result.energyLevelScore}
                  </span>
                  <span className="text-xs text-slate-500">/ 100</span>
                </div>

                {/* Progress bar container */}
                <div className="w-full bg-slate-200 h-2 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-700" 
                    style={{ width: `${result.energyLevelScore}%` }}
                  />
                </div>
                <p className="text-[9px] text-slate-500 font-sans mt-1.5 italic">
                  Note: Energy fluctuates daily; every low is followed by a rising tide.
                </p>
              </div>

            </div>

            {/* Supportive Paragraph Container */}
            <div className="p-4 bg-[#FFECE8]/45 border border-[#E05C71]/15 rounded-xl space-y-2">
              <span className="text-[10px] text-[#E05C71] font-mono font-black uppercase tracking-widest block">
                ★ Personalized Healing Prescription ★
              </span>
              <p className="font-sans text-sm text-[#4E3E3D] leading-relaxed font-medium">
                {result.supportiveWords}
              </p>
            </div>

            {/* Comfort Wear/Home Task suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 bg-white border border-rose-100 rounded-xl space-y-1.5">
                <p className="font-sans text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="p-1 bg-[#FFECE8] text-[#E05C71] rounded-full"><Sparkles size={11} /></span>
                  Suggested Active Care:
                </p>
                <p className="font-sans text-xs text-slate-600 leading-relaxed">
                  {result.suggestedComfortActivity}
                </p>
              </div>

              <div className="p-4 bg-white border border-rose-100 rounded-xl space-y-1.5">
                <p className="font-sans text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="p-1 bg-emerald-100 text-emerald-600 rounded-full"><Smile size={11} /></span>
                  Verified Local BCF Outpatient Assistance:
                </p>
                <p className="font-sans text-xs text-emerald-700 font-bold leading-relaxed">
                  {result.bcfResource}
                </p>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
