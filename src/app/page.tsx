'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Map, 
  Terminal, 
  Mic, 
  Brain, 
  Users, 
  ArrowRight, 
  Zap, 
  Shield, 
  CheckCircle2 
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex flex-col justify-between">
      {/* Decorative background glows */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />
      
      {/* Navbar header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-slate-950/60 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-linear-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
            S
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            Skill<span className="text-indigo-400">Verse</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" id="nav-btn-enter" className="px-4.5 py-2 text-xs font-bold uppercase tracking-wider text-indigo-400 hover:text-white border border-indigo-500/25 bg-indigo-500/5 hover:bg-indigo-500/10 rounded-lg transition-all">
            Enter App
          </Link>
        </div>
      </header>

      {/* Main content body */}
      <main className="grow">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-semibold animate-pulse">
            <Sparkles className="h-3.5 w-3.5" /> Introducing Next-Gen LMS Companion
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl">
            The AI-Powered Learning <br />
            Companion for <span className="text-gradient">Career Mastery</span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
            SkillVerse is an intelligent career mentor that generates custom roadmaps, evaluates coding skills, conducts mock voice interviews, and customizes lessons dynamically to fit your learning speed.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <Link 
              href="/dashboard"
              id="hero-cta-get-started"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-sm shadow-lg shadow-indigo-900/30 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
            >
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Link>
            <a 
              href="#features"
              id="hero-cta-features"
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg font-bold text-sm border border-white/5 hover:border-white/10 hover:text-white transition-all"
            >
              Explore Features
            </a>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-20 border-t border-white/5">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Supercharged Learning Suite</h2>
            <p className="text-sm text-slate-400 mt-2">Every tool you need to assess, learn, build, and land your target role.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Map,
                title: 'AI Roadmap Generator',
                desc: 'Input target roles (e.g. AI Engineer) to generate visual milestone maps complete with resource dependencies and tasks.'
              },
              {
                icon: Terminal,
                title: 'Coding Assessments',
                desc: 'An integrated workspace supporting JavaScript, Python, and SQL with real-time compilers and automated test case runner.'
              },
              {
                icon: Mic,
                title: 'Mock Voice Interviews',
                desc: 'Simulate high-fidelity Technical, HR, and Product interviews with browser recording, transcripts, and voice evaluation.'
              },
              {
                icon: Brain,
                title: 'Adaptive Tutor & RAG',
                desc: 'Ask questions, review notes, generate flashcards, and search uploaded PDF research papers using citation-grounded RAG.'
              },
              {
                icon: Zap,
                title: 'Gamified Growth',
                desc: 'Earn XP, unlock milestones, maintain daily streaks, and watch your skills grow with customizable radar analytics.'
              },
              {
                icon: Users,
                title: 'Collaborative Hub',
                desc: 'Engage in discussion forums, collaborate on recommended projects, share resumes, and study with peers.'
              }
            ].map((feat, index) => {
              const Icon = feat.icon;
              return (
                <div key={index} className="glass-card p-6 flex flex-col gap-3">
                  <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mt-2">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pricing Plan */}
        <section id="pricing" className="max-w-5xl mx-auto px-6 py-20 border-t border-white/5">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Flexible Pricing Plans</h2>
            <p className="text-sm text-slate-400 mt-2">Scale your learning journey with tailored subscriptions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Plan 1 */}
            <div className="glass-panel border border-white/5 p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Starter</span>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-3xl font-black text-white">$0</span>
                  <span className="text-xs text-slate-500">/ forever</span>
                </div>
                <p className="text-xs text-slate-400 mb-6">Core LMS tools for student explorers looking to discover career roadmaps.</p>
                <ul className="flex flex-col gap-3 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Basic AI Roadmap generation</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Standard course player catalog</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Gamification XP tracking</li>
                </ul>
              </div>
              <Link href="/dashboard" className="w-full mt-8 py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 text-center text-xs font-bold text-white rounded-lg transition-all">
                Access Free
              </Link>
            </div>

            {/* Plan 2 - Featured */}
            <div className="glass-panel border border-indigo-500/40 p-6 rounded-xl flex flex-col justify-between relative shadow-lg shadow-indigo-950/20">
              <span className="absolute top-[-12px] left-1/2 transform -translate-x-1/2 bg-indigo-600 text-white font-bold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-400">
                Most Popular
              </span>
              <div>
                <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Pro Learner</span>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-3xl font-black text-white">$19</span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>
                <p className="text-xs text-slate-400 mb-6">Unlock complete AI coaching modules, code compile sandboxes, and speech interviews.</p>
                <ul className="flex flex-col gap-3 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Advanced AI Roadmap Nodes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Full JS & Python compiler access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Unlimited Mock Voice Interviews</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> ATS resume analysis suggestions</li>
                </ul>
              </div>
              <Link href="/dashboard" className="w-full mt-8 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-center text-xs font-bold text-white rounded-lg transition-all shadow-md shadow-indigo-900/30">
                Upgrade Pro
              </Link>
            </div>

            {/* Plan 3 */}
            <div className="glass-panel border border-white/5 p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Enterprise</span>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-3xl font-black text-white">$99</span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>
                <p className="text-xs text-slate-400 mb-6">For coding bootcamps, schools, and teams requiring metrics dashboards.</p>
                <ul className="flex flex-col gap-3 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Admin/Instructor control panels</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> AI Usage analytics tracker</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Enterprise custom team forums</li>
                </ul>
              </div>
              <Link href="/dashboard" className="w-full mt-8 py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 text-center text-xs font-bold text-white rounded-lg transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-950/80 px-6 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} SkillVerse LMS. Crafted with Next.js 15, Tailwind, and Advanced AI agents.</p>
      </footer>
    </div>
  );
}
