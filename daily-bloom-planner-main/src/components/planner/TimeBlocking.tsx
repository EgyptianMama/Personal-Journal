import { useState } from "react";
import { Clock } from "lucide-react";

const hours = Array.from({ length: 17 }, (_, i) => i + 6); // 6 AM to 10 PM

const formatHour = (h: number) => {
  const suffix = h >= 12 ? "PM" : "AM";
  const display = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${display} ${suffix}`;
};

const TimeBlocking = () => {
  const [entries, setEntries] = useState<Record<number, string>>({});

  return (
    <div className="bg-journal-cream rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Schedule</h2>
      </div>
      <div className="space-y-0">
        {hours.map((h) => (
          <div key={h} className="flex items-center gap-3 group">
            <span className="text-xs font-medium text-muted-foreground w-12 text-right flex-shrink-0 tabular-nums">
              {formatHour(h)}
            </span>
            <div className="flex-1 border-b border-border/60 group-hover:border-primary/30 transition-colors">
              <input
                type="text"
                value={entries[h] || ""}
                onChange={(e) => setEntries({ ...entries, [h]: e.target.value })}
                placeholder="—"
                className="w-full bg-transparent py-1.5 text-sm text-foreground placeholder:text-border outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeBlocking;
