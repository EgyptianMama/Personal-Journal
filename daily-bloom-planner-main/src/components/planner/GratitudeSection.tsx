import { useState } from "react";
import { Heart } from "lucide-react";

const GratitudeSection = () => {
  const [entries, setEntries] = useState(["", "", ""]);

  const update = (i: number, text: string) => {
    const updated = [...entries];
    updated[i] = text;
    setEntries(updated);
  };

  return (
    <div className="bg-journal-sage/40 rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Gratitude</h2>
      </div>
      <p className="text-xs text-muted-foreground mb-3 italic">I am grateful for...</p>
      <div className="space-y-3">
        {entries.map((e, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <span className="font-handwritten text-lg text-primary/60">{i + 1}.</span>
            <input
              type="text"
              value={e}
              onChange={(ev) => update(i, ev.target.value)}
              placeholder="Something you're grateful for..."
              className="flex-1 bg-transparent border-b border-dashed border-border/50 focus:border-primary/40 outline-none py-1 text-sm text-foreground placeholder:text-muted-foreground/40 transition-all"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GratitudeSection;
