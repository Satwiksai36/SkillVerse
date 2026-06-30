'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useStore';
import { BookOpen, GraduationCap, Users, PlusCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { MockDb } from '@/lib/mockDb';

export default function InstructorDashboard() {
  const { user, addXp } = useAppStore();
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDesc, setCourseDesc] = useState('');
  const [difficulty, setDifficulty] = useState('BEGINNER');
  const [instructorMsg, setInstructorMsg] = useState('');

  // Restrict access check
  if (user.role !== 'INSTRUCTOR' && user.role !== 'ADMIN') {
    return (
      <div className="p-8 text-center glass-panel border border-white/10 rounded-xl max-w-md mx-auto">
        <h3 className="text-base font-bold text-white uppercase tracking-wider">Access Restricted</h3>
        <p className="text-xs text-slate-400 mt-2">
          You must be an **Instructor** or **Admin** to view this portal. Switch roles in the Settings panel.
        </p>
      </div>
    );
  }

  const handleCreateCourse = () => {
    if (!courseTitle.trim() || !courseDesc.trim()) return;

    setInstructorMsg('Creating course structure...');
    setTimeout(() => {
      setInstructorMsg(`Successfully published course: "${courseTitle}"!`);
      setCourseTitle('');
      setCourseDesc('');
      addXp(100);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <BookOpen className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Instructor Dashboard</h1>
          <p className="text-xs text-slate-400 font-medium">Scaffold new courses, review student completions, and author custom assessments.</p>
        </div>
      </div>

      {/* Instructor metrics overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Active Students Enrolled', value: '412 Students', icon: Users, color: 'text-indigo-400' },
          { label: 'Avg Lesson Completion', value: '92.4%', icon: GraduationCap, color: 'text-emerald-400' },
          { label: 'Student Growth rate', value: '+14% MoM', icon: TrendingUp, color: 'text-purple-400' }
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-panel border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{item.label}</span>
                <span className="text-lg font-black text-white block">{item.value}</span>
              </div>
              <div className={`h-9 w-9 bg-slate-900 border border-white/5 rounded-lg flex items-center justify-center ${item.color}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Course Form (2/3 width) */}
        <div className="lg:col-span-2 glass-panel border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-1.5 border-b border-white/5 pb-2">
            <PlusCircle className="h-4.5 w-4.5 text-indigo-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Author New Course</h3>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-450">Course Title:</label>
              <input
                type="text"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                placeholder="e.g. Introduction to Vector Embeddings..."
                className="w-full text-xs bg-slate-950 border border-white/10 text-white rounded-lg px-3 py-2 outline-none focus:border-indigo-500/50"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-450">Course Description:</label>
              <textarea
                value={courseDesc}
                onChange={(e) => setCourseDesc(e.target.value)}
                placeholder="Describe key outcomes and what students will build..."
                className="w-full min-h-[90px] text-xs bg-slate-950 border border-white/10 text-white rounded-lg p-3 outline-none focus:border-indigo-500/50"
              />
            </div>

            <div className="flex justify-between items-center">
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="text-xs bg-slate-900 border border-white/10 text-slate-200 px-2 py-1.5 rounded outline-none"
              >
                <option value="BEGINNER">Beginner Level</option>
                <option value="INTERMEDIATE">Intermediate Level</option>
                <option value="ADVANCED">Advanced Level</option>
              </select>

              <button
                onClick={handleCreateCourse}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-bold transition-all shadow-md shadow-indigo-950/20"
              >
                Publish Course Outline (+100 XP)
              </button>
            </div>

            {instructorMsg && (
              <span className="text-xs text-indigo-400 font-bold block pt-2">➜ {instructorMsg}</span>
            )}
          </div>
        </div>

        {/* Guidelines Sidebar (1/3 width) */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 space-y-3 h-fit">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lesson Structuring</h4>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            When authoring lessons, structure code templates using clear comment tags. Provide robust test cases so the automated checker runner validates inputs correctly.
          </p>
        </div>
      </div>
    </div>
  );
}
