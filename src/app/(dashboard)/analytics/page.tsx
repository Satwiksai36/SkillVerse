'use client';

import React from 'react';
import { useAppStore } from '@/store/useStore';
import { 
  LineChart as ReLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ReTooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { LineChart, Sparkles, Clock, Star, Flame, Award, Heart } from 'lucide-react';

export default function AnalyticsDashboard() {
  const { user } = useAppStore();

  // Weekly Hours Seed Data
  const weeklyData = [
    { name: 'Mon', hours: 1.5 },
    { name: 'Tue', hours: 2.2 },
    { name: 'Wed', hours: 1.1 },
    { name: 'Thu', hours: 3.4 },
    { name: 'Fri', hours: 2.0 },
    { name: 'Sat', hours: 4.5 },
    { name: 'Sun', hours: 2.5 }
  ];

  // Radar Skill Growth Seed Data
  const skillData = [
    { subject: 'Frontend', A: 85, fullMark: 100 },
    { subject: 'Backend', A: 60, fullMark: 100 },
    { subject: 'Algorithms', A: 70, fullMark: 100 },
    { subject: 'Systems', A: 50, fullMark: 100 },
    { subject: 'Speech Clarity', A: 78, fullMark: 100 },
    { subject: 'Product Logic', A: 65, fullMark: 100 }
  ];

  // Simulated heatmap grid
  const daysInMonth = Array.from({ length: 28 }, (_, i) => ({
    day: i + 1,
    active: i % 4 !== 0,
    intensity: (i % 3 === 0) ? 'bg-indigo-500/80' : (i % 2 === 0) ? 'bg-indigo-500/40' : 'bg-indigo-500/20'
  }));

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <LineChart className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Learning Analytics Dashboard</h1>
          <p className="text-xs text-slate-400 font-medium">Track your training hours, cognitive skill strengths, quiz performance, and study consistency metrics.</p>
        </div>
      </div>

      {/* Analytics stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Weekly Study Hours', value: '17.2 hrs', change: '+12% from last week', icon: Clock, color: 'text-indigo-400' },
          { label: 'Avg Assessment Score', value: '81%', change: 'Top 15% of peers', icon: Award, color: 'text-emerald-400' },
          { label: 'Monthly Active Days', value: '21 / 28', change: 'Current streak active', icon: Flame, color: 'text-orange-400' },
          { label: 'Cognitive Readiness', value: 'B+', change: 'Eligible for internships', icon: Star, color: 'text-amber-400' }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-panel border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{stat.label}</span>
                <span className="text-lg font-black text-white block">{stat.value}</span>
                <span className="text-[10px] text-slate-500 block">{stat.change}</span>
              </div>
              <div className={`h-9 w-9 bg-slate-900 border border-white/5 rounded-lg flex items-center justify-center ${stat.color}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart: Study Hours */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="text-sm font-bold text-white mb-1">Weekly Learning Distribution</h3>
            <p className="text-[10px] text-slate-500">Hours spent studying lectures and completing workspaces daily</p>
          </div>
          <div className="w-full h-[260px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ReLineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <ReTooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 11 }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1' }} activeDot={{ r: 6 }} />
              </ReLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart: Skill Growth */}
        <div className="glass-panel border border-white/10 rounded-xl p-5 flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="text-sm font-bold text-white mb-1">Skill Quotient Profile</h3>
            <p className="text-[10px] text-slate-500">Readiness values mapped against market expectations</p>
          </div>
          <div className="w-full h-[260px] mt-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillData}>
                <PolarGrid stroke="rgba(255,255,255,0.05)" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={9} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={8} />
                <Radar name="Student Quotient" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Heatmap Grid: Consistency Tracker */}
      <div className="glass-panel border border-white/10 rounded-xl p-5">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Daily Learning Consistency</h3>
            <p className="text-[10px] text-slate-500">Activity map representing streak density over the past 4 weeks</p>
          </div>
          <div className="flex gap-1.5 items-center text-[10px] text-slate-500">
            <span>Less</span>
            <div className="h-2 w-2 rounded-sm bg-slate-800" />
            <div className="h-2 w-2 rounded-sm bg-indigo-500/20" />
            <div className="h-2 w-2 rounded-sm bg-indigo-500/40" />
            <div className="h-2 w-2 rounded-sm bg-indigo-500/80" />
            <span>More</span>
          </div>
        </div>

        {/* Grid blocks */}
        <div className="grid grid-cols-7 sm:grid-cols-14 gap-2.5 max-w-lg">
          {daysInMonth.map((day) => (
            <div 
              key={day.day}
              className={`aspect-square rounded-md flex items-center justify-center text-[9px] font-bold ${
                day.active ? `${day.intensity} text-indigo-100` : 'bg-slate-900 border border-white/5 text-slate-600'
              }`}
              title={`Study Session Day ${day.day}: Active`}
            >
              {day.day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
