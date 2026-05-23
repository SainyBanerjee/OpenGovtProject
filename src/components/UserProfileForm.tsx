import React, { useState } from "react";
import { UserProfile } from "../types";
import { User, Shield, Radio, Sparkles, Building2, UserCheck } from "lucide-react";

interface UserProfileFormProps {
  profile: UserProfile;
  onUpdate: (profile: UserProfile) => void;
  onContinue: () => void;
}

export default function UserProfileForm({ profile, onUpdate, onContinue }: UserProfileFormProps) {
  const [formData, setFormData] = useState<UserProfile>(profile);

  const hospitals = [
    "National Cancer Centre Singapore (NCCS)",
    "National University Cancer Institute, Singapore (NCIS)",
    "Singapore General Hospital (SGH)",
    "Tan Tock Seng Hospital (TTSH)",
    "Gleneagles Hospital Singapore",
    "Mount Elizabeth Novena Hospital",
    "Raffles Hospital Singapore"
  ];

  const cancerTypes = [
    "Invasive Ductal Carcinoma (IDC) - Stage I/II",
    "Invasive Ductal Carcinoma (IDC) - Stage III/IV",
    "Triple Negative Breast Cancer (TNBC)",
    "HER2-Positive Breast Cancer",
    "Ductal Carcinoma In Situ (DCIS)",
    "Invasive Lobular Carcinoma (ILC)",
    "Inflammatory Breast Cancer",
    "Unsure / Under Diagnosis"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    onContinue();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto text-[#4E3E3D]">
      <div className="bg-white rounded-3xl p-6 md:p-8 border-2 border-[#E05C71]/20 shadow-lg relative overflow-hidden bg-gradient-to-b from-white via-rose-50/5 to-white hover:border-[#E05C71]/35 transition-all">
        <div className="flex items-center space-x-4 mb-6">
          <div className="p-3.5 bg-[#FFECE8] text-[#E05C71] rounded-full shadow-inner animate-pulse">
            <User size={26} />
          </div>
          <div>
            <h3 className="font-sans font-black text-2.5xl text-[#4E3E3D] tracking-tight">Your Beautiful Journey Profile 🌸</h3>
            <p className="font-sans text-sm text-[#FFA07A] font-extrabold">We are in this together! Let's build your hope shield!</p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Custom Name field */}
          <div>
            <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5 flex items-center gap-1.5">
              Your Chosen Moniker / Name ✨
            </label>
            <input
              id="profile_name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Sister Joy, Cheerful Mel, Grace SG"
              className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] focus:border-transparent transition-all text-[#4E3E3D] font-sans text-base placeholder:text-slate-400 bg-[#FDFBF8]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5">
                Your Age ☀️
              </label>
              <input
                id="profile_age"
                type="number"
                required
                min={18}
                max={100}
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] focus:border-transparent transition-all text-[#4E3E3D] font-sans text-base bg-[#FDFBF8]"
              />
            </div>

            <div>
              <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5">
                Doctor 🩺
              </label>
              <input
                id="profile_doctor"
                type="text"
                required
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                placeholder="e.g. Dr. Valerie Koh / Dr. Tan"
                className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] focus:border-transparent transition-all text-[#4E3E3D] font-sans text-base placeholder:text-slate-400 bg-[#FDFBF8]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5">
                Primary Diagnosis
              </label>
              <select
                id="profile_cancertype"
                value={formData.cancerType}
                onChange={(e) => setFormData({ ...formData, cancerType: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] transition-all text-[#4E3E3D] font-sans text-base bg-[#FDFBF8]"
              >
                {cancerTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5">
                Hospital Network
              </label>
              <select
                id="profile_hospital"
                value={formData.hospital}
                onChange={(e) => setFormData({ ...formData, hospital: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] transition-all text-[#4E3E3D] font-sans text-base bg-[#FDFBF8]"
              >
                {hospitals.map((hosp) => (
                  <option key={hosp} value={hosp}>
                    {hosp}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5">
              Privacy Preference
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                id="profile_anon_true"
                type="button"
                onClick={() => setFormData({ ...formData, isAnonymous: true })}
                className={`p-3.5 rounded-2xl font-sans text-sm font-extrabold border flex flex-col items-center justify-center transition-all cursor-pointer ${
                  formData.isAnonymous
                    ? "bg-[#E05C71] text-white border-[#E05C71] shadow-md scale-[1.02]"
                    : "bg-[#FDFBF8] text-[#4E3E3D] border-[#E05C71]/15 hover:bg-[#FFECE8]/30"
                }`}
              >
                <Shield size={18} className="mb-0.5" />
                <span>Keep Me Anonymous 🛡️</span>
                <span className="text-[10px] opacity-90">(Safe, quiet presence)</span>
              </button>
              <button
                id="profile_anon_false"
                type="button"
                onClick={() => setFormData({ ...formData, isAnonymous: false })}
                className={`p-3.5 rounded-2xl font-sans text-sm font-extrabold border flex flex-col items-center justify-center transition-all cursor-pointer ${
                  !formData.isAnonymous
                    ? "bg-[#E05C71] text-white border-[#E05C71] shadow-md scale-[1.02]"
                    : "bg-[#FDFBF8] text-[#4E3E3D] border-[#E05C71]/15 hover:bg-[#FFECE8]/30"
                }`}
              >
                <UserCheck size={18} className="mb-0.5" />
                <span>Public Star Profile 🌟</span>
                <span className="text-[10px] opacity-90">(Inspire other warriors!)</span>
              </button>
            </div>
          </div>

          {/* Caregiver Email address input */}
          <div>
            <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5 flex items-center gap-1.5">
              Caregiver's Email Address 💌
            </label>
            <input
              id="profile_caregiver_email"
              type="email"
              value={formData.caregiverEmail || ""}
              onChange={(e) => setFormData({ ...formData, caregiverEmail: e.target.value })}
              placeholder="e.g. sister@domain.sg or caregiver@bcf.org"
              className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] focus:border-transparent transition-all text-[#4E3E3D] font-sans text-base placeholder:text-slate-450 bg-[#FDFBF8]"
            />
            <p className="text-[10px] text-slate-400 font-sans mt-1">
              Provides proactive support: your care companion will automatically be updated regarding your weekly out-of-clinic physical and emotional analytics.
            </p>
          </div>

          <div>
            <label className="block font-sans text-base font-bold text-[#4E3E3D] mb-1.5">
              Your Daily Joyful Motto 💕
            </label>
            <textarea
              id="profile_bio"
              rows={2}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="e.g. Slaying Stage 2 with silk scarves and a massive smile for my family! Life is beautiful!"
              className="w-full px-4 py-3 rounded-2xl border border-[#E05C71]/15 focus:outline-none focus:ring-2 focus:ring-[#E05C71] focus:border-transparent transition-all text-[#4E3E3D] font-sans text-base placeholder:text-slate-400 bg-[#FDFBF8]"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          id="profile_submit"
          type="submit"
          className="px-8 py-4 bg-[#E05C71] hover:bg-[#E05C71]/90 font-sans font-black text-base text-white rounded-full shadow-lg transition-all flex items-center gap-2 cursor-pointer transform hover:scale-[1.03] active:scale-95 animate-bounce"
        >
          <Sparkles size={20} />
          <span>Save Profile & Start Having Fun! ✨</span>
        </button>
      </div>
    </form>
  );
}
