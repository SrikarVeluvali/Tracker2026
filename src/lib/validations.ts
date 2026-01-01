import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name cannot be more than 50 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100, "Password cannot be more than 100 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const habitSchema = z.object({
  name: z
    .string()
    .min(1, "Habit name is required")
    .max(100, "Habit name cannot be more than 100 characters"),
  description: z
    .string()
    .max(500, "Description cannot be more than 500 characters")
    .optional(),
  category: z.enum([
    "health",
    "fitness",
    "productivity",
    "mindfulness",
    "learning",
    "social",
    "creative",
    "finance",
    "other",
  ]),
  color: z
    .string()
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Please use a valid hex color"),
  icon: z.string().optional(),
  frequency: z.enum(["daily", "weekly"]),
  targetDays: z.array(z.number().min(0).max(6)).optional(),
  targetCount: z.number().min(1).max(100).default(1),
});

export const habitLogSchema = z.object({
  habitId: z.string().min(1, "Habit ID is required"),
  date: z.string().or(z.date()),
  completedCount: z.number().min(0).default(1),
  isCompleted: z.boolean().default(true),
  note: z.string().max(1000, "Note cannot be more than 1000 characters").optional(),
  mood: z.number().min(1).max(5).optional(),
});

export const userSettingsSchema = z.object({
  timezone: z.string(),
  weekStartsOn: z.union([z.literal(0), z.literal(1)]),
  theme: z.enum(["light", "dark", "system"]),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type HabitInput = z.input<typeof habitSchema>;
export type HabitLogInput = z.infer<typeof habitLogSchema>;
export type UserSettingsInput = z.infer<typeof userSettingsSchema>;
