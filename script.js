const cells = document.querySelectorAll('.cell');
const statusTxt = document.getElementById('status');
const msgBox = document.getElementById('win-message');
const resetBtn = document.getElementById('reset-btn');

const patterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

let board, current, active;

function startGame(){
  board = Array(9).fill('');
  current = 'X';
  active = true;

  cells.forEach(cell => {
    cell.removeAttribute('data-value');
    cell.classList.remove('winner', 'dimmed');
  });

  msgBox.style.display = 'none';
  resetBtn.style.display = 'none';
  statusTxt.textContent = `Player ${current}'s turn`;
}

function handleTurn(e){
  const i = +e.target.dataset.index;
  if(!active || board[i]) return;

  board[i] = current;
  e.target.setAttribute('data-value', current);

  const win = checkWin();
  if(win){ endGame(win); return; }
  if(!board.includes('')){ endGame({draw:true}); return; }

  current = current === 'X' ? 'O' : 'X';
  statusTxt.textContent = `Player ${current}'s turn`;
}

function checkWin(){
  for(const [a,b,c] of patterns){
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      return { player: board[a], cells: [a,b,c] };
    }
  }
  return null;
}

function endGame(info){
  active = false;
  resetBtn.style.display = 'inline-block';
  statusTxt.textContent = '';

  if(info.draw){
    msgBox.textContent = "🤝 It's a draw!";
    cells.forEach(c => c.classList.add('dimmed'));
  } else {
    info.cells.forEach(i => cells[i].classList.add('winner'));
    msgBox.textContent = `🎉 Player ${info.player} wins!`;
  }

  msgBox.style.display = 'block';
}

cells.forEach(c => c.addEventListener('click', handleTurn));
resetBtn.addEventListener('click', startGame);
startGame();
