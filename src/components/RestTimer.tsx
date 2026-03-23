import { useState, useRef, useCallback, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Timer, ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const PRESETS = [30, 60, 90, 120, 180];

export function RestTimer() {
  const [duration, setDuration] = useState(90);
  const [timeLeft, setTimeLeft] = useState(90);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (timeLeft <= 0) return;
    setIsRunning(true);
    setHasStarted(true);
  }, [timeLeft]);

  const pause = useCallback(() => {
    setIsRunning(false);
    clearTimer();
  }, [clearTimer]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setHasStarted(false);
    clearTimer();
    setTimeLeft(duration);
  }, [duration, clearTimer]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearTimer();
            setIsRunning(false);
            toast.success("Rest timer complete! Time to lift! 💪", {
              duration: 4000,
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return clearTimer;
  }, [isRunning, clearTimer]);

  const adjustDuration = (delta: number) => {
    if (hasStarted) return;
    const newDuration = Math.max(10, Math.min(600, duration + delta));
    setDuration(newDuration);
    setTimeLeft(newDuration);
  };

  const selectPreset = (seconds: number) => {
    if (hasStarted) return;
    setDuration(seconds);
    setTimeLeft(seconds);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = duration > 0 ? ((duration - timeLeft) / duration) * 100 : 0;
  const isComplete = timeLeft === 0 && hasStarted;

  return (
    <div>
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Rest Timer
      </h2>
      <Card className="border-border/50 bg-card overflow-hidden">
        <CardContent className="p-4 sm:p-5">
          {/* Timer ring */}
          <div className="flex flex-col items-center mb-4">
            <div className="relative w-36 h-36 sm:w-44 sm:h-44">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 120 120"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="hsl(222 47% 14%)"
                  strokeWidth="6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke={isComplete ? "hsl(160 60% 45%)" : "hsl(217 91% 60%)"}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 52}`}
                  strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress / 100)}`}
                  className="transition-all duration-1000 ease-linear"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Timer
                  className={cn(
                    "w-4 h-4 mb-1",
                    isRunning
                      ? "text-primary animate-pulse"
                      : isComplete
                      ? "text-chart-2"
                      : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "text-3xl sm:text-4xl font-black tabular-nums tracking-tight",
                    isComplete ? "text-chart-2" : "text-foreground"
                  )}
                >
                  {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
                </span>
                {!hasStarted && (
                  <div className="flex items-center gap-3 mt-1">
                    <button
                      onClick={() => adjustDuration(-15)}
                      className="text-muted-foreground hover:text-foreground transition-colors p-0.5"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <span className="text-[10px] text-muted-foreground font-medium uppercase">
                      Adjust
                    </span>
                    <button
                      onClick={() => adjustDuration(15)}
                      className="text-muted-foreground hover:text-foreground transition-colors p-0.5"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {isComplete && (
                  <span className="text-xs text-chart-2 font-semibold mt-1">
                    Done!
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Preset buttons */}
          {!hasStarted && (
            <div className="flex items-center justify-center gap-1.5 mb-4">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => selectPreset(p)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-semibold transition-all",
                    duration === p
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  )}
                >
                  {p >= 60 ? `${p / 60}m` : `${p}s`}
                </button>
              ))}
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={reset}
              className="h-10 w-10 rounded-full border-border/60"
              disabled={!hasStarted}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button
              onClick={isRunning ? pause : start}
              disabled={isComplete && !isRunning}
              className={cn(
                "h-12 w-12 rounded-full text-white shadow-lg",
                isRunning
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-primary hover:bg-primary/90 shadow-primary/30"
              )}
            >
              {isRunning ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </Button>
            <div className="w-10" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
