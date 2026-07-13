function getComputerChoice() {
    const computerPick = Math.random();
    if (computerPick <= 0.3333) {
        return "rock";
    } else if (computerPick <= 0.6667) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Rock, paper, or scissors?");
}

let computerScore = 0;
let humanScore = 0;