// DİM 2025–2026 Blok I/II & Advanced Buraxılış Math generators:
// Derivatives, tangent slope, definite integrals, complex numbers, mixtures/work, circle equations.

import { buildMcqOptions, fmtPoly, fmtShortAns, numAccept } from './helpers.js';

function numMcq(rng, val, extras = []) {
  const toTex = (n) => `$${String(Math.round(n * 100) / 100).replace('.', '{,}')}$`;
  return buildMcqOptions(
    rng,
    toTex(val),
    extras.map(toTex),
    (step) => toTex(val + (step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2) * 2)
  );
}

export const calculusComplexTypes = [
  {
    id: 'math.derivative-point',
    subject: 'math',
    topic: 'Производная и интеграл',
    title: 'Производная функции в точке',
    format: 'single',
    weight: 1.1,
    generate(rng, { difficulty }) {
      const mode = difficulty === 1 ? 'poly' : rng.pick(['poly', 'cubic', 'trig']);
      if (mode === 'poly') {
        const a = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
        const b = rng.int(-8, 8);
        const c = rng.int(-10, 10);
        const x0 = rng.int(-3, 5);
        const ans = 2 * a * x0 + b;
        const poly = fmtPoly([[a, 'x^2'], [b, 'x'], [c, '']]);
        const deriv = fmtPoly([[2 * a, 'x'], [b, '']]);
        const { options, answer } = numMcq(rng, ans, [a * x0 * x0 + b * x0 + c, 2 * a * x0 - b, a * x0 + b, ans + 2, ans - 2]);
        return {
          stem: `Найдите значение производной функции $f(x) = ${poly}$ в точке $x_0 = ${x0}$.`,
          options,
          answer,
          explanation: `Находим производную: $f'(x) = ${deriv}$. Подставляем $x_0 = ${x0}$: $f'(${x0}) = ${ans}$.`,
          hint: 'Используйте правило $(x^n)\' = nx^{n-1}$ и $(C)\' = 0$.',
          difficulty,
        };
      }
      if (mode === 'cubic') {
        const a = rng.pick([-2, -1, 1, 2, 3]);
        const b = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        const c = rng.int(-6, 6);
        const x0 = rng.int(-2, 3);
        const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
        const poly = fmtPoly([[a, 'x^3'], [b, 'x^2'], [c, 'x']]);
        const deriv = fmtPoly([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']]);
        const { options, answer } = numMcq(rng, ans, [ans + 3, ans - 3, 3 * a * x0 + 2 * b, a * x0 * x0 * x0 + b * x0 * x0]);
        return {
          stem: `Вычислите $f'(${x0})$, если $f(x) = ${poly}$.`,
          options,
          answer,
          explanation: `Производная $f'(x) = ${deriv}$. При $x = ${x0}$ получаем $f'(${x0}) = ${ans}$.`,
          difficulty,
        };
      }
      const k = rng.int(2, 6);
      const a = rng.int(1, 5);
      const isSin = rng.pick([true, false]);
      const ans = isSin ? a * k : -a * k;
      const fnTex = isSin ? `${a}\\sin(${k}x)` : `${a}\\cos(${k}x)`;
      const xTex = isSin ? '0' : '\\frac{\\pi}{' + (2 * k) + '}';
      const derivTex = isSin ? `${a * k}\\cos(${k}x)` : `-${a * k}\\sin(${k}x)`;
      const { options, answer } = numMcq(rng, ans, [-ans, a, -a, k, 0]);
      return {
        stem: `Найдите значение производной функции $f(x) = ${fnTex}$ в точке $x_0 = ${xTex}$.`,
        options,
        answer,
        explanation: `По правилу производной сложной функции $f'(x) = ${derivTex}$. Подставив $x_0 = ${xTex}$, получаем $${ans}$.`,
        hint: 'Не забудьте умножить на производную внутреннего выражения $(kx)\' = k$.',
        difficulty,
      };
    },
  },
  {
    id: 'math.tangent-slope',
    subject: 'math',
    topic: 'Производная и интеграл',
    title: 'Касательная к графику и угловой коэффициент',
    format: 'short',
    weight: 1.0,
    generate(rng, { difficulty }) {
      const a = rng.pick([1, 2, 3, -1, -2]);
      const b = rng.int(-7, 7);
      const c = rng.int(-9, 9);
      const x0 = rng.int(-3, 4);
      const k = 2 * a * x0 + b;
      const poly = fmtPoly([[a, 'x^2'], [b, 'x'], [c, '']]);
      const deriv = fmtPoly([[2 * a, 'x'], [b, '']]);
      return {
        stem: `Найдите угловой коэффициент касательной, проведённой к графику функции $f(x) = ${poly}$ в точке с абсциссой $x_0 = ${x0}$.`,
        answer: fmtShortAns(k),
        accept: numAccept(k),
        explanation: `Угловой коэффициент касательной равен $k = f'(x_0)$. Поскольку $f'(x) = ${deriv}$, то $k = f'(${x0}) = ${k}$.`,
        hint: 'Геометрический смысл производной: $k = \\tan\\alpha = f\'(x_0)$.',
        difficulty,
      };
    },
  },
  {
    id: 'math.definite-integral',
    subject: 'math',
    topic: 'Производная и интеграл',
    title: 'Определённый интеграл (формула Ньютона — Лейбница)',
    format: 'single',
    weight: 1.1,
    generate(rng, { difficulty }) {
      const a = rng.int(0, 3);
      const b = a + rng.int(1, 3);
      const p = rng.pick([1, 2, 3, 4]); // integrand 3p x^2 + 2q x + r -> p x^3 + q x^2 + r x
      const q = rng.pick([-3, -2, -1, 0, 1, 2, 3, 4]);
      const r = rng.int(-4, 6);
      const F = (x) => p * x * x * x + q * x * x + r * x;
      const ans = F(b) - F(a);
      const integrand = fmtPoly([[3 * p, 'x^2'], [2 * q, 'x'], [r, '']]);
      const antideriv = fmtPoly([[p, 'x^3'], [q, 'x^2'], [r, 'x']]);
      const { options, answer } = numMcq(rng, ans, [F(b) + F(a), ans + 4, ans - 4, -ans, (3 * p * b * b + 2 * q * b + r) - (3 * p * a * a + 2 * q * a + r)]);
      return {
        stem: `Вычислите определённый интеграл $\\displaystyle\\int_{${a}}^{${b}} (${integrand})\\,dx$.`,
        options,
        answer,
        explanation: `Первообразная $F(x) = ${antideriv}$. По формуле Ньютона — Лейбница $F(${b}) - F(${a}) = ${F(b)} - (${F(a)}) = ${ans}$.`,
        hint: 'Найдите первообразную $F(x)$ и вычислите $F(b) - F(a)$.',
        difficulty,
      };
    },
  },
  {
    id: 'math.complex-ops',
    subject: 'math',
    topic: 'Комплексные числа',
    title: 'Комплексные числа: степени i и действия',
    format: 'single',
    weight: 1.0,
    generate(rng, { difficulty }) {
      const mode = difficulty === 1 ? 'power' : rng.pick(['power', 'mult', 'mod']);
      if (mode === 'power') {
        const n = rng.int(17, 199);
        const rem = n % 4;
        const map = { 0: '$1$', 1: '$i$', 2: '$-1$', 3: '$-i$' };
        const { options, answer } = buildMcqOptions(rng, map[rem], ['$1$', '$-1$', '$i$', '$-i$', '$0$']);
        return {
          stem: `Упростите выражение $i^{${n}}$ (где $i^2 = -1$).`,
          options,
          answer,
          explanation: `Степени $i$ повторяются с периодом 4 ($i^1=i, i^2=-1, i^3=-i, i^4=1$). Остаток от деления $${n}$ на 4 равен $${rem}$, поэтому $i^{${n}} = i^{${rem}} = ${map[rem].replace(/\$/g, '')}$.`,
          hint: 'Найдите остаток от деления показателя степени на 4.',
          difficulty,
        };
      }
      if (mode === 'mult') {
        const a = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        const b = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        const c = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        const d = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        const re = a * c - b * d;
        const im = a * d + b * c;
        const askRe = rng.pick([true, false]);
        const ans = askRe ? re : im;
        const z1 = fmtPoly([[a, ''], [b, 'i']]);
        const z2 = fmtPoly([[c, ''], [d, 'i']]);
        const { options, answer } = numMcq(rng, ans, [a * c + b * d, a * d - b * c, re, im, ans + 2]);
        return {
          stem: `Дано произведение комплексных чисел $z = (${z1})(${z2})$. Найдите ${askRe ? 'действительную часть $\\operatorname{Re}(z)$' : 'мнимую часть $\\operatorname{Im}(z)$'}.`,
          options,
          answer,
          explanation: `Раскрываем скобки (учитывая $i^2 = -1$): $(${z1})(${z2}) = ${fmtPoly([[re, ''], [im, 'i']])}$. Значит ${askRe ? `$\\operatorname{Re}(z) = ${re}$` : `$\\operatorname{Im}(z) = ${im}$`}.`,
          difficulty,
        };
      }
      const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [7, 24, 25], [12, 16, 20]];
      const [ta, tb, tc] = rng.pick(triples);
      const sa = rng.pick([-1, 1]) * ta;
      const sb = rng.pick([-1, 1]) * tb;
      const zTex = fmtPoly([[sa, ''], [sb, 'i']]);
      const { options, answer } = numMcq(rng, tc, [tc * tc, ta + tb, Math.abs(ta - tb) || 1, tc + 2, tc - 2]);
      return {
        stem: `Найдите модуль комплексного числа $z = ${zTex}$.`,
        options,
        answer,
        explanation: `Модуль $|z| = \\sqrt{(${sa})^2 + (${sb})^2} = \\sqrt{${sa * sa} + ${sb * sb}} = \\sqrt{${tc * tc}} = ${tc}$.`,
        hint: 'Для $z = a + bi$ модуль равен $|z| = \\sqrt{a^2 + b^2}$.',
        difficulty,
      };
    },
  },
  {
    id: 'math.circle-equation',
    subject: 'math',
    topic: 'Метод координат',
    title: 'Уравнение окружности (центр и радиус)',
    format: 'single',
    weight: 1.0,
    generate(rng, { difficulty }) {
      const h = rng.int(-6, 6);
      const k = rng.int(-6, 6);
      const r = rng.int(2, 10);
      const d = -2 * h;
      const e = -2 * k;
      const f = h * h + k * k - r * r;
      const eq = fmtPoly([[1, 'x^2'], [1, 'y^2'], [d, 'x'], [e, 'y'], [f, '']]);
      const { options, answer } = numMcq(rng, r, [r * r, r + 1, r + 2, Math.max(1, r - 1), Math.abs(h) + Math.abs(k) || r + 3]);
      return {
        stem: `Окружность задана уравнением $${eq} = 0$. Найдите её радиус.`,
        options,
        answer,
        explanation: `Выделим полные квадраты: $(x ${h >= 0 ? `- ${h}` : `+ ${-h}`})^2 + (y ${k >= 0 ? `- ${k}` : `+ ${-k}`})^2 = ${r * r}$. Следовательно, радиус $R = \\sqrt{${r * r}} = ${r}$.`,
        hint: 'Приведите уравнение к виду $(x - a)^2 + (y - b)^2 = R^2$, выделив полные квадраты.',
        difficulty,
      };
    },
  },
  {
    id: 'math.mixture-work',
    subject: 'math',
    topic: 'Уравнения и системы уравнений',
    title: 'Задачи на смеси, сплавы и совместную работу',
    format: 'short',
    weight: 1.1,
    generate(rng, { difficulty }) {
      const mode = rng.pick(['mixture', 'work']);
      if (mode === 'mixture') {
        const m1 = rng.pick([100, 150, 200, 300, 400]);
        const w1 = rng.pick([10, 15, 20, 25]);
        const w2 = rng.pick([30, 40, 50, 60]);
        const m2 = m1;
        const wMix = (w1 + w2) / 2;
        if (!Number.isInteger(wMix)) {
          const w1b = 20, w2b = 50, m2b = 2 * m1;
          const ans = (m1 * w1b + m2b * w2b) / (m1 + m2b); // 40
          return {
            stem: `Смешали $${m1}\\text{ г}$ $${w1b}\\%$-ного и $${m2b}\\text{ г}$ $${w2b}\\%$-ного растворов соли. Найдите концентрацию (%) полученного раствора.`,
            answer: fmtShortAns(ans),
            accept: numAccept(ans),
            explanation: `Масса соли: $${m1}\\cdot 0,2 + ${m2b}\\cdot 0,5 = ${m1 * 0.2 + m2b * 0.5}\\text{ г}$. Общая масса: $${m1 + m2b}\\text{ г}$. Концентрация: $\\frac{${m1 * 0.2 + m2b * 0.5}}{${m1 + m2b}}\\cdot 100\\% = ${ans}\\%$.`,
            difficulty,
          };
        }
        const salt = (m1 * w1 + m2 * w2) / 100;
        return {
          stem: `Смешали $${m1}\\text{ г}$ $${w1}\\%$-ного и $${m2}\\text{ г}$ $${w2}\\%$-ного растворов соли. Определите процентное содержание соли в получившемся растворе.`,
          answer: fmtShortAns(wMix),
          accept: numAccept(wMix),
          explanation: `Общая масса соли: $${salt}\\text{ г}$, масса смеси: $${m1 + m2}\\text{ г}$. Концентрация: $\\frac{${salt}}{${m1 + m2}}\\cdot 100\\% = ${wMix}\\%$.`,
          difficulty,
        };
      }
      const pairs = [[6, 3, 2], [12, 4, 3], [12, 6, 4], [15, 10, 6], [20, 5, 4], [30, 15, 10], [24, 8, 6], [10, 10, 5]];
      const [t1, t2, tBoth] = rng.pick(pairs);
      return {
        stem: `Первая труба наполняет бассейн за $${t1}$ часов, а вторая — за $${t2}$ часов. За сколько часов обе трубы наполнят бассейн, работая вместе?`,
        answer: fmtShortAns(tBoth),
        accept: numAccept(tBoth),
        explanation: `Совместная производительность: $\\frac{1}{${t1}} + \\frac{1}{${t2}} = \\frac{${t1 + t2}}{${t1 * t2}} = \\frac{1}{${tBoth}}$. Значит вместе трубы наполнят бассейн за $${tBoth}$ ч.`,
        hint: 'Сложите производительности $\\frac{1}{t_1} + \\frac{1}{t_2} = \\frac{1}{t}$.',
        difficulty,
      };
    },
  },
  {
    id: 'math.extremum-short',
    subject: 'math',
    topic: 'Производная и интеграл',
    title: 'Точка экстремума квадратичной/кубической функции',
    format: 'short',
    weight: 0.9,
    generate(rng, { difficulty }) {
      const x1 = rng.int(-4, 2);
      const x2 = x1 + rng.int(2, 6);
      // f'(x) = 3(x - x1)(x - x2) = 3x^2 - 3(x1+x2)x + 3x1x2
      // f(x) = x^3 - 1.5(x1+x2)x^2 + 3x1x2 x; double to keep integers: f(x) = 2x^3 - 3(x1+x2)x^2 + 6x1x2 x
      const askMin = rng.pick([true, false]);
      const ans = askMin ? x2 : x1;
      const b = -3 * (x1 + x2);
      const c = 6 * x1 * x2;
      const fTex = fmtPoly([[2, 'x^3'], [b, 'x^2'], [c, 'x']]);
      const fpTex = fmtPoly([[6, 'x^2'], [2 * b, 'x'], [c, '']]);
      return {
        stem: `Найдите точку ${askMin ? 'минимума' : 'максимума'} функции $f(x) = ${fTex}$.`,
        answer: fmtShortAns(ans),
        accept: numAccept(ans),
        explanation: `Найдём производную: $f'(x) = ${fpTex} = 6(x ${x1 >= 0 ? `- ${x1}` : `+ ${-x1}`})(x ${x2 >= 0 ? `- ${x2}` : `+ ${-x2}`})$. Знаки производной: $+$ на $(-\\infty; ${x1})$, $-$ на $(${x1}; ${x2})$, $+$ на $(${x2}; +\\infty)$. Точка максимума $x = ${x1}$, точка минимума $x = ${x2}$.`,
        difficulty,
      };
    },
  },
];
