import mongoose, { Schema, Document, Model } from "mongoose";

export interface IHabitLog extends Document {
  _id: mongoose.Types.ObjectId;
  habitId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  date: Date;
  completedCount: number;
  isCompleted: boolean;
  note?: string;
  mood?: 1 | 2 | 3 | 4 | 5;
  createdAt: Date;
  updatedAt: Date;
}

const HabitLogSchema = new Schema<IHabitLog>(
  {
    habitId: {
      type: Schema.Types.ObjectId,
      ref: "Habit",
      required: [true, "Habit ID is required"],
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
    completedCount: {
      type: Number,
      default: 1,
      min: [0, "Completed count cannot be negative"],
    },
    isCompleted: {
      type: Boolean,
      default: true,
    },
    note: {
      type: String,
      trim: true,
      maxlength: [1000, "Note cannot be more than 1000 characters"],
    },
    mood: {
      type: Number,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

HabitLogSchema.index({ habitId: 1, date: -1 });
HabitLogSchema.index({ userId: 1, date: -1 });
HabitLogSchema.index({ userId: 1, habitId: 1, date: 1 }, { unique: true });
HabitLogSchema.index({ date: -1 });

const HabitLog: Model<IHabitLog> =
  mongoose.models.HabitLog || mongoose.model<IHabitLog>("HabitLog", HabitLogSchema);

export default HabitLog;
