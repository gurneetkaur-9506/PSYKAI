export type DataViewMode = 'ready' | 'loading' | 'empty' | 'error';

export type EmotionTone =
  | 'Calm'
  | 'Focused'
  | 'Reflective'
  | 'Energized'
  | 'Overwhelmed'
  | 'Uncertain';

export type ReflectionTheme =
  | 'Cognitive Reframing'
  | 'Emotional Awareness'
  | 'Values & Purpose'
  | 'Boundaries'
  | 'Evening Synthesis';

export interface ReflectionEntry {
  id: string;
  title: string;
  theme: ReflectionTheme;
  emotion: EmotionTone;
  clarityScore: number; // Self-reported 1-10 scale
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  prompt: string;
  response: string;
  reframe?: string;
}

export type HabitCategory = 'Mindset' | 'Emotional Regulation' | 'Deep Focus' | 'Boundaries';

export interface MasteryHabit {
  id: string;
  title: string;
  category: HabitCategory;
  cue: string;
  streakDays: number;
  targetPerWeek: number;
  completedThisWeek: number;
  completedToday: boolean;
  lastCompletedDate: string;
}

export interface DiscoveryPillar {
  pillar: string;
  score: number; // Self-reported 0-100 alignment index
  baseline: number;
  summary: string;
}

export interface DiscoveryQuestion {
  id: string;
  pillar: string;
  prompt: string;
  scaleLow: string;
  scaleHigh: string;
  value: number; // 1-10
}

export interface MindsetNode {
  id: string;
  label: string;
  domain: 'Core Values' | 'Cognitive Patterns' | 'Emotional Anchors' | 'Daily Practices';
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  strength: number; // 1-100
  connections: string[];
  description: string;
  guidingQuestion: string;
}

export type GuideCategory =
  | 'Cognitive Clarity'
  | 'Emotional Mastery'
  | 'Identity & Values'
  | 'Relational Boundaries'
  | 'Habit Architecture';

export interface GuidanceArticle {
  id: string;
  title: string;
  category: GuideCategory;
  readTimeMinutes: number;
  subtitle: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  practicePrompt: string;
  bookmarked: boolean;
}

export interface GrowthTrendPoint {
  date: string;
  label: string;
  emotionalClarity: number;
  habitConsistency: number;
  reflectiveDepth: number;
}

export interface WeeklyCadencePoint {
  day: string;
  completed: number;
  planned: number;
  reflectionMinutes: number;
}

export interface UserProfile {
  name: string;
  roleLabel: string;
  primaryIntention: string;
  focusWindow: 'Morning' | 'Midday' | 'Evening';
  dailyReminderTime: string;
  weeklyReflectionGoal: number;
}
