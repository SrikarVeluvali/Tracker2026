"use client";

import { useEffect, useState } from "react";
import { StatsGrid } from "@/components/analytics/stats-grid";
import { WeeklyChart } from "@/components/analytics/weekly-chart";
import { CalendarView } from "@/components/analytics/calendar-view";

interface Stats {
  totalHabits: number;
  activeHabits: number;
  todayCompleted: number;
  todayTotal: number;
  weeklyCompletionRate: number;
  monthlyCompletionRate: number;
  totalCompletions: number;
  longestStreak?: number;
}

interface WeeklyData {
  date: string;
  completed: number;
  total: number;
  rate: number;
  fullDate: string;
}

interface CalendarData {
  date: string;
  count: number;
  total: number;
  completionRate: number;
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats>({
    totalHabits: 0,
    activeHabits: 0,
    todayCompleted: 0,
    todayTotal: 0,
    weeklyCompletionRate: 0,
    monthlyCompletionRate: 0,
    totalCompletions: 0,
  });
  const [weeklyData, setWeeklyData] = useState<WeeklyData[]>([]);
  const [calendarData, setCalendarData] = useState<CalendarData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const [statsRes, weeklyRes, calendarRes, streakRes] = await Promise.all([
          fetch("/api/analytics?type=stats"),
          fetch("/api/analytics?type=weekly"),
          fetch("/api/analytics?type=calendar"),
          fetch("/api/streaks"),
        ]);

        if (!statsRes.ok || !weeklyRes.ok || !calendarRes.ok || !streakRes.ok) {
          throw new Error("Failed to fetch analytics");
        }

        const statsData = await statsRes.json();
        const weeklyDataRes = await weeklyRes.json();
        const calendarDataRes = await calendarRes.json();
        const streakData = await streakRes.json();

        setStats({
          ...statsData.data,
          longestStreak: streakData.data?.longestStreak,
        });
        setWeeklyData(weeklyDataRes.data);
        setCalendarData(calendarDataRes.data);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Track your progress and see your habit-building journey
        </p>
      </div>

      <StatsGrid stats={stats} isLoading={isLoading} />

      <div className="grid gap-4 sm:gap-6">
        <WeeklyChart data={weeklyData} isLoading={isLoading} />
        <CalendarView data={calendarData} isLoading={isLoading} />
      </div>
    </div>
  );
}
