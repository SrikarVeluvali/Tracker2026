import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import HabitLog from "@/models/HabitLog";
import Habit from "@/models/Habit";
import {
  startOfDay,
  endOfDay,
  subDays,
  format,
} from "date-fns";
import mongoose from "mongoose";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await dbConnect();

    const userId = new mongoose.Types.ObjectId(session.user.id);

    // Get total number of active habits
    const totalHabits = await Habit.countDocuments({ userId, isArchived: false });

    if (totalHabits === 0) {
      return NextResponse.json({
        success: true,
        data: {
          currentStreak: 0,
          longestStreak: 0,
        },
      });
    }

    // Calculate current streak
    let currentStreak = 0;
    let checkDate = new Date();
    let daysPassed = 0;

    // Check if today has any completions
    const todayCompletions = await HabitLog.countDocuments({
      userId,
      date: { $gte: startOfDay(checkDate), $lte: endOfDay(checkDate) },
      isCompleted: true,
    });

    // If today has no completions, start checking from yesterday
    if (todayCompletions === 0) {
      checkDate = subDays(checkDate, 1);
      daysPassed = 1;
    }

    // Check consecutive days backwards
    while (daysPassed < 365) {
      const completions = await HabitLog.countDocuments({
        userId,
        date: { $gte: startOfDay(checkDate), $lte: endOfDay(checkDate) },
        isCompleted: true,
      });

      // Check if at least 50% of habits were completed (you can adjust this threshold)
      const completionRate = completions / totalHabits;
      
      if (completionRate >= 0.5) {
        currentStreak++;
        checkDate = subDays(checkDate, 1);
        daysPassed++;
      } else {
        break;
      }
    }

    // Calculate longest streak (this is more expensive, you might want to cache this)
    let longestStreak = currentStreak;
    let tempStreak = 0;
    
    // Check last 90 days for longest streak
    for (let i = 0; i < 90; i++) {
      const date = subDays(new Date(), i);
      const completions = await HabitLog.countDocuments({
        userId,
        date: { $gte: startOfDay(date), $lte: endOfDay(date) },
        isCompleted: true,
      });

      const completionRate = completions / totalHabits;
      
      if (completionRate >= 0.5) {
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
      } else {
        tempStreak = 0;
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        currentStreak,
        longestStreak,
      },
    });
  } catch (error) {
    console.error("Streak calculation error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to calculate streak" },
      { status: 500 }
    );
  }
}
