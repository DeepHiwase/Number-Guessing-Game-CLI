# Number Guessing Game CLI

A simple command-line number guessing game where the computer randomly selects a number between 1 and 100 and you have a limited number of chances to guess it.

## Requirements

- Run from the command line as an interactive CLI game.
- Display a welcome message and the rules when the game starts.
- Randomly select a secret number between `1` and `100` (inclusive).
- Let the user choose a difficulty level that determines how many chances they get:
  - **1. Easy** — 10 chances
  - **2. Medium** — 5 chances
  - **3. Hard** — 3 chances
- Prompt the user to enter their guess.
- If the guess is correct, display a congratulatory message along with the number of attempts taken, and end the round.
- If the guess is incorrect, tell the user whether the secret number is greater or less than their guess.
- End the round when the user guesses correctly or runs out of chances (revealing the secret number on loss).

### Sample Output

```text
Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
You have 5 chances to guess the correct number.

Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)

Enter your choice: 2

Great! You have selected the Medium difficulty level.
Let's start the game!

Enter your guess: 50
Incorrect! The number is less than 50.

Enter your guess: 25
Incorrect! The number is greater than 25.

Enter your guess: 35
Incorrect! The number is less than 35.

Enter your guess: 30
Congratulations! You guessed the correct number in 4 attempts.
```

## Stretch Features

- **Play multiple rounds**: Ask the user if they want to play again after each round.
- **Timer**: Track how long (in seconds) it takes the user to guess the number.
- **Hint system**: Provide clues (e.g. even/odd, range narrowing) when the user types `hint` or is stuck.
- **High score**: Track the fewest attempts taken to win under each difficulty level.

---

## How to Build It (JavaScript / Node.js)

### 1. Project Setup

Use Node.js 18+ with built-in `node:readline/promises` (zero external dependencies needed):

```bash
mkdir number-guessing-game
cd number-guessing-game
npm init -y
```

In `package.json`, set `"type": "module"` and a `"bin"` entry:

```json
{
  "name": "number-guessing-game",
  "version": "1.0.0",
  "type": "module",
  "bin": {
    "number-guessing-game": "./bin/game.js"
  },
  "scripts": {
    "start": "node bin/game.js",
    "test": "node --test"
  }
}
```

### 2. Core Modules to Create

1. **`src/game.js`** — Pure game logic:
   - `DIFFICULTIES`: map `"1"` / `"easy"` → `{ name: "Easy", chances: 10 }`, `"2"` / `"medium"` → `5`, `"3"` / `"hard"` → `3`.
   - `generateSecretNumber(min = 1, max = 100)`: `Math.floor(Math.random() * (max - min + 1)) + min`.
   - `evaluateGuess(guess, secret)`: returns `"correct"`, `"higher"` (secret > guess), or `"lower"` (secret < guess).
   - `getHint(secret, low, high)`: returns a helpful clue (e.g., parity or narrowed range).
2. **`bin/game.js`** — Interactive CLI loop using `node:readline/promises`:
   - Create `rl = readline.createInterface({ input: process.stdin, output: process.stdout })`.
   - Print welcome message, prompt for difficulty, validate input.
   - Start timer (`Date.now()`), loop while `attempts < maxChances`.
   - Validate each guess (integer `1–100`), or handle `hint`.
   - Update high scores per difficulty in memory (or a local JSON file).
   - Ask `"Do you want to play again? (y/n)"` and close `rl.close()` on exit.
