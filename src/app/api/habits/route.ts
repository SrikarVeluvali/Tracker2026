import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Habit from "@/models/Habit";
import { habitSchema } from "@/lib/validations";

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
    const archived = searchParams.get("archived");
    const category = searchParams.get("category");

    const query: Record<string, unknown> = { userId: session.user.id };

    if (archived !== null) {
      query.isArchived = archived === "true";
    } else {
      query.isArchived = false;
    }

    if (category) {
      query.category = category;
    }

    const habits = await Habit.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      data: habits,
    });
  } catch (error) {
    console.error("Get habits error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch habits" },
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
    const validatedData = habitSchema.safeParse(body);

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, error: validatedData.error.issues[0].message },
        { status: 400 }
      );
    }

    await dbConnect();

    const habit = await Habit.create({
      ...validatedData.data,
      userId: session.user.id,
    });

    return NextResponse.json(
      {
        success: true,
        data: habit,
        message: "Habit created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create habit error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create habit" },
      { status: 500 }
    );
  }
}
