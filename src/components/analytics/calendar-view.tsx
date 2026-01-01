"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  startOfYear,
  endOfYear,
  eachDayOfInterval,
  format,
  getDay,
  startOfMonth,
  endOfMonth,
  isSameMonth,
  isSameDay,
  addMonths,
} from "date-fns";

interface CalendarData {
  date: string;
  count: number;
  total: number;
  completionRate: number;
}

interface CalendarViewProps {
  data?: CalendarData[];
  year?: number;
  isLoading?: boolean;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function CalendarView({ data, year = new Date().getFullYear(), isLoading }: CalendarViewProps) {
  const monthsData = useMemo(() => {
    const yearStart = startOfYear(new Date(year, 0, 1));
    
    const dataMap = new Map(
      data?.map((d) => [d.date, d]) || []
    );

    return Array.from({ length: 12 }, (_, monthIndex) => {
      const monthDate = addMonths(yearStart, monthIndex);
      const monthStart = startOfMonth(monthDate);
      const monthEnd = endOfMonth(monthDate);
      const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
      
      // Get the day of week for the first day (0 = Sunday)
      const startDay = getDay(monthStart);
      
      // Create array with empty slots for alignment
      const calendarDays = Array(startDay).fill(null);
      
      daysInMonth.forEach((day) => {
        const dateStr = format(day, "yyyy-MM-dd");
        const dayData = dataMap.get(dateStr);
        calendarDays.push({
          date: day,
          dateStr,
          count: dayData?.count || 0,
          total: dayData?.total || 0,
          completionRate: dayData?.completionRate || 0,
        });
      });

      return {
        month: MONTHS[monthIndex],
        days: calendarDays,
      };
    });
  }, [data, year]);

  const totalCompletions = data?.reduce((sum, d) => sum + d.count, 0) || 0;

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-56" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[600px] w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base sm:text-lg">{year} Calendar</CardTitle>
        <CardDescription className="text-xs sm:text-sm">
          {totalCompletions} habits completed this year
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {monthsData.map((month, idx) => (
            <div key={idx} className="space-y-2">
              <h3 className="font-semibold text-sm text-center">{month.month}</h3>
              
              {/* Day headers */}
              <div className="grid grid-cols-7 gap-1">
                {DAYS.map((day) => (
                  <div key={day} className="text-[10px] text-center text-muted-foreground font-medium">
                    {day[0]}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-1">
                {month.days.map((day, dayIdx) => {
                  if (!day) {
                    return <div key={`empty-${dayIdx}`} className="aspect-square" />;
                  }

                  const isToday = isSameDay(day.date, new Date());
                  const isComplete = day.total > 0 && day.completionRate === 100;
                  const hasActivity = day.count > 0;

                  return (
                    <div
                      key={day.dateStr}
                      className={cn(
                        "aspect-square rounded-md flex items-center justify-center text-xs font-medium transition-all",
                        "hover:ring-2 hover:ring-primary hover:ring-offset-1 cursor-pointer",
                        isToday && "ring-2 ring-primary",
                        !hasActivity && "bg-muted/30 text-muted-foreground",
                        hasActivity && !isComplete && "bg-orange-100 dark:bg-orange-900/30 text-orange-900 dark:text-orange-200",
                        isComplete && "bg-green-100 dark:bg-green-900/30 text-green-900 dark:text-green-200"
                      )}
                      title={`${format(day.date, "MMM d, yyyy")}: ${day.count}/${day.total} habits completed`}
                    >
                      {isComplete ? (
                        <Check className="h-3 w-3" />
                      ) : hasActivity ? (
                        <span>{day.count}</span>
                      ) : (
                        <span className="text-[10px]">{format(day.date, "d")}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-4 rounded bg-muted/30" />
            <span>No habits</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-4 rounded bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-[10px]">2</div>
            <span>Partial</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-4 rounded bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Check className="h-3 w-3" />
            </div>
            <span>Complete</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
