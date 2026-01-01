import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Habit from "@/models/Habit";
import HabitLog from "@/models/HabitLog";
import { habitSchema } from "@/lib/validations";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    await dbConnect();

    const habit = await Habit.findOne({
      _id: id,
      userId: session.user.id,
    }).lean();

    if (!habit) {
      return NextResponse.json(
        { success: false, error: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: habit,
    });
  } catch (error) {
    console.error("Get habit error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch habit" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const validatedData = habitSchema.partial().safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, error: validatedData.error.issues[0].message },
        { status: 400 }
      );
    }

    await dbConnect();

    const habit = await Habit.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      { $set: validatedData.data },
      { new: true }
    ).lean();

    if (!habit) {
      return NextResponse.json(
        { success: false, error: "Habit not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: habit,
      message: "Habit updated successfully",
    });
  } catch (error) {
    console.error("Update habit error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update habit" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    await dbConnect();

    const habit = await Habit.findOneAndDelete({
      _id: id,
      userId: session.user.id,
    });

    if (!habit) {
      return NextResponse.json(
        { success: false, error: "Habit not found" },
        { status: 404 }
      );
    }

    await HabitLog.deleteMany({ habitId: id });

    return NextResponse.json({
      success: true,
      message: "Habit deleted successfully",
    });
  } catch (error) {
    console.error("Delete habit error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete habit" },
      { status: 500 }
    );
  }
}
