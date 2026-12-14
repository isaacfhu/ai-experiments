const SELECTED_NUMBER = 5;
const MAX_RANGE = 10;
let guess: number;
let reward: number;

// html elements
const guessText = document.querySelector(".guess") as HTMLElement;
const rewardText = document.querySelector(".reward") as HTMLElement;
const selectedNumText = document.querySelector(".selected-num") as HTMLElement;
const selectedRangeText = document.querySelector(
  ".selected-range",
) as HTMLElement;

// execute
step();

// functions

function step() {
  guess = getRandomInt(MAX_RANGE);
  reward = reward === SELECTED_NUMBER ? 1 : 0;

  updateUI();
}

function updateUI() {
  selectedRangeText.textContent = `0-${MAX_RANGE}`;
  guessText.textContent = guess.toString();
  rewardText.textContent = reward.toString();
}

function getRandomInt(max: number) {
  return Math.floor(Math.random() * (max + 1));
}
