const quotes = [
  "Dream big. Start small. Act now.",
  "Success is built on daily discipline.",
  "Your only limit is your mind.",
  "Stay consistent, the results will come.",
  "Every expert was once a beginner.",
  "Make progress, not excuses.",
  "The best way to predict the future is to create it.",
  "Small steps every day lead to big changes.",
  "Do not wait for opportunity, create it.",
  "Believe you can and you are halfway there.",
  "Your growth begins at the end of your comfort zone.",
  "Discipline is the bridge between goals and success.",
  "A year from now, you will wish you started today.",
  "Do something today your future self will thank you for.",
  "Start where you are, use what you have, do what you can.",
  "The journey of a thousand miles begins with one step.",
  "Hard work beats talent when talent does not work hard.",
  "Push yourself, because no one else will.",
  "Be so good they can not ignore you.",
  "Consistency turns average into excellence."
];

const quoteElim = document.getElementById('quote');
const usedIndex = new Set();

function generateQuote() {
  if (usedIndex.size === quotes.length) {
  usedIndex.clear();
  }
  while (true) {
    const ind = Math.floor(Math.random() * quotes.length);

    if (usedIndex.has(ind)) continue;

    const quote = quotes[ind];
    quoteElim.innerHTML = quote;
    usedIndex.add(ind);
    break;
  }
}
