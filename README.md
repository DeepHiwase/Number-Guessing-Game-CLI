# Number Guessing Game CLI

A command-line number guessing game where the computer randomly selects a number between 1 and 100 and you have a limited number of chances to guess it.

Project URL: https://roadmap.sh/projects/number-guessing-game

## Features

- Three difficulty levels: **Easy** (10 chances), **Medium** (5 chances), and **Hard** (3 chances)
- Timer showing how long each round takes
- Built-in hint system (type `hint` during a round for a clue)
- High-score tracking (fewest attempts per difficulty)
- Play multiple rounds in a row

## Requirements

- Node.js 18+

## Installation

```bash
git clone https://github.com/DeepHiwase/Number-Guessing-Game-CLI.git
cd Number-Guessing-Game-CLI
npm link
```

## Usage

Run the game from your terminal:

```bash
number-guessing-game
```

Or without linking:

```bash
npm start
```

### How to Play

1. Choose a difficulty level (`1` for Easy, `2` for Medium, `3` for Hard).
2. Enter a whole number between `1` and `100` to guess.
3. Type `hint` at any prompt to get a clue without using a chance.
4. After winning or running out of chances, choose `y` to play another round or `n` to exit.
