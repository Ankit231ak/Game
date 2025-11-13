document.addEventListener('DOMContentLoaded', () => {
      const cells = Array.from(document.querySelectorAll('.cell'));
      const statusEl = document.getElementById('status');
      const resetBtn = document.getElementById('reset');

      let board = Array(9).fill('');
      let currentPlayer = 'X';
        if (currentPlayer = 'X'){
          currentPlayer = "O";
        }

      let gameActive = true;

      const winningCombos = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
      ];

      function updateStatus() {
        statusEl.textContent = gameActive ? `Player ${currentPlayer}'s Turn` : statusEl.textContent;
      }

      function handleCellClick(e) {
        const btn = e.currentTarget;
        const idx = Number(btn.dataset.index);
        if (!gameActive || board[idx]) return;

        board[idx] = currentPlayer;
        btn.textContent = currentPlayer;
        btn.disabled = true;

        if (currentPlayer === 'X') {
          btn.classList.remove('bg-gray-300','hover:bg-blue-400');
          btn.classList.add('bg-blue-500','text-white');
        } else {
          btn.classList.remove('bg-gray-300','hover:bg-blue-400');
          btn.classList.add('bg-red-500','text-white');
        }

        const winner = checkWinner();
        if (winner) {
          gameActive = false;
          statusEl.textContent = `Player ${winner} Wins!`;
          highlightWinning(winner);
          return;
        }

        if (board.every(cell => cell)) {
          gameActive = false;
          statusEl.textContent = "It's a Draw!";
          return;
        }

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus();
      }

      function checkWinner() {
        for (const combo of winningCombos) {
          const [a,b,c] = combo;
          if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
          }
        }
        return null;
      }

      function highlightWinning(player) {
        for (const combo of winningCombos) {
          const [a,b,c] = combo;
          if (board[a] === player && board[b] === player && board[c] === player) {
            [a,b,c].forEach(i => {
              const el = cells[i];
              el.classList.remove('bg-blue-500','bg-red-500');
              el.classList.add('bg-green-600','text-white');
              el.disabled = true;
            });
            break;
          }
        }
      }

      function resetGame() {
        board = Array(9).fill('');
        currentPlayer = 'X';
        gameActive = true;
        statusEl.textContent = `Player ${currentPlayer}'s Turn`;
        cells.forEach(btn => {
          btn.textContent = '';
          btn.disabled = false;
          btn.classList.remove('bg-blue-500','bg-red-500','bg-green-600','text-white');
          btn.classList.add('bg-gray-300','hover:bg-blue-400');
        });
      }

      cells.forEach(cell => cell.addEventListener('click', handleCellClick));
      resetBtn.addEventListener('click', resetGame);

      updateStatus();
    });