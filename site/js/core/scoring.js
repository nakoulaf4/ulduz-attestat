// Official DİM (ГЭЦ Азербайджана / Dövlət İmtahan Mərkəzi) 2025–2026 exam configuration & scoring.
// Covers BOTH:
//   - Stage I (Buraxılış / Attestat, 11th grade): 3 subjects × 100 = 300 bal max, ZERO negative marking.
//   - Stage II (Blok / Qəbul, Groups I–IV): 3 subjects × 30 tasks (22 closed + 5 coded + 3 written×2 = 33 raw),
//     −1/4 penalty on WRONG closed questions ONLY (clamped at 0 within closed section; never deducts from open/coded),
//     coefficients 1.5 / 1.5 / 1.0 → 150 + 150 + 100 = 400 bal max. Combined admission total = 700 bal.
//   - Official Azerbaijan MoE / DİM 5-point conversion on 100-point scale:
//     0–30.0 → «2», 30.01–60.0 → «3», 60.01–80.0 → «4», 80.01–100.0 → «5».

import { checkAnswer } from './contract.js';

export const BLOCK_SUBJECT_IDS = new Set([
  'physics',
  'chemistry',
  'biology',
  'history',
  'geography',
  'informatics',
]);

/**
 * Official DİM Stage II (Blok / Qəbul) groups & subgroups with subject weight coefficients.
 * Each group totals 150 + 150 + 100 = 400 bal across 90 tasks (180 minutes).
 */
export const BLOK_GROUPS = {
  'group-1-rk': {
    id: 'group-1-rk',
    label: 'I qrup (RK)',
    mins: 180,
    maxScore: 400,
    subjects: [
      { id: 'math', coeff: 1.5 },
      { id: 'physics', coeff: 1.5 },
      { id: 'chemistry', coeff: 1.0 },
    ],
  },
  'group-1-ri': {
    id: 'group-1-ri',
    label: 'I qrup (Rİ)',
    mins: 180,
    maxScore: 400,
    subjects: [
      { id: 'math', coeff: 1.5 },
      { id: 'physics', coeff: 1.5 },
      { id: 'informatics', coeff: 1.0 },
    ],
  },
  'group-2': {
    id: 'group-2',
    label: 'II qrup',
    mins: 180,
    maxScore: 400,
    subjects: [
      { id: 'math', coeff: 1.5 },
      { id: 'geography', coeff: 1.5 },
      { id: 'history', coeff: 1.0 },
    ],
  },
  'group-3-tc': {
    id: 'group-3-tc',
    label: 'III qrup (TC · RU)',
    mins: 180,
    maxScore: 400,
    subjects: [
      { id: 'ru', coeff: 1.5 },
      { id: 'history', coeff: 1.5 },
      { id: 'geography', coeff: 1.0 },
    ],
  },
  'group-3-tc-az': {
    id: 'group-3-tc-az',
    label: 'III qrup (TC · AZ)',
    mins: 180,
    maxScore: 400,
    subjects: [
      { id: 'az', coeff: 1.5 },
      { id: 'history', coeff: 1.5 },
      { id: 'geography', coeff: 1.0 },
    ],
  },
  'group-4': {
    id: 'group-4',
    label: 'IV qrup',
    mins: 180,
    maxScore: 400,
    subjects: [
      { id: 'biology', coeff: 1.5 },
      { id: 'chemistry', coeff: 1.5 },
      { id: 'physics', coeff: 1.0 },
    ],
  },
};

/** Resolve legacy/alias sector keys (`group-1` -> `group-1-ri`, `group-3` -> `group-3-tc`). */
export function resolveBlokGroup(sectorKey) {
  if (!sectorKey) return null;
  if (sectorKey === 'group-1') return BLOK_GROUPS['group-1-ri'];
  if (sectorKey === 'group-3') return BLOK_GROUPS['group-3-tc'];
  return BLOK_GROUPS[sectorKey] || null;
}

export const DEFAULT_EXAM_CONFIG = {
  math: {
    durationMin: 60,
    expectedTasks: 25,
    scaledMax: 100,
    rawMax: 32,
    passThreshold: 30,
    defaultMode: 'buraxilis',
    defaultCoeff: 1.0,
    description: '25 заданий: 13 закрытых (1 балл), 5 открытых с кратким ответом (1 балл), 7 развёрнутых заданий (2 балла). Макс. первичный балл — 32, перевод в 100-балльную шкалу ДИМ: round((25/8) × W, 1). Штрафа за ошибки нет.',
    sections: [
      { title: 'Закрытые тестовые задания (№61–73)', from: 0, to: 12 },
      { title: 'Краткий числовой ответ (№74–78)', from: 13, to: 17 },
      { title: 'Развёрнутые задания (№79–85)', from: 18, to: 24 },
    ],
  },
  ru: {
    durationMin: 60,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 40,
    passThreshold: 30,
    defaultMode: 'buraxilis',
    defaultCoeff: 1.0,
    description: '30 заданий (язык обучения): 10 по нормам языка (1 балл) + 2 текста по 10 заданий (5 закрытых × 1 б. + 5 развёрнутых × 2 б.). Макс. первичный балл — 40, шкала ДИМ × 2.5 = 100. Штрафа за ошибки нет.',
    sections: [
      { title: 'Языковые нормы и грамматика (№31–40)', from: 0, to: 9 },
      { title: 'Текст I — чтение и анализ (№41–50)', from: 10, to: 19 },
      { title: 'Текст II — чтение и анализ (№51–60)', from: 20, to: 29 },
    ],
  },
  en: {
    durationMin: 60,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 37,
    passThreshold: 30,
    defaultMode: 'buraxilis',
    defaultCoeff: 1.0,
    description: '30 заданий: аудирование/текст I (№1–6: 3 закр. + 3 письм.), лексика и грамматика (№7–22: 16 закр.), чтение II (№23–30: 4 закр. + 4 письм.). Макс. первичный балл — 37, шкала ДИМ × 100/37 = 100. Штрафа за ошибки нет.',
    sections: [
      { title: 'Текст I / Аудирование (№1–6)', from: 0, to: 5 },
      { title: 'Лексика и грамматика (№7–22)', from: 6, to: 21 },
      { title: 'Текст II — чтение (№23–30)', from: 22, to: 29 },
    ],
  },
  az: {
    durationMin: 60,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 40,
    passThreshold: 30,
    defaultMode: 'buraxilis',
    defaultCoeff: 1.0,
    description: '30 заданий (Azərbaycan dili — tədris dili): 10 по грамматике (1 балл) + 2 текста по 10 заданий (5 закрытых × 1 б. + 5 развёрнутых × 2 б.). Макс. первичный балл — 40, шкала ДИМ × 2.5 = 100. Штрафа за ошибки нет.',
    sections: [
      { title: 'Лексика и грамматика (№31–40)', from: 0, to: 9 },
      { title: 'Текст I — чтение и анализ (№41–50)', from: 10, to: 19 },
      { title: 'Текст II — чтение и анализ (№51–60)', from: 20, to: 29 },
    ],
  },
  physics: {
    durationMin: 90,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 33,
    passThreshold: 30,
    defaultMode: 'blok',
    defaultCoeff: 1.0,
    description: '30 заданий (Блок ДИМ · Группы I и IV): 22 закрытых (1 б., 4 ошибки = −1 балл), 5 кратких и на соответствие (1 б., без штрафа), 3 развёрнутые задачи (2 б., без штрафа). Макс. 33 перв. б. → 100 (×1.0) или 150 (×1.5).',
    sections: [
      { title: 'Закрытые задания (№1–22)', from: 0, to: 21 },
      { title: 'Краткий ответ и соответствие (№23–27)', from: 22, to: 26 },
      { title: 'Развёрнутые задачи (№28–30)', from: 27, to: 29 },
    ],
  },
  chemistry: {
    durationMin: 90,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 33,
    passThreshold: 30,
    defaultMode: 'blok',
    defaultCoeff: 1.0,
    description: '30 заданий (Блок ДИМ · Группы I RK и IV): 22 закрытых (1 б., 4 ошибки = −1 балл), 5 кратких и на соответствие (1 б.), 3 развёрнутые задачи (2 б.). Макс. 33 перв. б. → 100 (×1.0) или 150 (×1.5).',
    sections: [
      { title: 'Закрытые задания (№1–22)', from: 0, to: 21 },
      { title: 'Краткий ответ и соответствие (№23–27)', from: 22, to: 26 },
      { title: 'Развёрнутые задачи (№28–30)', from: 27, to: 29 },
    ],
  },
  biology: {
    durationMin: 90,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 33,
    passThreshold: 30,
    defaultMode: 'blok',
    defaultCoeff: 1.0,
    description: '30 заданий (Блок ДИМ · Группа IV): 22 закрытых (1 б., 4 ошибки = −1 балл), 5 на генетику, ДНК, порядок и соответствие (1 б.), 3 развёрнутые задачи (2 б.). Макс. 33 перв. б. → 100 (×1.0) или 150 (×1.5).',
    sections: [
      { title: 'Закрытые задания (№1–22)', from: 0, to: 21 },
      { title: 'Генетика, ДНК, порядок и соответствие (№23–27)', from: 22, to: 26 },
      { title: 'Развёрнутые ситуационные задачи (№28–30)', from: 27, to: 29 },
    ],
  },
  history: {
    durationMin: 90,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 33,
    passThreshold: 30,
    defaultMode: 'blok',
    defaultCoeff: 1.0,
    description: '30 заданий (Блок ДИМ · Группы II и III): 22 закрытых (1 б., 4 ошибки = −1 балл), 5 на хронологию, даты и соответствие (1 б.), 3 развёрнутых анализа источника (2 б.). Макс. 33 перв. б. → 100 (×1.0) или 150 (×1.5).',
    sections: [
      { title: 'История Азербайджана и мира (№1–22)', from: 0, to: 21 },
      { title: 'Хронология, даты и соответствие (№23–27)', from: 22, to: 26 },
      { title: 'Развёрнутый анализ источника (№28–30)', from: 27, to: 29 },
    ],
  },
  geography: {
    durationMin: 90,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 33,
    passThreshold: 30,
    defaultMode: 'blok',
    defaultCoeff: 1.0,
    description: '30 заданий (Блок ДИМ · Группы II и III TC): 22 закрытых (1 б., 4 ошибки = −1 балл), 5 расчётных задач и на соответствие (1 б.), 3 развёрнутые задачи (2 б.). Макс. 33 перв. б. → 100 (×1.0) или 150 (×1.5).',
    sections: [
      { title: 'Физическая и экономическая география (№1–22)', from: 0, to: 21 },
      { title: 'Масштаб, расчёты и соответствие (№23–27)', from: 22, to: 26 },
      { title: 'Развёрнутые задачи (№28–30)', from: 27, to: 29 },
    ],
  },
  informatics: {
    durationMin: 90,
    expectedTasks: 30,
    scaledMax: 100,
    rawMax: 33,
    passThreshold: 30,
    defaultMode: 'blok',
    defaultCoeff: 1.0,
    description: '30 заданий (Блок ДИМ · Группа I Rİ): 22 закрытых (1 б., 4 ошибки = −1 балл), 5 на системы счисления, Python, логику и сети (1 б.), 3 развёрнутых алгоритмических задания (2 б.). Макс. 33 перв. б. → 100 (×1.0) или 150 (×1.5).',
    sections: [
      { title: 'Теория, логика и сети (№1–22)', from: 0, to: 21 },
      { title: 'Системы счисления, Python и соответствие (№23–27)', from: 22, to: 26 },
      { title: 'Развёрнутые алгоритмические задачи (№28–30)', from: 27, to: 29 },
    ],
  },
};

export const BLOCK_SECTIONS_GENERIC = [
  { title: 'Закрытые задания (№1–22)', from: 0, to: 21 },
  { title: 'Краткий ответ и соответствие (№23–27)', from: 22, to: 26 },
  { title: 'Развёрнутые задания (№28–30)', from: 27, to: 29 },
];

export function isBlockSubject(subjectId) {
  return BLOCK_SUBJECT_IDS.has(subjectId);
}

/** Get exam metadata for a subject module, falling back to DEFAULT_EXAM_CONFIG. */
export function getExamConfig(subject) {
  const base = DEFAULT_EXAM_CONFIG[subject?.id] ?? {
    durationMin: 60,
    expectedTasks: 25,
    scaledMax: 100,
    rawMax: 32,
    passThreshold: 30,
    defaultMode: 'buraxilis',
    defaultCoeff: 1.0,
    description: 'Экзаменационный вариант ДИМ по 100-балльной шкале.',
    sections: [],
  };
  return {
    ...base,
    ...(subject?.exam ?? {}),
  };
}

/**
 * Official Azerbaijan MoE / DİM 5-point grade conversion on the 100-point scale:
 * - > 80.0 (80.01–100) → «5» (Отлично / Əla)
 * - > 60.0 (60.01–80)  → «4» (Хорошо / Yaxşı)
 * - > 30.0 (30.01–60)  → «3» (Удовлетворительно / Kafi)
 * - >= 10.0 (10–30)    → «2» (порог 10 б. пройден, ниже «3»)
 * - < 10.0             → «2» (Неудовлетворительно / Qeyri-kafi)
 */
export function getScoreGrade(scaledScore, passThreshold = 30, scaledMax = 100) {
  const score100 = scaledMax > 0 && scaledMax !== 100
    ? (Number(scaledScore || 0) / scaledMax) * 100
    : Number(scaledScore || 0);
  const thr = Number(passThreshold || 30);

  if (score100 > 80) {
    return {
      code: 'excellent',
      mark: 5,
      label: 'Отлично («5»)',
      badge: 'Высокий уровень',
      labelKey: 'gradeExcellentLabel',
      badgeKey: 'gradeExcellentBadge',
      color: 'correct',
    };
  }
  if (score100 > 60) {
    return {
      code: 'good',
      mark: 4,
      label: 'Хорошо («4»)',
      badge: 'Уверенный результат',
      labelKey: 'gradeGoodLabel',
      badgeKey: 'gradeGoodBadge',
      color: 'primary',
    };
  }
  if (score100 > thr) {
    return {
      code: 'satisfactory',
      mark: 3,
      label: 'Удовлетворительно («3»)',
      badge: 'Базовая подготовка',
      labelKey: 'gradeSatisfactoryLabel',
      badgeKey: 'gradeSatisfactoryBadge',
      color: 'partial',
    };
  }
  if (score100 >= 10) {
    return {
      code: 'college-min',
      mark: 2,
      label: 'Ниже порога «3» (10–30 б.)',
      badge: 'Нужно усилить подготовку',
      labelKey: 'gradeCollegeLabel',
      badgeKey: 'gradeCollegeBadge',
      color: 'partial',
    };
  }
  return {
    code: 'below',
    mark: 2,
    label: 'Ниже минимума (< 10 б.)',
    badge: 'Требуется подготовка',
    labelKey: 'gradeBelowLabel',
    badgeKey: 'gradeBelowBadge',
    color: 'wrong',
  };
}

/**
 * Compute official scaled points per 1 raw point and per 1 written (2-pt) task for UI hints.
 */
export function getUnitDimWeights(subjectId, { mode = 'auto', coefficient = 1 } = {}) {
  const effectiveMode = mode === 'auto' ? (isBlockSubject(subjectId) ? 'blok' : 'buraxilis') : mode;
  const coeff = Number(coefficient) === 1.5 ? 1.5 : 1.0;
  const rawMax = effectiveMode === 'blok'
    ? 33
    : (DEFAULT_EXAM_CONFIG[subjectId]?.rawMax || 32);
  const perRaw = (100 / rawMax) * coeff;
  return {
    mode: effectiveMode,
    coefficient: coeff,
    rawMax,
    scaledMax: Math.round(100 * coeff),
    perRaw: Math.round(perRaw * 100) / 100,
    perWritten: Math.round(perRaw * 2 * 100) / 100,
    penaltyPerWrongClosed: effectiveMode === 'blok' ? Math.round((perRaw / 4) * 100) / 100 : 0,
  };
}

function round1(n) {
  const r = Math.round(n * 10) / 10;
  return Object.is(r, -0) ? 0 : r;
}

function round2(n) {
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? 0 : r;
}

/**
 * Format exact official DİM formula text for display on Exam Results.
 */
export function formatDimFormula({ subjectId, mode, rawMax, coefficient, breakdown }) {
  const coeffStr = coefficient === 1.5 ? ' × 1.5' : '';
  const { closed, coded, written } = breakdown;
  if (mode === 'blok') {
    const netClosed = round2(closed.net);
    const codedE = round2(coded.earned);
    const writE = round2(written.earned);
    const ratio = rawMax === 33 ? '100/33' : `100/${rawMax}`;
    return `(max(0, ${closed.correct} − ${closed.wrong}/4) + ${codedE} + ${writE}) × ${ratio}${coeffStr} = ${round2(netClosed + codedE + writE)} × ${ratio}${coeffStr}`;
  }
  const totalNet = round2(closed.earned + coded.earned + written.earned);
  if (subjectId === 'math' && rawMax === 32) {
    return `${totalNet} × (25/8) = ${round1(totalNet * (25 / 8))}`;
  }
  if ((subjectId === 'ru' || subjectId === 'az') && rawMax === 40) {
    return `${totalNet} × 2.5 = ${round1(totalNet * 2.5)}`;
  }
  if (subjectId === 'en' && rawMax === 37) {
    return `${totalNet} × (100/37) = ${round1(totalNet * (100 / 37))}`;
  }
  return `${totalNet} × (100/${rawMax})${coeffStr}`;
}

/**
 * Evaluate a full exam attempt with exact official DİM 2025–2026 rules.
 * - Buraxılış mode: zero negative marking.
 * - Blok mode: −1/4 deduction on WRONG closed ('single') answers ONLY, clamped at 0 within closed section
 *   (matches official DİM rule: closed errors NEVER subtract from coded/open/situation tasks).
 * - Coefficient: 1.0 (max 100) or 1.5 (max 150) for Blok primary subjects.
 *
 * @param {import('./contract.js').Task[]} tasks
 * @param {Record<string, any>} responses   map of task.id -> user response
 * @param {import('./contract.js').SubjectModule} [subject]
 * @param {{ mode?: 'auto'|'buraxilis'|'blok', coefficient?: 1|1.5 }} [options]
 */
export function evaluateExam(tasks, responses, subject, options = {}) {
  const subjectId = subject?.id || tasks?.[0]?.subject || '';
  const requestedMode = options.mode || 'auto';
  const examMode = requestedMode === 'auto'
    ? (isBlockSubject(subjectId) ? 'blok' : 'buraxilis')
    : requestedMode;
  const coefficient = Number(options.coefficient) === 1.5 ? 1.5 : 1.0;

  const itemResults = [];
  const earnedList = [];
  let rawEarnedExact = 0;
  let rawMaxExact = 0;
  let correctCount = 0;
  let partialCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let pendingCount = 0;
  let ungradedOpenCount = 0;

  const breakdown = {
    closed: { total: 0, correct: 0, wrong: 0, unanswered: 0, earned: 0, max: 0, penalty: 0, net: 0 },
    coded: { total: 0, correct: 0, partial: 0, wrong: 0, unanswered: 0, earned: 0, max: 0 },
    written: { total: 0, correct: 0, partial: 0, wrong: 0, pending: 0, unanswered: 0, earned: 0, max: 0 },
  };

  const byTopic = new Map();

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const resp = responses[task.id];
    const isOpen = task.format === 'open';
    const hasOpenSelf = isOpen && typeof resp?.self === 'number' && !Number.isNaN(resp.self);
    const hasOpenDraft = isOpen && typeof resp?.text === 'string' && resp.text.trim().length > 0;
    const isPendingSelfGrade = isOpen && hasOpenDraft && !hasOpenSelf;

    if (isOpen && !hasOpenSelf) ungradedOpenCount++;

    const isMatchEmpty = task.format === 'match' && Array.isArray(resp) && resp.every((v) => !Number.isInteger(v) || v < 0);
    const isUnanswered = !isPendingSelfGrade && (
      resp === undefined ||
      resp === null ||
      resp === '' ||
      (Array.isArray(resp) && resp.length === 0) ||
      isMatchEmpty ||
      (isOpen && !hasOpenSelf)
    );

    const res = isPendingSelfGrade
      ? { correct: false, earned: 0, max: Number(task.points ?? 1) }
      : checkAnswer(task, resp);

    rawEarnedExact += res.earned;
    rawMaxExact += res.max;
    earnedList.push(res.earned);

    let status = 'wrong';
    if (isPendingSelfGrade) {
      status = 'pending';
      pendingCount++;
    } else if (isUnanswered) {
      status = 'unanswered';
      unansweredCount++;
    } else if (res.correct) {
      status = 'correct';
      correctCount++;
    } else if (res.earned > 0) {
      status = 'partial';
      partialCount++;
    } else {
      status = 'wrong';
      wrongCount++;
    }

    // Bucket into official DİM categories (closed / coded / written ×2)
    if (task.format === 'single' && Number(task.points ?? 1) <= 1 && !task.noPenalty) {
      breakdown.closed.total++;
      breakdown.closed.max += res.max;
      breakdown.closed.earned += res.earned;
      if (status === 'correct') breakdown.closed.correct++;
      else if (status === 'unanswered') breakdown.closed.unanswered++;
      else breakdown.closed.wrong++;
    } else if (isOpen || Number(task.points ?? 1) >= 2) {
      breakdown.written.total++;
      breakdown.written.max += res.max;
      breakdown.written.earned += res.earned;
      if (status === 'correct') breakdown.written.correct++;
      else if (status === 'partial') breakdown.written.partial++;
      else if (status === 'pending') breakdown.written.pending++;
      else if (status === 'unanswered') breakdown.written.unanswered++;
      else breakdown.written.wrong++;
    } else {
      breakdown.coded.total++;
      breakdown.coded.max += res.max;
      breakdown.coded.earned += res.earned;
      if (status === 'correct') breakdown.coded.correct++;
      else if (status === 'partial') breakdown.coded.partial++;
      else if (status === 'unanswered') breakdown.coded.unanswered++;
      else breakdown.coded.wrong++;
    }

    itemResults.push({
      index: i,
      task,
      response: resp,
      status,
      correct: res.correct,
      earned: round2(res.earned),
      max: round2(res.max),
    });

    const topicKey = task.topic || 'Общий раздел';
    if (!byTopic.has(topicKey)) {
      byTopic.set(topicKey, {
        topic: topicKey,
        subject: task.subject,
        typeId: task.typeId,
        total: 0,
        correct: 0,
        earned: 0,
        max: 0,
      });
    }
    const tStat = byTopic.get(topicKey);
    tStat.total += 1;
    if (res.correct) tStat.correct += 1;
    tStat.earned = round2(tStat.earned + res.earned);
    tStat.max = round2(tStat.max + res.max);
  }

  // Official DİM Blok −1/4 penalty on wrong closed answers ONLY (clamped at 0 within closed section)
  const rawPenaltyExact = examMode === 'blok' ? breakdown.closed.wrong / 4 : 0;
  const closedNetExact = Math.max(0, breakdown.closed.earned - rawPenaltyExact);
  const appliedPenaltyExact = breakdown.closed.earned - closedNetExact;
  const netRawExact = closedNetExact + breakdown.coded.earned + breakdown.written.earned;

  breakdown.closed.penalty = round2(appliedPenaltyExact);
  breakdown.closed.rawPenalty = round2(rawPenaltyExact);
  breakdown.closed.net = round2(closedNetExact);
  breakdown.closed.earned = round2(breakdown.closed.earned);
  breakdown.coded.earned = round2(breakdown.coded.earned);
  breakdown.written.earned = round2(breakdown.written.earned);

  const rawEarned = round2(rawEarnedExact);
  const netRawEarned = round2(netRawExact);
  const rawMax = round2(rawMaxExact);
  const penalty = round2(appliedPenaltyExact);

  const scaledMax = Math.round(100 * coefficient);
  let baseScaled100 = 0;

  if (rawMaxExact > 0) {
    let multiplier = 100 / rawMaxExact;
    if (examMode === 'buraxilis') {
      if (subjectId === 'math' && Math.abs(rawMaxExact - 32) < 1e-6) multiplier = 25 / 8;
      else if ((subjectId === 'ru' || subjectId === 'az') && Math.abs(rawMaxExact - 40) < 1e-6) multiplier = 2.5;
      else if (subjectId === 'en' && Math.abs(rawMaxExact - 37) < 1e-6) multiplier = 100 / 37;
    } else if (Math.abs(rawMaxExact - 33) < 1e-6) {
      multiplier = 100 / 33;
    }
    baseScaled100 = Math.min(100, Math.max(0, netRawExact * multiplier));
  }

  const scaledScore = Math.min(scaledMax, Math.max(0, round1(baseScaled100 * coefficient)));
  const pct = rawMaxExact > 0 ? Math.min(100, Math.max(0, Math.round((netRawExact / rawMaxExact) * 100))) : 0;
  const cfg = getExamConfig(subject);
  const grade = getScoreGrade(scaledScore, cfg.passThreshold ?? 30, scaledMax);
  const formulaText = rawMaxExact > 0
    ? formatDimFormula({ subjectId, mode: examMode, rawMax, coefficient, breakdown })
    : '';

  const topicBreakdown = [...byTopic.values()].map((tb) => ({
    ...tb,
    pct: tb.max > 0 ? Math.round((tb.earned / tb.max) * 100) : 0,
  })).sort((a, b) => a.pct - b.pct);

  return {
    examMode,
    coefficient,
    rawEarned,
    netRawEarned,
    rawMax,
    penalty,
    rawPenalty: round2(rawPenaltyExact),
    scaledScore,
    scaledMax,
    baseScaled100: round1(baseScaled100),
    pct,
    grade,
    formulaText,
    breakdown,
    customLabel: formulaText || null,
    counts: {
      total: tasks.length,
      correct: correctCount,
      partial: partialCount,
      wrong: wrongCount,
      unanswered: unansweredCount,
      pending: pendingCount,
      ungradedOpen: ungradedOpenCount,
    },
    topicBreakdown,
    itemResults,
  };
}

/**
 * Evaluate official DİM admission status (200/700 combined & 100/400 blok; 150/50 reduced-threshold majors).
 * @param {Array<{scaledScore?:number, scaledMax?:number, examMode?:string, sector?:string, targetId?:string}>} exams
 */
export function getAdmissionForecast(exams = []) {
  let bestBuraxilis = null;
  let bestBlok = null;

  for (const ex of exams || []) {
    const s = Number(ex?.scaledScore);
    const m = Number(ex?.scaledMax);
    if (!Number.isFinite(s) || !Number.isFinite(m) || m <= 0) continue;

    const isBurax = m === 300 || ex?.examMode === 'buraxilis-full' || ex?.sector === 'ru-sector' || ex?.sector === 'az-sector';
    const isBlok = m === 400 || ex?.examMode === 'blok-full' || String(ex?.sector || '').startsWith('group-');

    if (isBurax && m === 300) {
      if (bestBuraxilis === null || s > bestBuraxilis) bestBuraxilis = round1(s);
    } else if (isBlok && m === 400) {
      if (bestBlok === null || s > bestBlok) bestBlok = round1(s);
    }
  }

  // Fallback: sum best individual Buraxılış subjects (math + en + max(ru, az)) if no 300-pt exam saved yet
  let estimatedBuraxilis = false;
  if (bestBuraxilis === null) {
    const bestSub = {};
    for (const ex of exams || []) {
      const id = ex?.targetId;
      if (['math', 'en', 'ru', 'az'].includes(id) && Number(ex?.scaledMax) === 100) {
        const val = Number(ex.scaledScore || 0);
        if (bestSub[id] === undefined || val > bestSub[id]) bestSub[id] = val;
      }
    }
    const langBest = Math.max(bestSub.ru ?? -1, bestSub.az ?? -1);
    if (bestSub.math !== undefined && bestSub.en !== undefined && langBest >= 0) {
      bestBuraxilis = round1(bestSub.math + bestSub.en + langBest);
      estimatedBuraxilis = true;
    }
  }

  const total700 = (bestBuraxilis ?? 0) + (bestBlok ?? 0);
  const hasBoth = bestBuraxilis !== null && bestBlok !== null;
  let status = 'incomplete'; // 'eligible' | 'reduced' | 'below' | 'incomplete'
  if (hasBoth) {
    if (total700 >= 200 && bestBlok >= 100) status = 'eligible';
    else if (total700 >= 150 && bestBlok >= 50) status = 'reduced';
    else status = 'below';
  }

  return {
    bestBuraxilis,
    estimatedBuraxilis,
    bestBlok,
    total700: round1(total700),
    hasBoth,
    hasAny: bestBuraxilis !== null || bestBlok !== null,
    status,
  };
}
