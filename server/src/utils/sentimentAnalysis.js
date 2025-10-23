import Sentiment from "sentiment";
const sentiment = new Sentiment();

export const analyzeSentiment = (text) => {
  if (!text || text.trim().length === 0) return 0;
  const result = sentiment.analyze(text);
  // result.score can vary, normalize roughly to [-1,1]
  const raw = result.score;
  // heuristics: large scores map to ±1; typical daily entries small
  const normalized = Math.tanh(raw / 5); // maps to -1..1 smoothly
  return Number(normalized.toFixed(3));
};
