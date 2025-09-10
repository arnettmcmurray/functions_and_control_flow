// === Assignment 4: Number Guessing Game ===

const numberGuessingGame = () => {
  const secretNumber = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;
  const maxAttempts = 7;

  console.log("=== Number Guessing Game ===");
  console.log("I'm thinking of a number between 1 and 100.");
  console.log(`You have ${maxAttempts} attempts to guess it!`);

  // Simulated guesses
  const guesses = [50, 25, 75, 60, 65, 63, 64];

  for (let guess of guesses) {
    attempts++;
    console.log(`\nAttempt ${attempts}: You guessed ${guess}`);

    if (guess === secretNumber) {
      console.log(`🎉 Correct! The number was ${secretNumber}`);
      console.log(`Score: ${calculateScore(attempts, maxAttempts)}`);
      return;
    } else {
      console.log(getHint(guess, secretNumber));
    }

    if (attempts >= maxAttempts) {
      console.log(`\n💀 Game Over! The secret number was ${secretNumber}`);
      return;
    }
  }
};

// Hints
const getHint = (guess, secretNumber) => {
  const diff = Math.abs(guess - secretNumber);
  if (diff <= 2) return "🔥 Super close!";
  if (diff <= 5) return "🌡️ Warm";
  if (diff <= 10) return "🙂 Kinda close";
  return guess > secretNumber ? "Too high" : "Too low";
};

// Score calculation
const calculateScore = (attempts, maxAttempts) => {
  return Math.max(0, (maxAttempts - attempts + 1) * 10);
};

// Run game
numberGuessingGame();
