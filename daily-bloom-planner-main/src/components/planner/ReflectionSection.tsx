import { useState } from "react";
import { BookOpen } from "lucide-react";

const prompts = [
  { question: "What went well today?", emoji: "🌟" },
  { question: "What could I improve?", emoji: "🌱" },
  { question: "What did I learn?", emoji: "💡" },
];

const ReflectionSection = () => {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  return (
    <div className="bg-journal-rose/40 rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">Evening Reflection</h2>
      </div>
      <div className="space-y-4">
        {prompts.map((p, i) => (
          <div key={i}>
            <p className="text-sm font-medium text-foreground mb-1.5">
              {p.emoji} {p.question}
            </p>
            <textarea
              value={answers[i] || ""}
              onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
              placeholder="Write your thoughts..."
              rows={2}
              className="w-full bg-background/50 border border-dashed border-border/50 rounded-lg p-3 text-sm text-foreground placeholder:text-muted-foreground/40 outline-none focus:border-primary/40 resize-none transition-all"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReflectionSection;
