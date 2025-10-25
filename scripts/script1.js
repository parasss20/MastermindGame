const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text b");
const keyboardDiv = document.querySelector(".keyboard");
const gameModal = document.querySelector(".game-modal");
const playAgainBtn = document.querySelector(".play-again")
const letterContainer = document.getElementById("letter-container");


const maxGuesses = 5;

let currentWord, correctLetters, wrongGuessCount ;

const resetGame = () => {
    correctLetters=[];
    wrongGuessCount = 0;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    keyboardDiv.querySelectorAll("button").forEach(btn => btn.disabled=false);
    wordDisplay.innerHTML = currentWord.split("").map(()=> `<li class="letter"></li>`).join("");
    gameModal.classList.remove("show");
}

const getRandomWord = () => {
    // selecting of Random word and hint 
    const { word, hint } = numList[Math.floor(Math.random() * numList.length)];
    currentWord = word;
    // console.log(word);
    document.querySelector(".hint-text  b").innerText = hint;
    resetGame();
}

let totalScore = 0;
const gameOver = (isVictory) => {
    // Calculate the score
    const score = maxGuesses - wrongGuessCount;
     // Add the score of the current hint to the total score
     totalScore += score;

    setTimeout(() => {
        // const modalText = isVictory ? `You found the word:` : `The correct word was:` ;
        // gameModal.querySelector("img").src = `images/${isVictory ? 'victory' : 'lost'}.gif `;
        // gameModal.querySelector("h4").innerText = `${isVictory ? 'Congrats!' : 'Game Over!'}`;
        // gameModal.querySelector("p").innerHTML = `${modalText} <b>${currentWord}</b> `;
        // gameModal.classList.add("show");
        gameModal.style.display = "block";
          const modalText = isVictory ? `You found the word:` : `The correct word was:` ;
        gameModal.querySelector("img").src = `images/${isVictory ? 'victory' : 'lost'}.gif `;
        gameModal.querySelector("h4").innerText = `${isVictory ? 'Congrats!' : 'Game Over!'}`;
        gameModal.querySelector("p").innerHTML = `${modalText} <b>${currentWord}</b><br> Your score for this hint: <b>${score}</b><br> Total score: <b>${totalScore}</b>`;
        // gameModal.querySelector("h2").innerText = isVictory ? "You Win!" : "You Lose!";
        // gameModal.querySelector("p").innerText = isVictory ? `The word was: ${currentWord}` : `You couldn't guess the word: ${currentWord}`;
          gameModal.classList.add("show");
    },300);

     // Hide the modal when a button is clicked
     playAgainBtn.addEventListener("click", function() {
      gameModal.style.display = "none"; // Hide the modal
  });
}

const initGame = (button, clickedLetter) => {
    //  checking if the clickedletter exist on the currentword
     if(currentWord.includes(clickedLetter)) {
        // console.log(clickedLetter,"is exist on the word");
        // Showing all correct letters on the word display
       [...currentWord].forEach((letter, index) => {
        if(letter === clickedLetter){
            correctLetters.push(letter);
            wordDisplay.querySelectorAll(".letter")[index].innerText = letter;
            // wordDisplay.querySelectorAll("li")[index].innerText = letter;
            wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
           
        }
       });
    } else {
        wrongGuessCount++;
    }
    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

   //  if(wrongGuessCount === maxGuesses) return gameOver(false);
   //  if(correctLetters.length === currentWord.length) return gameOver(true);
   if (wrongGuessCount >= maxGuesses) {
     gameOver(false); // Display "You Lose" message
 }
 if (correctLetters.length === currentWord.length) {
     gameOver(true); // Display "You Win" message
 }

}
// creating Keyboard buttons and adding event listeners
// for(let i=97;i<=122;i++){
//     const button = document.createElement("button");
//     button.innerText = String.fromCharCode(i);
//     keyboardDiv.appendChild(button);
//     button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));
// }
for(let i = 0; i <= 9; i++) {
    const button = document.createElement("button");
    button.innerText = i.toString();
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, i.toString()));
}


getRandomWord();
playAgainBtn.addEventListener("click" ,getRandomWord);