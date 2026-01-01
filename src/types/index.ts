import { Types } from "mongoose";

export type HabitCategory =
  | "health"
  | "fitness"
  | "productivity"
  | "mindfulness"
  | "learning"
  | "social"
  | "creative"
  | "finance"
  | "other";

export type HabitFrequency = "daily" | "weekly";

export interface UserSettings {
  timezone: string;
  weekStartsOn: 0 | 1;
  theme: "light" | "dark" | "system";
}

export interface User {
  _id: Types.ObjectId;
  name: string;
  email: string;
  emailVerified: Date | null;
  password?: string;
  image?: string;
  settings: UserSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface Habit {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  name: string;
  description?: string;
  category: HabitCategory;
  color: string;
  icon?: string;
  frequency: HabitFrequency;
  targetDays?: number[];
  targetCount: number;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitLog {
  _id: Types.ObjectId;
  habitId: Types.ObjectId;
  userId: Types.ObjectId;
  date: Date;
  completedCount: number;
  isCompleted: boolean;
  note?: string;
  mood?: 1 | 2 | 3 | 4 | 5;
  createdAt: Date;
  updatedAt: Date;
}

export interface HabitWithLog extends Habit {
  todayLog?: HabitLog | null;
  currentStreak?: number;
  bestStreak?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface HeatmapData {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface StreakData {
  habitId: string;
  habitName: string;
  currentStreak: number;
  bestStreak: number;
}

export interface AnalyticsStats {
  totalHabits: number;
  activeHabits: number;
  todayCompleted: number;
  todayTotal: number;
  weeklyCompletionRate: number;
  monthlyCompletionRate: number;
  longestCurrentStreak: number;
  totalCompletions: number;
}

export const HABIT_CATEGORIES: { value: HabitCategory; label: string; icon: string }[] = [
  { value: "health", label: "Health", icon: "Heart" },
  { value: "fitness", label: "Fitness", icon: "Dumbbell" },
  { value: "productivity", label: "Productivity", icon: "Target" },
  { value: "mindfulness", label: "Mindfulness", icon: "Brain" },
  { value: "learning", label: "Learning", icon: "BookOpen" },
  { value: "social", label: "Social", icon: "Users" },
  { value: "creative", label: "Creative", icon: "Palette" },
  { value: "finance", label: "Finance", icon: "Wallet" },
  { value: "other", label: "Other", icon: "MoreHorizontal" },
];

export const HABIT_COLORS = [
  "#ef4444", // red
  "#f97316", // orange
  "#f59e0b", // amber
  "#84cc16", // lime
  "#22c55e", // green
  "#14b8a6", // teal
  "#06b6d4", // cyan
  "#3b82f6", // blue
  "#6366f1", // indigo
  "#8b5cf6", // violet
  "#a855f7", // purple
  "#ec4899", // pink
];
