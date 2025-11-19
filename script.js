function playGame() {
    let computerScore = 0;
    let humanScore = 0;
    
    for (let round = 1; round <= 5; round++) {
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice().toLowerCase();
        
        console.log(`You: ${humanChoice}`);
        console.log(`Computer: ${computerChoice}`);
        
        const status = playRound(humanChoice, computerChoice);
        
        if (status === "won") humanScore++;
        if (status === "lost") computerScore++;

        console.log(`Your score: ${humanScore} Computer score: ${computerScore}`);
        
    }
}

function getComputerChoice() {
    let choice = ["rock", "paper", "scissors"]
    return choice[Math.floor(Math.random() * choice.length)];
}

function getHumanChoice() {
    return prompt("Rock, Paper or Scissors?");
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log(`You won!!${humanChoice} beats ${computerChoice}`);
        return "won";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log(`You won!!${humanChoice} beats ${computerChoice}`);
        return "won";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log(`You won!!${humanChoice} beats ${computerChoice}`);
        return "won";
    } else if (humanChoice === computerChoice) {
        console.log(`Its a draw!! You both chose ${humanChoice} `);
    } else {
        console.log(`You lost... ${humanChoice} loses to ${computerChoice}`);
        return "lost";
    }
}



playGame();

