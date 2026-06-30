'use client';

import React, { useState } from 'react';
import { runCode, RunResult } from '@/lib/codeRunner';
import { useAppStore } from '@/store/useStore';
import { Play, CheckSquare, Terminal, Award, HelpCircle, Code } from 'lucide-react';

interface CodeWorkspaceProps {
  question: {
    id: string;
    question: string;
    codeTemplate?: string;
    testCases: Array<{ input: string; expectedOutput: string }>;
    explanation: string;
  };
  onComplete: () => void;
}

type Language = 'javascript' | 'python' | 'java' | 'cpp' | 'sql';

export default function CodeWorkspace({ question, onComplete }: CodeWorkspaceProps) {
  const { addXp } = useAppStore();
  const [language, setLanguage] = useState<Language>('javascript');
  const [code, setCode] = useState(question.codeTemplate || `function findSumPairs(numbers, target) {\n  // Write JavaScript code here\n  return [];\n}`);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [terminalTab, setTerminalTab] = useState<'console' | 'testcases'>('testcases');

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    // Load default template based on language selection
    if (lang === 'javascript') {
      setCode(`function findSumPairs(numbers, target) {\n  // Write JavaScript code here\n  return [];\n}`);
    } else if (lang === 'python') {
      setCode(`def findSumPairs(numbers, target):\n    # Write Python code here\n    return []`);
    } else if (lang === 'java') {
      setCode(`public class Solution {\n    public List<List<Integer>> findSumPairs(int[] numbers, int target) {\n        // Write Java code here\n        return new ArrayList<>();\n    }\n}`);
    } else if (lang === 'cpp') {
      setCode(`#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> findSumPairs(vector<int>& numbers, int target) {\n        // Write C++ code here\n        return {};\n    }\n};`);
    } else if (lang === 'sql') {
      setCode(`-- Write SQL query here\nSELECT * FROM numbers WHERE value = target;`);
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setTerminalTab('console');
    
    // Evaluate code
    const result = await runCode(language, code, question.testCases);
    setRunResult(result);
    setIsRunning(false);

    if (result.success) {
      // Award XP
      addXp(120);
      onComplete();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[500px]">
      {/* Left Pane: Question Details & Testcases */}
      <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex flex-col gap-4 overflow-y-auto max-h-[360px] pr-2">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded">
                Coding Challenge
              </span>
              <span className="text-xs text-slate-400">Problem ID: {question.id}</span>
            </div>
            <h3 className="text-base font-bold text-white">Find Sum Pairs</h3>
          </div>

          <div className="text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-lg border border-white/5">
            <p className="whitespace-pre-wrap">{question.question}</p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400">Example Input / Output:</span>
            {question.testCases.map((tc, index) => (
              <div key={index} className="flex flex-col gap-1 p-2.5 rounded bg-slate-950/60 border border-white/5 font-mono text-xs">
                <div><span className="text-indigo-400">Input:</span> {tc.input}</div>
                <div><span className="text-emerald-400">Expected:</span> {tc.expectedOutput}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 bg-slate-900/10 mt-4 flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-slate-500" />
          <span className="text-[10px] text-slate-400 leading-tight">
            Auto-evaluation will execute your code against all test cases. Solve logic cleanly.
          </span>
        </div>
      </div>

      {/* Right Pane: Code Editor & Terminal Logs */}
      <div className="glass-panel border border-white/10 rounded-xl flex flex-col justify-between overflow-hidden">
        {/* Editor Header */}
        <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-bold text-slate-300">Code Workspace</span>
          </div>

          {/* Language Selector */}
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as Language)}
            className="text-xs bg-slate-900 border border-white/10 text-slate-200 px-2 py-1 rounded outline-none cursor-pointer focus:border-indigo-500/50"
          >
            <option value="javascript">JavaScript (Node)</option>
            <option value="python">Python 3 (Sandbox)</option>
            <option value="java">Java 17 (Simulated)</option>
            <option value="cpp">C++ 20 (Simulated)</option>
            <option value="sql">SQL (Postgres)</option>
          </select>
        </div>

        {/* Editor Area */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="grow min-h-[220px] p-4 text-xs font-mono bg-slate-950/90 text-indigo-200 leading-normal outline-none resize-none border-b border-white/10 placeholder-slate-700"
          spellCheck="false"
        />

        {/* Interactive Terminal Drawer */}
        <div className="bg-slate-950 flex flex-col justify-between">
          {/* Tabs */}
          <div className="flex border-b border-white/5 text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-slate-900/50">
            <button
              onClick={() => setTerminalTab('testcases')}
              className={`px-4 py-2 border-r border-white/5 transition-all ${
                terminalTab === 'testcases' ? 'text-indigo-400 bg-slate-950' : 'hover:text-slate-300'
              }`}
            >
              Test Cases
            </button>
            <button
              onClick={() => setTerminalTab('console')}
              className={`px-4 py-2 flex items-center gap-1.5 transition-all ${
                terminalTab === 'console' ? 'text-indigo-400 bg-slate-950' : 'hover:text-slate-300'
              }`}
            >
              <Terminal className="h-3 w-3" /> Console Output
            </button>
          </div>

          {/* Terminal Content */}
          <div className="p-4 min-h-[100px] max-h-[140px] overflow-y-auto font-mono text-[11px]">
            {terminalTab === 'testcases' && (
              <div className="flex flex-col gap-2">
                {runResult?.testCaseResults ? (
                  runResult.testCaseResults.map((tcr, idx) => (
                    <div key={idx} className={`p-2 rounded border flex items-center justify-between ${
                      tcr.passed 
                        ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' 
                        : 'bg-rose-500/10 border-rose-500/25 text-rose-400'
                    }`}>
                      <div className="flex flex-col">
                        <span><strong className="opacity-80">Test {idx+1}:</strong> {tcr.input}</span>
                        <span className="text-[10px] mt-0.5 opacity-60">Expected: {tcr.expected} | Got: {tcr.actual}</span>
                      </div>
                      <span className="font-bold text-xs uppercase tracking-wide">{tcr.passed ? 'Passed' : 'Failed'}</span>
                    </div>
                  ))
                ) : (
                  <span className="text-slate-600">Run code to evaluate input parameters.</span>
                )}
              </div>
            )}

            {terminalTab === 'console' && (
              <div className="flex flex-col text-slate-300 gap-1">
                {runResult ? (
                  <>
                    <span className={runResult.success ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {runResult.output}
                    </span>
                    {runResult.consoleLogs.map((log, i) => (
                      <span key={i} className="text-slate-500">➜ {log}</span>
                    ))}
                  </>
                ) : (
                  <span className="text-slate-600">Terminal ready. Run code to compile output.</span>
                )}
              </div>
            )}
          </div>

          {/* Footer controls */}
          <div className="p-3 border-t border-white/5 flex justify-end gap-2 bg-slate-900/60">
            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-indigo-950/20"
            >
              <Play className="h-3 w-3 fill-white" />
              {isRunning ? 'Compiling...' : 'Run & Evaluate (+120 XP)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
