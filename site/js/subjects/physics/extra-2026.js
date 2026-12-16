// Expanded DİM 2025–2026 Physics task banks (Groups I & IV):
// Circular motion, capacitors, Ampere/Lorentz/Faraday induction, oscillations, photoelectric/nuclear & open tasks.

import { buildNumericSingle, buildShuffledSingle } from '../_shared/block-helpers.js';

export const extraPhysicsTypes = [
  {
    id: 'physics.circular-motion',
    subject: 'physics',
    topic: 'Кинематика',
    title: 'Движение по окружности (ускорение, период, частота)',
    format: 'single',
    difficulty: [1, 3],
    weight: 1.3,
    generate(rng, { difficulty }) {
      const mode = rng.pick(['ac', 'omega']);
      if (mode === 'ac') {
        const r = rng.pick([2, 4, 5, 8, 10]);
        const v = rng.pick([4, 6, 8, 10, 12, 16, 20]);
        const ac = Math.round((v * v / r) * 100) / 100;
        const { options, answer } = buildNumericSingle(rng, ac, 'м/с²', [v / r, v * r, ac * 2, Math.max(0.5, ac / 2)]);
        return {
          stem: `Точка равномерно движется по окружности радиусом $R = ${r}\\text{ м}$ со скоростью $v = ${v}\\text{ м/с}$. Найдите её центростремительное ускорение.`,
          options,
          answer,
          explanation: `Центростремительное ускорение $a_n = \\frac{v^2}{R} = \\frac{${v}^2}{${r}} = ${String(ac).replace('.', ',')}\\text{ м/с}^2$.`,
          difficulty,
        };
      }
      const w = rng.int(2, 12);
      const r = rng.pick([0.5, 1, 2, 3, 4, 5]);
      const v = Math.round(w * r * 10) / 10;
      const { options, answer } = buildNumericSingle(rng, v, 'м/с', [w / r, w + r, v * 2, Math.max(1, v / 2)]);
      return {
        stem: `Колесо радиусом $R = ${String(r).replace('.', ',')}\\text{ м}$ вращается с угловой скоростью $\\omega = ${w}\\text{ рад/с}$. Определите линейную скорость точек на ободе колеса.`,
        options,
        answer,
        explanation: `Связь линейной и угловой скоростей: $v = \\omega R = ${w} \\cdot ${String(r).replace('.', ',')} = ${String(v).replace('.', ',')}\\text{ м/с}$.`,
        difficulty,
      };
    },
  },
  {
    id: 'physics.capacitor-magnetism',
    subject: 'physics',
    topic: 'Электричество и закон Ома',
    title: 'Конденсатор, сила Ампера и электромагнитная индукция',
    format: 'single',
    difficulty: [2, 3],
    weight: 1.4,
    generate(rng, { difficulty }) {
      const mode = rng.pick(['cap-energy', 'ampere', 'faraday']);
      if (mode === 'cap-energy') {
        const c = rng.pick([2, 4, 6, 8, 10]); // мкФ
        const u = rng.pick([10, 20, 30, 50, 100]);
        const wMicro = (c * u * u) / 2;
        const { options, answer } = buildNumericSingle(rng, wMicro, 'мкДж', [c * u * u, c * u, wMicro / 2, wMicro + 100]);
        return {
          stem: `Конденсатор электроёмкостью $C = ${c}\\text{ мкФ}$ заряжен до напряжения $U = ${u}\\text{ В}$. Найдите энергию электрического поля конденсатора.`,
          options,
          answer,
          explanation: `Энергия конденсатора $W = \\frac{CU^2}{2} = \\frac{${c} \\cdot ${u}^2}{2} = ${wMicro}\\text{ мкДж}$.`,
          difficulty,
        };
      }
      if (mode === 'ampere') {
        const b = rng.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2]);
        const i = rng.int(2, 10);
        const l = rng.pick([0.5, 1, 1.5, 2]);
        const f = Math.round(b * i * l * 100) / 100;
        const { options, answer } = buildNumericSingle(rng, f, 'Н', [f * 2, Math.max(0.2, f / 2), b * i, f + 1]);
        return {
          stem: `Прямой проводник длиной $l = ${String(l).replace('.', ',')}\\text{ м}$ с током $I = ${i}\\text{ А}$ расположен перпендикулярно линиям однородного магнитного поля с индукцией $B = ${String(b).replace('.', ',')}\\text{ Тл}$. Найдите силу Ампера.`,
          options,
          answer,
          explanation: `При $\\alpha = 90^\\circ$ ($\\sin 90^\\circ = 1$) сила Ампера $F_A = BIl = ${String(b).replace('.', ',')} \\cdot ${i} \\cdot ${String(l).replace('.', ',')} = ${String(f).replace('.', ',')}\\text{ Н}$.`,
          difficulty,
        };
      }
      const dPhi = rng.pick([0.4, 0.6, 0.8, 1.2, 1.6, 2.4, 3.6]);
      const dt = rng.pick([0.1, 0.2, 0.4]);
      const eps = Math.round((dPhi / dt) * 10) / 10;
      const { options, answer } = buildNumericSingle(rng, eps, 'В', [dPhi * dt, eps * 2, Math.max(1, eps / 2), eps + 2]);
      return {
        stem: `Магнитный поток через замкнутый контур равномерно изменился на $\\Delta\\Phi = ${String(dPhi).replace('.', ',')}\\text{ Вб}$ за время $\\Delta t = ${String(dt).replace('.', ',')}\\text{ с}$. Определите модуль ЭДС индукции в контуре.`,
        options,
        answer,
        explanation: `По закону Фарадея $|\\mathcal{E}_i| = \\frac{|\\Delta\\Phi|}{\\Delta t} = \\frac{${String(dPhi).replace('.', ',')}}{${String(dt).replace('.', ',')}} = ${String(eps).replace('.', ',')}\\text{ В}$.`,
        difficulty,
      };
    },
  },
  {
    id: 'physics.oscillations-short',
    subject: 'physics',
    topic: 'Оптика, волны и атом',
    title: 'Колебания, фотоэффект и идеальный газ (краткий ответ)',
    format: 'short',
    difficulty: [2, 3],
    weight: 1.0,
    generate(rng, { difficulty }) {
      const mode = rng.pick(['photo', 'archimedes', 'freq']);
      if (mode === 'photo') {
        const aOut = rng.int(2, 5);
        const ek = rng.int(1, 6);
        const ePhot = aOut + ek;
        return {
          stem: `Энергия падающего фотона равна $E = ${ePhot}\\text{ эВ}$, а работа выхода электрона из металла — $A_{\\text{вых}} = ${aOut}\\text{ эВ}$. По уравнению Эйнштейна найдите максимальную кинетическую энергию фотоэлектронов (в эВ).`,
          answer: String(ek),
          explanation: `Уравнение Эйнштейна для фотоэффекта: $E = A_{\\text{вых}} + E_{k,\\max} \\Rightarrow E_{k,\\max} = ${ePhot} - ${aOut} = ${ek}\\text{ эВ}$.`,
          difficulty,
        };
      }
      if (mode === 'archimedes') {
        const vLit = rng.int(2, 18); // дм^3 = 0.001 m^3
        const fa = vLit * 10; // 1000 * 10 * vLit/1000
        return {
          stem: `Тело объёмом $V = ${vLit}\\text{ л}$ ($${(vLit / 1000).toString().replace('.', ',')}\\text{ м}^3$) полностью погружено в воду ($\\rho = 1000\\text{ кг/м}^3$). Найдите выталкивающую силу Архимеда (в ньютонах, $g = 10\\text{ м/с}^2$).`,
          answer: String(fa),
          explanation: `Сила Архимеда $F_A = \\rho g V = 1000 \\cdot 10 \\cdot ${(vLit / 1000).toString().replace('.', ',')} = ${fa}\\text{ Н}$.`,
          difficulty,
        };
      }
      const nOsc = rng.pick([20, 30, 40, 50, 60, 80, 120]);
      const t = rng.pick([2, 4, 5, 10]);
      const nu = nOsc / t;
      return {
        stem: `Маятник совершает $N = ${nOsc}$ полных колебаний за $t = ${t}\\text{ с}$. Определите частоту колебаний маятника (в Гц).`,
        answer: String(nu),
        explanation: `Частота колебаний $\\nu = \\frac{N}{t} = \\frac{${nOsc}}{${t}} = ${nu}\\text{ Гц}$.`,
        difficulty,
      };
    },
  },
  {
    id: 'physics.nuclear-theory',
    subject: 'physics',
    topic: 'Оптика, волны и атом',
    title: 'Ядерные реакции, α/β-распад и законы физики',
    format: 'single',
    difficulty: [1, 3],
    weight: 1.2,
    generate(rng, { difficulty }) {
      const mode = rng.pick(['alpha', 'beta', 'fact']);
      if (mode === 'alpha') {
        const a = rng.pick([210, 222, 226, 232, 235, 238, 239]);
        const newA = a - 4;
        const { options, answer } = buildNumericSingle(rng, newA, '', [a - 2, a - 1, a, a + 4]);
        return {
          stem: `Радиоактивное ядро с массовым числом $A = ${a}$ испытало один $\\alpha$-распад (испустило ядро $^{4}_{2}\\text{He}$). Каким стало массовое число нового ядра?`,
          options,
          answer,
          explanation: `При $\\alpha$-распаде массовое число уменьшается на 4: $A' = ${a} - 4 = ${newA}$.`,
          difficulty,
        };
      }
      if (mode === 'beta') {
        const z = rng.int(11, 88);
        const newZ = z + 1;
        const { options, answer } = buildNumericSingle(rng, newZ, '', [z - 1, z - 2, z, z + 2]);
        return {
          stem: `Ядро с зарядовым числом $Z = ${z}$ испытало один электронный $\\beta^-$-распад ($^{0}_{-1}e$). Каким стало зарядовое число дочернего ядра?`,
          options,
          answer,
          explanation: `При $\\beta^-$-распаде зарядовое число увеличивается на 1: $Z' = ${z} + 1 = ${newZ}$.`,
          difficulty,
        };
      }
      const facts = [
        { q: 'Какой газовый процесс протекает при постоянной температуре ($T = \\text{const}$, закон Бойля — Мариотта)?', ok: 'Изотермический', bad: ['Изобарный', 'Изохорный', 'Адиабатный', 'Конденсация'], exp: 'Закон Бойля — Мариотта ($pV = \\text{const}$) описывает изотермический процесс.' },
        { q: 'При каком процессе идеальный газ НЕ совершает механической работы ($A = 0$)?', ok: 'Изохорный ($V = \\text{const}$)', bad: ['Изобарный', 'Изотермический', 'Адиабатное расширение', 'Кипение'], exp: 'Так как $\\Delta V = 0$, работа $A = p\\Delta V = 0$.' },
        { q: 'Какой прибор служит для измерения силы электрического тока в цепи и включается последовательно?', ok: 'Амперметр', bad: ['Вольтметр', 'Омметр', 'Ваттметр', 'Барометр'], exp: 'Амперметр включается в цепь последовательно (вольтметр — параллельно).' },
        { q: 'Во сколько раз изменится период математического маятника, если длину его нити увеличить в 4 раза?', ok: 'Увеличится в 2 раза', bad: ['Уменьшится в 2 раза', 'Увеличится в 4 раза', 'Не изменится', 'Уменьшится в 4 раза'], exp: 'По формуле $T = 2\\pi\\sqrt{\\frac{l}{g}}$: $\\sqrt{4} = 2$ — период вырастет вдвое.' },
      ];
      const item = rng.pick(facts);
      const { options, answer } = buildShuffledSingle(rng, item.ok, item.bad);
      return { stem: item.q, options, answer, explanation: item.exp, difficulty };
    },
  },
  {
    id: 'physics.open-extra',
    subject: 'physics',
    topic: 'Термодинамика и МКТ',
    title: 'Развёрнутая задача: цепи, термодинамика и кинематика (ДИМ)',
    format: 'open',
    difficulty: [2, 3],
    weight: 1.0,
    generate(rng, { difficulty }) {
      const m = rng.int(1, 5);
      const dt = rng.pick([10, 20, 25, 40, 50]);
      const qKj = (4200 * m * dt) / 1000;
      const prompts = [
        {
          stem: `Сколько теплоты (в кДж) необходимо для нагревания $m = ${m}\\text{ кг}$ воды на $\\Delta t = ${dt}^\\circ\\text{C}$ (удельная теплоёмкость воды $c = 4200\\text{ Дж/(кг}\\cdot^\\circ\\text{C)}$)?`,
          ans: `<p>$Q = cm\\Delta t = 4200 \\cdot ${m} \\cdot ${dt} = ${4200 * m * dt}\\text{ Дж} = ${qKj}\\text{ кДж}$.</p>`,
        },
        {
          stem: `Тело брошено вертикально вверх с начальной скоростью $v_0 = ${dt}\\text{ м/с}$ ($g = 10\\text{ м/с}^2$). Найдите: 1) время подъёма до верхней точки; 2) максимальную высоту подъёма.`,
          ans: `<p>1. В верхней точке $v = 0 \\Rightarrow t = \\frac{v_0}{g} = \\frac{${dt}}{10} = ${dt / 10}\\text{ с}$.</p><p>2. $h_{\\max} = \\frac{v_0^2}{2g} = \\frac{${dt * dt}}{20} = ${(dt * dt) / 20}\\text{ м}$.</p>`,
        },
        {
          stem: `Замкнутая цепь состоит из источника с ЭДС $\\mathcal{E} = ${m * 6}\\text{ В}$, внутренним сопротивлением $r = 1\\text{ Ом}$ и внешнего резистора $R = 5\\text{ Ом}$. Найдите силу тока в цепи и напряжение на внешнем резисторе.`,
          ans: `<p>1. По закону Ома для полной цепи: $I = \\frac{\\mathcal{E}}{R + r} = \\frac{${m * 6}}{5 + 1} = ${m}\\text{ А}$.</p><p>2. Напряжение на внешнем участке: $U = IR = ${m} \\cdot 5 = ${m * 5}\\text{ В}$.</p>`,
        },
      ];
      const item = rng.pick(prompts);
      return {
        stem: item.stem,
        points: 2,
        answer: item.ans,
        rubric: '<b>2 балла:</b> верно записаны формулы и получены оба/итоговый ответ.<br><b>1 балл:</b> верная формула с арифметической ошибкой.<br><b>0 баллов:</b> неверный метод.',
        explanation: item.ans,
        difficulty,
      };
    },
  },
];
