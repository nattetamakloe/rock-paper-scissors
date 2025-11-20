function playGame() {
    let computerScore = 0;
    let humanScore = 0;
    let round = 1;
    const gameInfo = document.querySelector('#results');
    const choices = document.createElement("p");
    const score = document.createElement("p");
    choices.textContent = `Results `;
    score.textContent = `You: ${humanScore} - Computer: ${computerScore}`;
    gameInfo.appendChild(choices);
    gameInfo.appendChild(textContent);
    

    let btn = document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', event => {
            const computerChoice = getComputerChoice();
            const humanChoice = event.target.textContent;
            print(`Results: You: ${humanChoice} - Computer: ${computerChoice}`);
        })
    });

    function print(msg) {
        let result = document.querySelector('#results');
        result.innerText = msg;
    };

    


    



        const result = playRound(humanChoice, computerChoice);

        if (result === "won") humanScore++;
        if (result === "lost") computerScore++;

        console.log(`Your score: ${humanScore} - Computer score: ${computerScore}`);
    }
    const finalMessage =
        humanScore > computerScore ? "You won!" :
            computerScore > humanScore ? "You lost!" :
                "Its a draw!";

    console.log(finalMessage)




function getComputerChoice() {
    let choice = ["Rock", "Paper", "Scissors"]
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
