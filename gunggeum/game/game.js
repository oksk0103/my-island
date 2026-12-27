(function () {
  const COLORS = ['#e8a23a', '#f1d46b', '#8fcf78', '#4fa8a3', '#74c6f2', '#8566b8', '#c56aa8', '#ffb3cd', '#db7373'];
  const EMPTY = 0, X = 1, CAT = 2, AUTO = 3, WRONG = 4;
  const MAX_LIVES = 3, LEVELS_SHOWN = 60;
  const ITEMS = { bulb: 3, mouse: 2, cat: 2 };
  const $ = (id) => document.getElementById(id);
  const pic = (id, cls) => '<img src="img/' + id + '.png" alt="" draggable="false"' + (cls ? ' class="' + cls + '"' : '') + '>';

  const MSG = $('msg').textContent;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let cleared = store.get('gk-cat-cleared', []);
  let autoX = store.get('gk-cat-autox', true);

  let st = null;      // 저장되는 상태: {level, cells, lives, hints, sec, over}
  let puzzle = null;  // {N, sol, reg}
  let cellEls = [];
  let timer = null;

  function persist() { store.set('gk-cat-state', st); }

  function start(saved) {
    const s = saved && saved.level ? saved : store.get('gk-cat-state', null);
    const level = s && s.level ? s.level : Math.min((cleared.length ? Math.max.apply(null, cleared) : 0) + 1, 9999);
    loadLevel(level, s);
  }

  function loadLevel(level, saved) {
    puzzle = CatCore.makeLevel(level);
    const n2 = puzzle.N * puzzle.N;
    if (saved && saved.level === level && Array.isArray(saved.cells) && saved.cells.length === n2) {
      st = { level, cells: saved.cells.slice(), lives: saved.lives, items: Object.assign({}, ITEMS, saved.items), sec: saved.sec || 0, over: saved.over || '' };
    } else {
      st = { level, cells: new Array(n2).fill(EMPTY), lives: MAX_LIVES, items: Object.assign({}, ITEMS), sec: 0, over: '' };
    }
    buildBoard();
    say('');
    renderAll();
    persist();
    $('sheetEnd').classList.remove('open');
    if (st.over) showEnd();
    tick(true);
  }

  function buildBoard() {
    const b = $('board');
    b.style.setProperty('--n', puzzle.N);
    b.innerHTML = '';
    cellEls = [];
    for (let i = 0; i < puzzle.N * puzzle.N; i++) {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'cell';
      el.dataset.i = i;
      el.style.setProperty('--c', COLORS[puzzle.reg[i]]);
      b.appendChild(el);
      cellEls.push(el);
    }
    $('heads').innerHTML = COLORS.slice(0, puzzle.N).map((c, k) => '<svg data-k="' + k + '" style="color:' + c + '"><use href="#cat"/></svg>').join('');
  }

  function renderCell(i) {
    const el = cellEls[i], v = st.cells[i];
    el.className = 'cell' + (v === CAT ? ' cat' : v === X ? ' x' : v === AUTO ? ' x auto' : v === WRONG ? ' x wrong' : '');
    el.innerHTML = v === CAT ? pic('cat') : '';
    const r = Math.floor(i / puzzle.N) + 1, c = i % puzzle.N + 1;
    el.setAttribute('aria-label', r + '행 ' + c + '열, ' + (v === CAT ? '고양이' : v === EMPTY ? '빈칸' : 'X'));
  }
  function renderAll() {
    for (let i = 0; i < cellEls.length; i++) renderCell(i);
    renderStatus();
  }
  function renderStatus() {
    $('sLevel').textContent = st.level;
    $('sDiff').textContent = CatCore.difficultyFor(st.level);
    let h = '';
    for (let k = 0; k < MAX_LIVES; k++) h += pic('fish', k < st.lives ? '' : 'gone');
    $('sLives').innerHTML = h;
    [['Bulb', 'bulb'], ['Mouse', 'mouse'], ['Cat', 'cat']].forEach(([id, k]) => {
      $('n' + id).textContent = st.items[k];
      $('btn' + id).disabled = st.items[k] <= 0 || !!st.over;
    });
    const done = new Set();
    st.cells.forEach((v, i) => { if (v === CAT) done.add(puzzle.reg[i]); });
    $('heads').querySelectorAll('svg').forEach((s) => s.classList.toggle('done', done.has(+s.dataset.k)));
    renderTime();
  }
  function renderTime() {
    $('sTime').textContent = Math.floor(st.sec / 60) + ':' + String(st.sec % 60).padStart(2, '0');
  }
  function tick(reset) {
    if (reset && timer) { clearInterval(timer); timer = null; }
    if (timer || st.over) return;
    timer = setInterval(() => {
      if (st.over) { clearInterval(timer); timer = null; return; }
      if (document.hidden) return;
      st.sec++; renderTime();
      if (st.sec % 5 === 0) persist();
    }, 1000);
  }

  function placeCat(i) {
    const N = puzzle.N, r0 = Math.floor(i / N), c0 = i % N, g = puzzle.reg[i];
    st.cells[i] = CAT; renderCell(i);
    if (autoX) {
      for (let j = 0; j < N * N; j++) {
        if (st.cells[j] !== EMPTY && st.cells[j] !== X) continue;
        const r = Math.floor(j / N), c = j % N;
        if (r === r0 || c === c0 || puzzle.reg[j] === g || (Math.abs(r - r0) <= 1 && Math.abs(c - c0) <= 1)) {
          st.cells[j] = AUTO; renderCell(j);
        }
      }
    }
    const cats = st.cells.filter((v) => v === CAT).length;
    if (cats === N) { st.over = 'win'; onWin(); }
  }
  function tryCat(i) {
    const N = puzzle.N;
    if (puzzle.sol[Math.floor(i / N)] === i % N) { placeCat(i); }
    else {
      st.cells[i] = WRONG; renderCell(i);
      cellEls[i].classList.add('shake');
      st.lives--;
      if (st.lives <= 0) { st.over = 'lose'; showEnd(); }
    }
    renderStatus(); persist();
  }
  function onWin() {
    if (!cleared.includes(st.level)) { cleared.push(st.level); store.set('gk-cat-cleared', cleared); }
    setTimeout(showEnd, 450);
  }
  function showEnd() {
    const win = st.over === 'win';
    $('endTitle').textContent = win ? '레벨 ' + st.level + ' 성공' : '물고기를 다 썼어';
    let h = '';
    for (let k = 0; k < MAX_LIVES; k++) h += pic('fish', k < st.lives ? '' : 'gone');
    $('endStars').innerHTML = h;
    $('endText').textContent = win
      ? '걸린 시간 ' + $('sTime').textContent
      : '틀린 칸에 고양이를 세 번 놓았어. 같은 판을 처음부터 다시 풀 수 있어.';
    $('btnEndMain').textContent = win ? '다음 레벨' : '다시 도전';
    $('btnEndSub').textContent = win ? '이 레벨 다시 풀기' : '레벨 고르기';
    $('sheetEnd').classList.add('open');
    renderStatus();
  }

  // 판 입력: 누르면 바로 반응하고, 빈칸에서 시작해 문지르면 X가 이어진다
  let painting = false;
  const board = $('board');
  function cellAt(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    return el && el.classList && el.classList.contains('cell') ? +el.dataset.i : -1;
  }
  function press(i) {
    if (st.over || i < 0) return;
    say('');
    const v = st.cells[i];
    if (v === EMPTY) { st.cells[i] = X; renderCell(i); painting = true; persist(); }
    else if (v === X) { tryCat(i); }
  }
  board.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    e.preventDefault();
    press(cellAt(e));
  });
  board.addEventListener('pointermove', (e) => {
    if (!painting || st.over) return;
    const i = cellAt(e);
    if (i >= 0 && st.cells[i] === EMPTY) { st.cells[i] = X; renderCell(i); }
  });
  const stopPaint = () => { if (painting) { painting = false; persist(); } };
  addEventListener('pointerup', stopPaint);
  addEventListener('pointercancel', stopPaint);
  board.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('cell')) {
      e.preventDefault(); press(+e.target.dataset.i); painting = false;
    }
  });

  function say(text, glow) {
    cellEls.forEach((el) => el.classList.remove('glow'));
    $('msg').textContent = text || MSG;
    (glow || []).forEach((i) => cellEls[i].classList.add('glow'));
  }
  // 이미 놓인 고양이 때문에 더는 놓을 수 없는 칸
  function blockedCells() {
    const N = puzzle.N, cats = [], out = new Array(N * N).fill(false);
    st.cells.forEach((v, i) => { if (v === CAT) cats.push(i); });
    for (let j = 0; j < N * N; j++) {
      if (st.cells[j] === WRONG || st.cells[j] === AUTO) { out[j] = true; continue; }
      const r = Math.floor(j / N), c = j % N;
      out[j] = cats.some((i) => {
        const r0 = Math.floor(i / N), c0 = i % N;
        return r === r0 || c === c0 || puzzle.reg[j] === puzzle.reg[i] || (Math.abs(r - r0) <= 1 && Math.abs(c - c0) <= 1);
      });
    }
    return out;
  }
  // 전구: 놓을 칸이 가장 적게 남은 줄이나 구역을 짚어 준다
  $('btnBulb').addEventListener('click', () => {
    if (st.over || st.items.bulb <= 0) return;
    const N = puzzle.N, blocked = blockedCells(), units = [];
    for (let k = 0; k < N; k++) {
      const row = [], col = [], reg = [];
      for (let j = 0; j < N * N; j++) {
        if (Math.floor(j / N) === k) row.push(j);
        if (j % N === k) col.push(j);
        if (puzzle.reg[j] === k) reg.push(j);
      }
      units.push([(k + 1) + '번째 가로줄', row], [(k + 1) + '번째 세로줄', col], ['이 색 구역', reg]);
    }
    let best = null;
    units.forEach(([name, cells]) => {
      if (cells.some((j) => st.cells[j] === CAT)) return;
      const open = cells.filter((j) => !blocked[j]);
      if (open.length && (!best || open.length < best.open.length)) best = { name, open };
    });
    if (!best) return;
    st.items.bulb--;
    say(best.open.length === 1
      ? best.name + '에서 고양이를 놓을 수 있는 칸은 빛나는 한 칸뿐이야.'
      : best.name + '에 놓을 수 있는 칸이 ' + best.open.length + '개 남았어. 여기부터 좁혀 봐.', best.open);
    renderStatus(); persist();
  });
  // 쥐: 고양이가 올 수 없는 빈칸 몇 개에 X를 찍어 준다
  $('btnMouse').addEventListener('click', () => {
    if (st.over || st.items.mouse <= 0) return;
    const N = puzzle.N, pool = [];
    st.cells.forEach((v, j) => { if (v === EMPTY && puzzle.sol[Math.floor(j / N)] !== j % N) pool.push(j); });
    if (!pool.length) { say('X를 찍어 줄 빈칸이 없어.'); return; }
    const picked = [];
    for (let k = 0; k < 4 && pool.length; k++) picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    picked.forEach((j) => { st.cells[j] = AUTO; renderCell(j); });
    st.items.mouse--;
    say('쥐가 고양이가 못 오는 칸 ' + picked.length + '개에 X를 찍었어.', picked);
    renderStatus(); persist();
  });
  // 고양이: 정답 자리 하나에 바로 놓아 준다
  $('btnCat').addEventListener('click', () => {
    if (st.over || st.items.cat <= 0) return;
    const N = puzzle.N, open = [];
    for (let r = 0; r < N; r++) { const i = r * N + puzzle.sol[r]; if (st.cells[i] !== CAT) open.push(i); }
    if (!open.length) return;
    const i = open[Math.floor(Math.random() * open.length)];
    st.items.cat--;
    say('고양이 자리 하나를 알려 줬어.');
    placeCat(i);
    renderStatus(); persist();
  });
  $('btnClearX').addEventListener('click', () => {
    if (st.over) return;
    st.cells.forEach((v, i) => { if (v === X) { st.cells[i] = EMPTY; renderCell(i); } });
    persist();
  });
  $('btnRestart').addEventListener('click', () => loadLevel(st.level, null));
  $('btnEndMain').addEventListener('click', () => loadLevel(st.over === 'win' ? st.level + 1 : st.level, null));
  $('btnEndSub').addEventListener('click', () => {
    if (st.over === 'win') loadLevel(st.level, null);
    else { $('sheetEnd').classList.remove('open'); openLevels(); }
  });

  function openLevels() {
    const groups = [['쉬움 · 5칸', 1, 4], ['쉬움 · 6칸', 5, 10], ['보통 · 7칸', 11, 18], ['어려움 · 8칸', 19, 27], ['어려움 · 9칸', 28, Math.max(LEVELS_SHOWN, st.level + 6)]];
    let h = '';
    groups.forEach(([name, a, b]) => {
      h += '<p class="group">' + name + '</p><div class="lvgrid">';
      for (let l = a; l <= b; l++) {
        h += '<button type="button" class="lv' + (cleared.includes(l) ? ' cleared' : '') + (l === st.level ? ' now' : '') + '" data-l="' + l + '">' + l + '</button>';
      }
      h += '</div>';
    });
    $('lvBody').innerHTML = h;
    $('optAuto').checked = autoX;
    $('sheetLevels').classList.add('open');
  }
  $('btnLevels').addEventListener('click', openLevels);
  $('btnCloseLevels').addEventListener('click', () => {
    $('sheetLevels').classList.remove('open');
    if (st.over === 'lose') showEnd();
  });
  $('lvBody').addEventListener('click', (e) => {
    const b = e.target.closest('.lv');
    if (!b) return;
    $('sheetLevels').classList.remove('open');
    const l = +b.dataset.l;
    loadLevel(l, l === st.level && !st.over ? st : null);
  });
  $('optAuto').addEventListener('change', (e) => { autoX = e.target.checked; store.set('gk-cat-autox', autoX); });

  start(null);

  // ---------- 루아 앱(부모 창)과 주고받기: 닫기 · 만짐 · 남은 시간 ----------
  const inApp = window.parent !== window;
  const tell = (m) => { try { if (inApp) parent.postMessage(m, '*'); } catch (e) {} };
  const closeMe = () => { persist(); if (inApp) tell({ gk: 'game-close' }); };
  ['pointerdown', 'keydown'].forEach((ev) => addEventListener(ev, () => tell({ gk: 'game-touch' }), true));
  $('btnHome').addEventListener('click', closeMe);
  $('btnUpHome').addEventListener('click', closeMe);
  addEventListener('keydown', (e) => { if (['Escape', 'Home', 'F3'].includes(e.key)) { e.preventDefault(); closeMe(); } });
  const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  addEventListener('message', (e) => {
    if (e.source !== parent || !e.data) return;
    if (e.data.gk === 'game-left' && typeof e.data.s === 'number') { $('left').hidden = false; $('leftN').textContent = fmt(Math.max(0, Math.round(e.data.s))); }
    else if (e.data.gk === 'game-timeup') { $('leftN').textContent = '0:00'; persist(); $('sheetEnd').classList.remove('open'); $('sheetLevels').classList.remove('open'); $('sheetUp').classList.add('open'); }
  });
  tell({ gk: 'game-ok' });
})();
