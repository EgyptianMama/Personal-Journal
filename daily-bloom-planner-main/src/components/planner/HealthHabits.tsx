import { useState } from "react";
import { Activity, Droplets, Dumbbell, Moon, BookOpen } from "lucide-react";

const habits = [
  { label: "Water", icon: Droplets, target: 8, unit: "glasses" },
  { label: "Exercise", icon: Dumbbell, target: 1, unit: "session" },
  { label: "Sleep", icon: Moon, target: 8, unit: "hours" },
  { label: "Reading", icon: BookOpen, target: 1, unit: "session" },
];

const HealthHabits = () => {
  const [values, setValues] = useState<Record<string, number>>({});

  const increment = (label: string, target: number) => {
    const current = values[label] || 0;
    setValues({ ...values, [label]: current >= target ? 0 : current + 1 });
  };

  return (
    <div className="bg-journal-cream rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Health & Habits</h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {habits.map((h) => {
          const current = values[h.label] || 0;
          const pct = Math.min((current / h.target) * 100, 100);
          return (
            <button
              key={h.label}
              onClick={() => increment(h.label, h.target)}
              className="flex flex-col items-center p-3 rounded-lg bg-background/50 hover:bg-background transition-all group"
            >
              <h.icon className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors mb-1.5" />
              <span className="text-xs font-medium text-foreground">{h.label}</span>
              <div className="w-full h-1.5 bg-border/50 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-primary/60 rounded-full transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-[10px] text-muted-foreground mt-1">
                {current}/{h.target} {h.unit}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HealthHabits;
