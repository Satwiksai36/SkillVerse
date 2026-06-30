import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfileState {
  userId: string;
  email: string;
  role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';
  xp: number;
  level: string;
  streak: number;
  targetRole: string;
  currentSkills: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface AppStore {
  // Authentication & Profile
  user: UserProfileState;
  isAuthenticated: boolean;
  login: (email: string, role: 'STUDENT' | 'INSTRUCTOR' | 'ADMIN') => void;
  logout: () => void;
  addXp: (amount: number) => { levelUp: boolean; newLevel: string };
  setTargetRole: (role: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;

  // AI Tutor & chats
  chats: Record<string, ChatMessage[]>; // agentType -> messages
  addChatMessage: (agentType: string, message: ChatMessage) => void;
  clearChat: (agentType: string) => void;

  // Active Roadmap
  activeRoadmap: {
    role: string;
    timeline: string;
    milestones: string[];
    nodes: any[];
    edges: any[];
    projects: any[];
    resources: any[];
  } | null;
  setRoadmap: (roadmap: any) => void;
  toggleNodeCompletion: (nodeId: string) => void;

  // Gamification & Badges
  unlockedAchievements: string[];
  unlockAchievement: (id: string) => void;

  // RAG Documents
  uploadedDocuments: Array<{
    id: string;
    name: string;
    size: string;
    summary: string;
    textContent: string;
    createdAt: string;
  }>;
  addDocument: (doc: any) => void;
}

const DEFAULT_USER: UserProfileState = {
  userId: 'usr-1',
  email: 'student@skillverse.ai',
  role: 'STUDENT',
  xp: 120,
  level: 'Beginner',
  streak: 3,
  targetRole: 'AI Engineer',
  currentSkills: ['React', 'JavaScript', 'HTML']
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      user: DEFAULT_USER,
      isAuthenticated: true,

      login: (email, role) => set({
        isAuthenticated: true,
        user: {
          ...DEFAULT_USER,
          email,
          role,
          userId: `usr-${Date.now()}`
        }
      }),

      logout: () => set({ isAuthenticated: false }),

      addXp: (amount) => {
        let levelUp = false;
        let newLevel = get().user.level;
        const currentXp = get().user.xp + amount;
        
        // Level thresholds
        if (currentXp >= 1000 && get().user.level !== 'Master') {
          newLevel = 'Master';
          levelUp = true;
        } else if (currentXp >= 600 && get().user.level !== 'Expert') {
          newLevel = 'Expert';
          levelUp = true;
        } else if (currentXp >= 300 && get().user.level !== 'Builder') {
          newLevel = 'Builder';
          levelUp = true;
        } else if (currentXp >= 150 && get().user.level !== 'Explorer') {
          newLevel = 'Explorer';
          levelUp = true;
        }

        set((state) => ({
          user: {
            ...state.user,
            xp: currentXp,
            level: newLevel
          }
        }));

        return { levelUp, newLevel };
      },

      setTargetRole: (role) => set((state) => ({
        user: { ...state.user, targetRole: role }
      })),

      addSkill: (skill) => set((state) => {
        if (state.user.currentSkills.includes(skill)) return {};
        return {
          user: { ...state.user, currentSkills: [...state.user.currentSkills, skill] }
        };
      }),

      removeSkill: (skill) => set((state) => ({
        user: { ...state.user, currentSkills: state.user.currentSkills.filter(s => s !== skill) }
      })),

      chats: {},

      addChatMessage: (agentType, message) => set((state) => {
        const history = state.chats[agentType] || [];
        return {
          chats: {
            ...state.chats,
            [agentType]: [...history, message]
          }
        };
      }),

      clearChat: (agentType) => set((state) => ({
        chats: {
          ...state.chats,
          [agentType]: []
        }
      })),

      activeRoadmap: null,

      setRoadmap: (roadmap) => set({ activeRoadmap: roadmap }),

      toggleNodeCompletion: (nodeId) => set((state) => {
        if (!state.activeRoadmap) return {};
        const updatedNodes = state.activeRoadmap.nodes.map((node) => {
          if (node.id === nodeId) {
            const nextStatus = node.status === 'completed' ? 'current' : node.status === 'current' ? 'completed' : 'completed';
            return { ...node, status: nextStatus };
          }
          return node;
        });

        return {
          activeRoadmap: {
            ...state.activeRoadmap,
            nodes: updatedNodes
          }
        };
      }),

      unlockedAchievements: ['first-step'],

      unlockAchievement: (id) => set((state) => {
        if (state.unlockedAchievements.includes(id)) return {};
        return {
          unlockedAchievements: [...state.unlockedAchievements, id]
        };
      }),

      uploadedDocuments: [],

      addDocument: (doc) => set((state) => ({
        uploadedDocuments: [doc, ...state.uploadedDocuments]
      }))
    }),
    {
      name: 'skillverse-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        chats: state.chats,
        activeRoadmap: state.activeRoadmap,
        unlockedAchievements: state.unlockedAchievements,
        uploadedDocuments: state.uploadedDocuments
      })
    }
  )
);
