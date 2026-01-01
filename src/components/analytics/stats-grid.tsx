"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Flame, TrendingUp, CheckCircle2, Calendar, Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsGridProps {
  stats: {
    totalHabits: number;
    activeHabits: number;
    todayCompleted: number;
    todayTotal: number;
    weeklyCompletionRate: number;
    monthlyCompletionRate: number;
    totalCompletions: number;
    longestStreak?: number;
  } | null;
  isLoading?: boolean;
}

export function StatsGrid({ stats, isLoading }: StatsGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-32 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      title: "Active Habits",
      value: stats.activeHabits.toString(),
      description: "Currently tracking",
      icon: Target,
      color: "text-blue-500",
    },
    {
      title: "Today's Progress",
      value: `${stats.todayCompleted}/${stats.todayTotal}`,
      description: `${stats.todayTotal > 0 ? Math.round((stats.todayCompleted / stats.todayTotal) * 100) : 0}% completed`,
      icon: CheckCircle2,
      color: "text-green-500",
    },
    {
      title: "Weekly Rate",
      value: `${stats.weeklyCompletionRate}%`,
      description: "Completion this week",
      icon: TrendingUp,
      color: "text-emerald-500",
    },
    {
      title: "Monthly Rate",
      value: `${stats.monthlyCompletionRate}%`,
      description: "Completion this month",
      icon: Calendar,
      color: "text-purple-500",
    },
    {
      title: "Total Check-offs",
      value: stats.totalCompletions.toLocaleString(),
      description: "All time completions",
      icon: Award,
      color: "text-yellow-500",
    },
    {
      title: "Best Streak",
      value: stats.longestStreak !== undefined ? `${stats.longestStreak} days` : "-",
      description: "Longest streak",
      icon: Flame,
      color: "text-orange-500",
    },
  ];

  return (
    <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {statCards.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 flex-shrink-0 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
