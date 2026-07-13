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

function playGame(games) {
    let computerChoice;
    let humanChoice;
    
    for (let i = 0; i < games; i++) {
        computerChoice = getComputerChoice();
        humanChoice = getHumanChoice().toLowerCase();
        playRound(computerChoice, humanChoice);
    }

    if (computerScore > humanScore) {
        console.log(`Computer wins, ${computerScore} to ${humanScore}!`);
    } else if (humanScore > computerScore) {
        console.log(`Human wins, ${humanScore} to ${computerScore}!`);
    } else {
        console.log(`Tie game, ${humanScore} points each.`);
    }
}

let computerScore = 0;
let humanScore = 0;

playGame(5);