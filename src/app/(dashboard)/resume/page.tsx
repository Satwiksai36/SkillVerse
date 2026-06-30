'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { ResumeAgent } from '@/lib/agents';
import { 
  FileText, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  Award, 
  Plus, 
  Trash2,
  RefreshCw
} from 'lucide-react';

export default function ResumeBuilder() {
  const { user, addXp } = useAppStore();
  const [summary, setSummary] = useState('Enthusiastic developer training in modern web interfaces, React components, and logic orchestration.');
  const [experience, setExperience] = useState('Junior Frontend Associate • techLab (6 Months)\n- Handled React button states and styling integrations.\n- Configured UI dashboard modules.');
  const [projectsText, setProjectsText] = useState('SkillVerse LMS Platform\n- Built full-stack features with Next.js 15 and Tailwind.');
  const [skillsText, setSkillsText] = useState(user.currentSkills.join(', '));
  
  // Evaluation States
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<any>(null);

  const handleEvaluate = async () => {
    setIsEvaluating(true);
    const resumePayload = `${summary}\n\nExperience:\n${experience}\n\nProjects:\n${projectsText}\n\nSkills:\n${skillsText}`;
    
    try {
      const response = await ResumeAgent.evaluate(resumePayload, user.targetRole);
      setEvalResult(response);
      addXp(80);
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleExportPdf = () => {
    // Elegant window printing focus or file generation
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">AI Resume & Portfolio Builder</h1>
          <p className="text-xs text-slate-400 font-medium">Verify your profile against ATS keywords and generate exportable portfolio summaries in one click.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Editor Inputs (2/3 width) */}
        <div className="lg:col-span-2 glass-panel border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
            <h3 className="text-sm font-bold text-white">ATS CV Content</h3>
            <button
              onClick={handleExportPdf}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Export PDF (window.print)
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400">Professional Summary:</label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full min-h-[70px] p-3 text-xs bg-slate-950/80 border border-white/10 rounded-lg text-slate-100 outline-none focus:border-indigo-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400">Work Experience Summary:</label>
              <textarea
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full min-h-[100px] p-3 text-xs bg-slate-950/80 border border-white/10 rounded-lg text-slate-100 outline-none focus:border-indigo-500/50 font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400">Completed Projects Portfolio:</label>
              <textarea
                value={projectsText}
                onChange={(e) => setProjectsText(e.target.value)}
                className="w-full min-h-[90px] p-3 text-xs bg-slate-950/80 border border-white/10 rounded-lg text-slate-100 outline-none focus:border-indigo-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400">Skills (Comma Separated):</label>
              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className="w-full p-3 text-xs bg-slate-950/80 border border-white/10 rounded-lg text-slate-100 outline-none focus:border-indigo-500/50"
              />
            </div>
          </div>
        </div>

        {/* ATS Evaluation Feedback (1/3 width) */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-full min-h-[440px]">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
              <span className="text-xs font-bold text-white">ATS AI Evaluator</span>
              <span className="text-[10px] text-slate-400">Target: {user.targetRole}</span>
            </div>

            {evalResult ? (
              <div className="space-y-5">
                {/* Score */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                  <span className="text-xs font-bold">ATS Compatability score:</span>
                  <span className="text-2xl font-black">{evalResult.score}%</span>
                </div>

                {/* Suggestions list */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Recommendations:</span>
                  <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto pr-1 text-[11px] leading-relaxed">
                    {evalResult.suggestions.map((sug: any, idx: number) => (
                      <div key={idx} className="p-2.5 rounded bg-slate-950/60 border border-white/5 space-y-1">
                        <span className="font-bold text-white text-[10px] uppercase tracking-wide">{sug.section}</span>
                        <p className="text-slate-400">{sug.message}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Keyword matches */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Matched Keywords:</span>
                  <div className="flex flex-wrap gap-1">
                    {evalResult.atsMatches.map((kw: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-full py-16 text-slate-400">
                <Sparkles className="h-8 w-8 text-indigo-400 mb-2 animate-pulse" />
                <h4 className="text-xs font-semibold text-white">Analysis Waiting</h4>
                <p className="text-[10px] text-slate-500 mt-1 max-w-xs leading-normal">
                  Write down details inside the resume forms and click compile to assess keywords suitability.
                </p>
              </div>
            )}
          </div>

          <button
            onClick={handleEvaluate}
            disabled={isEvaluating}
            className="w-full mt-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-indigo-950/20"
          >
            {isEvaluating ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Scanning Keywords...
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" /> Analyze Resume Compatibility
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
