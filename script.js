let randomNumber;
let minNumber;
let maxNumber;

let attempts = 0;
let maxAttempts = 5;
let gameOver = false;
let canUseHint = false;

// START GAME
function startGame() {

    minNumber = Number(document.getElementById("minNumber").value);
    maxNumber = Number(document.getElementById("maxNumber").value);

    // Check range
    if (isNaN(minNumber) || isNaN(maxNumber) || minNumber >= maxNumber) {
        alert("Please enter a valid range!");
        return;
    }

    // Generate random number
    randomNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;

    attempts = 0;
    gameOver = false;
    canUseHint = false;

    // Display range
    document.getElementById("rangeDisplay").textContent = "Range: " + minNumber + " - " + maxNumber;

    // Show game
    document.getElementById("gameArea").style.display = "block";

    // Reset messages
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "Attempts: 0 / " + maxAttempts;

    document.getElementById("hint").textContent = "";

    // Hide hint button until a wrong guess
    document.getElementById("hintButton").style.display = "none";

    // Clear input
    document.getElementById("guessInput").value = "";
}

// CHECK GUESS
function checkGuess() {

    if (gameOver) {
        return;
    }

    let guess = Number(document.getElementById("guessInput").value);

    let message = document.getElementById("message");

    let attemptsText = document.getElementById("attempts");

    let hint = document.getElementById("hint");

    let hintButton = document.getElementById("hintButton");

    // Validate input
    if (isNaN(guess) || guess < minNumber || guess > maxNumber) {
        message.textContent = "⚠️ Enter a number inside the selected range!";
        return;
    }

    // Count attempt
    attempts++;

    attemptsText.textContent = "Attempts: " + attempts + " / " + maxAttempts;

    // CORRECT GUESS
    if (guess === randomNumber) {

        message.textContent = "🎉 Correct! You got it!";

        // No hint when correct
        hint.textContent = "";

        // Hide hint button
        hintButton.style.display = "none";

        gameOver = true;
        return;
    }

    // WRONG GUESS

    if (guess > randomNumber) {
        message.textContent = "⬇️ Too high! Try a lower number.";
    }
    else {
        message.textContent = "⬆️ Too low! Try a higher number.";
    }

    // Allow hint
    canUseHint = true;

    hintButton.style.display = "block";

    // Clear previous hint
    hint.textContent = "";

    // MAX ATTEMPTS REACHED

    if (attempts >= maxAttempts) {

        message.textContent = "😢 Game Over!";

        hint.textContent = "🔐 The secret number was " + randomNumber;

        hintButton.style.display = "none";
        gameOver = true;
    }
}

// GET HINT
function getHint() {

    if (!canUseHint || gameOver) {
        return;
    }

    let hint = document.getElementById("hint");
    hint.textContent = giveHint();

    // One hint per attempt
    canUseHint = false;

    document.getElementById("hintButton").style.display = "none";
}

// GIVE HINT
function giveHint() {

    let hintNumber = Math.floor(Math.random() * 5) + 1;

    // EVEN / ODD
    if (hintNumber === 1) {

        if (randomNumber % 2 === 0) {
            return "💡 The number is even.";
        }
        else {
           return "💡 The number is odd.";
        }
    }

    // PRIME
    else if (hintNumber === 2) {

        if (isPrime(randomNumber)) {
            return "💡 The number is prime.";
        }
        else {
            return "💡 The number is not prime.";
        }
    }

    // DIVISIBLE BY 5
    else if (hintNumber === 3) {

        if (randomNumber % 5 === 0) {
            return "💡 The number is divisible by 5.";
        }
        else {
            return "💡 The number is not divisible by 5.";
        }
    }

    // RANGE
    else if (hintNumber === 4) {

        let middle = Math.floor((minNumber + maxNumber) / 2);
        if (randomNumber <= middle) {
            return "💡 The number is in the lower half of the range.";
        }
        else {
            return "💡 The number is in the upper half of the range.";
        }
    }

    // LAST DIGIT
    else {
        let lastDigit = randomNumber % 10;
        return "💡 The number ends with " + lastDigit + ".";
    }
}

// PRIME NUMBER CHECK
function isPrime(number) {

    if (number < 2) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}


// RESET GAME
function resetGame() {

    randomNumber = undefined;

    attempts = 0;
    gameOver = false;
    canUseHint = false;

    document.getElementById("minNumber").value = "";
    document.getElementById("maxNumber").value = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "";
    document.getElementById("hint").textContent = "";
    document.getElementById("rangeDisplay").textContent = "";
    document.getElementById("hintButton").style.display = "none";
    document.getElementById("gameArea").style.display = "none";
}