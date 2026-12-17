/* Tic tac toe in the menu. You are X, the site is O. Beatable on purpose. */
(() => {
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winLine = (b) => LINES.find(([a, c, d]) => b[a] && b[a] === b[c] && b[a] === b[d]);
  const gap = (b, who) => {
    for (const l of LINES) {
      const v = l.map((i) => b[i]);
      if (v.filter((x) => x === who).length === 2 && v.includes('')) return l[v.indexOf('')];
    }
    return -1;
  };
  const pick = (b) => {
    let i = gap(b, 'O');
    if (i > -1) return i;
    i = gap(b, 'X');
    if (i > -1 && Math.random() < 0.8) return i; // sometimes misses a block, so you can win
    if (!b[4]) return 4;
    const free = [0, 2, 6, 8, 1, 3, 5, 7].filter((k) => !b[k]);
    const corners = free.filter((k) => [0, 2, 6, 8].includes(k));
    const pool = corners.length && Math.random() < 0.7 ? corners : free;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  document.querySelectorAll('[data-xo]').forEach((game) => {
    const board = game.querySelector('.xo__board');
    const status = game.querySelector('.xo__status');
    const again = game.querySelector('.xo__again');
    let b, busy, over;
    board.innerHTML = Array.from({ length: 9 }, (_, i) =>
      `<button class="xo__cell" type="button" aria-label="Square ${i + 1}"></button>`).join('');
    const cells = [...board.children];

    const paint = () => cells.forEach((c, i) => {
      c.textContent = b[i];
      c.classList.toggle('is-x', b[i] === 'X');
      c.classList.toggle('is-o', b[i] === 'O');
      c.disabled = !!b[i] || busy || over;
      c.setAttribute('aria-label', `Square ${i + 1}${b[i] ? ', ' + b[i] : ''}`);
    });
    const end = (msg, line) => {
      over = true; status.textContent = msg; again.hidden = false;
      if (line) line.forEach((i) => cells[i].classList.add('is-win'));
      paint();
    };
    const check = () => {
      const l = winLine(b);
      if (l) { end(b[l[0]] === 'X' ? 'You win! Nice.' : 'I win this time.', l); return true; }
      if (b.every(Boolean)) { end('It\'s a draw. Again?'); return true; }
      return false;
    };
    const reset = () => {
      b = Array(9).fill(''); busy = false; over = false;
      cells.forEach((c) => c.classList.remove('is-win'));
      status.textContent = 'Your move. You\'re X.'; again.hidden = true; paint();
    };
    cells.forEach((c, i) => c.addEventListener('click', () => {
      if (b[i] || busy || over) return;
      b[i] = 'X'; paint();
      if (check()) return;
      busy = true; status.textContent = 'Thinking...'; paint();
      setTimeout(() => {
        b[pick(b)] = 'O'; busy = false;
        if (!check()) { status.textContent = 'Your move. You\'re X.'; paint(); }
      }, 650);
    }));
    again.addEventListener('click', reset);
    reset();
  });
})();
