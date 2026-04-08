import { useState } from "react";
import { Star } from "lucide-react";

const TopPriorities = () => {
  const [priorities, setPriorities] = useState([
    { text: "", done: false },
    { text: "", done: false },
    { text: "", done: false },
  ]);

  const toggle = (i: number) => {
    const updated = [...priorities];
    updated[i].done = !updated[i].done;
    setPriorities(updated);
  };

  const update = (i: number, text: string) => {
    const updated = [...priorities];
    updated[i].text = text;
    setPriorities(updated);
  };

  return (
    <div className="bg-journal-cream rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Top 3 Priorities</h2>
      </div>
      <div className="space-y-3">
        {priorities.map((p, i) => (
          <div key={i} className="flex items-center gap-3">
            <button
              onClick={() => toggle(i)}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                p.done
                  ? "bg-primary border-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {p.done && (
                <svg className="w-3 h-3 text-primary-foreground" viewBox="0 0 12 12">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              )}
            </button>
            <span className="font-handwritten text-sm text-muted-foreground">{i + 1}.</span>
            <input
              type="text"
              value={p.text}
              onChange={(e) => update(i, e.target.value)}
              placeholder="Write your priority..."
              className={`flex-1 bg-transparent border-b border-dashed border-border focus:border-primary/50 outline-none py-1 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all ${
                p.done ? "line-through text-muted-foreground" : ""
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPriorities;
