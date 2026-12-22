#!/usr/bin/env node

import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import {
  parseDifficulty,
  generateSecretNumber,
  evaluateGuess,
  getHint,
  updateHighScore,
} from "../src/game.js";

async function selectDifficulty(rl) {
  console.log("\nPlease select the difficulty level:");
  console.log("1. Easy (10 chances)");
  console.log("2. Medium (5 chances)");
  console.log("3. Hard (3 chances)\n");

  while (true) {
    const answer = await rl.question("Enter your choice: ");
    const difficulty = parseDifficulty(answer);
    if (difficulty) {
      return difficulty;
    }
    console.log("Invalid choice. Please enter 1, 2, or 3.");
  }
}

async function playRound(rl, highScores) {
  const difficulty = await selectDifficulty(rl);
  console.log(
    `\nGreat! You have selected the ${difficulty.name} difficulty level.`
  );
  console.log(
    `You have ${difficulty.chances} chances to guess the correct number.`
  );
  console.log('Type "hint" at any time for a clue.\nLet\'s start the game!\n');

  const secret = generateSecretNumber(1, 100);
  const startTime = Date.now();
  let attempts = 0;
  let low = 1;
  let high = 100;

  while (attempts < difficulty.chances) {
    const raw = await rl.question("Enter your guess: ");
    const trimmed = raw.trim().toLowerCase();

    if (trimmed === "hint") {
      console.log(`${getHint(secret, low, high)}\n`);
      continue;
    }

    const guess = Number(trimmed);
    if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
      console.log("Please enter a valid whole number between 1 and 100.\n");
      continue;
    }

    attempts += 1;
    const result = evaluateGuess(guess, secret);

    if (result === "correct") {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(
        `Congratulations! You guessed the correct number in ${attempts} attempt${attempts === 1 ? "" : "s"} (${elapsed}s).`
      );
      const isNewRecord = updateHighScore(highScores, difficulty.name, attempts);
      if (isNewRecord) {
        console.log(
          `New high score for ${difficulty.name}: ${attempts} attempt${attempts === 1 ? "" : "s"}!`
        );
      } else {
        console.log(
          `Best score for ${difficulty.name}: ${highScores[difficulty.name]} attempt${highScores[difficulty.name] === 1 ? "" : "s"}.`
        );
      }
      return;
    }

    if (result === "higher") {
      low = Math.max(low, guess + 1);
      console.log(`Incorrect! The number is greater than ${guess}.\n`);
    } else {
      high = Math.min(high, guess - 1);
      console.log(`Incorrect! The number is less than ${guess}.\n`);
    }
  }

  console.log(
    `Game over! You've run out of chances. The correct number was ${secret}.`
  );
}

async function main() {
  const rl = readline.createInterface({ input, output });
  const highScores = {};

  console.log("Welcome to the Number Guessing Game!");
  console.log("I'm thinking of a number between 1 and 100.");

  try {
    let keepPlaying = true;
    while (keepPlaying) {
      await playRound(rl, highScores);
      const again = await rl.question("\nDo you want to play again? (y/n): ");
      keepPlaying = ["y", "yes"].includes(again.trim().toLowerCase());
    }
    console.log("Thanks for playing! Goodbye.");
  } finally {
    rl.close();
  }
}

main();
