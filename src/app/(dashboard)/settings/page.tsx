'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { Settings, Shield, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const { user, login, setTargetRole, addSkill, removeSkill } = useAppStore();
  const [newEmail, setNewEmail] = useState(user.email);
  const [newRole, setNewRole] = useState(user.role);
  const [newTarget, setNewTarget] = useState(user.targetRole);
  const [skillInput, setSkillInput] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = () => {
    // Sync to Zustand store
    login(newEmail, newRole);
    setTargetRole(newTarget);

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2000);
  };

  const handleAddSkill = () => {
    const skill = skillInput.trim();
    if (!skill) return;
    addSkill(skill);
    setSkillInput('');
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <Settings className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Profile & Role Settings</h1>
          <p className="text-xs text-slate-400 font-medium">Manage your target career role, technical skills catalog, and configure platform mock access levels.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Settings (2/3 width) */}
        <div className="lg:col-span-2 glass-panel border border-white/10 rounded-xl p-6 space-y-5">
          <h3 className="text-sm font-bold text-white border-b border-white/5 pb-2.5">Personal Configuration</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400">Account Email:</label>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-white/10 text-white rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400">Target Role Path:</label>
              <input
                type="text"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-white/10 text-white rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Shield className="h-3.5 w-3.5 text-indigo-400" /> Platform Role Switcher:
              </label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as any)}
                className="w-full text-xs bg-slate-950 border border-white/10 text-white rounded-lg px-3 py-2.5 outline-none"
              >
                <option value="STUDENT">Student Access</option>
                <option value="INSTRUCTOR">Instructor Access (Unlocks Instructor tab)</option>
                <option value="ADMIN">Administrator Access (Unlocks Admin tab)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center justify-between">
            {saveSuccess ? (
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4" /> Profile configuration synchronized!
              </span>
            ) : (
              <span className="text-[10px] text-slate-500">Updating your role updates access controls immediately.</span>
            )}

            <button
              onClick={handleSaveProfile}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-950/20"
            >
              Save Profile changes
            </button>
          </div>
        </div>

        {/* Skills inventory list (1/3 width) */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-full min-h-[380px]">
          <div className="space-y-4 grow overflow-hidden flex flex-col">
            <h3 className="text-xs font-bold text-white border-b border-white/5 pb-2">Skills Inventory</h3>
            
            {/* Input bar */}
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="Add skill (e.g. Next.js)..."
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                className="grow text-[11px] bg-slate-950 border border-white/10 text-white rounded px-2.5 py-1.5 outline-none"
              />
              <button
                onClick={handleAddSkill}
                className="p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded transition-all"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* List */}
            <div className="grow overflow-y-auto space-y-1.5 pr-1 mt-2">
              {user.currentSkills.map((sk) => (
                <div key={sk} className="flex justify-between items-center p-2 rounded bg-slate-950/60 border border-white/5 text-xs text-slate-300">
                  <span>{sk}</span>
                  <button 
                    onClick={() => removeSkill(sk)}
                    className="text-slate-500 hover:text-rose-400 transition-all cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
