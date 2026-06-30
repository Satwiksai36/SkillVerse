'use client';

import React from 'react';
import { useAppStore } from '@/store/useStore';
import { Flame, Trophy, Award, LogOut, ArrowRight, User } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const { user, addXp } = useAppStore();

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Master': return 'from-red-500 to-purple-600';
      case 'Expert': return 'from-amber-400 to-red-500';
      case 'Builder': return 'from-blue-500 to-indigo-600';
      case 'Explorer': return 'from-teal-400 to-emerald-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  // Helper to trigger dummy XP gain for testing gamification
  const triggerDemoXp = () => {
    const res = addXp(45);
    if (res.levelUp) {
      alert(`🎉 Level Up! You are now an AI ${res.newLevel}!`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/8 bg-slate-950/70 backdrop-blur-md px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-linear-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            S
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Skill<span className="text-indigo-400">Verse</span>
          </span>
        </Link>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          AI LMS
        </span>
      </div>

      <div className="flex items-center gap-6">
        {/* Gamification Streak & XP */}
        <div className="hidden md:flex items-center gap-4">
          {/* Streak */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 shadow-sm" title="Active Daily Learning Streak">
            <Flame className="h-4 w-4 fill-orange-400/30 animate-pulse" />
            <span className="text-xs font-semibold">{user.streak} Day Streak</span>
          </div>

          {/* XP Gauge */}
          <div className="flex flex-col gap-1 w-36">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
              <span>{user.xp} XP</span>
              <span>Next Level</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700">
              <div 
                className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${Math.min(100, (user.xp % 300) / 3)}%` }}
              />
            </div>
          </div>

          {/* Level badge */}
          <button 
            onClick={triggerDemoXp}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full bg-linear-to-r ${getLevelColor(user.level)} text-white font-bold text-xs shadow-md shadow-purple-900/20 hover:scale-105 active:scale-95 transition-all`}
            title="Click to gain +45 XP for demo"
          >
            <Trophy className="h-3 w-3" />
            <span>{user.level}</span>
          </button>
        </div>

        {/* Profile menu details */}
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-semibold text-white">{user.email.split('@')[0]}</span>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{user.role}</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-semibold shadow-inner">
            <User className="h-4 w-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
