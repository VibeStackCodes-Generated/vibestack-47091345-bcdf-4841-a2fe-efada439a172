import { useState, useMemo } from "react";
import { todaysExercises, Exercise } from "@/lib/workout-data";
import { WeeklyCalendar } from "@/components/WeeklyCalendar";
import { WorkoutProgress } from "@/components/WorkoutProgress";
import { ExerciseCard } from "@/components/ExerciseCard";
import { PersonalRecords } from "@/components/PersonalRecords";
import { RestTimer } from "@/components/RestTimer";
import { Dumbbell, Calendar } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function Index() {
  const [exercises, setExercises] = useState<Exercise[]>(todaysExercises);

  const toggleExercise = (id: string) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === id ? { ...ex, completed: !ex.completed } : ex
      )
    );
  };

  const completedCount = useMemo(
    () => exercises.filter((e) => e.completed).length,
    [exercises]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight">
                IronLog
              </h1>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                Workout Tracker
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">
              {format(new Date(), "EEEE, MMM d")}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-5 space-y-6 pb-20">
        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <WorkoutProgress completed={completedCount} total={exercises.length} />
        </motion.div>

        {/* Weekly Calendar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <WeeklyCalendar />
        </motion.div>

        {/* Today's Workout */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Today's Workout — Push Day
            </h2>
            <span className="text-xs text-primary font-semibold">
              {completedCount}/{exercises.length}
            </span>
          </div>
          <div className="space-y-2">
            {exercises.map((exercise, i) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                index={i}
                onToggle={toggleExercise}
              />
            ))}
          </div>
        </div>

        {/* Personal Records */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <PersonalRecords />
        </motion.div>

        {/* Rest Timer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <RestTimer />
        </motion.div>
      </main>
    </div>
  );
}
