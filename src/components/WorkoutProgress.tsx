import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Dumbbell } from "lucide-react";
import { cn } from "@/lib/utils";

interface WorkoutProgressProps {
  completed: number;
  total: number;
}

export function WorkoutProgress({ completed, total }: WorkoutProgressProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const allDone = completed === total && total > 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {allDone ? (
            <CheckCircle2 className="w-5 h-5 text-chart-2" />
          ) : (
            <Dumbbell className="w-5 h-5 text-primary" />
          )}
          <span
            className={cn(
              "text-sm font-semibold",
              allDone ? "text-chart-2" : "text-foreground"
            )}
          >
            {allDone
              ? "Workout Complete! 🎉"
              : `${completed} of ${total} exercises done`}
          </span>
        </div>
        <span
          className={cn(
            "text-2xl font-black tabular-nums",
            allDone ? "text-chart-2" : "text-primary"
          )}
        >
          {percentage}%
        </span>
      </div>
      <div className="relative">
        <Progress
          value={percentage}
          className={cn(
            "h-3 bg-secondary",
            "[&>div]:transition-all [&>div]:duration-500 [&>div]:ease-out",
            allDone
              ? "[&>div]:bg-chart-2"
              : "[&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-blue-400"
          )}
        />
      </div>
    </div>
  );
}
