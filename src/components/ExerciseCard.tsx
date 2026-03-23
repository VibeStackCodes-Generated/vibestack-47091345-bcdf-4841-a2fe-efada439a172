import { Exercise } from "@/lib/workout-data";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  onToggle: (id: string) => void;
}

export function ExerciseCard({ exercise, index, onToggle }: ExerciseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
    >
      <div
        onClick={() => onToggle(exercise.id)}
        className={cn(
          "group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl border cursor-pointer transition-all duration-200",
          exercise.completed
            ? "bg-primary/5 border-primary/20"
            : "bg-card border-border hover:border-primary/30 hover:bg-secondary/40"
        )}
      >
        <Checkbox
          checked={exercise.completed}
          onCheckedChange={() => onToggle(exercise.id)}
          className={cn(
            "h-5 w-5 rounded-full border-2 transition-all",
            exercise.completed
              ? "border-primary bg-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              : "border-muted-foreground/40"
          )}
          onClick={(e) => e.stopPropagation()}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3
              className={cn(
                "font-semibold text-sm sm:text-base transition-all truncate",
                exercise.completed
                  ? "text-muted-foreground line-through"
                  : "text-foreground"
              )}
            >
              {exercise.name}
            </h3>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge
              variant="secondary"
              className={cn(
                "text-[10px] sm:text-[11px] font-medium px-2 py-0.5",
                exercise.completed ? "opacity-50" : ""
              )}
            >
              {exercise.muscleGroup}
            </Badge>
          </div>
        </div>

        <div
          className={cn(
            "flex items-center gap-2 sm:gap-4 text-right shrink-0",
            exercise.completed ? "opacity-50" : ""
          )}
        >
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-medium">Sets</p>
            <p className="text-sm sm:text-base font-bold text-foreground tabular-nums">
              {exercise.sets}
            </p>
          </div>
          <div className="text-muted-foreground/30 text-sm">×</div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-medium">Reps</p>
            <p className="text-sm sm:text-base font-bold text-foreground tabular-nums">
              {exercise.reps}
            </p>
          </div>
          <div className="hidden sm:block text-muted-foreground/30 text-sm">@</div>
          <div className="text-center hidden sm:block">
            <p className="text-xs text-muted-foreground font-medium">Weight</p>
            <p className="text-sm sm:text-base font-bold text-primary tabular-nums">
              {exercise.weight}
              <span className="text-xs text-muted-foreground ml-0.5">
                {exercise.unit}
              </span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
