"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  MoreVertical,
  Edit,
  Trash2,
  Archive,
  Flame,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HabitCheckButton } from "./habit-check-button";
import { HabitWithLog, HABIT_CATEGORIES } from "@/types";

interface HabitCardProps {
  habit: HabitWithLog;
  onUpdate?: () => void;
  showCheckButton?: boolean;
}

export function HabitCard({ habit, onUpdate, showCheckButton = true }: HabitCardProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const categoryInfo = HABIT_CATEGORIES.find((c) => c.value === habit.category);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/habits/${habit._id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error);
      }

      toast.success("Habit deleted");
      setIsDeleteDialogOpen(false);
      onUpdate?.();
    } catch (error) {
      toast.error("Failed to delete habit");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleArchive = async () => {
    try {
      const response = await fetch(`/api/habits/${habit._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isArchived: !habit.isArchived }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error);
      }

      toast.success(habit.isArchived ? "Habit restored" : "Habit archived");
      onUpdate?.();
    } catch (error) {
      toast.error("Failed to update habit");
    }
  };

  return (
    <>
      <Card className="p-4">
        <div className="flex items-start gap-4">
          {showCheckButton && (
            <HabitCheckButton
              habitId={habit._id.toString()}
              isCompleted={!!habit.todayLog?.isCompleted}
              color={habit.color}
              onToggle={onUpdate}
            />
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-medium truncate">{habit.name}</h3>
                {habit.description && (
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {habit.description}
                  </p>
                )}
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/habits/${habit._id}`}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleArchive}>
                    <Archive className="h-4 w-4 mr-2" />
                    {habit.isArchived ? "Restore" : "Archive"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setIsDeleteDialogOpen(true)}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <Badge
                variant="secondary"
                style={{ backgroundColor: `${habit.color}20`, color: habit.color }}
              >
                {categoryInfo?.label || habit.category}
              </Badge>

              {habit.currentStreak !== undefined && habit.currentStreak > 0 && (
                <div className="flex items-center gap-1 text-sm text-orange-500">
                  <Flame className="h-4 w-4" />
                  <span>{habit.currentStreak} day streak</span>
                </div>
              )}

              <span className="text-xs text-muted-foreground">
                Created {format(new Date(habit.createdAt), "MMM d, yyyy")}
              </span>
            </div>
          </div>
        </div>
      </Card>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Habit</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &quot;{habit.name}&quot;? This action
              cannot be undone and all associated data will be lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
