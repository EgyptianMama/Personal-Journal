import { useState } from "react";
import { format } from "date-fns";
import { Sun, Cloud, CloudRain, Snowflake, CloudLightning } from "lucide-react";
import CalendarWidget from "@/components/planner/CalendarWidget";
import TopPriorities from "@/components/planner/TopPriorities";
import TimeBlocking from "@/components/planner/TimeBlocking";
import TodoList from "@/components/planner/TodoList";
import GoalsIntentions from "@/components/planner/GoalsIntentions";
import NotesIdeas from "@/components/planner/NotesIdeas";
import ReflectionSection from "@/components/planner/ReflectionSection";
import GratitudeSection from "@/components/planner/GratitudeSection";
import MoodTracker from "@/components/planner/MoodTracker";
import HealthHabits from "@/components/planner/HealthHabits";
import MotivationalQuote from "@/components/planner/MotivationalQuote";
import ThemeToggle from "@/components/planner/ThemeToggle";

const weatherIcons = [
  { icon: Sun, label: "Sunny" },
  { icon: Cloud, label: "Cloudy" },
  { icon: CloudRain, label: "Rainy" },
  { icon: Snowflake, label: "Snowy" },
  { icon: CloudLightning, label: "Stormy" },
];
const moods = ["😊", "😌", "😐", "😔", "😤"];

const Index = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedWeather, setSelectedWeather] = useState<number | null>(null);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-handwritten text-base text-muted-foreground tracking-wide">
              ✦ plan · reflect · grow ✦
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
              Daily Journal Planner
            </h1>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <ThemeToggle />
            <div className="flex items-center gap-3 bg-journal-cream rounded-lg px-3 py-2 journal-shadow">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Weather</span>
              <div className="flex gap-1">
                {weatherIcons.map((w, i) => (
                  <button
                    key={w.label}
                    onClick={() => setSelectedWeather(i === selectedWeather ? null : i)}
                    className={`p-1.5 rounded-full transition-all ${
                      selectedWeather === i
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    <w.icon className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 bg-journal-cream rounded-lg px-3 py-2 journal-shadow">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Mood</span>
              <div className="flex gap-0.5">
                {moods.map((m, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedMood(i === selectedMood ? null : i)}
                    className={`w-7 h-7 rounded-full text-sm transition-all ${
                      selectedMood === i
                        ? "bg-journal-peach scale-110 ring-2 ring-primary/30"
                        : "hover:bg-secondary hover:scale-105"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Date display bar */}
        <div className="bg-journal-cream rounded-xl px-5 py-3 journal-shadow mb-6 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-bold text-foreground">
              {format(selectedDate, "d")}
            </span>
            <span className="font-display text-lg text-foreground">
              {format(selectedDate, "EEEE")}
            </span>
            <span className="text-sm text-muted-foreground">
              {format(selectedDate, "MMMM yyyy")}
            </span>
          </div>
          <MotivationalQuote />
        </div>

        {/* Main layout: Calendar sidebar + Planner content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          {/* Left sidebar - Calendar + trackers */}
          <div className="lg:col-span-1 space-y-5">
            <CalendarWidget selectedDate={selectedDate} onSelectDate={setSelectedDate} />
            <MoodTracker />
            <HealthHabits />
          </div>

          {/* Center - Schedule & Tasks */}
          <div className="lg:col-span-2 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <TopPriorities />
              <TodoList />
            </div>
            <TimeBlocking />
            <NotesIdeas />
          </div>

          {/* Right sidebar - Reflection */}
          <div className="lg:col-span-1 space-y-5">
            <GoalsIntentions />
            <GratitudeSection />
            <ReflectionSection />
          </div>
        </div>

        <div className="text-center mt-8 pb-4">
          <p className="font-handwritten text-lg text-muted-foreground">
            ✿ Make today beautiful ✿
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
