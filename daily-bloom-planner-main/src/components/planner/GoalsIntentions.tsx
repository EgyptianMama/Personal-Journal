import { useState } from "react";
import { Target, Compass } from "lucide-react";

const GoalsIntentions = () => {
  const [intention, setIntention] = useState("");
  const [goalProgress, setGoalProgress] = useState("");

  return (
    <div className="bg-journal-cream rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Goals & Intentions</h2>
      </div>
      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Compass className="w-3 h-3 text-muted-foreground" />
            <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
              Today's Intention
            </label>
          </div>
          <textarea
            value={intention}
            onChange={(e) => setIntention(e.target.value)}
            placeholder="What energy do you want to bring today?"
            rows={2}
            className="w-full bg-transparent border border-dashed border-border/60 rounded-lg p-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/40 resize-none transition-all"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium block mb-2">
            Long-term Goal Progress
          </label>
          <textarea
            value={goalProgress}
            onChange={(e) => setGoalProgress(e.target.value)}
            placeholder="What steps did you take toward your bigger goals?"
            rows={2}
            className="w-full bg-transparent border border-dashed border-border/60 rounded-lg p-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/40 resize-none transition-all"
          />
        </div>
      </div>
    </div>
  );
};

export default GoalsIntentions;
