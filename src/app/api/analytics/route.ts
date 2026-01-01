import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Habit from "@/models/Habit";
import HabitLog from "@/models/HabitLog";
import {
  startOfDay,
  endOfDay,
  subDays,
  startOfWeek,
  startOfMonth,
  format,
  eachDayOfInterval,
  startOfYear,
  endOfYear,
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

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "stats";
    const year = parseInt(searchParams.get("year") || new Date().getFullYear().toString());

    const userId = new mongoose.Types.ObjectId(session.user.id);

    if (type === "stats") {
      const today = new Date();
      const weekStart = startOfWeek(today);
      const monthStart = startOfMonth(today);

      const [habits, todayLogs, weekLogs, monthLogs, totalLogs] = await Promise.all([
        Habit.countDocuments({ userId, isArchived: false }),
        HabitLog.countDocuments({
          userId,
          date: { $gte: startOfDay(today), $lte: endOfDay(today) },
          isCompleted: true,
        }),
        HabitLog.countDocuments({
          userId,
          date: { $gte: weekStart, $lte: endOfDay(today) },
          isCompleted: true,
        }),
        HabitLog.countDocuments({
          userId,
          date: { $gte: monthStart, $lte: endOfDay(today) },
          isCompleted: true,
        }),
        HabitLog.countDocuments({
          userId,
          isCompleted: true,
        }),
      ]);

      const daysSinceWeekStart = Math.ceil(
        (today.getTime() - weekStart.getTime()) / (1000 * 60 * 60 * 24)
      );
      const daysSinceMonthStart = Math.ceil(
        (today.getTime() - monthStart.getTime()) / (1000 * 60 * 60 * 24)
      );

      const weeklyRate =
        habits > 0 && daysSinceWeekStart > 0
          ? Math.round((weekLogs / (habits * daysSinceWeekStart)) * 100)
          : 0;

      const monthlyRate =
        habits > 0 && daysSinceMonthStart > 0
          ? Math.round((monthLogs / (habits * daysSinceMonthStart)) * 100)
          : 0;

      return NextResponse.json({
        success: true,
        data: {
          totalHabits: habits,
          activeHabits: habits,
          todayCompleted: todayLogs,
          todayTotal: habits,
          weeklyCompletionRate: Math.min(weeklyRate, 100),
          monthlyCompletionRate: Math.min(monthlyRate, 100),
          totalCompletions: totalLogs,
        },
      });
    }

    if (type === "calendar") {
      // Use previous year start to catch timezone-offset dates
      const yearStart = startOfYear(new Date(year - 1, 0, 1));
      const yearEnd = endOfYear(new Date(year, 11, 31));

      // Get all non-archived habits for the user
      const habits = await Habit.find({
        userId,
        isArchived: false,
      });

      if (habits.length === 0) {
        return NextResponse.json({
          success: true,
          data: [],
        });
      }

      const habitIds = habits.map(h => h._id);

      // Get all completed logs (using isCompleted instead of completed)
      const logs = await HabitLog.find({
        habitId: { $in: habitIds },
        date: {
          $gte: yearStart,
          $lte: yearEnd,
        },
        isCompleted: true,
      });

      // Group by date - we'll filter to current year when formatting
      const logsByDate = new Map<string, Set<string>>();
      logs.forEach(log => {
        const logDate = new Date(log.date);
        const dateStr = format(logDate, "yyyy-MM-dd");
        
        // Only include dates that are actually in the target year (local time)
        if (logDate.getFullYear() === year || logDate.getFullYear() === year - 1) {
          if (!logsByDate.has(dateStr)) {
            logsByDate.set(dateStr, new Set());
          }
          logsByDate.get(dateStr)!.add(log.habitId.toString());
        }
      });

      // Create calendar data
      const calendarData = Array.from(logsByDate.entries()).map(([date, completedHabitIds]) => {
        const count = completedHabitIds.size;
        const total = habits.length;
        const completionRate = Math.round((count / total) * 100);

        return {
          date,
          count,
          total,
          completionRate,
        };
      });

      return NextResponse.json({
        success: true,
        data: calendarData,
      });
    }

    if (type === "heatmap") {
      const yearStart = startOfYear(new Date(year, 0, 1));
      const yearEnd = endOfYear(new Date(year, 0, 1));

      const logs = await HabitLog.aggregate([
        {
          $match: {
            userId,
            date: { $gte: yearStart, $lte: yearEnd },
            isCompleted: true,
          },
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
            count: { $sum: 1 },
          },
        },
      ]);

      const habits = await Habit.countDocuments({ userId, isArchived: false });

      const heatmapData = logs.map((log) => {
        let level: 0 | 1 | 2 | 3 | 4 = 0;
        const ratio = habits > 0 ? log.count / habits : 0;

        if (ratio >= 1) level = 4;
        else if (ratio >= 0.75) level = 3;
        else if (ratio >= 0.5) level = 2;
        else if (ratio > 0) level = 1;

        return {
          date: log._id,
          count: log.count,
          level,
        };
      });

      return NextResponse.json({
        success: true,
        data: heatmapData,
      });
    }

    if (type === "weekly") {
      const last7Days = eachDayOfInterval({
        start: subDays(new Date(), 6),
        end: new Date(),
      });

      const habits = await Habit.countDocuments({ userId, isArchived: false });

      const weeklyData = await Promise.all(
        last7Days.map(async (day) => {
          const count = await HabitLog.countDocuments({
            userId,
            date: { $gte: startOfDay(day), $lte: endOfDay(day) },
            isCompleted: true,
          });

          return {
            date: format(day, "EEE"),
            fullDate: format(day, "yyyy-MM-dd"),
            completed: count,
            total: habits,
            rate: habits > 0 ? Math.round((count / habits) * 100) : 0,
          };
        })
      );

      return NextResponse.json({
        success: true,
        data: weeklyData,
      });
    }

    if (type === "categories") {
      const categoryStats = await Habit.aggregate([
        { $match: { userId, isArchived: false } },
        { $group: { _id: "$category", count: { $sum: 1 } } },
      ]);

      return NextResponse.json({
        success: true,
        data: categoryStats.map((cat) => ({
          category: cat._id,
          count: cat.count,
        })),
      });
    }

    return NextResponse.json(
      { success: false, error: "Invalid type parameter" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
