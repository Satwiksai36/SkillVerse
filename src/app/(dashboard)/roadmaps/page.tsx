'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { RoadmapAgent } from '@/lib/agents';
import RoadmapCanvas from '@/components/shared/RoadmapCanvas';
import { Sparkles, Map, Compass, CornerRightDown, RefreshCw } from 'lucide-react';

export default function RoadmapBuilder() {
  const { user, setRoadmap, activeRoadmap } = useAppStore();
  const [roleInput, setRoleInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateRoadmap = async () => {
    const role = roleInput.trim();
    if (!role) return;

    setIsLoading(true);
    try {
      const generated = await RoadmapAgent.generate(role, user.currentSkills);
      setRoadmap(generated);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const selectSuggestedRole = async (suggested: string) => {
    setRoleInput(suggested);
    setIsLoading(true);
    try {
      const generated = await RoadmapAgent.generate(suggested, user.currentSkills);
      setRoadmap(generated);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title section */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <Map className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">AI Roadmap Generator</h1>
          <p className="text-xs text-slate-400">Map custom learning paths with milestone dependencies and recommended resources.</p>
        </div>
      </div>

      {/* Input panel */}
      <div className="p-6 rounded-xl glass-panel border border-white/10 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
            placeholder="What role do you want to master? (e.g. AI Engineer, Product Manager, Data Scientist)..."
            className="grow text-sm bg-slate-950/80 border border-white/10 text-white rounded-lg px-4 py-3 outline-none focus:border-indigo-500/50"
          />
          <button
            onClick={handleGenerateRoadmap}
            disabled={isLoading || !roleInput.trim()}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg font-bold text-sm shadow-md shadow-indigo-900/30 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all min-w-[160px]"
          >
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> Analyzing Path...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Map Career Path
              </>
            )}
          </button>
        </div>

        {/* Suggestion tags */}
        {!activeRoadmap && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 pt-2">
            <Compass className="h-3.5 w-3.5" />
            <span>Suggested Roles:</span>
            {['AI Engineer', 'Full Stack Developer', 'Product Manager', 'Data Scientist'].map((role) => (
              <button
                key={role}
                onClick={() => selectSuggestedRole(role)}
                disabled={isLoading}
                className="px-2.5 py-1 rounded bg-slate-900 border border-white/5 hover:border-indigo-500/30 text-[11px] text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                + {role}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Render Canvas wrapper */}
      <div className="pt-2">
        <RoadmapCanvas />
      </div>
    </div>
  );
}
