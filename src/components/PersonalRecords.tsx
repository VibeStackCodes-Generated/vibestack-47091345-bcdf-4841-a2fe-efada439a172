import { personalRecords } from "@/lib/workout-data";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Flame, Zap, Award } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  trophy: Trophy,
  flame: Flame,
  zap: Zap,
  award: Award,
};

const gradients = [
  "from-blue-600/20 to-blue-800/5",
  "from-orange-600/20 to-orange-800/5",
  "from-yellow-500/20 to-yellow-700/5",
  "from-purple-600/20 to-purple-800/5",
];

const iconColors = [
  "text-blue-400",
  "text-orange-400",
  "text-yellow-400",
  "text-purple-400",
];

export function PersonalRecords() {
  return (
    <div>
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        Personal Records
      </h2>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {personalRecords.map((pr, i) => {
          const Icon = iconMap[pr.icon] || Trophy;
          return (
            <motion.div
              key={pr.exercise}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.3 }}
            >
              <Card
                className={cn(
                  "border-border/50 bg-gradient-to-br overflow-hidden",
                  gradients[i]
                )}
              >
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-start justify-between mb-2">
                    <Icon className={cn("w-5 h-5", iconColors[i])} />
                    <span className="text-[10px] text-muted-foreground font-medium">
                      {pr.date}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium mb-0.5">
                    {pr.exercise}
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-foreground tabular-nums">
                    {pr.weight}
                    <span className="text-xs font-medium text-muted-foreground ml-1">
                      {pr.unit}
                    </span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
