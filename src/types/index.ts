export type Language = 'en' | 'gu' | 'hi';

export type UserRole = 'public' | 'student' | 'teacher';

export interface Student {
  id: string;
  name: string;
  grade: number;
  overallScore: number;
  attendance: number;
  trend: 'up' | 'down' | 'stable';
  riskLevel: 'On Track' | 'Needs Attention' | 'Needs Support';
  aiRecommendation: string;
  avatar: string;
  weakTopics: string[];
  strongTopics: string[];
  lastActive: string;
}

export interface LearningTopic {
  id: string;
  title: string;
  titleGu: string;
  subject: string;
  grade: number;
  status: 'completed' | 'current' | 'locked';
  progress: number;
  description: string;
  iconName: string;
}

export interface Recommendation {
  id: string;
  title: string;
  titleGu: string;
  duration: string;
  subject: string;
  grade: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  reason: string;
  reasonGu: string;
  xp: number;
}

export interface Badge {
  id: string;
  title: string;
  titleGu: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface AIAgent {
  id: string;
  name: string;
  nameGu: string;
  role: string;
  description: string;
  descriptionGu: string;
  icon: string;
  color: string;
  accent: string;
  exampleInsight: string;
  exampleInsightGu: string;
  capabilities: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  titleGu: string;
  subject: string;
  grade: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  language: string;
  duration: string;
  type: 'Video' | 'Worksheet' | 'Simulation' | 'Reading';
  source: 'IBM SkillsBuild' | 'Open Educational Resources (OER)';
  url: string;
  description: string;
  fileSize: string;
}

export interface LessonPlanRequest {
  grade: number;
  subject: string;
  topic: string;
  duration: number;
  difficulty: string;
  language: Language;
  learningObjectives: string;
}

export interface LessonPlanOutput {
  title: string;
  grade: number;
  subject: string;
  duration: string;
  objectives: string[];
  warmup: string;
  teacherExplanation: string[];
  interactiveActivity: string;
  examples: string[];
  guidedPractice: string[];
  assessment: string[];
  homework: string;
  differentiatedSupport: {
    struggling: string;
    advanced: string;
  };
  resourcesNeeded: string[];
  gujaratiTranslation?: Partial<LessonPlanOutput>;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  questionGu: string;
  type: 'mcq' | 'true_false' | 'short_answer';
  options?: string[];
  optionsGu?: string[];
  correctAnswer: string | number;
  explanation: string;
  explanationGu: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  structuredCard?: {
    title: string;
    type: 'insight' | 'action' | 'lesson' | 'student_list';
    content: any;
  };
}
