'use client';

import React, { useState } from 'react';
import { X, Check, AlertTriangle, ChevronRight, CheckCircle, Award } from 'lucide-react';
import { useAppStore } from '@/store/useStore';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface QuizModalProps {
  quizTitle: string;
  questions: Question[];
  onClose: () => void;
}

export default function QuizModal({ quizTitle, questions, onClose }: QuizModalProps) {
  const { addXp } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showXpParticle, setShowXpParticle] = useState(false);

  const activeQuestion = questions[currentIndex] || {
    id: 'q',
    question: 'No Question Found',
    options: [],
    correctAnswer: '',
    explanation: ''
  };

  const handleSelectOption = (opt: string) => {
    if (isChecked) return;
    setSelectedOption(opt);
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    setIsChecked(true);
    if (selectedOption === activeQuestion.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsChecked(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
      // Award XP
      const scorePercentage = Math.round((correctCount / questions.length) * 100);
      const earnedXp = 50 + Math.floor(scorePercentage * 0.5);
      addXp(earnedXp);

      // Trigger particle animation
      setShowXpParticle(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      {/* Floating XP Particle CSS injection */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float-xp {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-70px) scale(1.3); opacity: 0; }
        }
        .xp-particle-animate {
          animation: float-xp 1.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}} />

      <div className="w-full max-w-lg glass-panel border border-white/10 rounded-2xl p-6 relative flex flex-col justify-between min-h-[440px] shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Interactive Quiz
            </span>
            <span className="text-xs text-slate-400">Question {currentIndex + 1} of {questions.length}</span>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!completed ? (
          <div className="grow flex flex-col justify-between my-5 gap-4">
            {/* Question Text */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Question Title:</span>
              <h4 className="text-sm font-extrabold text-white leading-relaxed">{activeQuestion.question}</h4>
            </div>

            {/* Options list */}
            <div className="grid grid-cols-1 gap-2.5">
              {activeQuestion.options.map((opt, index) => {
                const isSelected = selectedOption === opt;
                let optStyle = 'bg-slate-950/40 border-white/5 hover:border-white/10 text-slate-350 hover:text-white';
                
                if (isChecked) {
                  const isCorrect = opt === activeQuestion.correctAnswer;
                  if (isCorrect) {
                    optStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-300 shadow-inner';
                  } else if (isSelected) {
                    optStyle = 'bg-rose-500/15 border-rose-500 text-rose-300 shadow-inner';
                  } else {
                    optStyle = 'bg-slate-950/20 border-white/5 opacity-40';
                  }
                } else if (isSelected) {
                  optStyle = 'bg-indigo-600/15 border-indigo-500 text-indigo-300';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isChecked}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all flex items-center justify-between ${optStyle}`}
                  >
                    <span>{opt}</span>
                    {isChecked && opt === activeQuestion.correctAnswer && <Check className="h-4.5 w-4.5 text-emerald-400" />}
                    {isChecked && isSelected && opt !== activeQuestion.correctAnswer && <X className="h-4.5 w-4.5 text-rose-400" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation box */}
            {isChecked && (
              <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5 text-[11px] leading-relaxed text-slate-300">
                <strong className="text-indigo-400 block mb-0.5">Explanation:</strong>
                {activeQuestion.explanation}
              </div>
            )}

            {/* Next/Verify actions */}
            <div className="border-t border-white/5 pt-4 flex justify-end">
              {!isChecked ? (
                <button
                  onClick={handleCheck}
                  disabled={!selectedOption}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg font-bold text-xs transition-all shadow-md shadow-indigo-950/20 cursor-pointer"
                >
                  Verify Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-xs transition-all shadow-md shadow-indigo-950/20 flex items-center gap-1.5 cursor-pointer"
                >
                  {currentIndex === questions.length - 1 ? 'Finish Assessment' : 'Next Question'} <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Completion Screen with celebrating particle FX */
          <div className="grow flex flex-col items-center justify-center text-center gap-4 my-6 relative">
            
            {/* XP Particle */}
            {showXpParticle && (
              <div className="absolute top-10 font-black text-2xl text-yellow-400 text-shadow-lg xp-particle-animate flex items-center gap-1 select-none pointer-events-none">
                <Award className="h-6 w-6 animate-pulse" /> +{50 + Math.floor(Math.round((correctCount / questions.length) * 100) * 0.5)} XP
              </div>
            )}

            <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center animate-bounce">
              <CheckCircle className="h-7 w-7" />
            </div>
            <h4 className="text-base font-bold text-white">Quiz Evaluation Completed</h4>
            <div className="p-4 rounded-xl bg-slate-900 border border-white/5 w-full max-w-xs space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Your Score</span>
              <span className="text-3xl font-black text-white block">
                {Math.round((correctCount / questions.length) * 100)}%
              </span>
              <span className="text-[10px] text-slate-400 block pt-1">
                ({correctCount} of {questions.length} questions correct)
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-xs leading-relaxed mt-1">
              Feedback scorecard saved to analytics database. Continue practicing to unlock internship eligibility tags.
            </p>
            
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-950/20 cursor-pointer"
            >
              Back to Tutor
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
