import { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HabitForm } from "@/components/habits/habit-form";

export const metadata: Metadata = {
  title: "New Habit | Habit Tracker 2026",
  description: "Create a new habit to track",
};

export default function NewHabitPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create New Habit</CardTitle>
          <CardDescription>
            Add a new habit to track. Start small and build consistency.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <HabitForm mode="create" />
        </CardContent>
      </Card>
    </div>
  );
}
