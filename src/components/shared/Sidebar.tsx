'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Map, 
  MessageSquareCode, 
  CheckSquare, 
  LineChart, 
  FileText, 
  Mic, 
  Users, 
  GraduationCap,
  Settings,
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import { useAppStore } from '@/store/useStore';

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAppStore();

  const links = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'AI Roadmap', href: '/roadmaps', icon: Map },
    { label: 'AI Tutor', href: '/tutor', icon: MessageSquareCode },
    { label: 'Courses', href: '/courses', icon: GraduationCap },
    { label: 'Skill Assessments', href: '/assessments', icon: CheckSquare },
    { label: 'Analytics Insights', href: '/analytics', icon: LineChart },
    { label: 'AI Resume & Portfolio', href: '/resume', icon: FileText },
    { label: 'AI Mock Interview', href: '/interview', icon: Mic },
    { label: 'Community Hub', href: '/community', icon: Users },
  ];

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 border-r border-white/5 bg-slate-950/40 backdrop-blur-md flex flex-col justify-between h-[calc(100vh-61px)] p-4">
      <div className="flex flex-col gap-6">
        {/* Navigation list */}
        <nav className="flex flex-col gap-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active 
                    ? 'bg-indigo-600/20 text-indigo-300 border-l-2 border-indigo-500 shadow-md shadow-indigo-950/20' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${active ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Settings & Roles */}
      <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
        {/* Role indicators / Quick Links */}
        {(user.role === 'INSTRUCTOR' || user.role === 'ADMIN') && (
          <Link
            href="/instructor"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider ${
              pathname.startsWith('/instructor') 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'text-emerald-500/80 hover:text-emerald-400 hover:bg-emerald-500/5'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Instructor Portal</span>
          </Link>
        )}

        {user.role === 'ADMIN' && (
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider ${
              pathname.startsWith('/admin') 
                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                : 'text-rose-500/80 hover:text-rose-400 hover:bg-rose-500/5'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Admin Control Panel</span>
          </Link>
        )}

        <Link
          href="/settings"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            pathname === '/settings' 
              ? 'bg-indigo-600/20 text-indigo-300 border-l-2 border-indigo-500' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="h-4.5 w-4.5 text-slate-400" />
          <span>Profile Settings</span>
        </Link>
      </div>
    </aside>
  );
}
