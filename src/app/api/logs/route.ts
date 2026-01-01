import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import HabitLog from "@/models/HabitLog";
import Habit from "@/models/Habit";
import { startOfDay, endOfDay, parseISO } from "date-fns";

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
    const habitId = searchParams.get("habitId");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const date = searchParams.get("date");

    const query: Record<string, unknown> = { userId: session.user.id };

    if (habitId) {
      query.habitId = habitId;
    }

    if (date) {
      const parsedDate = parseISO(date);
      query.date = {
        $gte: startOfDay(parsedDate),
        $lte: endOfDay(parsedDate),
      };
    } else if (startDate && endDate) {
      query.date = {
        $gte: startOfDay(parseISO(startDate)),
        $lte: endOfDay(parseISO(endDate)),
      };
    }

    const logs = await HabitLog.find(query)
      .sort({ date: -1 })
      .limit(500)
      .lean();

    return NextResponse.json({
      success: true,
      data: logs,
    });
  } catch (error) {
    console.error("Get logs error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch logs" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { habitId, date, note, mood } = body;

    if (!habitId || !date) {
      return NextResponse.json(
        { success: false, error: "Habit ID and date are required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const habit = await Habit.findOne({
      _id: habitId,
      userId: session.user.id,
    });

    if (!habit) {
      return NextResponse.json(
        { success: false, error: "Habit not found" },
        { status: 404 }
      );
    }

    const logDate = startOfDay(parseISO(date));

    const existingLog = await HabitLog.findOne({
      habitId,
      userId: session.user.id,
      date: {
        $gte: startOfDay(logDate),
        $lte: endOfDay(logDate),
      },
    });

    if (existingLog) {
      existingLog.completedCount += 1;
      existingLog.isCompleted = existingLog.completedCount >= habit.targetCount;
      if (note) existingLog.note = note;
      if (mood) existingLog.mood = mood;
      await existingLog.save();

      return NextResponse.json({
        success: true,
        data: existingLog,
        message: "Log updated",
      });
    }

    const log = await HabitLog.create({
      habitId,
      userId: session.user.id,
      date: logDate,
      completedCount: 1,
      isCompleted: 1 >= habit.targetCount,
      note,
      mood,
    });

    return NextResponse.json(
      {
        success: true,
        data: log,
        message: "Habit checked off!",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create log error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create log" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const habitId = searchParams.get("habitId");
    const date = searchParams.get("date");

    if (!habitId || !date) {
      return NextResponse.json(
        { success: false, error: "Habit ID and date are required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const logDate = parseISO(date);

    const result = await HabitLog.findOneAndDelete({
      habitId,
      userId: session.user.id,
      date: {
        $gte: startOfDay(logDate),
        $lte: endOfDay(logDate),
      },
    });

    if (!result) {
      return NextResponse.json(
        { success: false, error: "Log not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Log removed",
    });
  } catch (error) {
    console.error("Delete log error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete log" },
      { status: 500 }
    );
  }
}
