function playGame() {
    let computerScore = 0;
    let humanScore = 0;
    let round = 1;
    let btn = document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', event => {
            console.log(event.target.textContent)
        })
    });


    //Ta bort logiken för 5 rundor
    for (let roundd = 1; roundd <= 5; roundd++) {
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice().toLowerCase();

        console.log(`You: ${humanChoice}`);
        console.log(`Computer: ${computerChoice}`);

        const result = playRound(humanChoice, computerChoice);

        if (result === "won") humanScore++;
        if (result === "lost") computerScore++;

        console.log(`Your score: ${humanScore} Computer score: ${computerScore}`);
    }
    const finalMessage =
        humanScore > computerScore ? "You won!" :
            computerScore > humanScore ? "You lost!" :
                "Its a draw!";

    console.log(finalMessage)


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
    }
    console.log(`You lost... ${humanChoice} loses to ${computerChoice}`);
    return "lost";

}

playGame();
