import { useState } from "react";
import { CheckSquare, AlertTriangle, Plus } from "lucide-react";

interface Todo {
  text: string;
  done: boolean;
}

const TodoList = () => {
  const [tasks, setTasks] = useState<Todo[]>([
    { text: "", done: false },
    { text: "", done: false },
    { text: "", done: false },
    { text: "", done: false },
    { text: "", done: false },
  ]);
  const [urgent, setUrgent] = useState<Todo[]>([
    { text: "", done: false },
    { text: "", done: false },
  ]);

  const toggleTask = (list: Todo[], setList: (l: Todo[]) => void, i: number) => {
    const updated = [...list];
    updated[i].done = !updated[i].done;
    setList(updated);
  };

  const updateTask = (list: Todo[], setList: (l: Todo[]) => void, i: number, text: string) => {
    const updated = [...list];
    updated[i].text = text;
    setList(updated);
  };

  const addTask = (list: Todo[], setList: (l: Todo[]) => void) => {
    setList([...list, { text: "", done: false }]);
  };

  const renderList = (list: Todo[], setList: (l: Todo[]) => void) => (
    <div className="space-y-2">
      {list.map((t, i) => (
        <div key={i} className="flex items-center gap-2.5">
          <button
            onClick={() => toggleTask(list, setList, i)}
            className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-all ${
              t.done ? "bg-primary border-primary" : "border-border hover:border-primary/50"
            }`}
          >
            {t.done && (
              <svg className="w-2.5 h-2.5 text-primary-foreground" viewBox="0 0 12 12">
                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            )}
          </button>
          <input
            type="text"
            value={t.text}
            onChange={(e) => updateTask(list, setList, i, e.target.value)}
            placeholder="Add task..."
            className={`flex-1 bg-transparent border-b border-dashed border-border/50 focus:border-primary/40 outline-none py-0.5 text-sm placeholder:text-muted-foreground/40 transition-all ${
              t.done ? "line-through text-muted-foreground" : "text-foreground"
            }`}
          />
        </div>
      ))}
      <button
        onClick={() => addTask(list, setList)}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors mt-1"
      >
        <Plus className="w-3 h-3" /> Add
      </button>
    </div>
  );

  return (
    <div className="bg-journal-cream rounded-xl p-5 journal-shadow">
      <div className="flex items-center gap-2 mb-4">
        <CheckSquare className="w-4 h-4 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">To-Do List</h2>
      </div>
      {renderList(tasks, setTasks)}

      <div className="mt-5 pt-4 border-t border-dashed border-border">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-3.5 h-3.5 text-destructive/70" />
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Urgent</h3>
        </div>
        {renderList(urgent, setUrgent)}
      </div>
    </div>
  );
};

export default TodoList;
