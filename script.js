let playerScore = 0;
let computerScore = 0;

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const playerImage = document.querySelector("#playerImage");
const resultText = document.querySelector("#resultText");
const playerScoreHeader = document.querySelector("#playerScoreHeader span");
const computerScoreHeader = document.querySelector("#computerScoreHeader span");


const imageMap = {
    rock: "./images/rock-svgrepo-com.svg",
    paper: "./images/paper-svgrepo-com.svg",
    scissors: "./images/scissors-9-svgrepo-com.svg",

};

rockBtn.addEventListener("click", () => {
    const playerChoice = "rock";
    const computerChoice = getComputerChoice();
    const winner = decideWinnerOfRound(playerChoice, computerChoice);

    playerImage.src = imageMap[playerChoice];
    computerImage.src = imageMap[computerChoice];
    resultText.textContent = `The winner is ${winner}`;
});

paperBtn.addEventListener("click", () => {
    const playerChoice = "paper";
    const computerChoice = getComputerChoice();
    const winner = decideWinnerOfRound(playerChoice, computerChoice);
    playerImage.src = imageMap[playerChoice];
    computerImage.src = imageMap[computerChoice];
    resultText.textContent = `The winner is ${winner}!`
})

scissorsBtn.addEventListener("click", () => {
    const playerChoice = "scissors";
    const computerChoice = getComputerChoice();
    const winner = decideWinnerOfRound(playerChoice, computerChoice);
    playerImage.src = imageMap[playerChoice];
    computerImage.src = imageMap[computerChoice];
    resultText.textContent = `The winner is ${winner}!`
    

})

function getComputerChoice()
{
    const choices = ["rock", "paper", "scissors"];
    const index = Math.floor(Math.random() * choices.length);
    return choices[index];

}



function decideWinnerOfRound(pChoice, cChoice)
{
    winChart = {
        "rock": "paper",
        "paper": "scissors",
        "scissors": "rock",
    }

    if (cChoice === pChoice)
    {
        console.log("its a draw!");
        return "draw";
    }

    if (winChart[pChoice] === cChoice)
    {
        computerScore++;
        computerScoreHeader.textContent = computerScore;

        return "computer";
    }
    else 
    {
        
        playerScore++;
        playerScoreHeader.textContent = playerScore;
        return "player";
    }

    
}



/*const computer = getComputerChoice();
const player = getPlayerChoice();
console.log(decideWinnerOfRound(player, computer));
console.log(`Player score: ${playerScore}\nComputer score: ${computerScore}`)
*/