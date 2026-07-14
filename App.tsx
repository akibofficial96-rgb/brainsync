import React, { useState } from 'react';
import { User, X, Camera, Award, Target, Flame } from 'lucide-react';

export default function App() {
  // প্রোফাইল স্লাইডার ওপেন/ক্লোজ এবং ডেটা স্টেট
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [name, setName] = useState('Akib');
  const [dailyGoal, setDailyGoal] = useState('3'); // ৩ ঘণ্টা ডিফল্ট টার্গেট

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white font-sans antialiased">
      
      {/* ▬▬▬ ১. প্রিমিয়াম হেডার সেকশন (Header Section) ▬▬▬ */}
      <header className="flex items-center justify-between px-6 py-4 bg-[#121214] border-b border-zinc-800/80 shadow-md">
        
        {/* বাম সাইড: লোগো ও ব্র্যান্ড নেম (স্ক্রিনশট অনুযায়ী) */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-600 to-red-700 flex items-center justify-center shadow-[0_0_15px_rgba(225,29,72,0.3)]">
            {/* Brain/Sync SVG Icon */}
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-wider text-white uppercase">Brain<span className="text-rose-500">Sync</span></h1>
              <span className="text-[10px] bg-rose-950/50 text-rose-400 font-bold px-2 py-0.5 rounded-full border border-rose-500/20 uppercase tracking-wide">
                STUDENT FOCUS PLATFORM
              </span>
            </div>
            <p className="text-xs text-zinc-500 font-medium mt-0.5">Focus-enhanced learning</p>
          </div>
        </div>

        {/* ডান সাইড: মেকট্রিক্স এবং আপনার কাঙ্ক্ষিত "আকিব" প্রোফাইল বাটন */}
        <div className="flex items-center gap-4">
          {/* XP Widget */}
          <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 bg-zinc-900/40 border border-zinc-800 rounded-xl">
            <span className="text-rose-500 text-sm">⚡</span>
            <div className="text-left">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">XP</p>
              <p className="text-sm font-bold text-white">340</p>
            </div>
          </div>

          {/* Streak Widget */}
          <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 bg-zinc-900/40 border border-zinc-800 rounded-xl">
            <span className="text-orange-500 text-sm">🔥</span>
            <div className="text-left">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">STREAK</p>
              <p className="text-sm font-bold text-white">7</p>
            </div>
          </div>

          {/* Coins Widget */}
          <div className="hidden sm:flex items-center gap-2.5 px-4 py-2 bg-zinc-900/40 border border-zinc-800 rounded-xl">
            <span className="text-yellow-500 text-sm">🪙</span>
            <div className="text-left">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">COINS</p>
              <p className="text-sm font-bold text-white">180</p>
            </div>
          </div>

          {/* 🔴 আকিব প্রোফাইল বাটন (Clickable Profile Button) */}
          <button 
            onClick={() => setIsProfileOpen(true)}
            className="flex items-center gap-3 px-4 py-2 bg-zinc-900 hover:bg-zinc-800/80 text-white rounded-xl border border-zinc-800 hover:border-rose-500/30 transition-all active:scale-95 shadow-md"
          >
            {/* লাল বৃত্তের ভেতর ইনিশিয়াল "A" */}
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-600 to-red-700 flex items-center justify-center font-black text-sm text-white shadow-sm">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-bold leading-tight text-white">{name}</p>
              <p className="text-[10px] text-zinc-400 font-medium">⭐ Lv 4</p>
            </div>
          </button>
        </div>
      </header>

      {/* ▬▬▬ ২. ড্যাশবোর্ড মেইন কন্টেন্ট প্রিভিউ (Dashboard Main Body) ▬▬▬ */}
      <main className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 bg-[#121214] border border-zinc-800 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-2">স্বাগতম, {name}! 👋</h2>
            <p className="text-sm text-zinc-400">আজকের পড়াশোনার মিশন কমপ্লিট করার জন্য টাইমার সেট করুন।</p>
          </div>
        </div>
      </main>

      {/* ▬▬▬ ৩. প্রিমিয়াম স্লাইড-আউট প্রোফাইল প্যানেল (Slide-out Customization Drawer) ▬▬▬ */}
      <div className={`fixed inset-0 z-50 transition-all duration-300 ${isProfileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        
        {/* ব্লার ব্যাকগ্রাউন্ড লেয়ার */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsProfileOpen(false)} />

        {/* ডান বা বাম পাশ থেকে স্লাইড হওয়া কন্টেইনার */}
        <div className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#121214] border-l border-zinc-800 p-6 shadow-2xl transition-transform duration-300 ease-out transform ${isProfileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          
          {/* হেডার ও ক্লোজ বাটন */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <h2 className="text-md font-bold text-white flex items-center gap-2">
              <User className="h-4 w-4 text-rose-500" /> প্রোফাইল কাস্টমাইজ
            </h2>
            <button 
              onClick={() => setIsProfileOpen(false)}
              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* প্রোফাইল পিকচার এবং লেভেল স্ট্যাটাস */}
          <div className="flex flex-col items-center my-6">
            <div className="relative group cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-600 to-red-700 flex items-center justify-center font-black text-3xl text-white shadow-[0_0_20px_rgba(225,29,72,0.3)]">
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="h-4 w-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mt-3">{name}</h3>
            <p className="text-xs text-rose-400 font-semibold mt-1 flex items-center gap-1">
              <Award className="h-3.5 w-3.5" /> Focus Cadet - Level 4
            </p>
          </div>

          {/* কাস্টমাইজেশন ফর্ম অপশনস */}
          <div className="space-y-5">
            {/* ১. নাম পরিবর্তনের ইনপুট */}
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">নাম পরিবর্তন করুন</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-white text-sm focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>

            {/* ২. ডেইলি ফোকাস টার্গেট */}
            <div>
              <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-rose-500" /> ডেইলি ফোকাস গোল (ঘণ্টা)
              </label>
              <input 
                type="number" 
                value={dailyGoal} 
                onChange={(e) => setDailyGoal(e.target.value)}
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-white text-sm focus:outline-none focus:border-rose-500 transition-all"
              />
            </div>

            {/* ৩. কারেন্ট লাইভ স্ট্যাটস কার্ড */}
            <div className="p-4 bg-zinc-900/40 rounded-xl border border-zinc-800/60 space-y-2.5">
              <div className="flex justify-between text-xs text-zinc-400">
                <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-orange-500" /> বর্তমান স্ট্রিক:</span>
                <span className="font-bold text-white">7 Days</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400">
                <span>আজকের গোল:</span>
                <span className="font-bold text-rose-400">{dailyGoal} Hours</span>
              </div>
            </div>

            {/* ৪. সেভ বাটন */}
            <button 
              onClick={() => setIsProfileOpen(false)}
              className="w-full py-3 bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white font-bold rounded-xl text-sm transition-all shadow-md active:scale-[0.98]"
            >
              পরিবর্তন সেভ করুন
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
