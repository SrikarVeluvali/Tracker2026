"use client";

import { useMemo } from "react";
import {
  eachDayOfInterval,
  startOfYear,
  endOfYear,
  format,
  getDay,
  getWeek,
} from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface HeatmapData {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface HeatmapProps {
  data: HeatmapData[] | null;
  year?: number;
  isLoading?: boolean;
}

const levelColors = {
  0: "bg-muted/50 border border-muted-foreground/20",
  1: "bg-green-200 dark:bg-green-900/70",
  2: "bg-green-400 dark:bg-green-700",
  3: "bg-green-500 dark:bg-green-600",
  4: "bg-green-600 dark:bg-green-500",
};

export function Heatmap({ data, year = new Date().getFullYear(), isLoading }: HeatmapProps) {
  const calendarData = useMemo(() => {
    const yearStart = startOfYear(new Date(year, 0, 1));
    const yearEnd = endOfYear(new Date(year, 0, 1));

    const days = eachDayOfInterval({ start: yearStart, end: yearEnd });

    const dataMap = new Map(
      data?.map((d) => [d.date, d]) || []
    );

    return days.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const existing = dataMap.get(dateStr);
      return {
        date: dateStr,
        dayOfWeek: getDay(day),
        week: getWeek(day),
        count: existing?.count || 0,
        level: existing?.level || 0,
      };
    });
  }, [data, year]);

  const weeks = useMemo(() => {
    const weekMap = new Map<number, typeof calendarData>();

    calendarData.forEach((day) => {
      const existing = weekMap.get(day.week) || [];
      weekMap.set(day.week, [...existing, day]);
    });

    return Array.from(weekMap.values());
  }, [calendarData]);

  const totalCompletions = data?.reduce((sum, d) => sum + d.count, 0) || 0;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-56" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[140px] w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base sm:text-lg">Contribution Heatmap</CardTitle>
        <CardDescription className="text-xs sm:text-sm">
          {totalCompletions} habits completed in {year}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto pb-4">
          <div className="flex gap-1 min-w-max">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {[0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => {
                  const day = week.find((d) => d.dayOfWeek === dayOfWeek);
                  if (!day) {
                    return (
                      <div
                        key={dayOfWeek}
                        className="h-3 w-3 rounded-sm bg-transparent"
                      />
                    );
                  }
                  return (
                    <div
                      key={day.date}
                      className={cn(
                        "h-3 w-3 rounded-sm transition-all cursor-pointer",
                        levelColors[day.level as keyof typeof levelColors]
                      )}
                      title={`${day.date}: ${day.count} completions (level ${day.level})`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mt-4">
          <span className="text-xs text-muted-foreground">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={cn(
                "h-3 w-3 rounded-sm",
                levelColors[level as keyof typeof levelColors]
              )}
            />
          ))}
          <span className="text-xs text-muted-foreground">More</span>
        </div>
      </CardContent>
    </Card>
  );
}
