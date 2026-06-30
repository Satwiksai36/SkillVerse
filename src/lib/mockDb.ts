// In-Memory stateful store matching database tables
export interface MockUser {
  id: string;
  email: string;
  clerkId: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
  createdAt: string;
}

export interface MockProfile {
  id: string;
  userId: string;
  bio: string;
  targetRole: string;
  xp: number;
  level: string;
  streak: number;
  lastActiveAt: string;
  createdAt: string;
}

export interface MockSkillScore {
  skillName: string;
  category: string;
  score: number;
}

export interface MockCourse {
  id: string;
  title: string;
  description: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  instructorName: string;
  imageUrl: string;
  lessons: MockLesson[];
}

export interface MockLesson {
  id: string;
  courseId: string;
  title: string;
  content: string;
  orderIndex: number;
  durationMin: number;
}

export interface MockAssessment {
  id: string;
  title: string;
  description: string;
  type: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  durationMin: number;
  questions: any[];
}

export interface MockProject {
  id: string;
  title: string;
  description: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  durationWeeks: number;
  requiredSkills: string[];
  learningOutcomes: string[];
  portfolioValue: number;
  codeTemplate?: string;
}

export interface MockCareerPath {
  id: string;
  title: string;
  description: string;
  salaryRange: string;
  marketTrends: string[];
  certifications: string[];
  requiredSkills: string[];
}

export interface MockQuizAttempt {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  score: number;
  answers: any;
  feedback: string;
  createdAt: string;
}

export interface MockInterviewSession {
  id: string;
  type: 'TECHNICAL' | 'HR' | 'PRODUCT';
  questions: string[];
  responses: string[];
  feedback: string;
  scores: {
    technical: number;
    communication: number;
    confidence: number;
    overall: number;
  };
  createdAt: string;
}

export interface MockRoadmap {
  id: string;
  title: string;
  targetRole: string;
  timeline: string;
  nodes: any[];
  edges: any[];
  createdAt: string;
}

export interface MockAIChat {
  id: string;
  title: string;
  agentType: string;
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  createdAt: string;
}

export interface MockDocument {
  id: string;
  name: string;
  url: string;
  fileType: string;
  textContent: string;
  summary: string;
  createdAt: string;
}

// In-Memory storage pre-loaded with high-quality SaaS seed data
let mockStore: {
  users: MockUser[];
  profiles: MockProfile[];
  skills: Record<string, MockSkillScore[]>; // userId -> skills
  courses: MockCourse[];
  assessments: MockAssessment[];
  projects: MockProject[];
  careers: MockCareerPath[];
  attempts: Record<string, MockQuizAttempt[]>; // userId -> attempts
  interviews: Record<string, MockInterviewSession[]>; // userId -> interviews
  roadmaps: Record<string, MockRoadmap[]>; // userId -> roadmaps
  chats: Record<string, MockAIChat[]>; // userId -> chats
  documents: MockDocument[];
} = {
  users: [
    { id: 'usr-1', email: 'student@skillverse.ai', clerkId: 'user_clerk_student', role: 'STUDENT', createdAt: new Date().toISOString() },
    { id: 'usr-2', email: 'instructor@skillverse.ai', clerkId: 'user_clerk_instructor', role: 'INSTRUCTOR', createdAt: new Date().toISOString() },
    { id: 'usr-3', email: 'admin@skillverse.ai', clerkId: 'user_clerk_admin', role: 'ADMIN', createdAt: new Date().toISOString() }
  ],
  profiles: [
    { id: 'prof-1', userId: 'usr-1', bio: 'Aspiring Software Engineer & AI enthusiast', targetRole: 'AI Engineer', xp: 450, level: 'Explorer', streak: 4, lastActiveAt: new Date().toISOString(), createdAt: new Date().toISOString() }
  ],
  skills: {
    'usr-1': [
      { skillName: 'React', category: 'Frontend', score: 65 },
      { skillName: 'JavaScript', category: 'Frontend', score: 75 },
      { skillName: 'Next.js', category: 'Frontend', score: 40 },
      { skillName: 'Python', category: 'Backend/AI', score: 50 },
      { skillName: 'Data Structures', category: 'Computer Science', score: 55 }
    ]
  },
  courses: [
    {
      id: 'course-1',
      title: 'Introduction to Artificial Intelligence & Prompt Engineering',
      description: 'Learn the fundamentals of large language models, prompt patterns, and how to orchestrate AI models to build intelligent agents.',
      difficulty: 'BEGINNER',
      instructorName: 'Dr. Sarah Jenkins',
      imageUrl: '/images/ai_course.jpg',
      lessons: [
        { id: 'les-1', courseId: 'course-1', title: 'Generative AI Foundations', content: '# Generative AI Foundations\n\nArtificial Intelligence is transforming how we write code, write copy, and think about applications. Large Language Models (LLMs) are deep learning models trained on vast corpuses of text.\n\nIn this lesson, we will explore:\n1. The difference between discriminative and generative AI.\n2. Neural networks and transformers (the attention mechanism).\n3. Zero-shot and few-shot learning capabilities of modern foundational models.', orderIndex: 1, durationMin: 10 },
        { id: 'les-2', courseId: 'course-1', title: 'Advanced Prompting Techniques', content: '# Advanced Prompting Techniques\n\nTo interact effectively with LLMs, prompt engineering is vital. We will study several key prompt design frameworks:\n- **Chain of Thought (CoT):** Asking the model to think step-by-step increases math and logic reasoning accuracy.\n- **Few-Shot Prompting:** Providing examples of inputs and targets teaches the model the style and output schema.\n- **System Prompts:** Setting instructions that dictate the tone, role, constraints, and instructions of the assistant.', orderIndex: 2, durationMin: 12 },
        { id: 'les-3', courseId: 'course-1', title: 'Retrieval Augmented Generation (RAG)', content: '# Retrieval Augmented Generation (RAG)\n\nLLMs are bound by their training cut-off dates and can hallucinate details. Retrieval Augmented Generation solves this by:\n1. Chunking domain documents.\n2. Vectorizing text chunks using an embedding model.\n3. Saving vectors in a vector database.\n4. Querying vectors at runtime to fetch relevant context and attaching it to the prompt.', orderIndex: 3, durationMin: 15 }
      ]
    },
    {
      id: 'course-2',
      title: 'Full Stack Web Development with React & Next.js 15',
      description: 'Master Next.js 15, Server Components, TypeScript, CSS variables, state managers like Zustand, and Prisma DB integrations.',
      difficulty: 'INTERMEDIATE',
      instructorName: 'David Miller',
      imageUrl: '/images/react_course.jpg',
      lessons: [
        { id: 'les-4', courseId: 'course-2', title: 'Introduction to App Router', content: '# Introduction to Next.js 15 App Router\n\nNext.js 15 introduces exciting features. React Server Components (RSC) render on the server by default. Client Components can be explicitly defined using the `"use client"` directive.\n\nKey routing folders:\n- `layout.tsx` wrapper for all sub-pages.\n- `page.tsx` default page endpoint.\n- `loading.tsx` automatic React Suspense skeleton loader.', orderIndex: 1, durationMin: 15 },
        { id: 'les-5', courseId: 'course-2', title: 'Server Actions & Data Mutations', content: '# Server Actions\n\nNo more REST or GraphQL controllers are required for basic database manipulations. Server actions are async functions declared with `"use server"` that execute directly on the server.', orderIndex: 2, durationMin: 18 }
      ]
    },
    {
      id: 'course-3',
      title: 'Advanced System Design & Distributed Systems',
      description: 'Deep dive into load balancers, caching strategies, horizontal scaling, database partitioning, and message queue architectures.',
      difficulty: 'ADVANCED',
      instructorName: 'Alex Mercer',
      imageUrl: '/images/sys_course.jpg',
      lessons: [
        { id: 'les-6', courseId: 'course-3', title: 'Horizontal Scaling & Load Balancing', content: '# Horizontal Scaling\n\nTo support millions of requests, we scale horizontally by adding more servers. Load balancers distribute requests based on algorithms like Round Robin or Least Connections.', orderIndex: 1, durationMin: 20 }
      ]
    }
  ],
  assessments: [
    {
      id: 'assess-1',
      title: 'AI Aptitude Assessment',
      description: 'Evaluate your understanding of prompt patterns, basic LLM structures, and generative AI features.',
      type: 'MCQ',
      difficulty: 'BEGINNER',
      durationMin: 15,
      questions: [
        {
          id: 'q1',
          question: 'What mechanism in transformer models allows them to process relations between words regardless of distance?',
          options: ['Recurrent Feedback Loop', 'Self-Attention Mechanism', 'Convolutional Pooling', 'Gradient Boosting'],
          correctAnswer: 'Self-Attention Mechanism',
          explanation: 'The Self-Attention mechanism computes representation vectors for words by attending to other words in the sentence, capturing long-range dependencies.'
        },
        {
          id: 'q2',
          question: 'Which prompting strategy is best described as "providing the AI with step-by-step thinking instructions before generating the final answer"?',
          options: ['Zero-Shot Prompting', 'Chain of Thought Prompting', 'System Role Assignment', 'Context Summarization'],
          correctAnswer: 'Chain of Thought Prompting',
          explanation: 'Chain of Thought prompting instructs the model to outline its reasoning steps, leading to higher performance on logic tasks.'
        }
      ]
    },
    {
      id: 'assess-2',
      title: 'Next.js 15 Coding Assessment',
      description: 'Solve JS/TS logic problems and test your understanding of Next.js 15 paradigms.',
      type: 'CODING',
      difficulty: 'INTERMEDIATE',
      durationMin: 30,
      questions: [
        {
          id: 'q3',
          question: 'Write a JavaScript function named `findSumPairs` that takes an array of integers and a target sum, and returns an array containing pairs of numbers that add up to the target.',
          codeTemplate: 'function findSumPairs(numbers, target) {\n  // Write your code here\n  return [];\n}',
          testCases: [
            { input: '([1, 2, 3, 4], 5)', expectedOutput: '[[1, 4], [2, 3]]' },
            { input: '([2, 7, 11, 15], 9)', expectedOutput: '[[2, 7]]' }
          ],
          explanation: 'Use a Hash Set or double pointer array scan to find pairs that sum to target in O(N) time complexity.'
        }
      ]
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'AI-Powered Chatbot Dashboard',
      description: 'Build a sleek web interface integrating a chat drawer, message status badges, customizable prompt logs, and persistent browser memory using Next.js and Zustand.',
      difficulty: 'INTERMEDIATE',
      durationWeeks: 2,
      requiredSkills: ['React', 'Next.js', 'CSS variables', 'Zustand'],
      learningOutcomes: ['Design beautiful responsive panels', 'Orchestrate state streams', 'Mock AI stream wrappers'],
      portfolioValue: 85,
      codeTemplate: '// App shell code structure\nexport default function ChatDashboard() {\n  return <div className="min-h-screen bg-slate-950 text-white">Chat Dashboard</div>\n}'
    },
    {
      id: 'proj-2',
      title: 'Distributed Analytics Cache Layer',
      description: 'Create an in-memory cache system with Redis fallback, support for Least Recently Used (LRU) eviction algorithms, and latency telemetry tracking dashboard.',
      difficulty: 'ADVANCED',
      durationWeeks: 3,
      requiredSkills: ['Node.js', 'System Design', 'Redis', 'Algorithms'],
      learningOutcomes: ['Implement O(1) cache structures', 'Manage connection pools', 'Visualize cache hit rates'],
      portfolioValue: 95
    }
  ],
  careers: [
    {
      id: 'career-1',
      title: 'AI Engineer',
      description: 'Builds, deploys, and optimizes large language model applications, agentic loops, and vector database retrieval systems.',
      salaryRange: '$120,000 - $185,000',
      marketTrends: ['High demand for RAG systems', 'Surge in agentic coding architectures', 'Need for model optimization and quantization'],
      certifications: ['AWS Machine Learning Specialty', 'DeepLearning.AI TensorFlow Developer'],
      requiredSkills: ['Python', 'Large Language Models', 'Vector Search', 'LangChain', 'Next.js']
    },
    {
      id: 'career-2',
      title: 'Full Stack Engineer',
      description: 'Develops client-side rendering web pages and server-side backend routing, handles databases, schema configurations, and deployment steps.',
      salaryRange: '$90,000 - $150,000',
      marketTrends: ['Move to Server Component paradigms', 'Adoption of Tailwind v4', 'Edge computing database read replicas'],
      certifications: ['AWS Certified Solutions Architect', 'Meta Front-End Developer Certificate'],
      requiredSkills: ['React', 'Next.js', 'TypeScript', 'Prisma', 'SQL', 'CSS variables']
    }
  ],
  attempts: {},
  interviews: {},
  roadmaps: {},
  chats: {},
  documents: []
};

// Service Methods for API Routes and Client Views (Pure In-Memory)
export const MockDb = {
  async getUsers() {
    return mockStore.users;
  },

  async getUserByClerk(clerkId: string) {
    return mockStore.users.find(u => u.clerkId === clerkId) || null;
  },

  async createUser(email: string, clerkId: string, role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN' = 'STUDENT') {
    const existing = mockStore.users.find(u => u.clerkId === clerkId);
    if (existing) return existing;

    const newUser: MockUser = {
      id: `usr-${Date.now()}`,
      email,
      clerkId,
      role,
      createdAt: new Date().toISOString()
    };
    mockStore.users.push(newUser);

    const newProfile: MockProfile = {
      id: `prof-${Date.now()}`,
      userId: newUser.id,
      bio: `Learning goals on SkillVerse`,
      targetRole: 'Full Stack Engineer',
      xp: 100,
      level: 'Beginner',
      streak: 1,
      lastActiveAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    mockStore.profiles.push(newProfile);

    mockStore.skills[newUser.id] = [
      { skillName: 'React', category: 'Frontend', score: 30 },
      { skillName: 'JavaScript', category: 'Frontend', score: 45 }
    ];

    return newUser;
  },

  async getProfile(userId: string) {
    const profile = mockStore.profiles.find(p => p.userId === userId);
    if (!profile) return null;
    const skills = mockStore.skills[userId] || [];
    return { ...profile, skills };
  },

  async updateProfileXp(userId: string, xpIncrement: number) {
    const profile = mockStore.profiles.find(p => p.userId === userId);
    if (profile) {
      profile.xp += xpIncrement;
      // Recalculate level
      if (profile.xp >= 1000) profile.level = 'Master';
      else if (profile.xp >= 600) profile.level = 'Expert';
      else if (profile.xp >= 300) profile.level = 'Builder';
      else if (profile.xp >= 150) profile.level = 'Explorer';
      else profile.level = 'Beginner';

      profile.lastActiveAt = new Date().toISOString();
    }
    return profile;
  },

  async updateSkillScore(userId: string, skillName: string, scoreChange: number) {
    if (!mockStore.skills[userId]) {
      mockStore.skills[userId] = [];
    }
    const skills = mockStore.skills[userId];
    const skill = skills.find(s => s.skillName.toLowerCase() === skillName.toLowerCase());
    if (skill) {
      skill.score = Math.max(0, Math.min(100, skill.score + scoreChange));
    } else {
      skills.push({ skillName, category: 'Core', score: Math.min(100, Math.max(0, scoreChange)) });
    }
    return mockStore.skills[userId];
  },

  async getCourses() {
    return mockStore.courses;
  },

  async getCourse(id: string) {
    return mockStore.courses.find(c => c.id === id) || null;
  },

  async getAssessments() {
    return mockStore.assessments;
  },

  async getProjects() {
    return mockStore.projects;
  },

  async getCareers() {
    return mockStore.careers;
  },

  async saveQuizAttempt(userId: string, attempt: Omit<MockQuizAttempt, 'id' | 'createdAt'>) {
    if (!mockStore.attempts[userId]) {
      mockStore.attempts[userId] = [];
    }
    const newAttempt: MockQuizAttempt = {
      ...attempt,
      id: `att-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    mockStore.attempts[userId].push(newAttempt);

    // Reward XP on attempts
    await this.updateProfileXp(userId, 50 + Math.floor(attempt.score * 0.5));
    return newAttempt;
  },

  async getQuizAttempts(userId: string) {
    return mockStore.attempts[userId] || [];
  },

  async saveInterviewSession(userId: string, interview: Omit<MockInterviewSession, 'id' | 'createdAt'>) {
    if (!mockStore.interviews[userId]) {
      mockStore.interviews[userId] = [];
    }
    const newSession: MockInterviewSession = {
      ...interview,
      id: `int-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    mockStore.interviews[userId].push(newSession);

    // Reward XP on mock interview completion
    await this.updateProfileXp(userId, 150);
    return newSession;
  },

  async getInterviewSessions(userId: string) {
    return mockStore.interviews[userId] || [];
  },

  async saveRoadmap(userId: string, roadmap: Omit<MockRoadmap, 'id' | 'createdAt'>) {
    if (!mockStore.roadmaps[userId]) {
      mockStore.roadmaps[userId] = [];
    }
    const newRoadmap: MockRoadmap = {
      ...roadmap,
      id: `map-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    mockStore.roadmaps[userId].push(newRoadmap);
    return newRoadmap;
  },

  async getRoadmaps(userId: string) {
    return mockStore.roadmaps[userId] || [];
  },

  async saveAIChat(userId: string, agentType: string, messages: any[]) {
    if (!mockStore.chats[userId]) {
      mockStore.chats[userId] = [];
    }
    const existing = mockStore.chats[userId].find(c => c.agentType === agentType);
    if (existing) {
      existing.messages = messages;
      existing.createdAt = new Date().toISOString();
      return existing;
    }

    const newChat: MockAIChat = {
      id: `chat-${Date.now()}`,
      title: `${agentType} Chat Session`,
      agentType,
      messages,
      createdAt: new Date().toISOString()
    };
    mockStore.chats[userId].push(newChat);
    return newChat;
  },

  async getAIChats(userId: string) {
    return mockStore.chats[userId] || [];
  },

  async addDocument(name: string, url: string, fileType: string, textContent: string, summary: string) {
    const doc: MockDocument = {
      id: `doc-${Date.now()}`,
      name,
      url,
      fileType,
      textContent,
      summary,
      createdAt: new Date().toISOString()
    };
    mockStore.documents.push(doc);
    return doc;
  },

  async getDocuments() {
    return mockStore.documents;
  }
};
