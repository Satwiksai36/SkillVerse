import OpenAI from 'openai';

let openai: OpenAI | null = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Structured Mock responses for various agents when API key is missing
const MOCK_ANSWERS: Record<string, any> = {
  roadmap: (prompt: string) => {
    const isPythonOrAI = /python|ai|data|machine|ml/i.test(prompt);
    const isPM = /pm|product/i.test(prompt);
    const role = isPythonOrAI ? 'AI Engineer' : isPM ? 'Product Manager' : 'Full Stack Developer';
    
    if (isPythonOrAI) {
      return {
        role: 'AI Engineer',
        timeline: '6 Months',
        milestones: ['Python & Math Fundamentals', 'Machine Learning Foundations', 'Deep Learning & NLP', 'LLMs & RAG Architectures', 'Agentic Systems & AI Deployment'],
        nodes: [
          { id: '1', type: 'input', label: 'Python & Linear Algebra', duration: '4 weeks', status: 'completed' },
          { id: '2', type: 'default', label: 'Scikit-Learn & Classical ML', duration: '5 weeks', status: 'current' },
          { id: '3', type: 'default', label: 'Neural Networks & PyTorch', duration: '6 weeks', status: 'locked' },
          { id: '4', type: 'default', label: 'Transformers, Embeddings, & RAG', duration: '5 weeks', status: 'locked' },
          { id: '5', type: 'output', label: 'AI Agents & Production Deployment', duration: '4 weeks', status: 'locked' }
        ],
        edges: [
          { id: 'e1-2', source: '1', target: '2' },
          { id: 'e2-3', source: '2', target: '3' },
          { id: 'e3-4', source: '3', target: '4' },
          { id: 'e4-5', source: '4', target: '5' }
        ],
        projects: [
          { title: 'Semantic Search Engine', difficulty: 'INTERMEDIATE', duration: '2 weeks' },
          { title: 'Multi-Agent Support Routing', difficulty: 'ADVANCED', duration: '3 weeks' }
        ],
        resources: [
          { name: 'DeepLearning.AI courses', type: 'course', url: '#' },
          { name: 'LangChain & LlamaIndex Docs', type: 'doc', url: '#' }
        ]
      };
    } else if (isPM) {
      return {
        role: 'Product Manager',
        timeline: '4 Months',
        milestones: ['Product Fundamentals', 'Agile & Scrum', 'Metrics & Analytics', 'UX Design & AI-Product Strategy'],
        nodes: [
          { id: '1', type: 'input', label: 'Product Lifecycle Foundations', duration: '3 weeks', status: 'completed' },
          { id: '2', type: 'default', label: 'User Research & Wireframing', duration: '4 weeks', status: 'current' },
          { id: '3', type: 'default', label: 'Metrics, KPIs & A/B Testing', duration: '5 weeks', status: 'locked' },
          { id: '4', type: 'output', label: 'AI Product Strategy & Roadmap Execution', duration: '4 weeks', status: 'locked' }
        ],
        edges: [
          { id: 'e1-2', source: '1', target: '2' },
          { id: 'e2-3', source: '2', target: '3' },
          { id: 'e3-4', source: '3', target: '4' }
        ],
        projects: [
          { title: 'Product Spec for AI Assistant', difficulty: 'MEDIUM', duration: '2 weeks' },
          { title: 'Interactive User Cohort Cohort Dashboard', difficulty: 'MEDIUM', duration: '2 weeks' }
        ],
        resources: [
          { name: 'Inspired by Marty Cagan', type: 'book', url: '#' },
          { name: 'Reforge Product Management', type: 'course', url: '#' }
        ]
      };
    } else {
      return {
        role: 'Full Stack Developer',
        timeline: '5 Months',
        milestones: ['Frontend Fundamentals (HTML/JS/React)', 'CSS Systems & Styling (Tailwind)', 'Backend Databases (Postgres & Prisma)', 'Server Layouts & App Routing', 'DevOps & CI/CD deployment'],
        nodes: [
          { id: '1', type: 'input', label: 'HTML, CSS & JavaScript ES6', duration: '3 weeks', status: 'completed' },
          { id: '2', type: 'default', label: 'React & State Management (Zustand)', duration: '4 weeks', status: 'current' },
          { id: '3', type: 'default', label: 'Next.js API Routing & Prisma DB', duration: '5 weeks', status: 'locked' },
          { id: '4', type: 'output', label: 'Docker, Vercel & Production Release', duration: '4 weeks', status: 'locked' }
        ],
        edges: [
          { id: 'e1-2', source: '1', target: '2' },
          { id: 'e2-3', source: '2', target: '3' },
          { id: 'e3-4', source: '3', target: '4' }
        ],
        projects: [
          { title: 'Collaborative Board Dashboard', difficulty: 'INTERMEDIATE', duration: '2 weeks' },
          { title: 'Real-time Chat with Prisma', difficulty: 'ADVANCED', duration: '3 weeks' }
        ],
        resources: [
          { name: 'Next.js Documentation', type: 'doc', url: '#' },
          { name: 'JavaScript Info', type: 'site', url: '#' }
        ]
      };
    }
  },
  tutor: (prompt: string) => {
    if (/flashcard/i.test(prompt)) {
      return {
        flashcards: [
          { front: 'What is a Transformer model?', back: 'A deep learning model architecture that uses the self-attention mechanism to process input sequences in parallel.' },
          { front: 'Explain RAG (Retrieval Augmented Generation)', back: 'RAG is a technique that retrieves external document context relative to a query to ground LLM completions.' },
          { front: 'What are Server Components?', back: 'React components in Next.js that render on the server, minimizing client-side JS bundles.' }
        ]
      };
    }
    if (/quiz/i.test(prompt)) {
      return {
        quiz: [
          { question: 'What is the main benefit of Next.js Server Actions?', options: ['They speed up web page load times', 'They allow database calls directly inside async component functions', 'They eliminate browser caching', 'They compile Javascript to WASM'], answer: 'They allow database calls directly inside async component functions' },
          { question: 'Which index structure should you add in PostgreSQL to support fast embeddings matching?', options: ['Hash Index', 'B-Tree Index', 'Vector IVFFlat Index', 'GIN Index'], answer: 'Vector IVFFlat Index' }
        ]
      };
    }
    
    // Default chat text
    return "To understand this concept thoroughly, let's break it down into core principles:\n\n1. **High Cohesion:** Keep your components focused on a single responsibility. This makes debugging much easier.\n2. **State Management:** Use Zustand for global state streams, and standard React `useState` for local form variables.\n3. **Prisma Bridges:** Prisma acts as a TypeScript-safe broker to SQL, meaning your queries are fully typed at edit time.\n\nLet me know if you would like me to generate a practice quiz or write some flashcards for you!";
  },
  career: (prompt: string) => {
    return {
      currentRole: 'Web Learner',
      targetRole: 'Software Engineer',
      skillsGap: ['System Design', 'PostgreSQL DB Integration', 'Unit Testing', 'TypeScript Advanced Types'],
      growthPlan: [
        { quarter: 'Month 1', focus: 'Master TypeScript Typings & Prisma ORM relationships' },
        { quarter: 'Month 2', focus: 'Design cache systems, write unit tests with Jest, study database indexing' },
        { quarter: 'Month 3', focus: 'Build two full stack projects, practice mock interviews' }
      ],
      salaryInsights: {
        junior: '$85,000 - $110,000',
        mid: '$120,000 - $155,000',
        senior: '$170,000 - $220,000'
      },
      marketTrends: [
        'High demand for full-stack engineering with AI agent experience',
        'Next.js 15 and serverless database integrations are critical',
        'TypeScript has become a default requirement'
      ]
    };
  },
  resume: (prompt: string) => {
    return {
      score: 78,
      suggestions: [
        { section: 'Skills', message: 'Include SQL, Docker, and Next.js keywords to match modern SaaS requirements.' },
        { section: 'Projects', message: 'Re-word bullet points using the STAR method: Situation, Task, Action, Result.' },
        { section: 'ATS Keywords', message: 'Ensure formatting does not use complex nested text boxes which break ATS parsers.' }
      ],
      atsMatches: ['React', 'JavaScript', 'Tailwind', 'Git']
    };
  },
  interview: (prompt: string) => {
    return {
      nextQuestion: "Can you explain the difference between client-side rendering (CSR) and server-side rendering (SSR), and when you would choose one over the other?",
      feedback: "Your previous answer was clear but could benefit from explaining how SEO fits into server-side rendering.",
      scores: {
        technical: 82,
        communication: 88,
        confidence: 85,
        overall: 85
      }
    };
  },
  recommendation: (prompt: string) => {
    return {
      nextLessons: [
        { id: 'les-2', title: 'Advanced Prompting Techniques', courseId: 'course-1', durationMin: 12 },
        { id: 'les-5', title: 'Server Actions & Data Mutations', courseId: 'course-2', durationMin: 18 }
      ],
      nextProjects: [
        { id: 'proj-1', title: 'AI-Powered Chatbot Dashboard', difficulty: 'INTERMEDIATE', durationWeeks: 2, value: 85 }
      ],
      nextQuiz: { id: 'assess-1', title: 'AI Aptitude Assessment', type: 'MCQ' }
    };
  }
};

export async function askAgent(
  agentType: 'roadmap' | 'tutor' | 'career' | 'resume' | 'interview' | 'recommendation',
  prompt: string,
  systemPrompt?: string
): Promise<any> {
  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt } as const] : []),
          { role: 'user', content: prompt } as const,
        ],
        response_format: { type: 'json_object' }
      });
      const text = response.choices[0]?.message?.content || '';
      try {
        return JSON.parse(text);
      } catch (e) {
        return text;
      }
    } catch (error) {
      console.warn(`OpenAI Agent error (${agentType}), using mock data:`, error);
      return MOCK_ANSWERS[agentType](prompt);
    }
  }

  // Fallback immediately when API key is missing
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_ANSWERS[agentType](prompt));
    }, 800);
  });
}
