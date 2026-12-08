const game = document.getElementById("game");

function startGame() {
  game.innerHTML = `
    <button id="restart">New round</button>
    <p id="score" role="status">Pairs: 0 of 8</p>
    <table id="board" role="presentation"></table>
  `;

  const board = document.getElementById("board");
  const score = document.getElementById("score");
  document.getElementById("restart").onclick = startGame;

  const emojis = ["🌙", "😍", "🍓", "🪐", "💎", "❤️", "🎶", "👌"];
  const cards = emojis.concat(emojis);


  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }

  let first = null;
  let busy = false;
  let pairs = 0;
  let row;

  for (let i = 0; i < cards.length; i++) {
    if (i % 4 === 0) row = board.insertRow();

    const btn = document.createElement("button");
    const name = "Card " + (i + 1);
    btn.title = name;
    btn.textContent = "?";
    btn.setAttribute("aria-label", name);
    row.insertCell().appendChild(btn);

    btn.onclick = function () {
      if (busy || btn === first) return;

      btn.textContent = cards[i];
      btn.setAttribute("aria-label", name + ": " + cards[i]);

      if (first === null) {
        first = btn;
        return;
      }

      const other = first;
      first = null;

      if (other.textContent === btn.textContent) {
        other.disabled = true;
        btn.disabled = true;
        pairs++;
        score.textContent = "Pairs: " + pairs + " of 8";
        if (pairs === 8) score.textContent = "You found all eight pairs!";
      } else {
        busy = true;
        setTimeout(function () {
          other.textContent = "?";
          btn.textContent = "?";
          other.setAttribute("aria-label", other.title);
          btn.setAttribute("aria-label", name);
          busy = false;
        }, 700);
      }
    };
  }
}

startGame();

const game2 = document.getElementById("game2")
