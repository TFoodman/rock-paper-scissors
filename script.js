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

console.log(getComputerChoice());