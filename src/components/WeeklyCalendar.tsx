import { getWeekDays } from "@/lib/workout-data";
import { format, isToday } from "date-fns";
import { cn } from "@/lib/utils";

export function WeeklyCalendar() {
  const weekDays = getWeekDays();

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          This Week
        </h2>
        <span className="text-sm text-muted-foreground">
          {format(weekDays[0].date, "MMM d")} – {format(weekDays[6].date, "MMM d")}
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {weekDays.map((day, i) => {
          const today = isToday(day.date);
          return (
            <div
              key={i}
              className={cn(
                "flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl transition-all",
                today
                  ? "bg-primary/15 ring-1 ring-primary/40"
                  : "bg-card hover:bg-secondary/60"
              )}
            >
              <span
                className={cn(
                  "text-[11px] font-medium uppercase tracking-wide",
                  today ? "text-primary" : "text-muted-foreground"
                )}
              >
                {format(day.date, "EEE")}
              </span>
              <span
                className={cn(
                  "text-sm font-bold w-8 h-8 flex items-center justify-center rounded-full",
                  today
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground"
                )}
              >
                {format(day.date, "d")}
              </span>
              <div className="h-2 flex items-center justify-center">
                {day.hasWorkout && (
                  <div
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      today
                        ? "bg-primary shadow-[0_0_6px_hsl(217,91%,60%)]"
                        : day.date < new Date()
                        ? "bg-chart-2"
                        : "bg-muted-foreground/50"
                    )}
                  />
                )}
              </div>
              {day.workoutType && (
                <span
                  className={cn(
                    "text-[9px] font-medium uppercase tracking-wider",
                    today ? "text-primary" : "text-muted-foreground/70"
                  )}
                >
                  {day.workoutType}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
