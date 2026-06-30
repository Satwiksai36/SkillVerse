import { askAgent } from '../openai';
import { MockDb } from '../mockDb';

// 1. Tutor Agent
export const TutorAgent = {
  async ask(prompt: string, mode: 'Beginner' | 'Intermediate' | 'Advanced' = 'Intermediate') {
    const systemPrompt = `You are an expert AI Tutor on SkillVerse. Explain the requested concept for a user who is at the ${mode} level. Support persistent chat, generate clear summaries, code blocks, or markdown notes where appropriate. Always respond with JSON containing a "text" explanation, and optionally a "flashcards" list (front/back) or "quiz" list (question/options/answer) if the user asks for study tools.`;
    return askAgent('tutor', `[Mode: ${mode}] ${prompt}`, systemPrompt);
  }
};

// 2. Roadmap Agent
export const RoadmapAgent = {
  async generate(targetRole: string, currentSkills: string[]) {
    const systemPrompt = `You are a career mapping AI. Generate a structured roadmap for becoming a "${targetRole}". Analyze the user's current skills: [${currentSkills.join(', ')}]. Output a JSON object containing:
    - "role": target role title
    - "timeline": estimated learning duration (e.g., "6 Months")
    - "milestones": list of major milestone titles
    - "nodes": array of nodes for a visual graph { id: string, type: 'input'|'default'|'output', label: string, duration: string, status: 'completed'|'current'|'locked' }
    - "edges": array of connections { id: string, source: string, target: string }
    - "projects": recommended project ideas { title: string, difficulty: string, duration: string }
    - "resources": list of learning links { name: string, type: string, url: string }
    Ensure the nodes represent chronological learning phases, marking the user's current skills as "completed".`;
    return askAgent('roadmap', `Create roadmap for: ${targetRole}`, systemPrompt);
  }
};

// 3. Career Agent
export const CareerAgent = {
  async analyze(currentSkills: string[], targetRole: string) {
    const systemPrompt = `You are an AI Career Mentor. Compare the user's skills [${currentSkills.join(', ')}] with the requirements of "${targetRole}". Return JSON containing:
    - "currentRole": user role
    - "targetRole": targeted career
    - "skillsGap": list of critical skills the user is missing
    - "growthPlan": chronological list of actionable targets { quarter: string, focus: string }
    - "salaryInsights": { junior: string, mid: string, senior: string }
    - "marketTrends": list of industry trend observations`;
    return askAgent('career', `Compare: [${currentSkills.join(', ')}] vs ${targetRole}`, systemPrompt);
  }
};

// 4. Resume Agent
export const ResumeAgent = {
  async evaluate(resumeText: string, targetRole: string) {
    const systemPrompt = `You are an ATS optimization engine. Compare the user's resume text with standard job descriptions for "${targetRole}". Return JSON containing:
    - "score": integer score from 0 to 100
    - "suggestions": list of recommendations { section: string, message: string }
    - "atsMatches": list of matching keywords found in the resume`;
    return askAgent('resume', `Resume Text: ${resumeText.substring(0, 3000)}. Target: ${targetRole}`, systemPrompt);
  }
};

// 5. Interview Agent
export const InterviewAgent = {
  async conduct(sessionType: 'TECHNICAL' | 'HR' | 'PRODUCT', history: Array<{ question: string; answer: string }>) {
    const systemPrompt = `You are an AI Interview Coach. Conduct a mock interview for a ${sessionType} interview. Review the history of questions and user answers. Return JSON containing:
    - "nextQuestion": the next question to ask the user
    - "feedback": constructive feedback on their last answer (if any history exists)
    - "scores": object containing scores from 0-100 { technical: number, communication: number, confidence: number, overall: number } (calculate only if history is longer than 2 questions, else keep default scores)`;
    return askAgent('interview', `Session type: ${sessionType}. History: ${JSON.stringify(history)}`, systemPrompt);
  }
};

// 6. Assessment Agent
export const AssessmentAgent = {
  async generateQuiz(skillName: string, difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED') {
    const systemPrompt = `You are an Assessment Creator. Generate a custom 3-question quiz for the skill "${skillName}" at the "${difficulty}" level. Return JSON containing an array of questions, where each question has: "id", "question", "options" (array of 4 choices), "correctAnswer", and "explanation".`;
    return askAgent('tutor', `Create quiz for ${skillName} at level ${difficulty}`, systemPrompt);
  }
};

// 7. Recommendation Agent
export const RecommendationAgent = {
  async getRecommendations(userId: string) {
    // Read state from mock DB to make intelligent recommendations
    const profile = await MockDb.getProfile(userId);
    const skills = profile?.skills.map(s => s.skillName) || [];
    const targetRole = profile?.targetRole || 'Full Stack Developer';

    const systemPrompt = `You are a Personalized Recommendation Engine. Review the user's profile: XP=${profile?.xp}, level=${profile?.level}, targetRole=${targetRole}, currentSkills=[${skills.join(', ')}]. Recommend Next Actions in JSON:
    - "nextLessons": list of 2 suggested lessons to learn { id: string, title: string, courseId: string, durationMin: number }
    - "nextProjects": list of 1 recommended project to build { id: string, title: string, difficulty: string, durationWeeks: number, value: number }
    - "nextQuiz": suggested quiz topic { id: string, title: string, type: string }`;
    
    return askAgent('recommendation', `XP: ${profile?.xp}, Skills: [${skills.join(', ')}], Target: ${targetRole}`, systemPrompt);
  }
};

// 8. Orchestrator Agent (AI Mentor Agent)
export const AIOrchestrator = {
  async handleQuery(userId: string, query: string) {
    const profile = await MockDb.getProfile(userId);
    const currentSkills = profile?.skills.map(s => s.skillName) || [];
    const targetRole = profile?.targetRole || 'Software Developer';

    // Heuristic routing: decide which sub-agent is best suited to answer
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('roadmap') || queryLower.includes('path') || queryLower.includes('learn next')) {
      const data = await RoadmapAgent.generate(targetRole, currentSkills);
      return {
        agent: 'Roadmap Agent',
        reply: `Here is a custom learning path to become a ${targetRole}. You have ${currentSkills.length} skills listed, and we've set up a ${data.timeline} roadmap with ${data.nodes.length} major milestones. Check it out on your Roadmaps page!`,
        data
      };
    }

    if (queryLower.includes('interview') || queryLower.includes('ready for job') || queryLower.includes('internship')) {
      const data = await CareerAgent.analyze(currentSkills, targetRole);
      const gapCount = data.skillsGap.length;
      return {
        agent: 'Career Agent',
        reply: gapCount > 0 
          ? `To prepare for ${targetRole} roles, you should address the following skill gaps: ${data.skillsGap.join(', ')}. Your estimated junior salary range is ${data.salaryInsights.junior}.`
          : `Awesome! You have matched all the key skills for the ${targetRole} role. You are in a great position to start applying. Let's practice mock interviews!`,
        data
      };
    }

    if (queryLower.includes('resume') || queryLower.includes('portfolio') || queryLower.includes('ats')) {
      return {
        agent: 'Resume Agent',
        reply: "You can optimize your resume using our AI Resume Builder tool! I can score your PDF or DOCX file, identify missing industry keywords, and generate custom template descriptions.",
        link: '/resume'
      };
    }

    // Default: Fallback to Tutor Agent
    const answer = await TutorAgent.ask(query, (profile?.level as any) || 'Intermediate');
    const textReply = typeof answer === 'string' ? answer : (answer.text || JSON.stringify(answer));
    return {
      agent: 'Tutor Agent',
      reply: textReply,
      data: answer
    };
  }
};
