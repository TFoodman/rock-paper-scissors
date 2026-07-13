function getComputerChoice() {
    const computerChoice = Math.random();
    if (computerChoice <= 0.3333) {
        return "rock";
    } else if (computerChoice <= 0.6667) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Rock, paper, or scissors?");
}

function playRound(computerChoice, humanChoice) {
    if (computerChoice === "rock") {

        if (humanChoice === "rock") {
            console.log("Tie game!");
        } else if (humanChoice === "paper") {
            console.log("You win! Paper beats Rock");
            humanScore++;
        } else {
            console.log("You lose! Rock beats Scissors");
            computerScore++;
        }

    } else if (computerChoice === "paper") {

        if (humanChoice === "rock") {
            console.log("You lose! Paper beats Rock");
            computerScore++;
        } else if (humanChoice === "paper") {
            console.log("Tie game!");
        } else {
            console.log("You win! Scissors beats Paper");
            humanScore++;
        }

    } else {

        if (humanChoice === "rock") {
            console.log("You win! Rock beats Scissors");
            humanScore++;
        } else if (humanChoice === "paper") {
            console.log("You lose! Scissors beats Paper");
            computerScore++;
        } else {
            console.log("Tie game!");
        }

    }
    return;
}

const computerChoice = getComputerChoice();
const humanChoice = getHumanChoice().toLowerCase();

let computerScore = 0;
let humanScore = 0;