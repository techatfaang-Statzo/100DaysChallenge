
export enum Category {
  SKILL_BUILDING = 'Skill Building',
  PERSONAL_BRANDING = 'Personal Branding',
  PRODUCTIVITY = 'Productivity & Focus',
  INTERVIEW_PREP = 'Interview Preparation',
  CAREER_CLARITY = 'Career Clarity & Goal Setting'
}

export interface Challenge {
  day: number;
  title: string;
  category: Category;
  explanation: string;
  task: string;
  estimatedTime: string;
}

export interface DayProgress {
  status: 'completed' | 'skipped' | 'none';
  reflection?: string;
  completedAt?: string;
}

export interface UserState {
  progress: Record<number, DayProgress>;
  startDate: string | null;
  isPremium: boolean;
  name: string;
}

export interface MilestoneMessage {
  day: number;
  title: string;
  message: string;
}
