export interface UserContext {
  mood: number; // 1-5 scale
  energy: number; // 1-5 scale
  timeAvailable: number; // minutes
  environment: string;
  noiseLevel: string;
  socialContext: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  duration: number; // minutes
  difficulty: number; // 1-5 scale
  requirements: {
    minMood: number;
    minEnergy: number;
    noiseLevel: string[];
    socialContext: string[];
  };
  icon: string;
  content: ActivityContent;
}

export interface ActivityContent {
  type: 'text' | 'interactive' | 'guided';
  steps?: string[];
  prompts?: string[];
  exercises?: Exercise[];
}

export interface Exercise {
  id: string;
  instruction: string;
  type: 'multiple-choice' | 'text-input' | 'breathing' | 'creative';
  options?: string[];
  duration?: number;
}

export type ActivityCategory = 
  | 'skill-building' 
  | 'creative' 
  | 'physical' 
  | 'mental' 
  | 'social' 
  | 'practical';

export interface UserProgress {
  totalActivities: number;
  currentStreak: number;
  longestStreak: number;
  experiencePoints: number;
  categoriesCompleted: Record<ActivityCategory, number>;
  achievementsUnlocked: string[];
  lastActivityDate?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (progress: UserProgress) => boolean;
  unlocked: boolean;
}