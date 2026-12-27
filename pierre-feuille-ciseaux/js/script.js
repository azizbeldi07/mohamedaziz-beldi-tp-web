// Jeu Pierre-Feuille-Ciseaux (premier à 5 points + historique)
const WINNING_SCORE = 5;
const CHOICES = ["pierre", "feuille", "ciseaux"];
const LABELS = { pierre: "Pierre", feuille: "Feuille", ciseaux: "Ciseaux" };

let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const roundDetailEl = document.getElementById("round-detail");
const roundOutcomeEl = document.getElementById("round-outcome");
const historyListEl = document.getElementById("history-list");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

function getComputerChoice() {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)];
}

function getRoundResult(player, computer) {
  if (player === computer) return "draw";
  if (
    (player === "pierre" && computer === "ciseaux") ||
    (player === "feuille" && computer === "pierre") ||
    (player === "ciseaux" && computer === "feuille")
  ) return "win";
  return "lose";
}

function setButtonsDisabled(disabled) {
  choiceButtons.forEach((btn) => { btn.disabled = disabled; });
}

function addHistoryEntry(player, computer, resultText) {
  roundNumber += 1;
  const li = document.createElement("li");
  li.textContent = `Manche ${roundNumber} : ${LABELS[player]} vs ${LABELS[computer]} → ${resultText}`;
  historyListEl.prepend(li);
}

function playRound(playerChoice) {
  if (playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE) return;
  const computerChoice = getComputerChoice();
  const outcome = getRoundResult(playerChoice, computerChoice);

  roundDetailEl.textContent = `Vous : ${LABELS[playerChoice]} · Ordinateur : ${LABELS[computerChoice]}`;
  roundOutcomeEl.className = `outcome ${outcome}`;

  let resultText = "Égalité";
  if (outcome === "win") {
    playerScore += 1;
    resultText = "Gagné";
    roundOutcomeEl.textContent = "Vous avez gagné cette manche !";
  } else if (outcome === "lose") {
    computerScore += 1;
    resultText = "Perdu";
    roundOutcomeEl.textContent = "L'ordinateur a gagné cette manche.";
  } else {
    roundOutcomeEl.textContent = "Égalité !";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  addHistoryEntry(playerChoice, computerChoice, resultText);

  if (playerScore === WINNING_SCORE) {
    roundOutcomeEl.textContent = "Bravo ! Vous remportez la partie (5 points) !";
    setButtonsDisabled(true);
  } else if (computerScore === WINNING_SCORE) {
    roundOutcomeEl.textContent = "Dommage ! L'ordinateur remporte la partie (5 points).";
    setButtonsDisabled(true);
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  roundDetailEl.textContent = "Faites votre choix pour commencer.";
  roundOutcomeEl.textContent = "";
  roundOutcomeEl.className = "outcome";
  historyListEl.innerHTML = "";
  setButtonsDisabled(false);
}

choiceButtons.forEach((btn) => btn.addEventListener("click", () => playRound(btn.dataset.choice)));
resetBtn.addEventListener("click", resetGame);
