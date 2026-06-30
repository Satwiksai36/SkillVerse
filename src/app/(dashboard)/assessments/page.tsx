'use client';

import React, { useState, useEffect } from 'react';
import { MockDb, MockAssessment } from '@/lib/mockDb';
import { useAppStore } from '@/store/useStore';
import CodeWorkspace from '@/components/shared/CodeWorkspace';
import { 
  CheckSquare, 
  HelpCircle, 
  ChevronRight, 
  Award, 
  Brain, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  Play
} from 'lucide-react';

export default function AssessmentsPage() {
  const { addXp } = useAppStore();
  const [assessments, setAssessments] = useState<MockAssessment[]>([]);
  const [activeAssessment, setActiveAssessment] = useState<MockAssessment | null>(null);
  
  // MCQ evaluation state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [attemptResult, setAttemptResult] = useState<{ score: number; feedback: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadAssessments() {
      const data = await MockDb.getAssessments();
      setAssessments(data);
    }
    loadAssessments();
  }, []);

  const handleSelectAssessment = (assess: MockAssessment) => {
    setActiveAssessment(assess);
    setAnswers({});
    setAttemptResult(null);
  };

  const handleSelectOption = (questionId: string, option: string) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  const handleSubmitMCQ = async () => {
    if (!activeAssessment) return;
    setIsSubmitting(true);
    
    let correctCount = 0;
    const questions = activeAssessment.questions;
    
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    
    // Simulate AI Agent giving assessment feedback
    setTimeout(() => {
      const feedback = score >= 80 
        ? `Excellent! You scored ${score}% and matched the threshold. You have a solid grasp of this skill. Let's tackle intermediate projects.`
        : `You scored ${score}%. Good effort, but we suggest reviewing the foundation modules. Review the explanations below and try again.`;
      
      setAttemptResult({ score, feedback });
      setIsSubmitting(false);
      addXp(50 + Math.floor(score * 0.5));
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <CheckSquare className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Adaptive Skill Assessments</h1>
          <p className="text-xs text-slate-400 font-medium">Verify your technical aptitude, domain logic, and programming skills to unlock readiness certificates.</p>
        </div>
      </div>

      {!activeAssessment ? (
        /* Assessment Catalog List */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assessments.map((assess) => (
            <div key={assess.id} className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-[220px]">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {assess.type}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {assess.durationMin}m
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">{assess.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{assess.description}</p>
              </div>

              <div className="pt-4 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => handleSelectAssessment(assess)}
                  className="px-4. py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-950/20 flex items-center gap-1.5"
                >
                  <Play className="h-3 w-3 fill-white" /> Start Assessment
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Active assessment workspace */
        <div className="space-y-6">
          <button 
            onClick={() => setActiveAssessment(null)}
            className="text-xs text-slate-400 hover:text-white transition-all flex items-center gap-1 border-b border-white/5 pb-2"
          >
            ← Back to Assessments
          </button>

          {activeAssessment.type === 'CODING' ? (
            /* Render Coding Split Editor Workspace */
            <CodeWorkspace 
              question={activeAssessment.questions[0]} 
              onComplete={() => {
                // Assessment evaluation completed
              }}
            />
          ) : (
            /* Render standard MCQ layout */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Question list (2/3 width) */}
              <div className="lg:col-span-2 glass-panel border border-white/10 rounded-xl p-6 space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                  <h3 className="text-base font-bold text-white">{activeAssessment.title}</h3>
                  <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">MCQ</span>
                </div>

                {!attemptResult ? (
                  <div className="space-y-6">
                    {activeAssessment.questions.map((q, idx) => (
                      <div key={q.id} className="space-y-3">
                        <span className="text-xs font-bold text-slate-300 block">Question {idx+1}: {q.question}</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {q.options.map((opt: string, oIdx: number) => {
                            const isSelected = answers[q.id] === opt;
                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleSelectOption(q.id, opt)}
                                className={`text-left p-3 rounded-lg text-xs transition-all border ${
                                  isSelected 
                                    ? 'bg-indigo-600/10 border-indigo-500 text-indigo-300' 
                                    : 'bg-slate-950/40 border-white/5 hover:border-white/10 text-slate-400 hover:text-slate-300'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                    
                    <button
                      onClick={handleSubmitMCQ}
                      disabled={isSubmitting || Object.keys(answers).length < activeAssessment.questions.length}
                      className="w-full mt-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-950/20 transition-all"
                    >
                      {isSubmitting ? 'Evaluating...' : 'Submit Answers & Calculate Readiness'}
                    </button>
                  </div>
                ) : (
                  /* Post-Quiz review options and explanations */
                  <div className="space-y-6">
                    <div className="space-y-5">
                      <span className="text-xs font-bold text-slate-300 block">Review Answers:</span>
                      {activeAssessment.questions.map((q, idx) => {
                        const userAns = answers[q.id];
                        const isCorrect = userAns === q.correctAnswer;
                        return (
                          <div key={q.id} className="p-4 rounded-lg bg-slate-950/50 border border-white/5 space-y-2">
                            <span className="text-xs font-bold text-white block">Q{idx+1}: {q.question}</span>
                            <div className="text-xs flex flex-wrap gap-x-4 gap-y-1">
                              <span className={isCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                                Your answer: {userAns} {isCorrect ? '✓' : '✗'}
                              </span>
                              {!isCorrect && (
                                <span className="text-emerald-400">Correct: {q.correctAnswer}</span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 mt-2 bg-slate-900/40 p-2.5 rounded leading-relaxed">
                              <strong className="text-indigo-400">Explanation:</strong> {q.explanation}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => handleSelectAssessment(activeAssessment)}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold text-sm border border-slate-700 transition-all"
                    >
                      Retake Quiz Assessment
                    </button>
                  </div>
                )}
              </div>

              {/* Feedback report (1/3 width) */}
              <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between">
                {attemptResult ? (
                  <div className="flex flex-col gap-6 grow">
                    <div className="text-center">
                      <div className="inline-flex h-12 w-12 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 items-center justify-center mb-2">
                        <Award className="h-6 w-6" />
                      </div>
                      <h4 className="text-sm font-bold text-white">Assessment Score</h4>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                      <span className="text-5xl font-black text-white">{attemptResult.score}%</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mt-1">Readiness Quotient</span>
                    </div>

                    <div className="p-4 rounded bg-slate-950/60 border border-white/5 text-xs text-slate-300 leading-relaxed grow">
                      <strong className="text-indigo-400 block mb-1">AI Report:</strong>
                      {attemptResult.feedback}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center h-full text-slate-400 py-12">
                    <Brain className="h-8 w-8 text-slate-700 mb-2 animate-pulse" />
                    <h4 className="text-xs font-semibold text-white">Score Waiting</h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-normal">
                      Submit the active assessment query to compute the technical readiness score.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
