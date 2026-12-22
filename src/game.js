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

export function getHint(secret, low, high) {
  const parity = secret % 2 === 0 ? "even" : "odd";
  if (high - low > 10) {
    const mid = Math.floor((low + high) / 2);
    const half =
      secret <= mid
        ? `between ${low} and ${mid}`
        : `between ${mid + 1} and ${high}`;
    return `Hint: The number is ${parity} and ${half}.`;
  }
  return `Hint: The number is ${parity} and between ${low} and ${high}.`;
}

export function updateHighScore(highScores, difficultyName, attempts) {
  const current = highScores[difficultyName];
  if (current === undefined || attempts < current) {
    highScores[difficultyName] = attempts;
    return true;
  }
  return false;
}
