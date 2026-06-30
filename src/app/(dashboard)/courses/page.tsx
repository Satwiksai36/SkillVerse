'use client';

import React, { useState, useEffect } from 'react';
import { MockDb, MockCourse, MockLesson } from '@/lib/mockDb';
import { useAppStore } from '@/store/useStore';
import { BookOpen, Award, CheckCircle2, ChevronRight, Play, BookOpenCheck, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function CoursesPage() {
  const { addXp } = useAppStore();
  const [courses, setCourses] = useState<MockCourse[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<MockCourse | null>(null);
  const [activeLesson, setActiveLesson] = useState<MockLesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    async function loadCourses() {
      const data = await MockDb.getCourses();
      setCourses(data);
    }
    loadCourses();
  }, []);

  const handleSelectCourse = (course: MockCourse) => {
    setSelectedCourse(course);
    setActiveLesson(course.lessons[0] || null);
  };

  const handleCompleteLesson = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) return;
    setCompletedLessons([...completedLessons, lessonId]);
    addXp(40);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <BookOpen className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Interactive Course Player</h1>
          <p className="text-xs text-slate-400 font-medium">Study structured courses, complete module lessons, and unlock verification challenges.</p>
        </div>
      </div>

      {!selectedCourse ? (
        /* Course Catalog List */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="glass-panel border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between h-[340px]">
              <div className="p-5 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {course.difficulty}
                  </span>
                  <span className="text-xs text-slate-500">{course.lessons.length} Modules</span>
                </div>
                
                <h3 className="text-base font-extrabold text-white mt-1 leading-snug hover:text-indigo-400 transition-all cursor-pointer" onClick={() => handleSelectCourse(course)}>
                  {course.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {course.description}
                </p>
              </div>

              <div className="p-5 border-t border-white/5 bg-slate-900/40 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">Instructor: {course.instructorName}</span>
                <button
                  onClick={() => handleSelectCourse(course)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-950/20 flex items-center gap-1"
                >
                  Start Course <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Course Player split view */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
          {/* Lessons Outline Sidebar (1/4 width) */}
          <div className="lg:col-span-1 glass-panel border border-white/10 rounded-xl p-4 flex flex-col justify-between max-h-[500px]">
            <div className="space-y-4 overflow-hidden flex flex-col">
              <button 
                onClick={() => { setSelectedCourse(null); setActiveLesson(null); }}
                className="text-xs text-slate-400 hover:text-white transition-all flex items-center gap-1 border-b border-white/5 pb-2.5"
              >
                ← Back to Catalog
              </button>

              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lessons Outline</h4>
              <div className="grow overflow-y-auto space-y-1.5 mt-2 pr-1">
                {selectedCourse.lessons.map((les) => {
                  const isActive = activeLesson?.id === les.id;
                  const isCompleted = completedLessons.includes(les.id);
                  return (
                    <button
                      key={les.id}
                      onClick={() => setActiveLesson(les)}
                      className={`w-full text-left p-2.5 rounded-lg text-xs transition-all flex items-center justify-between border ${
                        isActive 
                          ? 'bg-indigo-600/10 border-indigo-500/40 text-indigo-300' 
                          : 'bg-slate-950/40 border-white/5 hover:border-white/10 text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isCompleted ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <Play className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        )}
                        <span className="truncate">{les.title}</span>
                      </div>
                      <span className="text-[9px] text-slate-500">{les.durationMin}m</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Lesson Content Viewer (3/4 width) */}
          <div className="lg:col-span-3 glass-panel border border-white/10 rounded-xl p-6 flex flex-col justify-between min-h-[460px]">
            {activeLesson ? (
              <div className="flex flex-col h-full justify-between gap-6">
                {/* Lesson Header */}
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span>Lesson {activeLesson.orderIndex} of {selectedCourse.lessons.length}</span>
                    <span>•</span>
                    <span>{activeLesson.durationMin} Minutes Study Time</span>
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{activeLesson.title}</h3>
                </div>

                {/* Markdown body text */}
                <div className="grow bg-slate-950/40 border border-white/5 rounded-xl p-5 text-sm leading-relaxed text-slate-300 overflow-y-auto max-h-[300px]">
                  <p className="whitespace-pre-wrap">{activeLesson.content}</p>
                </div>

                {/* Navigation actions */}
                <div className="border-t border-white/5 pt-4 flex flex-wrap justify-between items-center gap-4 bg-slate-900/10">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCompleteLesson(activeLesson.id)}
                      disabled={completedLessons.includes(activeLesson.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        completedLessons.includes(activeLesson.id)
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-950/20'
                      }`}
                    >
                      <BookOpenCheck className="h-4 w-4" />
                      {completedLessons.includes(activeLesson.id) ? 'Completed (+40 XP)' : 'Mark Completed (+40 XP)'}
                    </button>
                  </div>

                  {/* Route to assessment */}
                  <Link
                    href="/assessments"
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-bold border border-slate-700 transition-all flex items-center gap-1.5"
                  >
                    <HelpCircle className="h-4 w-4 text-amber-400" />
                    Verify with Assessment
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-full text-slate-500 py-12">
                <BookOpen className="h-10 w-10 text-slate-700 mb-2" />
                <h4 className="text-sm font-semibold text-white">Select a Lesson</h4>
                <p className="text-xs text-slate-400 max-w-xs mt-1">
                  Choose a module block from the sidebar playlist on the left to read content.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
