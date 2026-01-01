"use client";

import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface HabitCheckButtonProps {
  habitId: string;
  isCompleted: boolean;
  color: string;
  size?: "sm" | "md" | "lg";
  onToggle?: () => void;
}

export function HabitCheckButton({
  habitId,
  isCompleted,
  color,
  size = "md",
  onToggle,
}: HabitCheckButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [completed, setCompleted] = useState(isCompleted);

  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const handleClick = async () => {
    if (isLoading) return;

    setIsLoading(true);
    const today = format(new Date(), "yyyy-MM-dd");

    try {
      if (completed) {
        const response = await fetch(
          `/api/logs?habitId=${habitId}&date=${today}`,
          { method: "DELETE" }
        );

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error);
        }

        setCompleted(false);
        toast.success("Habit unchecked");
      } else {
        const response = await fetch("/api/logs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            habitId,
            date: today,
          }),
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error);
        }

        setCompleted(true);
        toast.success("Habit completed!");
      }

      onToggle?.();
    } catch (error) {
      toast.error("Failed to update habit");
      setCompleted(isCompleted);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={cn(
        "shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-200",
        sizeClasses[size],
        completed
          ? "border-transparent"
          : "border-muted-foreground/30 hover:border-muted-foreground/50",
        isLoading && "opacity-50 cursor-not-allowed"
      )}
      style={{
        backgroundColor: completed ? color : "transparent",
      }}
    >
      {completed && (
        <Check className={cn(iconSizes[size], "text-white animate-in zoom-in-50")} />
      )}
    </button>
  );
}
