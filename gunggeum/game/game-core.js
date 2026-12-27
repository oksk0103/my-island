// 퍼즐 생성기: 레벨 번호가 같으면 항상 같은 퍼즐이 나온다. 정답은 정확히 하나.
(function (root) {
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function sizeFor(level) {
    if (level <= 4) return 5;
    if (level <= 10) return 6;
    if (level <= 18) return 7;
    if (level <= 27) return 8;
    return 9;
  }
  function difficultyFor(level) {
    const n = sizeFor(level);
    return n <= 6 ? '쉬움' : n === 7 ? '보통' : '어려움';
  }
  function shuffle(arr, rand) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  // 행마다 한 마리, 열 겹치지 않고, 위아래 줄끼리 붙지 않는 배치
  function randomSolution(N, rand) {
    const sol = new Array(N).fill(-1);
    const used = new Array(N).fill(false);
    function go(r) {
      if (r === N) return true;
      const cols = shuffle([...Array(N).keys()], rand);
      for (const c of cols) {
        if (used[c]) continue;
        if (r > 0 && Math.abs(sol[r - 1] - c) <= 1) continue;
        used[c] = true; sol[r] = c;
        if (go(r + 1)) return true;
        used[c] = false; sol[r] = -1;
      }
      return false;
    }
    go(0);
    return sol;
  }
  function growRegions(N, sol, rand) {
    const reg = new Array(N * N).fill(-1);
    const w = [];
    for (let r = 0; r < N; r++) { reg[r * N + sol[r]] = r; w.push(0.15 + Math.pow(rand(), 3) * 3); }
    let left = N * N - N;
    while (left > 0) {
      let total = 0; for (const x of w) total += x;
      let pick = rand() * total, k = 0;
      while (k < N - 1 && pick > w[k]) { pick -= w[k]; k++; }
      const cand = [];
      for (let i = 0; i < N * N; i++) {
        if (reg[i] !== -1) continue;
        const r = (i / N) | 0, c = i % N;
        if ((r > 0 && reg[i - N] === k) || (r < N - 1 && reg[i + N] === k) ||
            (c > 0 && reg[i - 1] === k) || (c < N - 1 && reg[i + 1] === k)) cand.push(i);
      }
      if (!cand.length) continue;
      reg[cand[Math.floor(rand() * cand.length)]] = k;
      left--;
    }
    return reg;
  }
  function countSolutions(N, reg, limit) {
    let count = 0;
    function go(r, cols, regs, prev) {
      if (r === N) { count++; return; }
      for (let c = 0; c < N; c++) {
        if (cols & (1 << c)) continue;
        if (prev >= 0 && Math.abs(prev - c) <= 1) continue;
        const g = reg[r * N + c];
        if (regs & (1 << g)) continue;
        go(r + 1, cols | (1 << c), regs | (1 << g), c);
        if (count >= limit) return;
      }
    }
    go(0, 0, 0, -1);
    return count;
  }
  function makeLevel(level) {
    const N = sizeFor(level);
    const rand = rng(level * 7919 + 104729);
    let sol, reg, tries = 0;
    do {
      sol = randomSolution(N, rand);
      reg = growRegions(N, sol, rand);
      tries++;
    } while (countSolutions(N, reg, 2) !== 1 && tries < 20000);
    // 색 순서를 섞어 같은 색이 늘 같은 줄에 오지 않게 한다
    const map = shuffle([...Array(N).keys()], rand);
    reg = reg.map((g) => map[g]);
    return { N, sol, reg, tries };
  }
  root.CatCore = { makeLevel, sizeFor, difficultyFor, countSolutions };
})(typeof window !== 'undefined' ? window : globalThis);
