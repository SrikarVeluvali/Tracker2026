"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { useSession } from "next-auth/react";
import { Plus, Flame, CheckCircle2, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { HabitCard } from "@/components/habits/habit-card";
import { HabitWithLog } from "@/types";

interface DashboardStats {
  todayCompleted: number;
  todayTotal: number;
  currentStreak: number;
  weeklyRate: number;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [habits, setHabits] = useState<HabitWithLog[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    todayCompleted: 0,
    todayTotal: 0,
    currentStreak: 0,
    weeklyRate: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const today = format(new Date(), "yyyy-MM-dd");

      const [habitsRes, logsRes, streakRes] = await Promise.all([
        fetch("/api/habits?archived=false"),
        fetch(`/api/logs?date=${today}`),
        fetch("/api/streaks"),
      ]);

      const [habitsData, logsData, streakData] = await Promise.all([
        habitsRes.json(),
        logsRes.json(),
        streakRes.json(),
      ]);

      if (habitsData.success && logsData.success) {
        const habitsWithLogs: HabitWithLog[] = habitsData.data.map(
          (habit: HabitWithLog) => {
            const todayLog = logsData.data.find(
              (log: { habitId: string }) => log.habitId === habit._id.toString()
            );
            return { ...habit, todayLog };
          }
        );

        setHabits(habitsWithLogs);

        const completed = habitsWithLogs.filter((h) => h.todayLog?.isCompleted).length;
        const total = habitsWithLogs.length;

        setStats({
          todayCompleted: completed,
          todayTotal: total,
          currentStreak: streakData.success ? streakData.data.currentStreak : 0,
          weeklyRate: total > 0 ? Math.round((completed / total) * 100) : 0,
        });
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const todayProgress =
    stats.todayTotal > 0
      ? Math.round((stats.todayCompleted / stats.todayTotal) * 100)
      : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-8 w-32" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold">
            Welcome back, {session?.user?.name?.split(" ")[0] || "there"}!
          </h1>
          <p className="text-sm text-muted-foreground">
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </p>
        </div>
      </div>

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Today&apos;s Progress</CardTitle>
            <Target className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold">
              {stats.todayCompleted}/{stats.todayTotal}
            </div>
            <Progress value={todayProgress} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {todayProgress}% completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 flex-shrink-0 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold">{stats.currentStreak} days</div>
            <p className="text-xs text-muted-foreground mt-2">
              Keep it going!
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Weekly Rate</CardTitle>
            <TrendingUp className="h-4 w-4 flex-shrink-0 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold">{stats.weeklyRate}%</div>
            <p className="text-xs text-muted-foreground mt-2">
              Completion this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Habits</CardTitle>
            <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold">{stats.todayTotal}</div>
            <p className="text-xs text-muted-foreground mt-2">Active habits</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-semibold">Today&apos;s Habits</h2>
        <Link href="/habits">
          <Button variant="ghost" size="sm">
            View all
          </Button>
        </Link>
      </div>

      {habits.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <CheckCircle2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-base sm:text-lg font-medium mb-2">No habits yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create your first habit to start tracking your progress
            </p>
            <Link href="/habits/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Habit
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {habits.map((habit) => (
            <HabitCard
              key={habit._id.toString()}
              habit={habit}
              onUpdate={fetchDashboardData}
              showCheckButton={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
