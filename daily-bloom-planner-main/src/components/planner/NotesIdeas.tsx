import { useState } from "react";
import { Lightbulb } from "lucide-react";

const NotesIdeas = () => {
  const [notes, setNotes] = useState("");

  return (
    <div className="bg-journal-cream rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Notes & Ideas</h2>
      </div>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Thoughts, ideas, reminders..."
        rows={5}
        className="w-full bg-transparent border border-dashed border-border/60 rounded-lg p-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/40 resize-none transition-all leading-relaxed"
      />
    </div>
  );
};

export default NotesIdeas;
