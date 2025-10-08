let targetNumber = 0;
let remainingGuesses = 10;
let previousGuesses = [];

function randomInt(){
    let min=1,max=100;
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function startNewGame() {
    targetNumber = randomInt();
    remainingGuesses = 10;
    previousGuesses = [];
    document.getElementById('gameMessage').innerHTML = "New game starts! You have 10 chances to guess a number between 1 and 100";
    document.getElementById('previousGuesses').innerHTML = "Previous speculation: None";
    document.getElementById('remainingGuesses').innerHTML = "Remaining attempts: 10";
    document.getElementById('integerInput').value = "";
    document.getElementById('integerInput').disabled = false;
    document.getElementById('commitButton').disabled = false;
}

function guessRandomInt(){
    const inputElement = document.getElementById('integerInput');
    const number = parseInt(inputElement.value);
    const messageElement = document.getElementById('gameMessage');
    const previousElement = document.getElementById('previousGuesses');
    const remainingElement = document.getElementById('remainingGuesses');
    
    // Verify input
    if (isNaN(number) || number < 1 || number > 100) {
        messageElement.innerHTML = "Please enter a valid number between 1 and 100!";
        return;
    }
    
    //Check for any repeated guesses
    if (previousGuesses.includes(number)) {
        messageElement.innerHTML = "You have already guessed this number. Please try another one!";
        return;
    }
    
    // Add to history record
    previousGuesses.push(number);
    remainingGuesses--;
    
    // Check the guessed results
    if (number === targetNumber) {
        messageElement.innerHTML = `<strong>Congratulations! You guessed it right! The number is ${targetNumber}.</strong>`;
        previousElement.innerHTML = "Previous speculation:" + previousGuesses.join(", ");
        remainingElement.innerHTML = "The game is over!";
        endGame();
    } else if (remainingGuesses <= 0) {
        messageElement.innerHTML = `<strong>The game is over! The correct answer is ${targetNumber}。</strong>`;
        previousElement.innerHTML = "Previous speculation:" + previousGuesses.join(", ");
        remainingElement.innerHTML = "There are no remaining attempts left!";
        endGame();
    } else {
        let hint = number < targetNumber ? "Too low" : "Too high";
        messageElement.innerHTML = `No! Your guess ${number} ${hint}.`;
        previousElement.innerHTML = "Previous speculation:" + previousGuesses.join(", ");
        remainingElement.innerHTML = "Remaining attempts:" + remainingGuesses;
    }
    
    inputElement.value = "";
    inputElement.focus();
}

function endGame() {
    document.getElementById('integerInput').disabled = true;
    document.getElementById('commitButton').disabled = true;
}

// The game will automatically start anew when the page loads.
if (typeof window !== 'undefined') {
    window.onload = startNewGame;
}