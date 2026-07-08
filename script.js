// Variables to store the game state
var secretNumber = 0;
var totalAttempts = 0;
var selectedDifficulty = "";
var minNumber = 0;
var maxNumber = 0;
var guessedNumbers = [];
var isGameWon = false;

// Easy difficulty: numbers 1 to 50
var EASY_MIN = 1;
var EASY_MAX = 50;

// Medium difficulty: numbers 1 to 100
var MEDIUM_MIN = 1;
var MEDIUM_MAX = 100;

// Hard difficulty: numbers 1 to 200
var HARD_MIN = 1;
var HARD_MAX = 200;

// This function starts a new game with the chosen difficulty
function startGame(difficulty) {
  // Save the chosen difficulty
  selectedDifficulty = difficulty;

  // Set the range based on difficulty
  if (difficulty == "easy") {
    minNumber = EASY_MIN;
    maxNumber = EASY_MAX;
  } else if (difficulty == "medium") {
    minNumber = MEDIUM_MIN;
    maxNumber = MEDIUM_MAX;
  } else if (difficulty == "hard") {
    minNumber = HARD_MIN;
    maxNumber = HARD_MAX;
  }

  // Create a random secret number
  var randomRange = maxNumber - minNumber + 1;
  secretNumber = Math.floor(Math.random() * randomRange) + minNumber;

  // Reset game variables
  totalAttempts = 0;
  guessedNumbers = [];
  isGameWon = false;

  // Clear the input box and feedback messages
  document.getElementById("guessInput").value = "";
  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "feedback empty";
  document.getElementById("hintSection").classList.add("hidden");

  // Update the display
  showAttempts();
  showGuesses();
  showDifficulty();

  // Switch to the game screen
  showScreen("gameScreen");

  // Focus the input box so user can start typing
  document.getElementById("guessInput").focus();
}

// This function handles when the player makes a guess
function makeGuess() {
  // Get the input box and extract the number
  var inputBox = document.getElementById("guessInput");
  var userGuess = parseInt(inputBox.value);

  // Get elements we need to update
  var feedbackElement = document.getElementById("feedback");
  var hintElement = document.getElementById("hint");
  var hintSection = document.getElementById("hintSection");

  // Check if the user entered a valid number
  if (isNaN(userGuess)) {
    feedbackElement.textContent = "Please enter a valid number!";
    feedbackElement.className = "feedback incorrect";
    return;
  }

  // Check if the number is in the valid range
  if (userGuess < minNumber || userGuess > maxNumber) {
    feedbackElement.textContent =
      "Please enter a number between " + minNumber + " and " + maxNumber + "!";
    feedbackElement.className = "feedback incorrect";
    return;
  }

  // Check if the user already guessed this number
  var alreadyGuessed = false;
  for (var i = 0; i < guessedNumbers.length; i++) {
    if (guessedNumbers[i] == userGuess) {
      alreadyGuessed = true;
    }
  }

  if (alreadyGuessed) {
    feedbackElement.textContent =
      "You already guessed " + userGuess + "! Try another number.";
    feedbackElement.className = "feedback incorrect";
    return;
  }

  // Add this guess to our list
  guessedNumbers.push(userGuess);
  totalAttempts = totalAttempts + 1;

  // Check if the guess is correct
  if (userGuess == secretNumber) {
    // The player won!
    feedbackElement.textContent =
      "Correct! The number was " + secretNumber + "!";
    feedbackElement.className = "feedback correct";
    hintSection.classList.add("hidden");
    isGameWon = true;

    // Show the win screen after 1 second
    setTimeout(showWinScreen, 1000);
  } else if (userGuess < secretNumber) {
    // The guess is too low
    feedbackElement.textContent = "Too low! Guess again.";
    feedbackElement.className = "feedback incorrect";
    hintElement.textContent = "Hint: The number is higher than " + userGuess;
    hintSection.classList.remove("hidden");
  } else {
    // The guess is too high
    feedbackElement.textContent = "Too high! Guess again.";
    feedbackElement.className = "feedback incorrect";
    hintElement.textContent = "Hint: The number is lower than " + userGuess;
    hintSection.classList.remove("hidden");
  }

  // Update the display
  showAttempts();
  showGuesses();

  // Clear the input and focus it for the next guess
  inputBox.value = "";
  inputBox.focus();
}

// This function shows the win screen with the game results
function showWinScreen() {
  // Create message with the number of attempts
  var attemptWord = "attempt";
  if (totalAttempts != 1) {
    attemptWord = "attempts";
  }
  var message =
    "Awesome job! You guessed the number in " +
    totalAttempts +
    " " +
    attemptWord +
    "!";

  // Update the win screen with game information
  document.getElementById("winMessage").textContent = message;
  document.getElementById("winNumber").textContent = secretNumber;
  document.getElementById("winAttempts").textContent = totalAttempts;
  document.getElementById("winDifficulty").textContent = selectedDifficulty;

  // Show the win screen
  showScreen("winScreen");
}

// This function starts a new game with the same difficulty
function playAgain() {
  startGame(selectedDifficulty);
}

// This function goes back to the difficulty selection screen
function backToDifficulty() {
  showScreen("difficultyScreen");
  document.getElementById("guessInput").value = "";
}

// This function switches between different screens
function showScreen(screenName) {
  // Get all screen elements
  var allScreens = document.querySelectorAll(".screen");

  // Hide all screens by removing the "active" class
  for (var i = 0; i < allScreens.length; i++) {
    allScreens[i].classList.remove("active");
  }

  // Show the selected screen by adding the "active" class
  document.getElementById(screenName).classList.add("active");
}

// This function updates the attempts counter on the screen
function showAttempts() {
  var attemptsText = "Attempts: " + totalAttempts;
  document.getElementById("attempts").textContent = attemptsText;
}

// This function shows all the guesses the player has made
function showGuesses() {
  var guessesElement = document.getElementById("guessesDisplay");

  // If no guesses yet, show "None yet"
  if (guessedNumbers.length == 0) {
    guessesElement.textContent = "None yet";
  } else {
    // Create a sorted copy of the guessed numbers
    var sortedGuesses = guessedNumbers.slice();

    // Sort the numbers from smallest to largest
    sortedGuesses.sort(function (a, b) {
      return a - b;
    });

    // Join them into a string with commas
    guessesElement.textContent = sortedGuesses.join(", ");
  }
}

// This function updates the difficulty badge showing range
function showDifficulty() {
  var badge = document.getElementById("difficultyBadge");
  var range = minNumber + " - " + maxNumber;
  var text = selectedDifficulty + " (" + range + ")";
  badge.textContent = text;
}

// When the page loads, allow Enter key to submit guesses
document.addEventListener("DOMContentLoaded", function () {
  var inputBox = document.getElementById("guessInput");

  inputBox.addEventListener("keypress", function (event) {
    if (event.key == "Enter") {
      makeGuess();
    }
  });
});
