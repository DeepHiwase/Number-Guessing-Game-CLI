export const DIFFICULTIES = {
  easy: { name: "Easy", chances: 10 },
  medium: { name: "Medium", chances: 5 },
  hard: { name: "Hard", chances: 3 },
};

export function parseDifficulty(input) {
  const normalized = String(input ?? "").trim().toLowerCase();
  if (normalized === "1" || normalized === "easy") return DIFFICULTIES.easy;
  if (normalized === "2" || normalized === "medium") return DIFFICULTIES.medium;
  if (normalized === "3" || normalized === "hard") return DIFFICULTIES.hard;
  return null;
}

export function generateSecretNumber(min = 1, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function evaluateGuess(guess, secret) {
  if (guess === secret) return "correct";
  return secret > guess ? "higher" : "lower";
}
