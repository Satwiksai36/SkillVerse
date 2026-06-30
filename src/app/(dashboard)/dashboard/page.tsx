'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useStore';
import { RecommendationAgent, AIOrchestrator } from '@/lib/agents';
import { 
  Trophy, 
  Flame, 
  Sparkles, 
  Map, 
  GraduationCap, 
  MessageSquare, 
  TrendingUp,
  Brain,
  HelpCircle,
  Play,
  Send,
  UserCheck
} from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboard() {
  const { user, addXp } = useAppStore();
  const [recommendations, setRecommendations] = useState<any>(null);
  const [mentorInput, setMentorInput] = useState('');
  const [mentorReply, setMentorReply] = useState<string>('Hello! I am your AI Career Mentor. Ask me anything like "What should I learn next?" or "Am I ready for internships?"');
  const [isMentorLoading, setIsMentorLoading] = useState(false);

  useEffect(() => {
    async function fetchRecs() {
      const recs = await RecommendationAgent.getRecommendations(user.userId);
      setRecommendations(recs);
    }
    fetchRecs();
  }, [user.userId, user.xp]);

  const handleAskMentor = async (textQuery?: string) => {
    const query = textQuery || mentorInput;
    if (!query.trim()) return;
    setIsMentorLoading(true);
    setMentorInput('');
    setMentorReply('Let me analyze your profile and skills...');
    
    const response = await AIOrchestrator.handleQuery(user.userId, query);
    setMentorReply(response.reply);
    setIsMentorLoading(false);
    
    // Add small XP reward for interacting with the AI Mentor
    addXp(15);
  };

  return (
    <div className="space-y-6">
      {/* Header Profile Greeting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-xl glass-panel border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-32 w-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div>
          <h1 className="text-2xl font-black text-white">Welcome Back, Learner!</h1>
          <p className="text-sm text-slate-400">Target Role: <span className="text-indigo-400 font-bold">{user.targetRole}</span> • Ready to level up your career?</p>
        </div>
        <div className="flex items-center gap-2">
          <Link 
            href="/roadmaps" 
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-900/30 flex items-center gap-1.5"
          >
            <Map className="h-3.5 w-3.5" /> View Active Roadmap
          </Link>
        </div>
      </div>

      {/* Grid: 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Stats and Recommendations (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl glass-card flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Level Badge</span>
                <span className="text-lg font-black text-white mt-1">{user.level}</span>
              </div>
              <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
                <Trophy className="h-5 w-5" />
              </div>
            </div>

            <div className="p-4 rounded-xl glass-card flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total XP</span>
                <span className="text-lg font-black text-white mt-1">{user.xp} XP</span>
              </div>
              <div className="h-10 w-10 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>

            <div className="p-4 rounded-xl glass-card flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Consistency</span>
                <span className="text-lg font-black text-white mt-1">{user.streak} Days</span>
              </div>
              <div className="h-10 w-10 bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-lg flex items-center justify-center">
                <Flame className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* AI recommendations widget */}
          <div className="p-6 rounded-xl glass-panel border border-white/10 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Sparkles className="h-5 w-5 text-indigo-400" />
              <h3 className="text-base font-bold text-white">AI Personalized Path Recommendations</h3>
            </div>

            {recommendations ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Lessons */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-300 block">Recommended Lessons:</span>
                  {recommendations.nextLessons.map((les: any) => (
                    <Link
                      key={les.id}
                      href={`/courses?course=${les.courseId}`}
                      className="p-3 rounded-lg bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 flex items-center justify-between text-xs transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <GraduationCap className="h-4 w-4 text-indigo-400" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-white">{les.title}</span>
                          <span className="text-[10px] text-slate-500">Duration: {les.durationMin} min</span>
                        </div>
                      </div>
                      <Play className="h-3 w-3 fill-slate-400 text-slate-400" />
                    </Link>
                  ))}
                </div>

                {/* Projects & Quiz */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-300 block">Next Practical Milestone:</span>
                    <Link
                      href="/courses"
                      className="p-3 rounded-lg bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 flex items-center justify-between text-xs transition-all"
                    >
                      <div className="flex items-center gap-2.5">
                        <TrendingUp className="h-4 w-4 text-purple-400" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-white">{recommendations.nextProjects[0]?.title}</span>
                          <span className="text-[10px] text-slate-500">Valued at {recommendations.nextProjects[0]?.value}% Portfolio score</span>
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-300 block">Next Quiz Topic:</span>
                    <Link
                      href="/assessments"
                      className="p-3 rounded-lg bg-slate-950/60 border border-white/5 hover:border-indigo-500/30 flex items-center justify-between text-xs transition-all animate-pulse"
                    >
                      <div className="flex items-center gap-2.5">
                        <Brain className="h-4 w-4 text-amber-400" />
                        <div className="flex flex-col">
                          <span className="font-semibold text-white">{recommendations.nextQuiz?.title}</span>
                          <span className="text-[10px] text-slate-500">Skill verification MCQ assessment</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-28 bg-slate-900/40 animate-pulse rounded-lg border border-white/5" />
            )}
          </div>
        </div>

        {/* Right Side: AI Mentor Agent (1 col) */}
        <div className="space-y-6">
          <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col h-full justify-between min-h-[380px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-indigo-400 animate-pulse" />
                  <div>
                    <h3 className="text-sm font-bold text-white">AI Mentor Agent</h3>
                    <span className="text-[9px] uppercase tracking-wider font-semibold text-emerald-400 flex items-center gap-1">
                      <UserCheck className="h-2.5 w-2.5" /> Online
                    </span>
                  </div>
                </div>
              </div>

              {/* Mentor response bubble */}
              <div className="p-4 rounded-lg bg-slate-950/80 border border-white/5 text-xs leading-relaxed text-slate-350 min-h-[160px] max-h-[220px] overflow-y-auto">
                {isMentorLoading ? (
                  <div className="flex items-center gap-1 text-slate-500 animate-pulse font-medium">
                    <span>Analyzing profile metadata</span>
                    <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{mentorReply}</p>
                )}
              </div>
            </div>

            {/* Suggestions Chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Am I ready for internships?', 'What should I learn next?', 'Optimize my resume'].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAskMentor(chip)}
                  disabled={isMentorLoading}
                  className="px-2 py-0.5 rounded-full bg-slate-900 border border-white/5 hover:border-indigo-500/35 text-[9px] text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input form */}
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={mentorInput}
                onChange={(e) => setMentorInput(e.target.value)}
                placeholder="Ask me: What should I learn next?..."
                onKeyDown={(e) => e.key === 'Enter' && handleAskMentor()}
                className="grow text-xs bg-slate-900/80 border border-white/10 text-white rounded-lg px-3 py-2 outline-none focus:border-indigo-500/50"
              />
              <button
                onClick={() => handleAskMentor()}
                disabled={isMentorLoading || !mentorInput.trim()}
                className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-lg transition-all"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
