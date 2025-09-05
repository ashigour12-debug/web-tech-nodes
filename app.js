/*let userscore = 0;
let computerscore = 0;
const choices= document.querySelector(".choices");
choices.forEach(element => {
    console.log(choices);
    choices.addeventListennr("click",()=> {
        const choiceId = choiceId.getattribute("id");
        console.log("choice was clicked");
    }
    );
    
});*/

    // console.log(element); // Log the individual element, not the entire collection

    let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
// Assuming you have elements to display messages and scores
const msg = document.querySelector("#msg"); // Add an element with id="msg" to display messages

const userScorePara = document.querySelector("#user-score"); // Add an element with id="user-score"
const computerScorePara = document.querySelector("#computer-score"); // Add an element with id="computer-score"


const genComputerchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randInx = Math.floor(Math.random() * 3); // Corrected: Math.random() and Math.floor()
    return options[randInx];
};

const drawGame = () => {
   // console.log("Game was draw.");
    msg.innerText = "Game was Draw. Play again!";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userchoice, compuuterChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
       // console.log("You win!");
        msg.innerText = `You win! Your ${userchoice} beats ${compuuterChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        computerScorePara.innerText =computerScore;
        //console.log("You lose!");
        msg.innerText = `You lose. ${compuuterChoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userchoice) => {
  //  console.log("userchoice = ", userchoice);
    //generate computer choice
    const compuuterChoice = genComputerchoice();
  //  console.log("compuerchoice = ", compuuterChoice);

    if (userchoice === compuuterChoice) {
        //Draw Game
        drawGame();
    } else {
        let userWin = true;
        if (userchoice === "rock") {
            //computer can be paper, scissor
            userWin = compuuterChoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            //computer can be rock, scissor
            userWin = compuuterChoice === "scissor" ? false : true;
        } else {
            //userchoice is scissor, computer can be rock, paper
            userWin = compuuterChoice === "rock" ? false : true;
        }
        showWinner(userWin, userchoice, compuuterChoice);
    }
};

choices.forEach(element => {
    element.addEventListener("click", () => {
        const userchoice = element.getAttribute("id");
        console.log("choice was clicked:", userchoice);
        playGame(userchoice); // Corrected: Pass choiceId as userchoice
    });
});


   