// html elements
const guessText = document.querySelector(".guess") as HTMLElement;
const rewardText = document.querySelector(".reward") as HTMLElement;
const selectedNumText = document.querySelector(".selected-num") as HTMLElement;
const selectedRangeText = document.querySelector(
  ".selected-range",
) as HTMLElement;

// variables
const SELECTED_NUMBER = 5;
const MAX_RANGE = 10;
const EXPLORE_RATE = 0.2;
let guess: number;
let reward: number;
let bestScore = 0;
let bestGuess = 0;

// score
interface Score {
  [key: number]: number;
}

const guessScores: Score = {};
const attemptsByNumber: Score = {};

// execute
init();

step();

/* setInterval(() => {
  step();
}, 150); */

// functions

function step() {
  guess =
    Math.random() > EXPLORE_RATE ? getBestGuess() : getRandomInt(MAX_RANGE);
  reward = guess === SELECTED_NUMBER ? 1 : 0;

  guessScores[guess] += reward;
  attemptsByNumber[guess] += 1;
  console.log("Score: " + Object.values(guessScores));
  console.log("Guesses: " + Object.values(attemptsByNumber));

  updateUI();
}

function init() {
  for (let i = 0; i <= MAX_RANGE; i++) {
    guessScores[i] = 0;
    attemptsByNumber[i] = 0;
  }
}

function updateUI() {
  selectedRangeText.textContent = `0-${MAX_RANGE}`;
  guessText.textContent = guess.toString();
  rewardText.textContent = reward.toString();
}

function getBestGuess() {
  for (let i = 0; i <= MAX_RANGE; i++) {
    if (guessScores[i] > bestScore) {
      bestScore = guessScores[i];
      bestGuess = i;
    }
  }
  return bestGuess;
}

function getRandomInt(max: number) {
  return Math.floor(Math.random() * (max + 1));
}
