'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { Shield, Users, Server, Database, TrendingUp, DollarSign } from 'lucide-react';

interface MockUserEntry {
  email: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
  tokensUsed: number;
}

export default function AdminDashboard() {
  const { user } = useAppStore();
  
  // Seed Users
  const [usersList, setUsersList] = useState<MockUserEntry[]>([
    { email: 'student@skillverse.ai', role: 'STUDENT', tokensUsed: 14200 },
    { email: 'instructor@skillverse.ai', role: 'INSTRUCTOR', tokensUsed: 8900 },
    { email: 'admin@skillverse.ai', role: 'ADMIN', tokensUsed: 31000 },
    { email: 'guest.user@gmail.com', role: 'STUDENT', tokensUsed: 420 }
  ]);

  if (user.role !== 'ADMIN') {
    return (
      <div className="p-8 text-center glass-panel border border-white/10 rounded-xl max-w-md mx-auto">
        <h3 className="text-base font-bold text-white uppercase tracking-wider">Access Restricted</h3>
        <p className="text-xs text-slate-400 mt-2">
          You must be an **Administrator** to view this portal. Switch roles in the Settings panel.
        </p>
      </div>
    );
  }

  const handleUpdateRole = (email: string, targetRole: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN') => {
    setUsersList(usersList.map(u => u.email === email ? { ...u, role: targetRole } : u));
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-rose-500/10 text-rose-450 border border-rose-500/20 rounded-lg flex items-center justify-center">
          <Shield className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Admin Control Panel</h1>
          <p className="text-xs text-slate-400 font-medium">Monitor AI token consumption, manage platform accounts, and view telemetry metrics.</p>
        </div>
      </div>

      {/* Metrics overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: 'Platform Revenue', value: '$8,450 /mo', icon: DollarSign, color: 'text-emerald-400' },
          { label: 'AI LLM Tokens Spent', value: '54.2K Tokens', icon: Server, color: 'text-indigo-400' },
          { label: 'Vector Index Size', value: '1.2 GB chunks', icon: Database, color: 'text-purple-400' },
          { label: 'Active Users', value: '4 users in pool', icon: Users, color: 'text-amber-400' }
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-panel border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{item.label}</span>
                <span className="text-base font-black text-white block">{item.value}</span>
              </div>
              <div className={`h-8 w-8 bg-slate-900 border border-white/5 rounded-lg flex items-center justify-center ${item.color}`}>
                <Icon className="h-4 w-4" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Manager Table (2/3 width) */}
        <div className="lg:col-span-2 glass-panel border border-white/10 rounded-xl p-5 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">Account Directory</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 font-bold">
                  <th className="py-2.5">User Email</th>
                  <th className="py-2.5">AI usage</th>
                  <th className="py-2.5 text-right">Role Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {usersList.map((entry, idx) => (
                  <tr key={idx} className="hover:bg-white/5">
                    <td className="py-3 font-semibold text-white">{entry.email}</td>
                    <td className="py-3 font-mono text-slate-400">{entry.tokensUsed.toLocaleString()} tokens</td>
                    <td className="py-3 text-right">
                      <select
                        value={entry.role}
                        onChange={(e) => handleUpdateRole(entry.email, e.target.value as any)}
                        className="bg-slate-900 border border-white/10 text-slate-200 px-2 py-1 rounded outline-none"
                      >
                        <option value="STUDENT">Student</option>
                        <option value="INSTRUCTOR">Instructor</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Analytics dashboard (1/3 width) */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 space-y-4 h-fit">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2">AI Node Telemetry</h4>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded border border-white/5">
              <span className="text-slate-400">RAG Chunk indexing latency:</span>
              <span className="font-mono text-white font-bold">42 ms</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded border border-white/5">
              <span className="text-slate-400">GPT-4o-mini request latency:</span>
              <span className="font-mono text-white font-bold">890 ms</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded border border-white/5">
              <span className="text-slate-400">Orchestrator decision speed:</span>
              <span className="font-mono text-white font-bold">12 ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
