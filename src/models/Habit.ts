import mongoose, { Schema, Document, Model } from "mongoose";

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

export interface IHabit extends Document {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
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

const HabitSchema = new Schema<IHabit>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "Habit name is required"],
      trim: true,
      maxlength: [100, "Habit name cannot be more than 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot be more than 500 characters"],
    },
    category: {
      type: String,
      required: true,
      enum: [
        "health",
        "fitness",
        "productivity",
        "mindfulness",
        "learning",
        "social",
        "creative",
        "finance",
        "other",
      ],
      default: "other",
    },
    color: {
      type: String,
      default: "#6366f1",
      match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Please use a valid hex color"],
    },
    icon: {
      type: String,
    },
    frequency: {
      type: String,
      required: true,
      enum: ["daily", "weekly"],
      default: "daily",
    },
    targetDays: [
      {
        type: Number,
        min: 0,
        max: 6,
      },
    ],
    targetCount: {
      type: Number,
      default: 1,
      min: [1, "Target count must be at least 1"],
      max: [100, "Target count cannot be more than 100"],
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

HabitSchema.index({ userId: 1, isArchived: 1 });
HabitSchema.index({ userId: 1, category: 1 });
HabitSchema.index({ userId: 1, createdAt: -1 });

const Habit: Model<IHabit> =
  mongoose.models.Habit || mongoose.model<IHabit>("Habit", HabitSchema);

export default Habit;
