'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { CheckCircle2, Lock, PlayCircle, Star, Sparkles, BookOpen, ExternalLink } from 'lucide-react';

export default function RoadmapCanvas() {
  const { activeRoadmap, toggleNodeCompletion, addXp } = useAppStore();
  const [selectedNode, setSelectedNode] = useState<any>(null);

  if (!activeRoadmap) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border border-white/5 bg-slate-900/20 rounded-xl">
        <Sparkles className="h-10 w-10 text-indigo-400 mb-3 animate-pulse" />
        <h3 className="text-lg font-semibold text-white">No Roadmap Generated Yet</h3>
        <p className="text-sm text-slate-400 max-w-sm mt-1">
          Enter a career role in the Roadmap tab above to generate a personalized visual path.
        </p>
      </div>
    );
  }

  const { nodes, edges, timeline, projects, resources, role } = activeRoadmap;

  const handleNodeClick = (node: any) => {
    setSelectedNode(node);
  };

  const handleToggleStatus = (nodeId: string) => {
    toggleNodeCompletion(nodeId);
    
    // Update active node state
    if (selectedNode && selectedNode.id === nodeId) {
      const nextStatus = selectedNode.status === 'completed' ? 'current' : 'completed';
      setSelectedNode({ ...selectedNode, status: nextStatus });
    }

    // Award XP
    addXp(100);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Visual Canvas (2/3 width) */}
      <div className="lg:col-span-2 glass-panel rounded-xl border border-white/10 p-6 flex flex-col justify-between relative min-h-[480px] overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">{role} Path</h3>
            <p className="text-xs text-slate-400">Timeline: {timeline} • Click nodes to view milestones</p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
              <CheckCircle2 className="h-3 w-3" /> Completed
            </span>
            <span className="flex items-center gap-1 text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20">
              <PlayCircle className="h-3 w-3 animate-spin" /> In Progress
            </span>
            <span className="flex items-center gap-1 text-slate-400 bg-slate-500/10 px-2 py-1 rounded border border-slate-500/20">
              <Lock className="h-3 w-3" /> Locked
            </span>
          </div>
        </div>

        {/* SVG Node Layout */}
        <div className="relative w-full grow flex items-center justify-center min-h-[360px]">
          {/* Edge Connector Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            {nodes.map((node, index) => {
              if (index === nodes.length - 1) return null;
              // Calculate points for connector lines chronologically
              const step = 100 / (nodes.length - 1);
              const x1 = 15 + index * step;
              const y1 = 50 + (index % 2 === 0 ? 15 : -15);
              const x2 = 15 + (index + 1) * step;
              const y2 = 50 + ((index + 1) % 2 === 0 ? 15 : -15);
              
              return (
                <path 
                  key={`edge-${index}`}
                  d={`M ${x1}% ${y1}% Q ${(x1+x2)/2}% ${y1}% ${x2}% ${y2}%`}
                  fill="none"
                  stroke="url(#edgeGrad)"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                />
              );
            })}
          </svg>

          {/* Interactive Nodes */}
          <div className="absolute inset-0 w-full h-full flex justify-between items-center px-[8%]">
            {nodes.map((node, index) => {
              const isSelected = selectedNode?.id === node.id;
              const topOffset = index % 2 === 0 ? 'mt-24' : 'mb-24';
              
              return (
                <button
                  key={node.id}
                  onClick={() => handleNodeClick(node)}
                  className={`relative flex flex-col items-center justify-center h-20 w-20 rounded-full border transition-all duration-300 transform hover:scale-110 active:scale-95 ${topOffset} ${
                    node.status === 'completed'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-md shadow-emerald-950/20'
                      : node.status === 'current'
                      ? 'bg-indigo-600/30 border-indigo-400 text-indigo-300 roadmap-node-active'
                      : 'bg-slate-900/60 border-slate-700 text-slate-500'
                  } ${isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-105' : ''}`}
                >
                  {node.status === 'completed' ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : node.status === 'current' ? (
                    <PlayCircle className="h-6 w-6 animate-pulse" />
                  ) : (
                    <Lock className="h-6 w-6" />
                  )}
                  
                  <span className="absolute top-22 w-28 text-center text-[10px] font-bold tracking-tight text-slate-300 truncate">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail Pane (1/3 width) */}
      <div className="glass-panel rounded-xl border border-white/10 p-6 flex flex-col justify-between">
        {selectedNode ? (
          <div className="flex flex-col gap-5 grow">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                  selectedNode.status === 'completed' 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                    : selectedNode.status === 'current'
                    ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}>
                  Milestone
                </span>
                <span className="text-xs text-slate-400">{selectedNode.duration}</span>
              </div>
              <h4 className="text-base font-bold text-white">{selectedNode.label}</h4>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-300">Recommended Project:</span>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-white/5 hover:border-indigo-500/20 transition-all">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-semibold text-white">{projects[0]?.title || 'Core Challenge'}</span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-indigo-400">{projects[0]?.difficulty || 'Medium'}</span>
                </div>
                <p className="text-[10px] text-slate-400">Practice what you learn by building a portfolio-worthy asset.</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-300">Quick Resources:</span>
              <div className="flex flex-col gap-1.5">
                {resources.map((res: any, idx: number) => (
                  <a
                    key={idx}
                    href={res.url}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-900/40 text-slate-300 hover:text-white hover:bg-slate-800 transition-all text-xs border border-white/5"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                      <span>{res.name}</span>
                    </div>
                    <ExternalLink className="h-3 w-3 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleToggleStatus(selectedNode.id)}
              className={`w-full mt-auto py-2.5 rounded-lg font-bold text-sm transition-all ${
                selectedNode.status === 'completed'
                  ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-900/30'
              }`}
            >
              {selectedNode.status === 'completed' ? 'Mark Incomplete' : 'Complete Milestone (+100 XP)'}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-full text-slate-400 py-12">
            <Star className="h-8 w-8 text-slate-600 mb-2 animate-bounce" />
            <h4 className="text-sm font-semibold text-white">Select a Milestone</h4>
            <p className="text-xs text-slate-400 max-w-xs mt-1">
              Select a node in the roadmap tree to view resource links, recommended projects, and toggle progress.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
