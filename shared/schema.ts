import { z } from "zod";

// Subject Schema
export const subjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  isCustom: z.boolean().default(false),
});

export type Subject = z.infer<typeof subjectSchema>;

// Reward Schema
export const rewardSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  cost: z.number(),
  duration: z.number(),
  redeemed: z.boolean().default(false),
  redeemedAt: z.string().optional(),
  isCustom: z.boolean().default(false),
});

export type Reward = z.infer<typeof rewardSchema>;

// Study Session Schema
export const studySessionSchema = z.object({
  id: z.string(),
  subject: z.string(),
  duration: z.number(),
  points: z.number(),
  date: z.string(),
});

export type StudySession = z.infer<typeof studySessionSchema>;

// Rank Schema
export const rankSchema = z.object({
  name: z.string(),
  icon: z.string(),
  daysRequired: z.number(),
  color: z.string(),
  description: z.string(),
});

export type Rank = z.infer<typeof rankSchema>;

// User Settings Schema
export const userSettingsSchema = z.object({
  hasCompletedOnboarding: z.boolean().default(false),
  streakGoal: z.number().default(7),
  subjects: z.array(subjectSchema).default([]),
  totalPoints: z.number().default(0),
  currentStreak: z.number().default(0),
  longestStreak: z.number().default(0),
  lastStudyDate: z.string().optional(),
  studyDates: z.array(z.string()).default([]),
  sessions: z.array(studySessionSchema).default([]),
  rewards: z.array(rewardSchema).default([]),
  unlockedStreakMilestones: z.array(z.number()).default([]),
});

export type UserSettings = z.infer<typeof userSettingsSchema>;

// Rank definitions (personal achievement tiers) - using lucide-react icon names
export const RANKS: Rank[] = [
  {
    name: "Beginner",
    icon: "BookOpen",
    daysRequired: 0,
    color: "from-gray-400 to-gray-500",
    description: "Start your journey",
  },
  {
    name: "Bronze Scholar",
    icon: "Medal",
    daysRequired: 3,
    color: "from-amber-600 to-orange-700",
    description: "3-day streak achieved",
  },
  {
    name: "Silver Student",
    icon: "Award",
    daysRequired: 6,
    color: "from-gray-300 to-gray-500",
    description: "6-day streak achieved",
  },
  {
    name: "Gold Learner",
    icon: "Trophy",
    daysRequired: 8,
    color: "from-yellow-400 to-amber-500",
    description: "8-day streak achieved",
  },
  {
    name: "Ruby Master",
    icon: "Gem",
    daysRequired: 10,
    color: "from-red-500 to-pink-600",
    description: "10-day streak achieved",
  },
  {
    name: "Emerald Expert",
    icon: "Sparkles",
    daysRequired: 15,
    color: "from-emerald-500 to-green-600",
    description: "15-day streak achieved",
  },
  {
    name: "Sapphire Sage",
    icon: "Star",
    daysRequired: 21,
    color: "from-blue-500 to-indigo-600",
    description: "21-day streak achieved",
  },
  {
    name: "Diamond Legend",
    icon: "Sparkle",
    daysRequired: 30,
    color: "from-cyan-300 to-blue-500",
    description: "30-day streak achieved",
  },
  {
    name: "Platinum Elite",
    icon: "Zap",
    daysRequired: 50,
    color: "from-slate-300 to-gray-400",
    description: "50-day streak achieved",
  },
  {
    name: "Ultimate Champion",
    icon: "Crown",
    daysRequired: 100,
    color: "from-purple-500 to-pink-600",
    description: "100-day streak achieved",
  },
];

// Default rewards - using lucide-react icon names
export const DEFAULT_REWARDS: Omit<Reward, 'id'>[] = [
  { name: "15 Min Gaming", icon: "Gamepad2", cost: 50, duration: 15, redeemed: false, isCustom: false },
  { name: "Watch Episode", icon: "Tv", cost: 100, duration: 30, redeemed: false, isCustom: false },
  { name: "Social Media", icon: "Smartphone", cost: 30, duration: 10, redeemed: false, isCustom: false },
  { name: "Snack Break", icon: "Pizza", cost: 40, duration: 10, redeemed: false, isCustom: false },
  { name: "Coffee Time", icon: "Coffee", cost: 25, duration: 15, redeemed: false, isCustom: false },
  { name: "Music Session", icon: "Music", cost: 35, duration: 20, redeemed: false, isCustom: false },
];

// Default subjects - using lucide-react icon names
export const DEFAULT_SUBJECTS: Omit<Subject, 'id'>[] = [
  { name: "Math", icon: "Calculator", isCustom: false },
  { name: "Literature", icon: "BookOpenText", isCustom: false },
  { name: "Personal Statement", icon: "FileEdit", isCustom: false },
];

// Motivational Quotes
export const MOTIVATIONAL_QUOTES = [
  { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { text: "The beautiful thing about learning is that nobody can take it away from you.", author: "B.B. King" },
  { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
  { text: "The more that you read, the more things you will know.", author: "Dr. Seuss" },
];

// Helper function to get current rank based on streak
export function getCurrentRank(streak: number): Rank {
  const sortedRanks = [...RANKS].sort((a, b) => b.daysRequired - a.daysRequired);
  return sortedRanks.find(rank => streak >= rank.daysRequired) || RANKS[0];
}

// Helper function to get next rank
export function getNextRank(currentRank: Rank): Rank | null {
  const currentIndex = RANKS.findIndex(r => r.daysRequired === currentRank.daysRequired);
  return currentIndex < RANKS.length - 1 ? RANKS[currentIndex + 1] : null;
}

// Helper function to calculate progress to next rank
export function getRankProgress(streak: number, currentRank: Rank, nextRank: Rank | null): number {
  if (!nextRank) return 100;
  const progress = ((streak - currentRank.daysRequired) / (nextRank.daysRequired - currentRank.daysRequired)) * 100;
  return Math.min(Math.max(progress, 0), 100);
}

// Lucide icon mapping
export const REWARD_ICON_OPTIONS = [
  { value: "Gamepad2", label: "Gaming" },
  { value: "Tv", label: "TV Show" },
  { value: "Pizza", label: "Food" },
  { value: "Coffee", label: "Coffee" },
  { value: "Music", label: "Music" },
  { value: "Smartphone", label: "Phone Time" },
  { value: "Dumbbell", label: "Exercise" },
  { value: "Bed", label: "Nap" },
  { value: "BookOpen", label: "Reading" },
  { value: "Palette", label: "Art" },
];

export const SUBJECT_ICON_OPTIONS = [
  { value: "Microscope", label: "Science" },
  { value: "Calculator", label: "Math" },
  { value: "Scroll", label: "History" },
  { value: "Globe", label: "Geography" },
  { value: "Laptop", label: "Computer Science" },
  { value: "Palette", label: "Art" },
  { value: "Music", label: "Music" },
  { value: "Dumbbell", label: "Physical Education" },
  { value: "BookOpenText", label: "Literature" },
  { value: "Leaf", label: "Biology" },
  { value: "FileEdit", label: "Writing" },
  { value: "BookOpen", label: "General" },
];
