function playGame() {
    let computerScore = 0;
    let humanScore = 0;

    for (let round = 1; round <= 5; round++) {
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice().toLowerCase();

        console.log(`You: ${humanChoice}`);
        console.log(`Computer: ${computerChoice}`);

        const result = playRound(humanChoice, computerChoice);

        if (result === "won") humanScore++;
        if (result === "lost") computerScore++;

        console.log(`Your score: ${humanScore} Computer score: ${computerScore}`);
    }

    if (humanScore > computerScore) console.log("You won!");
    else if (computerScore > humanScore) console.log("You lost!");
    else console.log("Its a draw!");
}

function getComputerChoice() {
    let choice = ["rock", "paper", "scissors"]
    return choice[Math.floor(Math.random() * choice.length)];
}

function getHumanChoice() {
    return prompt("Rock, Paper or Scissors?");
}

const winCon = {
    rock: "scissors",
    scissors: "paper",
    paper: "rock"
}

function playRound(humanChoice, computerChoice) {
    if (!winCon[humanChoice]) {
        console.log("Invalid choice. Try again.");
        return "invalid";

    }
    if (humanChoice === computerChoice) {
        console.log(`Its a draw!! You both chose ${humanChoice} `);
        return "draw";
    }

    if (winCon[humanChoice] === computerChoice) {
        console.log(`You won!!${humanChoice} beats ${computerChoice}`);
        return "won";
    } else {
        console.log(`You lost... ${humanChoice} loses to ${computerChoice}`);
        return "lost";
    }
}


playGame();
