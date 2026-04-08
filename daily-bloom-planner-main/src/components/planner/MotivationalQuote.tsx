const quotes = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Unknown" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Every moment is a fresh beginning.", author: "T.S. Eliot" },
];

const MotivationalQuote = () => {
  const today = new Date().getDate();
  const quote = quotes[today % quotes.length];

  return (
    <div className="text-right hidden md:block">
      <p className="font-display italic text-sm text-foreground/70 leading-relaxed">
        "{quote.text}"
      </p>
      <p className="font-handwritten text-xs text-muted-foreground mt-0.5">— {quote.author}</p>
    </div>
  );
};

export default MotivationalQuote;
