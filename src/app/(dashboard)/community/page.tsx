'use client';

import React, { useState } from 'react';
import { Users, MessageSquare, PlusCircle, ArrowUpRight, GraduationCap, Flame, Send } from 'lucide-react';
import { useAppStore } from '@/store/useStore';

interface ForumPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: Array<{ author: string; content: string }>;
  createdAt: string;
}

export default function CommunityHub() {
  const { user, addXp } = useAppStore();
  const [activeTab, setActiveTab] = useState<'forum' | 'studygroups' | 'projects'>('forum');
  
  // Seed Forums Posts
  const [posts, setPosts] = useState<ForumPost[]>([
    {
      id: 'p1',
      author: 'Alex Rivera',
      avatar: 'AR',
      title: 'How are you guys preparing for the LLM deployment questions?',
      content: 'I am struggling with the memory footprint queries during vector IVFFlat indexes in Postgres. Any suggestions on chunk size optimizations?',
      category: 'Interview Prep',
      likes: 12,
      replies: [
        { author: 'Jordan K.', content: 'For IVFFlat, try to balance chunk size at 512 tokens with overlapping vectors. It stabilizes recall rates.' }
      ],
      createdAt: '2 hours ago'
    },
    {
      id: 'p2',
      author: 'Sarah Lin',
      avatar: 'SL',
      title: 'Looking for a peer study group for Next.js 15 Server Actions',
      content: 'Looking to meet up twice a week on Discord to build a small AI markdown dashboard. Let me know if you want to collaborate!',
      category: 'Project Partners',
      likes: 8,
      replies: [],
      createdAt: '1 day ago'
    }
  ]);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('General');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [activePostReplies, setActivePostReplies] = useState<Record<string, string>>({});

  const handleCreatePost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      author: user.email.split('@')[0],
      avatar: 'ME',
      title: newTitle,
      content: newContent,
      category: newCategory,
      likes: 0,
      replies: [],
      createdAt: 'Just now'
    };

    setPosts([newPost, ...posts]);
    setNewTitle('');
    setNewContent('');
    setShowCreateForm(false);
    addXp(30); // Reward XP for sharing
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleAddReply = (postId: string) => {
    const text = activePostReplies[postId];
    if (!text || !text.trim()) return;

    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          replies: [...p.replies, { author: user.email.split('@')[0], content: text }]
        };
      }
      return p;
    }));

    setActivePostReplies({ ...activePostReplies, [postId]: '' });
    addXp(15);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg flex items-center justify-center">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Community Hub</h1>
          <p className="text-xs text-slate-400 font-medium">Coordinate collaborative study targets, ask questions inside discussion forums, and form study groups.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 text-xs font-bold uppercase tracking-wider text-slate-500">
        <button
          onClick={() => setActiveTab('forum')}
          className={`pb-3.5 px-4 border-b-2 transition-all cursor-pointer ${
            activeTab === 'forum' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-300'
          }`}
        >
          Discussion Forums
        </button>
        <button
          onClick={() => setActiveTab('studygroups')}
          className={`pb-3.5 px-4 border-b-2 transition-all cursor-pointer ${
            activeTab === 'studygroups' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-300'
          }`}
        >
          Study Groups
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`pb-3.5 px-4 border-b-2 transition-all cursor-pointer ${
            activeTab === 'projects' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-300'
          }`}
        >
          Project Collaboration
        </button>
      </div>

      {activeTab === 'forum' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Post Feed List (2/3 width) */}
          <div className="lg:col-span-2 space-y-5">
            {/* Create Post Action bar */}
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">Discussion Feed</span>
              <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-bold transition-all shadow-md shadow-indigo-950/20 flex items-center gap-1 cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" /> Create Discussion
              </button>
            </div>

            {/* Create Post Form */}
            {showCreateForm && (
              <div className="glass-panel border border-indigo-500/30 p-5 rounded-xl space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">New Thread details</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Enter discussion title..."
                    className="w-full text-xs bg-slate-950 border border-white/10 text-white rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500/50"
                  />
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Describe your question or discussion context..."
                    className="w-full min-h-[90px] text-xs bg-slate-950 border border-white/10 text-white rounded-lg p-3 outline-none focus:border-indigo-500/50"
                  />
                  <div className="flex justify-between items-center">
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="text-xs bg-slate-900 border border-white/10 text-slate-200 px-2 py-1.5 rounded outline-none"
                    >
                      <option value="General">General Talk</option>
                      <option value="Interview Prep">Interview Prep</option>
                      <option value="Project Partners">Project Partners</option>
                    </select>

                    <button
                      onClick={handleCreatePost}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-bold transition-all"
                    >
                      Post Thread (+30 XP)
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Forum feed cards */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="glass-panel border border-white/5 rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-indigo-950 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400 text-xs">
                        {post.avatar}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white">{post.author}</span>
                        <span className="text-[10px] text-slate-500">{post.createdAt} • Category: <strong className="text-slate-400">{post.category}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-white leading-snug">{post.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{post.content}</p>
                  </div>

                  {/* Likes and comments counts */}
                  <div className="flex items-center gap-4 text-[11px] text-slate-500 border-t border-b border-white/5 py-2">
                    <button onClick={() => handleLike(post.id)} className="hover:text-indigo-400 flex items-center gap-1 cursor-pointer">
                      👍 {post.likes} Likes
                    </button>
                    <span>💬 {post.replies.length} Replies</span>
                  </div>

                  {/* Replies list */}
                  {post.replies.length > 0 && (
                    <div className="space-y-2 pl-4 border-l border-white/10">
                      {post.replies.map((rep, idx) => (
                        <div key={idx} className="p-2.5 rounded bg-slate-950/40 text-[11px] leading-relaxed">
                          <strong className="text-indigo-400">{rep.author}:</strong> <span className="text-slate-300">{rep.content}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Write Reply inline */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={activePostReplies[post.id] || ''}
                      onChange={(e) => setActivePostReplies({ ...activePostReplies, [post.id]: e.target.value })}
                      placeholder="Write a response..."
                      onKeyDown={(e) => e.key === 'Enter' && handleAddReply(post.id)}
                      className="grow text-[11px] bg-slate-950 border border-white/10 text-white rounded px-2.5 py-1.5 outline-none focus:border-indigo-500/50"
                    />
                    <button
                      onClick={() => handleAddReply(post.id)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] font-bold border border-slate-700 transition-all flex items-center"
                    >
                      <Send className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines / Categories Sidebar (1/3 width) */}
          <div className="glass-panel border border-white/10 rounded-xl p-5 h-fit space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Peer Engagement Rules</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 shrink-0">➜</span>
                <span>Encourage constructive coding feedback. Avoid negative reviews.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 shrink-0">➜</span>
                <span>Share project repositories to help debug test case errors.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'studygroups' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'AI Engineering Cohort', members: 14, focus: 'LLMs, PyTorch, RAG architectures', status: 'Join Study Group' },
            { name: 'Next.js 15 Pioneers', members: 21, focus: 'Server Actions, rendering optimization', status: 'Joined ✓' },
            { name: 'System Design Guild', members: 9, focus: 'High-availability caches, scaling schemas', status: 'Join Study Group' }
          ].map((group, idx) => (
            <div key={idx} className="glass-panel border border-white/5 p-5 rounded-xl flex flex-col justify-between h-[180px]">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-semibold text-slate-500">
                  <span>STUDY GROUP</span>
                  <span>{group.members} Active Members</span>
                </div>
                <h3 className="text-sm font-bold text-white">{group.name}</h3>
                <p className="text-xs text-slate-400">Focus area: {group.focus}</p>
              </div>

              <button className={`w-full py-2 text-xs font-bold rounded transition-all ${
                group.status.includes('✓') 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-950/20'
              }`}>
                {group.status}
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Collaborative AI Chatbot widget', teamSize: '2/3 joined', skills: ['React', 'Next.js', 'Zustand', 'OpenAI'], value: 85 },
            { title: 'Safe Sandboxed Script Runner', teamSize: '1/2 joined', skills: ['Node.js', 'VM sandbox', 'TypeScript'], value: 95 }
          ].map((proj, idx) => (
            <div key={idx} className="glass-panel border border-white/5 p-5 rounded-xl flex flex-col justify-between h-[190px]">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-semibold text-slate-500">
                  <span>COLLAB BOARD</span>
                  <span className="text-indigo-400 font-bold">{proj.teamSize}</span>
                </div>
                <h3 className="text-sm font-bold text-white">{proj.title}</h3>
                
                <div className="flex flex-wrap gap-1">
                  {proj.skills.map((sk, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 border border-white/5 text-[9px] text-slate-400">{sk}</span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">Portfolio Value boost: {proj.value}%</span>
                <button className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-xs font-bold transition-all">
                  Join Project
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
