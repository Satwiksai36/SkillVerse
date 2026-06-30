'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Play, CheckCircle, AlertCircle, RefreshCw, Send } from 'lucide-react';
import { InterviewAgent } from '@/lib/agents';
import { useAppStore } from '@/store/useStore';

interface VoiceSimulatorProps {
  type: 'TECHNICAL' | 'HR' | 'PRODUCT';
  onComplete: (session: any) => void;
}

export default function VoiceSimulator({ type, onComplete }: VoiceSimulatorProps) {
  const { addXp } = useAppStore();
  const [stage, setStage] = useState<'welcome' | 'interviewing' | 'review'>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [transcript, setTranscript] = useState('');
  const [history, setHistory] = useState<Array<{ question: string; answer: string }>>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [waveSpeed, setWaveSpeed] = useState<'slow' | 'mid' | 'fast'>('slow');
  const [feedbackReport, setFeedbackReport] = useState<any>(null);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Web Speech API
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';

        rec.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }
          setTranscript(prev => prev + ' ' + finalTranscript || interimTranscript);
        };

        rec.onerror = (e: any) => {
          console.error('Speech recognition error:', e);
          setIsRecording(false);
        };

        rec.onend = () => {
          setIsRecording(false);
          setWaveSpeed('slow');
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  const startInterview = async () => {
    setIsAiThinking(true);
    setStage('interviewing');
    setHistory([]);
    setTranscript('');
    
    // Call agent for first question
    const firstRound = await InterviewAgent.conduct(type, []);
    setCurrentQuestion(firstRound.nextQuestion);
    setIsAiThinking(false);
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      // Browsers with no Web Speech API (e.g. some Server contexts or restricted environments)
      // Toggle a simulation state where we mock recording and user can also type
      if (isRecording) {
        setIsRecording(false);
        setWaveSpeed('slow');
        setTranscript(prev => prev || "I think that server components are useful because they allow us to render widgets directly on the backend, reducing our JS bundle size and improving overall latency.");
      } else {
        setIsRecording(true);
        setWaveSpeed('fast');
      }
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      setWaveSpeed('slow');
    } else {
      setTranscript('');
      try {
        recognitionRef.current.start();
        setIsRecording(true);
        setWaveSpeed('fast');
      } catch (err) {
        console.error(err);
      }
    }
  };

  const submitAnswer = async () => {
    if (!transcript.trim()) return;

    setIsAiThinking(true);
    const newHistory = [...history, { question: currentQuestion, answer: transcript }];
    setHistory(newHistory);
    setTranscript('');

    const response = await InterviewAgent.conduct(type, newHistory);
    
    if (newHistory.length >= 3) {
      // Finish mock interview and show detailed scores
      setStage('review');
      setFeedbackReport(response);
      onComplete(response);
      addXp(150);
    } else {
      // Move to next question
      setCurrentQuestion(response.nextQuestion);
    }
    setIsAiThinking(false);
  };

  return (
    <div className="glass-panel border border-white/10 rounded-xl p-6 flex flex-col items-center justify-between min-h-[400px]">
      {stage === 'welcome' && (
        <div className="flex flex-col items-center justify-center text-center my-auto max-w-sm">
          <div className="h-16 w-16 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center mb-4">
            <Mic className="h-8 w-8 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-white uppercase tracking-wider">{type} Mock Interview</h3>
          <p className="text-sm text-slate-400 mt-2">
            Practice speaking clearly. This mock is a 3-question session evaluating technical precision, speech clarity, and response confidence.
          </p>
          <button
            onClick={startInterview}
            className="mt-6 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-900/30 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
          >
            <Play className="h-4 w-4 fill-white" /> Start Interview
          </button>
        </div>
      )}

      {stage === 'interviewing' && (
        <div className="flex flex-col w-full gap-6">
          {/* Question card */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 relative">
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">Interviewer Question:</span>
            {isAiThinking && !currentQuestion ? (
              <div className="h-6 w-3/4 bg-slate-800 animate-pulse rounded mt-2" />
            ) : (
              <h4 className="text-base font-bold text-white mt-1 leading-relaxed">
                {currentQuestion || "Preparing question..."}
              </h4>
            )}
          </div>

          {/* Voice Wave Visualizer */}
          <div className="flex flex-col items-center justify-center py-6">
            <div className="flex items-end justify-center gap-1.5 h-16 mb-4">
              {Array.from({ length: 9 }).map((_, i) => {
                const speeds = {
                  slow: 'animate-wave-slow',
                  mid: 'animate-wave-mid',
                  fast: 'animate-wave-fast'
                };
                const speedClass = isRecording ? speeds[waveSpeed] : '';
                const heights = ['h-3', 'h-5', 'h-8', 'h-12', 'h-16', 'h-12', 'h-8', 'h-5', 'h-3'];
                
                return (
                  <div
                    key={i}
                    className={`w-1 rounded-full bg-linear-to-t from-indigo-500 to-purple-500 ${heights[i]} ${speedClass}`}
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                );
              })}
            </div>

            <button
              onClick={toggleRecording}
              disabled={isAiThinking}
              className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
                isRecording 
                  ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-900/30 hover:scale-105 active:scale-95' 
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-900/30 hover:scale-105 active:scale-95'
              }`}
            >
              {isRecording ? <MicOff className="h-6 w-6 text-white" /> : <Mic className="h-6 w-6 text-white" />}
            </button>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2">
              {isRecording ? 'Listening (Click to stop)' : 'Click to answer via Microphone'}
            </span>
          </div>

          {/* Text Transcript */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-400">Response Transcript:</label>
            <div className="relative">
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Microphone transcription will stream here. You can also edit or type your response directly..."
                className="w-full min-h-[90px] p-3 text-sm bg-slate-950/80 border border-white/10 rounded-lg text-slate-100 outline-none focus:border-indigo-500/60 placeholder-slate-600"
              />
            </div>
            
            <div className="flex justify-between items-center text-xs mt-1">
              <span className="text-[10px] text-slate-500">Question {history.length + 1} of 3</span>
              <button
                onClick={submitAnswer}
                disabled={isAiThinking || !transcript.trim()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-indigo-950/20"
              >
                {isAiThinking ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" /> AI Analyzing...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" /> Submit Response
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {stage === 'review' && feedbackReport && (
        <div className="flex flex-col w-full gap-5">
          <div className="text-center">
            <div className="inline-flex h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 items-center justify-center mb-2">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Interview Assessment Complete</h3>
            <p className="text-xs text-slate-400">AI analyzed your answers. Here is your profile feedback.</p>
          </div>

          {/* Scores grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Technical Score', value: feedbackReport.scores?.technical || 80, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
              { label: 'Communication', value: feedbackReport.scores?.communication || 85, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
              { label: 'Confidence', value: feedbackReport.scores?.confidence || 78, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
              { label: 'Overall Readiness', value: feedbackReport.scores?.overall || 81, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20 font-bold' }
            ].map((score, i) => (
              <div key={i} className={`p-3 rounded-lg border flex flex-col items-center justify-center ${score.color}`}>
                <span className="text-[9px] uppercase tracking-wider font-semibold opacity-80 text-center">{score.label}</span>
                <span className="text-2xl font-black mt-1">{score.value}%</span>
              </div>
            ))}
          </div>

          {/* Feedback report content */}
          <div className="p-4 rounded-lg bg-slate-900/60 border border-white/5 max-h-[160px] overflow-y-auto text-xs leading-relaxed text-slate-300">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">AI Coach Evaluation:</span>
            {feedbackReport.feedback}
          </div>

          <button
            onClick={() => setStage('welcome')}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold text-sm border border-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="h-4 w-4" /> Start Another Practice Session
          </button>
        </div>
      )}
    </div>
  );
}
