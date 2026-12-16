#!/usr/bin/env node
// Automated QA Suite for Ulduz v3.4.0:
// 1. Official DİM 2025–2026 scoring math (Buraxılış 300, Blok 400 = 150+150+100, −1/4 clamped closed penalty, 30/60/80 grades, 700-pt forecast)
// 2. Task freshness, zero-duplicate canonical checks across 20 exams per subject & Blok 30-task/33-raw builders
// 3. Vercel serverless AI proxy SSRF & validation unit checks
// 4. Playwright UI verification (Blok ×1.0/×1.5 toggle, −¼ display, DİM ledger, 6 Blok groups, 700-pt stats strip, web-only APK link, AZ purity)

import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { evaluateExam, getScoreGrade, getAdmissionForecast } from '../site/js/core/scoring.js';
import { normalizeText } from '../site/js/core/contract.js';
import { loadSubjects, SUBJECTS_META } from '../site/js/subjects/index.js';
import { createRng } from '../site/js/core/rng.js';
import { POST as aiChatPost } from '../api/ai-chat.mjs';
import { POST as aiModelsPost } from '../api/ai-models.mjs';

const BASE_URL = process.env.ULDUZ_URL || 'http://127.0.0.1:8123/';

let passed = 0;
let failed = 0;
function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}
async function test(name, fn) {
  try {
    const detail = await fn();
    passed++;
    console.log(`  [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name} — ${err?.message || err}`);
  }
}

function makeFakeBlokTasks() {
  const tasks = [];
  for (let i = 0; i < 22; i++) tasks.push({ id: `c${i}`, subject: 'physics', format: 'single', points: 1, options: ['A', 'B', 'C', 'D', 'E'], answer: 0, topic: 'T' });
  for (let i = 0; i < 5; i++) tasks.push({ id: `k${i}`, subject: 'physics', format: 'short', points: 1, answer: '1', topic: 'T' });
  for (let i = 0; i < 3; i++) tasks.push({ id: `w${i}`, subject: 'physics', format: 'open', points: 2, answer: 'ok', rubric: 'r', topic: 'T' });
  return tasks;
}

console.log('\n=== ULDUZ v3.4.0 OFFICIAL DİM SCORING, DIVERSITY & VERCEL QA ===');

await test('1. Official DİM Blok −1/4 penalty, closed-only clamp & ×1.5 coefficient', async () => {
  const tasks = makeFakeBlokTasks();
  // 16 correct closed, 4 wrong closed, 2 unanswered, 5 coded correct, 3 written full (6 pts)
  const resp = {};
  for (let i = 0; i < 16; i++) resp[`c${i}`] = 0;
  for (let i = 16; i < 20; i++) resp[`c${i}`] = 1;
  for (let i = 0; i < 5; i++) resp[`k${i}`] = '1';
  for (let i = 0; i < 3; i++) resp[`w${i}`] = { self: 2 };
  const ev = evaluateExam(tasks, resp, { id: 'physics' }, { mode: 'blok', coefficient: 1.5 });
  assert(ev.penalty === 1, `Expected penalty=1, got ${ev.penalty}`);
  assert(ev.netRawEarned === 26, `Expected netRaw=26, got ${ev.netRawEarned}`);
  assert(ev.scaledMax === 150, `Expected scaledMax=150, got ${ev.scaledMax}`);
  assert(ev.scaledScore === 118.2, `Expected scaledScore=118.2, got ${ev.scaledScore}`);

  // 1 correct closed + 20 wrong closed -> closed net clamps at 0, open/coded untouched (0+5+6=11 -> 33.3/100)
  const resp2 = { c0: 0 };
  for (let i = 1; i < 21; i++) resp2[`c${i}`] = 2;
  for (let i = 0; i < 5; i++) resp2[`k${i}`] = '1';
  for (let i = 0; i < 3; i++) resp2[`w${i}`] = { self: 2 };
  const ev2 = evaluateExam(tasks, resp2, { id: 'physics' }, { mode: 'blok', coefficient: 1.0 });
  assert(ev2.breakdown.closed.net === 0, `Expected closed.net=0, got ${ev2.breakdown.closed.net}`);
  assert(ev2.netRawEarned === 11, `Expected netRaw=11, got ${ev2.netRawEarned}`);
  assert(ev2.scaledScore === 33.3, `Expected scaledScore=33.3, got ${ev2.scaledScore}`);

  // Buraxılış: zero penalty on wrong closed answers
  const resp3 = { c0: 0, c1: 0, c2: 1, c3: 1, c4: 1, c5: 1 };
  const ev3 = evaluateExam(tasks.slice(0, 10), resp3, { id: 'math' }, { mode: 'buraxilis' });
  assert(ev3.penalty === 0, `Expected buraxilis penalty=0, got ${ev3.penalty}`);
  assert(ev3.netRawEarned === 2, `Expected buraxilis netRaw=2, got ${ev3.netRawEarned}`);

  // Exact 4/3 (2/3 of 2) sum: 3 * (4/3) = 4.0 (no 3.99 rounding drift)
  const resp4 = { w0: { self: 4 / 3 }, w1: { self: 4 / 3 }, w2: { self: 4 / 3 } };
  const ev4 = evaluateExam(tasks, resp4, { id: 'physics' }, { mode: 'blok', coefficient: 1.0 });
  assert(ev4.netRawEarned === 4, `Expected exact 4, got ${ev4.netRawEarned}`);

  return `118.2/150 (pen=1), clamped=33.3/100, buraxPen=0, exact 3×(4/3)=4`;
});

await test('2. Official 30/60/80 grade table & 700-pt admission forecast', async () => {
  assert(getScoreGrade(9.9).code === 'below', '9.9 should be below');
  assert(getScoreGrade(30.0).code === 'college-min', '30.0 should be «2» (college-min)');
  assert(getScoreGrade(30.1).code === 'satisfactory', '30.1 should be «3»');
  assert(getScoreGrade(60.0).code === 'satisfactory', '60.0 should be «3»');
  assert(getScoreGrade(60.1).code === 'good', '60.1 should be «4»');
  assert(getScoreGrade(80.0).code === 'good', '80.0 should be «4»');
  assert(getScoreGrade(80.1).code === 'excellent', '80.1 should be «5»');
  assert(getScoreGrade(120.2, 30, 150).code === 'excellent', '120.2/150 (>80%) should be «5»');

  const fcOk = getAdmissionForecast([
    { scaledScore: 185, scaledMax: 300, examMode: 'buraxilis-full' },
    { scaledScore: 220, scaledMax: 400, examMode: 'blok-full' },
  ]);
  assert(fcOk.total700 === 405 && fcOk.status === 'eligible', `Unexpected forecast: ${JSON.stringify(fcOk)}`);

  const fcRed = getAdmissionForecast([
    { scaledScore: 100, scaledMax: 300, examMode: 'buraxilis-full' },
    { scaledScore: 80, scaledMax: 400, examMode: 'blok-full' },
  ]);
  assert(fcRed.status === 'reduced', `Expected reduced, got ${fcRed.status}`);

  const fcEst = getAdmissionForecast([
    { targetId: 'math', scaledScore: 70, scaledMax: 100 },
    { targetId: 'ru', scaledScore: 80, scaledMax: 100 },
    { targetId: 'en', scaledScore: 60, scaledMax: 100 },
  ]);
  assert(fcEst.bestBuraxilis === 210 && fcEst.estimatedBuraxilis, 'Expected estimated 210 buraxilis');
  return '30/60/80 boundaries + 150-scale + 700-pt forecast OK';
});

await test('3. Zero canonical duplicates inside 20 exams per subject & Blok 30/33 builders', async () => {
  const subs = await loadSubjects();
  let totalTypes = 0;
  const sigOf = (tk) => {
    const p = tk.passage?.id ? `${tk.passage.id}::` : '';
    const s = normalizeText(tk.stem || '');
    if (tk.format === 'match' && tk.pairs) return `${p}${s}::m::${[...tk.pairs.left].map(normalizeText).sort().join('|')}`;
    if (tk.format === 'order' && tk.options) return `${p}${s}::o::${[...tk.options].map(normalizeText).sort().join('|')}`;
    if (tk.format === 'short') return `${p}${s}::s::${normalizeText(tk.answer || '')}`;
    return `${p}${s}`;
  };

  for (const [id, m] of Object.entries(subs)) {
    totalTypes += m.taskTypes.length;
    const meta = SUBJECTS_META.find((x) => x.id === id);
    assert(meta && meta.types === m.taskTypes.length, `${id}: meta.types=${meta?.types} != actual ${m.taskTypes.length}`);
    let dups = 0;
    for (let seed = 1; seed <= 20; seed++) {
      const ex = m.buildExam(createRng(5000 + seed * 3571));
      const seen = new Set();
      for (const tk of ex) {
        const sg = sigOf(tk);
        if (seen.has(sg)) dups++;
        seen.add(sg);
      }
    }
    assert(dups === 0, `${id}: found ${dups} canonical duplicates inside 20 exams!`);

    if (typeof m.buildBlockExam === 'function') {
      const bx = m.buildBlockExam(createRng(9999));
      const raw = bx.reduce((s, tk) => s + Number(tk.points || 1), 0);
      assert(bx.length === 30 && raw === 33, `${id}.buildBlockExam expected 30/33, got ${bx.length}/${raw}`);
    }
  }
  return `totalTypes=${totalTypes}, 0 duplicates across 200 exams, math/ru/az buildBlockExam=30/33`;
});

await test('4. Vercel serverless AI proxy SSRF & input validation', async () => {
  const mkReq = (body) => new Request('https://ulduz-attestat.vercel.app/api/ai-chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  for (const badUrl of [
    'http://opencode.ai/zen/v1/chat/completions',
    'https://127.0.0.1/secret',
    'https://169.254.169.254/latest/meta-data/',
    'https://localhost:3000/v1',
    'https://evil.example.com/steal',
    'ftp://opencode.ai/x',
  ]) {
    const r = await aiChatPost(mkReq({ url: badUrl, allowCustom: true, body: {} }));
    assert(r.status === 400, `Expected 400 for ${badUrl}, got ${r.status}`);
    const rm = await aiModelsPost(mkReq({ url: badUrl, allowCustom: true }));
    assert(rm.status === 400, `Expected 400 from ai-models for ${badUrl}, got ${rm.status}`);
  }
  const rBig = await aiChatPost(mkReq({ url: 'https://opencode.ai/zen/v1/chat/completions', body: { pad: 'x'.repeat(300000) } }));
  assert(rBig.status === 413, `Expected 413 for oversized body, got ${rBig.status}`);
  const rBadJson = await aiChatPost(mkReq('{not-json'));
  assert(rBadJson.status === 400, `Expected 400 for malformed JSON, got ${rBadJson.status}`);
  return 'All SSRF/HTTP/private-IP/oversize/malformed-JSON checks rejected (400/413)';
});

async function loadPlaywright() {
  for (const mod of ['playwright', 'playwright-core', pathToFileURL('C:/Users/runbo/.bun/install/cache/playwright-core@1.60.0@@@1/index.mjs').href]) {
    try {
      const pw = await import(mod);
      if (pw?.chromium) return pw;
      if (pw?.default?.chromium) return pw.default;
    } catch { /* next */ }
  }
  throw new Error('Playwright not found');
}
function findChrome() {
  for (const p of ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe']) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

const pw = await loadPlaywright();
const browser = await pw.chromium.launch({ headless: true, executablePath: findChrome() });

await test('5. UI: Blok setup (−¼, ×1.0/×1.5), 6 Blok 400-bal groups, web-only APK footer, DİM ledger & 700-pt stats', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 820 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));

  await page.goto(`${BASE_URL}#/exam/all`, { waitUntil: 'networkidle' });
  const allText = await page.textContent('main');
  assert(allText.includes('400'), 'Expected 400-bal Blok groups on #/exam/all');
  assert(allText.includes('RK') && allText.includes('Rİ') && allText.includes('TC'), 'Expected RK, Rİ, TC subgroups');
  assert(await page.locator('.footer-apk-link').isVisible(), 'Expected Android APK link in footer on Web');

  await page.goto(`${BASE_URL}#/exam/physics`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.exam-rules-strip');
  const strip1 = await page.textContent('.exam-rules-strip');
  assert(strip1.includes('−¼') && strip1.includes('100'), `Unexpected physics rules strip: ${strip1}`);
  await page.click('[data-coeff="1.5"]');
  const strip2 = await page.textContent('.exam-rules-strip');
  assert(strip2.includes('150'), `Expected 150 after ×1.5 toggle, got: ${strip2}`);

  // Start exam, answer 1 question, finish -> check .dim-ledger
  await page.click('[data-action="begin-exam"]');
  await page.waitForSelector('.exam-topbar');
  await page.locator('[data-action="pick-single"]').first().click();
  await page.click('[data-action="ask-finish"]');
  await page.click('[data-action="confirm-finish"]');
  await page.waitForSelector('.dim-ledger');
  const ledgerText = await page.textContent('.dim-ledger');
  assert(ledgerText.includes('150') && ledgerText.includes('×1.5'), `Unexpected ledger: ${ledgerText}`);

  // Check AZ purity on #/exam/physics & #/exam/all
  await page.click('#btn-lang-toggle');
  await page.goto(`${BASE_URL}#/exam/physics`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.exam-rules-strip');
  const azRules = await page.textContent('.exam-rules-strip');
  const cyr = azRules.match(/[А-Яа-яЁё]+/g);
  assert(!cyr, `Cyrillic leak in AZ exam rules strip: ${cyr?.join(', ')}`);

  // Check #/stats 700-pt forecast strip with seeded Buraxılış + Blok exams
  await page.evaluate(() => {
    const raw = JSON.parse(localStorage.getItem('ulduz_state_v1') || '{}');
    raw.exams = [
      { id: 'b1', targetId: 'all', sector: 'ru-sector', examMode: 'buraxilis-full', title: 'Buraxılış', completedAt: Date.now(), elapsedSec: 3600, scaledScore: 195, scaledMax: 300, rawEarned: 70, rawMax: 109, pct: 65, counts: { correct: 55, total: 85 } },
      { id: 'k1', targetId: 'all', sector: 'group-1-ri', examMode: 'blok-full', title: 'Blok I', completedAt: Date.now(), elapsedSec: 4000, scaledScore: 240, scaledMax: 400, rawEarned: 60, rawMax: 99, pct: 60, counts: { correct: 50, total: 90 } },
    ];
    localStorage.setItem('ulduz_state_v1', JSON.stringify(raw));
  });
  await page.goto(`${BASE_URL}#/stats`, { waitUntil: 'networkidle' });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('.dim-forecast-strip');
  const fcText = await page.textContent('.dim-forecast-strip');
  assert(fcText.includes('435 / 700') && fcText.includes('195 / 300') && fcText.includes('240 / 400'), `Unexpected forecast strip: ${fcText}`);
  const cyrFc = fcText.match(/[А-Яа-яЁё]+/g);
  assert(!cyrFc, `Cyrillic leak in AZ forecast strip: ${cyrFc?.join(', ')}`);

  // Check 0px overflow on mobile 360px
  await page.setViewportSize({ width: 360, height: 800 });
  await page.waitForTimeout(150);
  const ov = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  assert(ov, 'Horizontal overflow on 360px #/stats with forecast strip');

  // Check footer APK link is HIDDEN inside native Tauri app
  const nativeCtx = await browser.newContext();
  const nPage = await nativeCtx.newPage();
  await nPage.addInitScript(() => { window.__TAURI_INTERNALS__ = { invoke: async () => null }; });
  await nPage.goto(`${BASE_URL}#/`, { waitUntil: 'networkidle' });
  assert((await nPage.locator('.footer-apk-link').count()) === 0, 'APK footer link must be hidden in native Tauri app');
  await nativeCtx.close();

  assert(errs.length === 0, `Page errors: ${errs.join('; ')}`);
  await ctx.close();
  return 'Blok UI, ×1.5, .dim-ledger, 700-pt strip, web-only APK link, AZ purity & 360px overflow OK';
});

await browser.close();
console.log(`\nSUMMARY: ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
