function playGame() {
    let computerScore = 0;
    let humanScore = 0;

    const gameInfo = document.querySelector('#gameInfo');


    const choices = document.createElement('p');
    choices.textContent = `Human choice:\nComputer choice:`;
    choices.style.whiteSpace = "pre-line"
    gameInfo.appendChild(choices);

    const score = document.createElement('p');
    score.textContent = `You: ${humanScore} - Computer: ${computerScore}`;
    score.style.whiteSpace = "pre-line"
    gameInfo.appendChild(score);



    let btn = document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', event => {
            const computerChoice = getComputerChoice();
            const humanChoice = event.target.textContent;
            choices.textContent = `Human choice: ${humanChoice}\nComputer choice: ${computerChoice}`

            const result = playRound(humanChoice, computerChoice);
            if (result === "won") humanScore++;
            if (result === "lost") computerScore++;
            score.textContent = `You: ${humanScore} - Computer: ${computerScore}`;

            if (humanScore == 5 || computerScore == 5) {
                const finalMessage =
                    humanScore > computerScore ? "You won!" : "You lost!";
                score.textContent += "\n" + finalMessage;
                let btn = document.querySelectorAll('.btn').forEach(btn => btn.disabled = true);


            };


        })
    });

    function getComputerChoice() {
        let choice = ["Rock", "Paper", "Scissors"]
        return choice[Math.floor(Math.random() * choice.length)];
    }

    function playRound(humanChoice, computerChoice) {
        if (!winCon[humanChoice]) {
            console.log("Invalid choice. Try again.");
            return "invalid";
        }

        console.log(`Results: You: ${humanChoice} - Computer: ${computerChoice}`);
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






}


const winCon = {
    Rock: "Scissors",
    Scissors: "Paper",
    Paper: "Rock"
}


playGame();
