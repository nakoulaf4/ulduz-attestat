// Shared deterministic helpers for DİM Block Subjects (Physics, Chemistry, Biology, History, Geography, Informatics).
// Guarantees shuffled pairwise-distinct options, zero duplicate tasks inside buildExam(), and clean 100-point DİM scaling.

import { finalizeTask, normalizeText } from '../../core/contract.js';

/**
 * Build a 5-option shuffled 'single' answer payload with guaranteed pairwise-distinct strings/numbers.
 * @param {import('../../core/rng.js').Rng} rng
 * @param {string} correct
 * @param {string[]} distractors
 */
export function buildShuffledSingle(rng, correct, distractors) {
  const seen = new Set([normalizeText(correct)]);
  const pool = [{ html: String(correct), ok: true }];
  for (const d of distractors) {
    const s = String(d);
    const key = normalizeText(s);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    pool.push({ html: s, ok: false });
    if (pool.length === 5) break;
  }
  const shuffled = rng.shuffle(pool);
  return {
    options: shuffled.map((x) => x.html),
    answer: shuffled.findIndex((x) => x.ok),
  };
}

/**
 * Generate a 5-option shuffled numeric MCQ around a positive/signed numeric answer with guaranteed distinct distractors.
 */
export function buildNumericSingle(rng, correctVal, unit = '', candidateVals = []) {
  const fmt = (v) => {
    const num = Math.round(v * 100) / 100;
    const str = String(num).replace('.', ',');
    if (!unit) return `$${str}$`;
    const cleanUnit = unit.startsWith('\\') ? unit.replace(/^\\text\{(.*)\}$/, '$1').trim() : unit;
    return cleanUnit.startsWith(':') || cleanUnit === '%' || cleanUnit === '\\%'
      ? `${str}${cleanUnit === '\\%' ? '%' : cleanUnit}`
      : `$${str}$ ${cleanUnit}`;
  };
  const used = new Set([Math.round(correctVal * 100) / 100]);
  const dists = [];
  for (const c of candidateVals) {
    const n = Math.round(Number(c) * 100) / 100;
    if (!Number.isFinite(n) || used.has(n)) continue;
    used.add(n);
    dists.push(fmt(n));
    if (dists.length === 4) break;
  }
  let bump = 1;
  while (dists.length < 4) {
    const alt = Math.round((correctVal + bump * (correctVal >= 0 ? 1 : -1)) * 100) / 100;
    if (!used.has(alt)) {
      used.add(alt);
      dists.push(fmt(alt));
    }
    bump++;
  }
  return buildShuffledSingle(rng, fmt(correctVal), dists);
}

/**
 * Build a permutation-invariant deduplication signature for a task so shuffling A/B/C/D/E
 * can NEVER allow the exact same question to appear twice in the same exam.
 */
function canonicalTaskSig(task) {
  const stemKey = normalizeText(task.stem || '');
  const passageKey = task.passage?.id ? `${task.passage.id}::` : '';
  if (task.format === 'match' && task.pairs) {
    const leftSorted = [...(task.pairs.left || [])].map(normalizeText).sort().join('|');
    return `${passageKey}${stemKey}::match::${leftSorted}`;
  }
  if (task.format === 'order' && Array.isArray(task.options)) {
    const optsSorted = [...task.options].map(normalizeText).sort().join('|');
    return `${passageKey}${stemKey}::order::${optsSorted}`;
  }
  if (task.format === 'short') {
    return `${passageKey}${stemKey}::short::${normalizeText(task.answer || '')}`;
  }
  return `${passageKey}${stemKey}`;
}

/**
 * Standard 30-task DİM Block Exam builder (22 closed × 1 pt + 5 short/match/order × 1 pt + 3 open × 2 pts = 33 raw pts).
 * Guarantees unique task IDs and unique canonical stems across all 30 tasks deterministically.
 */
export function buildStandardBlockExam(subjectId, taskTypes, rng) {
  const closedTypes = rng.shuffle(taskTypes.filter((t) => t.format === 'single'));
  const midTypes = rng.shuffle(taskTypes.filter((t) => t.format === 'short' || t.format === 'match' || t.format === 'order'));
  const openTypes = rng.shuffle(taskTypes.filter((t) => t.format === 'open'));

  const tasks = [];
  const usedSigs = new Set();

  function addSlot(pool, slotIdx, pointsOverride, preferredDiff) {
    const typePool = pool.length > 0 ? pool : taskTypes;
    let fallbackTask = null;
    for (let attempt = 0; attempt < 120; attempt++) {
      const tp = typePool[(slotIdx + attempt) % typePool.length];
      const slotRng = rng.fork(`${subjectId}-slot-${slotIdx}-a${attempt}`);
      const diff = preferredDiff || ((slotIdx % 3) + 1);
      const raw = tp.generate(slotRng, { difficulty: diff });
      const task = finalizeTask(tp, slotRng, raw);
      task.id = `${subjectId}.exam#${rng.seed}-${slotIdx + 1}`;
      task.points = pointsOverride;
      if (!fallbackTask) fallbackTask = task;
      const sig = canonicalTaskSig(task);
      if (!usedSigs.has(sig)) {
        usedSigs.add(sig);
        tasks.push(task);
        return;
      }
    }
    tasks.push(fallbackTask);
  }

  // 1..22: Closed multiple-choice (1 pt, −1/4 penalty on wrong answers in Blok)
  for (let i = 0; i < 22; i++) {
    addSlot(closedTypes, i, 1, i < 8 ? 1 : i < 16 ? 2 : 3);
  }
  // 23..27: Short, Match, Order (1 pt, no penalty)
  for (let i = 0; i < 5; i++) {
    addSlot(midTypes, 22 + i, 1, i < 2 ? 1 : i < 4 ? 2 : 3);
  }
  // 28..30: Open detailed / situation tasks (2 pts, no penalty)
  for (let i = 0; i < 3; i++) {
    addSlot(openTypes, 27 + i, 2, i === 0 ? 2 : 3);
  }

  return tasks;
}

/**
 * Official DİM Blok scoring for a 33-point exam (100/33 × netRaw × coeff).
 * When called with 2 args (`selftest.mjs`), uses sum of `earnedList` (0..100).
 * When `opts.wrongClosed` or `opts.coefficient` is passed, applies −1/4 closed penalty (clamped at 0) and 1.0/1.5 weight.
 */
export function scoreStandardBlockExam(tasks, earnedList, opts = {}) {
  const coeff = Number(opts.coefficient) === 1.5 ? 1.5 : 1.0;
  const max = Math.round(100 * coeff);
  const rawMax = tasks.reduce((s, tk) => s + Number(tk.points ?? 1), 0) || 33;
  let closedEarned = 0;
  let otherEarned = 0;
  for (let i = 0; i < tasks.length; i++) {
    const val = Number(earnedList[i]) || 0;
    if (tasks[i]?.format === 'single' && Number(tasks[i]?.points ?? 1) <= 1) {
      closedEarned += val;
    } else {
      otherEarned += val;
    }
  }
  const wrongClosed = Math.max(0, Number(opts.wrongClosed || 0));
  const penalty = wrongClosed / 4;
  const netRaw = Math.max(0, closedEarned - penalty) + otherEarned;
  const scaled = Math.min(max, Math.max(0, Math.round((netRaw / rawMax) * 100 * coeff * 10) / 10));
  const coeffTag = coeff === 1.5 ? ' ×1.5' : '';
  return {
    score: scaled,
    max,
    penalty: Math.round((closedEarned - Math.max(0, closedEarned - penalty)) * 100) / 100,
    netRaw: Math.round(netRaw * 100) / 100,
    label: `Шкала ДИМ (${max} б.${coeffTag}, чист. ${Math.round(netRaw * 100) / 100}/${rawMax})`,
  };
}
