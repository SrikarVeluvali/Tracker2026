"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, ListTodo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HabitCard } from "@/components/habits/habit-card";
import { HabitWithLog } from "@/types";

export default function HabitsPage() {
  const [habits, setHabits] = useState<HabitWithLog[]>([]);
  const [archivedHabits, setArchivedHabits] = useState<HabitWithLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchHabits = async () => {
    try {
      const [activeRes, archivedRes] = await Promise.all([
        fetch("/api/habits?archived=false"),
        fetch("/api/habits?archived=true"),
      ]);

      const [activeData, archivedData] = await Promise.all([
        activeRes.json(),
        archivedRes.json(),
      ]);

      if (activeData.success) {
        setHabits(activeData.data);
      }
      if (archivedData.success) {
        setArchivedHabits(archivedData.data);
      }
    } catch (error) {
      console.error("Failed to fetch habits:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-10 w-28" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Habits</h1>
        <Link href="/habits/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Habit
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active ({habits.length})</TabsTrigger>
          <TabsTrigger value="archived">
            Archived ({archivedHabits.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-6">
          {habits.length === 0 ? (
            <div className="text-center py-12">
              <ListTodo className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No habits yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first habit to start tracking
              </p>
              <Link href="/habits/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Habit
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {habits.map((habit) => (
                <HabitCard
                  key={habit._id.toString()}
                  habit={habit}
                  onUpdate={fetchHabits}
                  showCheckButton={false}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="archived" className="mt-6">
          {archivedHabits.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No archived habits</p>
            </div>
          ) : (
            <div className="space-y-4">
              {archivedHabits.map((habit) => (
                <HabitCard
                  key={habit._id.toString()}
                  habit={habit}
                  onUpdate={fetchHabits}
                  showCheckButton={false}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
