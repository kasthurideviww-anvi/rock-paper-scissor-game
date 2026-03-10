/* ================================================
   ROCK PAPER SCISSORS — script.js
   Beginner-friendly, well-commented JavaScript
   ================================================ */

// ---- 1. GRAB ELEMENTS FROM THE HTML ----
// We use getElementById / querySelectorAll to get references
// to the HTML elements we want to read or update.

const choiceButtons       = document.querySelectorAll('.choice-btn');   // All three buttons
const userScoreEl         = document.getElementById('user-score');       // User score display
const computerScoreEl     = document.getElementById('computer-score');   // CPU score display
const userChoiceDisplay   = document.getElementById('user-choice-display');   // User emoji card
const computerChoiceDisplay = document.getElementById('computer-choice-display'); // CPU emoji card
const resultMessage       = document.getElementById('result-message');   // Win/Lose/Draw text
const resetBtn            = document.getElementById('reset-btn');        // Reset button


// ---- 2. GAME DATA ----

// The three possible choices the game knows about.
// Each choice has a name and an emoji to display.
const choices = {
  rock:     { name: 'Rock',     emoji: '✊' },
  paper:    { name: 'Paper',    emoji: '✋' },
  scissors: { name: 'Scissors', emoji: '✌️' },
};

// Score counters — stored in JavaScript variables
let userScore     = 0;
let computerScore = 0;


// ---- 3. CORE GAME FUNCTIONS ----

/**
 * getComputerChoice()
 * Randomly picks one of the three choices for the computer.
 * Returns a string: 'rock', 'paper', or 'scissors'
 */
function getComputerChoice() {
  const keys = Object.keys(choices);           // ['rock', 'paper', 'scissors']
  const randomIndex = Math.floor(Math.random() * keys.length); // 0, 1, or 2
  return keys[randomIndex];
}


/**
 * getResult(userChoice, computerChoice)
 * Compares the two choices and returns the result.
 *   Returns: 'win', 'lose', or 'draw'
 */
function getResult(userChoice, computerChoice) {
  // Same choice → draw
  if (userChoice === computerChoice) return 'draw';

  // All winning combinations for the user
  const winsAgainst = {
    rock:     'scissors',   // Rock beats Scissors
    paper:    'rock',       // Paper beats Rock
    scissors: 'paper',      // Scissors beats Paper
  };

  // If the computer's choice is what the user's pick beats → user wins
  if (winsAgainst[userChoice] === computerChoice) return 'win';

  // Otherwise the user loses
  return 'lose';
}


/**
 * updateScores(result)
 * Adds a point to the correct score counter and refreshes the display.
 */
function updateScores(result) {
  if (result === 'win') {
    userScore++;
    userScoreEl.textContent = userScore;
    animateBump(userScoreEl);       // Visual bump on the winning score
  } else if (result === 'lose') {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    animateBump(computerScoreEl);
  }
  // Draw → no score change
}


/**
 * showResult(result, userChoice, computerChoice)
 * Updates the result area with the choices made and the outcome.
 */
function showResult(result, userChoice, computerChoice) {
  // Update the emoji cards
  userChoiceDisplay.textContent     = choices[userChoice].emoji;
  computerChoiceDisplay.textContent = choices[computerChoice].emoji;

  // Trigger the pop animation on the cards
  animatePop(userChoiceDisplay);
  animatePop(computerChoiceDisplay);

  // Build a human-readable result message
  const messages = {
    win:  `🎉 You Win! ${choices[userChoice].name} beats ${choices[computerChoice].name}`,
    lose: `😬 You Lose! ${choices[computerChoice].name} beats ${choices[userChoice].name}`,
    draw: `🤝 It's a Draw! Both chose ${choices[userChoice].name}`,
  };

  // Remove previous result colour classes, then add the new one
  resultMessage.classList.remove('win', 'lose', 'draw');
  resultMessage.classList.add(result);
  resultMessage.textContent = messages[result];
}


// ---- 4. ANIMATION HELPERS ----

/**
 * animateBump(element)
 * Briefly scales up a score number to signal it changed.
 */
function animateBump(element) {
  element.classList.remove('bump');          // Reset in case already bumping
  // A tiny delay forces the browser to re-render before adding the class again
  void element.offsetWidth;
  element.classList.add('bump');

  // Remove the class after the animation plays (200ms, matching CSS transition)
  setTimeout(() => element.classList.remove('bump'), 300);
}


/**
 * animatePop(element)
 * Briefly scales up a choice emoji card.
 */
function animatePop(element) {
  element.classList.remove('pop');
  void element.offsetWidth;
  element.classList.add('pop');
  setTimeout(() => element.classList.remove('pop'), 300);
}


/**
 * highlightSelectedButton(selectedChoice)
 * Adds a 'selected' CSS class to the button the user clicked,
 * and removes it from the others.
 */
function highlightSelectedButton(selectedChoice) {
  choiceButtons.forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.choice === selectedChoice);
  });
}


// ---- 5. MAIN PLAY FUNCTION ----

/**
 * playRound(userChoice)
 * Runs one full round of the game when the user picks something.
 * @param {string} userChoice - 'rock', 'paper', or 'scissors'
 */
function playRound(userChoice) {
  const computerChoice = getComputerChoice();     // CPU picks randomly
  const result         = getResult(userChoice, computerChoice); // Who wins?

  highlightSelectedButton(userChoice);            // Show which button was pressed
  showResult(result, userChoice, computerChoice); // Update the display
  updateScores(result);                           // Update scoreboard
}


// ---- 6. EVENT LISTENERS ----

// Listen for clicks on each choice button
choiceButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Read the data-choice attribute from the clicked button
    const userChoice = button.dataset.choice;  // 'rock', 'paper', or 'scissors'
    playRound(userChoice);
  });
});

// Listen for a click on the Reset button
resetBtn.addEventListener('click', () => {
  // Reset score variables
  userScore     = 0;
  computerScore = 0;

  // Reset the score display
  userScoreEl.textContent     = 0;
  computerScoreEl.textContent = 0;

  // Reset the emoji cards back to question marks
  userChoiceDisplay.textContent     = '❓';
  computerChoiceDisplay.textContent = '❓';

  // Reset the result message
  resultMessage.classList.remove('win', 'lose', 'draw');
  resultMessage.textContent = 'Pick a weapon to begin!';

  // Remove selected highlight from all buttons
  choiceButtons.forEach(btn => btn.classList.remove('selected'));
});
