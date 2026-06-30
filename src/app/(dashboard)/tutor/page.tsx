'use client';

import React, { useState, useRef } from 'react';
import { useAppStore } from '@/store/useStore';
import { TutorAgent } from '@/lib/agents';
import FlashcardDeck from '@/components/shared/FlashcardDeck';
import QuizModal from '@/components/shared/QuizModal';
import { 
  MessageSquare, 
  Send, 
  UploadCloud, 
  FileText, 
  Brain, 
  HelpCircle, 
  Layers, 
  Sparkles,
  BookOpen,
  CheckCircle,
  FileUp,
  RefreshCw
} from 'lucide-react';

export default function AiTutor() {
  const { chats, addChatMessage, uploadedDocuments, addDocument, user } = useAppStore();
  const activeChat = chats['tutor'] || [
    { role: 'assistant', content: 'Hello! I am your AI Study Tutor. Choose a level mode (Beginner, Intermediate, Advanced) and ask me to explain concepts, generate quizzes, or write study flashcards.' }
  ];

  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [inputMsg, setInputMsg] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  
  // Modal states
  const [showFlashcards, setShowFlashcards] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  // File Upload states
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Prompt suggestion chips
  const suggestionPills = [
    'Explain Retrieval Augmented Generation',
    'How do React Server Components work?',
    'Explain time complexity of Binary Search',
    'Write a TypeScript type wrapper example'
  ];

  // Default seed study decks
  const mockFlashcards = [
    { front: 'What is a Transformer model?', back: 'A deep learning model architecture that uses the self-attention mechanism to process input sequences in parallel.' },
    { front: 'Explain RAG (Retrieval Augmented Generation)', back: 'RAG is a technique that retrieves external document context relative to a query to ground LLM completions.' },
    { front: 'What are Server Components?', back: 'React components in Next.js that render on the server, minimizing client-side JS bundles.' }
  ];

  const mockQuizQuestions = [
    { 
      id: 'q1', 
      question: 'What is the main benefit of Next.js Server Actions?', 
      options: ['They speed up web page load times', 'They allow database calls directly inside async component functions', 'They eliminate browser caching', 'They compile Javascript to WASM'], 
      correctAnswer: 'They allow database calls directly inside async component functions', 
      explanation: 'Server Actions let you write database operations in async functions tagged with "use server" that compile into fetch handlers automatically.' 
    },
    { 
      id: 'q2', 
      question: 'Which index structure should you add in PostgreSQL to support fast embeddings matching?', 
      options: ['Hash Index', 'B-Tree Index', 'Vector IVFFlat Index', 'GIN Index'], 
      correctAnswer: 'Vector IVFFlat Index', 
      explanation: 'IVFFlat is a high-speed vector index in pgvector that divides embeddings into lists for faster approximate nearest neighbor search.' 
    }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMsg;
    if (!text.trim()) return;
    
    setInputMsg('');
    setIsSending(true);

    addChatMessage('tutor', { role: 'user', content: text });

    // RAG Context attachment
    let fullPrompt = text;
    if (activeDocId) {
      const activeDoc = uploadedDocuments.find(d => d.id === activeDocId);
      if (activeDoc) {
        fullPrompt = `[Context Document: ${activeDoc.name} - Text snippet: ${activeDoc.textContent.substring(0, 1000)}]\n\nUser Question: ${text}\n\nPlease reference facts from the context above. Provide citations matching [1] or similar where appropriate.`;
      }
    }

    try {
      const response = await TutorAgent.ask(fullPrompt, level);
      const textReply = typeof response === 'string' ? response : (response.text || JSON.stringify(response));
      addChatMessage('tutor', { role: 'assistant', content: textReply });
    } catch (e) {
      console.error(e);
      addChatMessage('tutor', { role: 'assistant', content: 'Sorry, I encountered an error while processing your prompt. Please check your settings.' });
    } finally {
      setIsSending(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setIsUploading(true);

    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = (event.target?.result as string) || `Raw content of ${file.name}`;
        const newDoc = {
          id: `doc-${Date.now()}`,
          name: file.name,
          size: `${Math.round(file.size / 1024)} KB`,
          summary: `Summary of uploaded study notes for ${file.name}. Ready for vector queries.`,
          textContent: text,
          createdAt: new Date().toISOString()
        };
        addDocument(newDoc);
        setActiveDocId(newDoc.id);
        setIsUploading(false);
      };
      reader.readAsText(file);
    } catch (err) {
      console.error(err);
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Modals */}
      {showFlashcards && (
        <FlashcardDeck 
          cards={mockFlashcards} 
          onClose={() => setShowFlashcards(false)} 
        />
      )}

      {showQuiz && (
        <QuizModal 
          quizTitle="AI Tutor practice quiz" 
          questions={mockQuizQuestions} 
          onClose={() => setShowQuiz(false)} 
        />
      )}

      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <Brain className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">AI Tutor Playground</h1>
          <p className="text-xs text-slate-400 font-medium">Explain complex topics, upload papers for vector lookup, and generate active recall flashcards.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: RAG Document Assistant */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-[520px]">
          <div className="space-y-4 grow overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-bold text-white">Document Assistant (RAG)</span>
              <span className="text-[10px] text-slate-500 font-semibold">{uploadedDocuments.length} Uploaded</span>
            </div>

            {/* Upload Area */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-white/10 hover:border-indigo-500/40 rounded-lg p-4 text-center cursor-pointer bg-slate-950/20 hover:bg-slate-900/10 transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <UploadCloud className="h-7 w-7 text-indigo-400" />
              <span className="text-xs font-bold text-slate-300">Upload PDF, DOCX or Notes</span>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-semibold">Max size 5MB</span>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".txt,.pdf,.docx,.md"
                className="hidden"
              />
            </div>

            {/* Document list */}
            <div className="grow overflow-y-auto space-y-2 mt-2 pr-1">
              {isUploading && (
                <div className="p-3 rounded-lg border border-white/5 bg-slate-950/60 animate-pulse text-xs text-slate-400">
                  Parsing uploaded document structure...
                </div>
              )}
              
              {uploadedDocuments.length > 0 ? (
                uploadedDocuments.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => setActiveDocId(doc.id === activeDocId ? null : doc.id)}
                    className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-start gap-3 ${
                      doc.id === activeDocId 
                        ? 'bg-indigo-600/10 border-indigo-500/40 text-indigo-300' 
                        : 'bg-slate-950/40 border-white/5 hover:border-white/10 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    <FileText className="h-4.5 w-4.5 text-indigo-400 shrink-0 mt-0.5" />
                    <div className="flex flex-col truncate">
                      <span className="font-bold text-white truncate">{doc.name}</span>
                      <span className="text-[9px] text-slate-500 mt-0.5">{doc.size} • Click to select RAG context</span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center text-slate-500 py-12 text-xs flex flex-col items-center justify-center gap-1">
                  <FileUp className="h-8 w-8 text-slate-700 mb-1" />
                  <span>No documents parsed yet.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Chat Playground */}
        <div className="lg:col-span-2 glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-[520px]">
          
          {/* Chat Settings Header */}
          <div className="px-1 pb-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-indigo-400" />
              <span className="text-xs font-bold text-slate-300">Tutor Session</span>
            </div>

            {/* Level toggle */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-white/5">
              {(['Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLevel(lvl)}
                  className={`text-[10px] font-bold px-2 py-1 rounded transition-all cursor-pointer ${
                    lvl === level ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Messages list */}
          <div className="grow overflow-y-auto p-4 space-y-4 my-2 pr-1 text-xs">
            {activeChat.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 font-bold ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-indigo-950 border border-indigo-500/20 text-indigo-400'
                }`}>
                  {msg.role === 'user' ? 'U' : 'T'}
                </div>
                <div className={`p-3 rounded-lg leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-slate-900/60 border border-white/5 text-slate-200 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {isSending && (
              <div className="flex gap-3 max-w-[80%] mr-auto animate-pulse">
                <div className="h-8 w-8 rounded-full bg-indigo-950 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">T</div>
                <div className="p-3 rounded-lg bg-slate-900/40 border border-white/5 text-slate-500 rounded-tl-none flex items-center gap-1">
                  <span>Thinking</span>
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
          </div>

          {/* Quick study tools + Chat Input form */}
          <div className="pt-3 border-t border-white/10 space-y-3">
            {/* Suggestions Chips */}
            <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
              {suggestionPills.map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(pill)}
                  disabled={isSending}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-slate-900 border border-white/5 hover:border-indigo-500/30 text-[10px] text-slate-450 hover:text-white transition-all cursor-pointer"
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Quick Tools Trigger */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowQuiz(true)}
                disabled={isSending}
                className="px-3 py-1.5 rounded bg-slate-950 border border-white/5 text-[10px] font-bold text-amber-400 hover:bg-slate-900 transition-all flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="h-3 w-3" /> Practice Quiz Modal
              </button>
              <button
                onClick={() => setShowFlashcards(true)}
                disabled={isSending}
                className="px-3 py-1.5 rounded bg-slate-950 border border-white/5 text-[10px] font-bold text-indigo-400 hover:bg-slate-900 transition-all flex items-center gap-1 cursor-pointer"
              >
                <Layers className="h-3 w-3" /> Study Flashcards 3D
              </button>
            </div>

            {/* Input bar */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder={activeDocId ? "Ask tutor about the active document notes..." : "Explain System Design / generate flashcards..."}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="grow text-xs bg-slate-900/80 border border-white/10 text-white rounded-lg px-4 py-2.5 outline-none focus:border-indigo-500/50"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={isSending || !inputMsg.trim()}
                className="px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-lg transition-all font-bold text-xs flex items-center gap-1 shadow-md shadow-indigo-950/20"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
