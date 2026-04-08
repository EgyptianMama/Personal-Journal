import { useState } from "react";
import { Smile } from "lucide-react";

const moodLevels = [
  { value: 1, label: "Rough", color: "bg-journal-rose" },
  { value: 2, label: "Low", color: "bg-journal-peach" },
  { value: 3, label: "Okay", color: "bg-journal-warm" },
  { value: 4, label: "Good", color: "bg-journal-sage" },
  { value: 5, label: "Great", color: "bg-journal-sky" },
];

const MoodTracker = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="bg-journal-lavender/40 rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Smile className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Mood Tracker</h2>
      </div>
      <div className="flex items-center justify-between gap-2">
        {moodLevels.map((m) => (
          <button
            key={m.value}
            onClick={() => setSelected(m.value === selected ? null : m.value)}
            className="flex flex-col items-center gap-1.5 group"
          >
            <div
              className={`w-10 h-10 rounded-full transition-all flex items-center justify-center text-sm font-medium ${
                selected === m.value
                  ? `${m.color} ring-2 ring-primary/30 scale-110 text-foreground`
                  : `${m.color}/40 text-muted-foreground group-hover:scale-105`
              }`}
            >
              {m.value}
            </div>
            <span className="text-[10px] text-muted-foreground">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodTracker;
