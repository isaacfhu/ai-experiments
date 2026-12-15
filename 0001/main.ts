// html elements
const displayText = document.querySelector(".display-text") as HTMLElement;

// variables
const SELECTED_NUMBER = 5;
const MAX_RANGE = 10;
const DEFAULT_EXPLORE_RATE = 0.9;
const CERTAIN_EXPLORE_RATE = 0.05;
let exploreRate = 0.2;
let guess: number;
let reward: number;
let bestScore = 0;
let bestGuess = 0;
let amountOfTries = 0;
let accuracy = 0;

// score
interface Score {
  [key: number]: number;
}

const guessScores: Score = {};
const attemptsByNumber: Score = {};

// execute
init();

step();

setInterval(() => {
  step();
}, 150);

// functions

function step() {
  guess =
    Math.random() > exploreRate ? getBestGuess() : getRandomInt(MAX_RANGE);
  reward = guess === SELECTED_NUMBER ? 1 : 0;

  guessScores[guess] += reward;

  attemptsByNumber[guess] += 1;
  amountOfTries += 1;
  console.log("Score: " + Object.values(guessScores));
  console.log("Guesses: " + Object.values(attemptsByNumber));

  accuracy = Math.floor((guessScores[SELECTED_NUMBER] / amountOfTries) * 100);
  exploreRate = accuracy > 0 ? CERTAIN_EXPLORE_RATE : DEFAULT_EXPLORE_RATE;

  updateUI();
}

function init() {
  for (let i = 0; i <= MAX_RANGE; i++) {
    guessScores[i] = 0;
    attemptsByNumber[i] = 0;
  }
}

function updateUI() {
  console.log(guess);

  displayText.innerHTML = `AI Guess: ${guess.toString()} </br></br>  
  Reward: ${reward} </br></br> 
  Selected number: ${SELECTED_NUMBER} </br></br> 
  Range: 0-${MAX_RANGE}

  </br></br> </br></br> 

  Best Score: ${bestScore} </br></br> 
  Best Guess: ${bestGuess} </br></br> 
  Amount of Tries: ${amountOfTries} </br></br> 
  Accuracy: ${accuracy}% 
  `;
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
