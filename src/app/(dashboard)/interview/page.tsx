'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useStore';
import { MockDb, MockInterviewSession } from '@/lib/mockDb';
import VoiceSimulator from '@/components/shared/VoiceSimulator';
import { Mic, Play, RefreshCw, Award, ShieldAlert, History } from 'lucide-react';

export default function MockInterview() {
  const { user } = useAppStore();
  const [activeType, setActiveType] = useState<'TECHNICAL' | 'HR' | 'PRODUCT' | null>(null);
  const [sessionHistory, setSessionHistory] = useState<MockInterviewSession[]>([]);

  const fetchHistory = async () => {
    const data = await MockDb.getInterviewSessions(user.userId);
    setSessionHistory(data);
  };

  useEffect(() => {
    fetchHistory();
  }, [user.userId]);

  const handleCompleteSession = async (response: any) => {
    // Save to simulated database
    await MockDb.saveInterviewSession(user.userId, {
      type: activeType!,
      questions: response.questions || ['Question 1', 'Question 2'],
      responses: response.responses || ['Answer 1', 'Answer 2'],
      feedback: response.feedback,
      scores: response.scores
    });
    // Reload local history list
    fetchHistory();
    setActiveType(null);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <Mic className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">AI Mock Interview Coach</h1>
          <p className="text-xs text-slate-400 font-medium">Practice standard interview paths using voice recordings and get analytical scoring reviews.</p>
        </div>
      </div>

      {!activeType ? (
        /* Main Catalog & History Panel */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Cards (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { type: 'TECHNICAL' as const, label: 'Technical Path', desc: 'Algorithm logic, JS components, syntax data structure queries.' },
                { type: 'HR' as const, label: 'HR & Behavior', desc: 'Company fit, conflict solutions, career goals and aspirations.' },
                { type: 'PRODUCT' as const, label: 'Product Logic', desc: 'Case studies, telemetry prioritization, user metrics strategies.' }
              ].map((item, idx) => (
                <div key={idx} className="glass-panel border border-white/10 p-5 rounded-xl flex flex-col justify-between h-[190px]">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-indigo-400">Mock Session</span>
                    <h3 className="text-sm font-bold text-white">{item.label}</h3>
                    <p className="text-[11px] text-slate-400 leading-normal">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setActiveType(item.type)}
                    className="w-full mt-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-bold transition-all shadow-md shadow-indigo-950/20 flex items-center justify-center gap-1"
                  >
                    <Play className="h-3 w-3 fill-white" /> Start Practice
                  </button>
                </div>
              ))}
            </div>

            {/* Simulated readiness checklist */}
            <div className="glass-panel border border-white/5 rounded-xl p-5 space-y-3">
              <span className="text-xs font-bold text-white">Interview Readiness Checklist</span>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'Technical Core Readiness', checked: user.currentSkills.length > 2, msg: 'Complete assessments to unlock' },
                  { label: 'Speech Clarity Score', checked: sessionHistory.length > 0, msg: 'Verify with 1 voice mock session' },
                  { label: 'Placement Eligibility', checked: user.xp >= 300, msg: 'Reach Builder level (300 XP) to unlock' }
                ].map((check, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded bg-slate-950/50 border border-white/5 text-xs">
                    <span className="text-slate-300 font-medium">{check.label}</span>
                    <span className={`text-[10px] font-semibold ${check.checked ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {check.checked ? 'Completed ✓' : check.msg}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Practice History sidebar (1/3 width) */}
          <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-full min-h-[380px]">
            <div className="space-y-4 grow overflow-hidden flex flex-col">
              <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
                <History className="h-4.5 w-4.5 text-indigo-400" />
                <span className="text-xs font-bold text-white">Recent Scorecards</span>
              </div>

              {/* History list */}
              <div className="grow overflow-y-auto space-y-2.5 pr-1">
                {sessionHistory.length > 0 ? (
                  sessionHistory.map((sess) => (
                    <div key={sess.id} className="p-3 rounded-lg bg-slate-950/60 border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between items-center text-[10px] font-bold">
                        <span className="text-indigo-400">{sess.type} ROUND</span>
                        <span className="text-slate-500">{new Date(sess.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-900/40 p-2 rounded">
                        <div>Tech: <strong className="text-white">{sess.scores?.technical}%</strong></div>
                        <div>Comm: <strong className="text-white">{sess.scores?.communication}%</strong></div>
                        <div>Confidence: <strong className="text-white">{sess.scores?.confidence}%</strong></div>
                        <div>Overall: <strong className="text-white">{sess.scores?.overall}%</strong></div>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                        {sess.feedback}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-slate-500 py-12 text-xs flex flex-col items-center justify-center gap-1.5 h-full">
                    <ShieldAlert className="h-8 w-8 text-slate-700" />
                    <span>No mock evaluations yet. Start a session to generate a scorecard.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Active Recording Simulation Workspace */
        <div className="space-y-6 max-w-3xl mx-auto">
          <button 
            onClick={() => setActiveType(null)}
            className="text-xs text-slate-400 hover:text-white transition-all flex items-center gap-1 border-b border-white/5 pb-2"
          >
            ← Cancel Session
          </button>
          
          <VoiceSimulator type={activeType} onComplete={handleCompleteSession} />
        </div>
      )}
    </div>
  );
}
