'use client';

import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, RotateCw, CheckCircle } from 'lucide-react';
import { useAppStore } from '@/store/useStore';

interface Flashcard {
  front: string;
  back: string;
}

interface FlashcardDeckProps {
  cards: Flashcard[];
  onClose: () => void;
}

export default function FlashcardDeck({ cards, onClose }: FlashcardDeckProps) {
  const { addXp } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);

  const activeCard = cards[currentIndex] || { front: 'No Card Found', back: 'N/A' };

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
      addXp(50); // Reward 50 XP for finishing study deck
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md glass-panel border border-white/10 rounded-2xl p-6 relative flex flex-col justify-between h-[420px] shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Study Deck
            </span>
            <span className="text-xs text-slate-400">Card {currentIndex + 1} of {cards.length}</span>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!completed ? (
          <>
            {/* 3D Flipping Card Container */}
            <div 
              onClick={() => setIsFlipped(!isFlipped)}
              className="grow flex items-center justify-center my-6 cursor-pointer"
              style={{ perspective: '1000px' }}
            >
              <div 
                className="w-full h-full relative rounded-xl border border-white/10 transition-transform duration-500 flex items-center justify-center p-6 text-center select-none"
                style={{ 
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  background: 'linear-gradient(135deg, rgba(31, 41, 55, 0.6) 0%, rgba(17, 24, 39, 0.7) 100%)'
                }}
              >
                {/* Front Side */}
                <div 
                  className="absolute inset-0 flex flex-col items-center justify-center p-6"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(0deg)'
                  }}
                >
                  <p className="text-sm font-extrabold text-white leading-relaxed">
                    {activeCard.front}
                  </p>
                  <span className="text-[9px] uppercase font-semibold text-indigo-400 flex items-center gap-1 mt-6 opacity-60">
                    <RotateCw className="h-2.5 w-2.5 animate-spin" /> Click card to flip definition
                  </span>
                </div>

                {/* Back Side */}
                <div 
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-indigo-950/40 rounded-xl"
                  style={{ 
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {activeCard.back}
                  </p>
                  <span className="text-[9px] uppercase font-semibold text-emerald-400 mt-6 opacity-60">
                    Concept Mastered
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Pagers */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-4 py-2 bg-slate-900 border border-white/5 hover:border-white/10 text-white rounded-lg text-xs font-bold transition-all disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>

              <button
                onClick={handleNext}
                className="px-4.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-950/20 flex items-center gap-1 cursor-pointer"
              >
                {currentIndex === cards.length - 1 ? 'Finish Study (+50 XP)' : 'Next Card'} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          /* Completion State */
          <div className="grow flex flex-col items-center justify-center text-center gap-4 my-6">
            <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center animate-bounce">
              <CheckCircle className="h-7 w-7" />
            </div>
            <h4 className="text-base font-bold text-white">Study Session Complete!</h4>
            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
              Fantastic work! You have finished this flashcard deck and earned **+50 XP** points. Keep review habits consistent!
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all"
            >
              Close Deck
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
