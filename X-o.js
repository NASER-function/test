let gridItems = document.getElementsByClassName("square");
let currentTurn = "X";
let gameOver = false;
let bordArray = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
for (const item of gridItems) {
  item.addEventListener("click", function () {
    if (gameOver) {
      return;
    }
    let value = item.getAttribute("value");

    let index = value - 1;
    if (bordArray[index] == "X" || bordArray[index] == "O") {
      return;
    }

    // vaisually
    let squareContent = document.querySelector(`.square[value="${value}"]`);
    squareContent.innerHTML = currentTurn;

    // logically
    bordArray[index] = currentTurn;

    evaluateBoard();
    if (currentTurn == "X") {
      currentTurn = "O";
    } else {
      currentTurn = "X";
    }
    document.getElementById("instruction").textContent = `${currentTurn} turn`;
    function evaluateBoard() {
      //rows
      if (
        (bordArray[0] == bordArray[1] && bordArray[1] == bordArray[2]) ||
        (bordArray[3] == bordArray[4] && bordArray[4] == bordArray[5]) ||
        (bordArray[6] == bordArray[7] && bordArray[7] == bordArray[8]) ||
        //col
        (bordArray[0] == bordArray[3] && bordArray[3] == bordArray[6]) ||
        (bordArray[1] == bordArray[4] && bordArray[4] == bordArray[7]) ||
        (bordArray[2] == bordArray[5] && bordArray[5] == bordArray[8]) ||
        //diagonal
        (bordArray[0] == bordArray[4] && bordArray[4] == bordArray[8]) ||
        (bordArray[2] == bordArray[4] && bordArray[4] == bordArray[6])
      ) {
        var winner = currentTurn == "O" ? "O" : "X";
        gameOver = true;
        alert(`${winner} won!`);
      }
      var isDraw = true;
      for (square of bordArray) {
        if (square != "X" && square != "O") {
          isDraw = false;
        }
      }
      if (isDraw) {
        gameOver = true;
        alert("draw");
      }
    }
  });
}

document.getElementById("reset-btn").addEventListener("click", function () {
  reset();
});

function reset() {
  for (item of gridItems) {
    let value = item.getAttribute("value");
    let squareContent = document.querySelector(`.square[value="${value}"]`);
    squareContent.innerHTML = "";

    bordArray = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
  }

  gameOver = false;
  currentTurn = "X";
  document.getElementById("instruction").innerText = `${currentTurn} turn`;
}
