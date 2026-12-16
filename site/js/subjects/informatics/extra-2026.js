// Expanded DİM 2025–2026 Informatics task banks (Group I Rİ):
// Python lists/strings/while, audio file volume, Excel IF/COUNTIF, octal/binary arithmetic, hardware/OS & open tasks.

import { buildNumericSingle, buildShuffledSingle } from '../_shared/block-helpers.js';

const EXTRA_INFO_OPEN = [
  {
    stem: 'Напишите программу на Python, которая находит <b>количество чётных чисел</b> в списке <code>nums = [3, 8, 12, 5, 19, 24, 7, 10]</code>, и укажите выведенный результат.',
    ans: '<p><code>nums = [3, 8, 12, 5, 19, 24, 7, 10]</code><br><code>cnt = 0</code><br><code>for x in nums:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;if x % 2 == 0:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cnt += 1</code><br><code>print(cnt)</code></p><p>Ответ: <b>4</b> (числа 8, 12, 24, 10).</p>',
  },
  {
    stem: 'Переведите десятичное число $173_{10}$ в <b>двоичную</b> и <b>шестнадцатеричную</b> системы счисления, показав ход решения.',
    ans: '<p>1. $173 = 128 + 32 + 8 + 4 + 1 = 10101101_2$.</p><p>2. Делим на 4-битные тетрады: $1010_2 = 10 = A_{16}$, $1101_2 = 13 = D_{16} \\Rightarrow AD_{16}$.</p>',
  },
  {
    stem: 'Растровое изображение размером $512 \\times 256$ пикселей занимает в памяти без сжатия ровно $64\\text{ Кбайт}$. Определите максимальное возможное число цветов в палитре изображения.',
    ans: '<p>1. Объём в битах: $I = 64 \\cdot 1024 \\cdot 8 = 524\\,288\\text{ бит}$.</p><p>2. Число пикселей: $512 \\cdot 256 = 131\\,072$.</p><p>3. Глубина цвета: $i = \\frac{524\\,288}{131\\,072} = 4\\text{ бита} \\Rightarrow N = 2^4 = 16$ цветов.</p>',
  },
  {
    stem: 'Что выведет следующая программа на Python? Объясните по шагам:<br><code>s = "AZERBAIJAN"</code><br><code>print(len(s), s[0:4], s[-3:])</code>',
    ans: '<p>1. <code>len(s)</code> = <b>10</b> символов.</p><p>2. Срез <code>s[0:4]</code> берёт индексы 0, 1, 2, 3 → <b>AZER</b>.</p><p>3. Срез <code>s[-3:]</code> берёт последние 3 символа → <b>JAN</b>.</p><p>Итоговый вывод: <code>10 AZER JAN</code>.</p>',
  },
  {
    stem: 'Постройте таблицу истинности или упростите логическое выражение $F = \\neg(A \\lor B) \\land (A \\lor C)$ (по закону де Моргана) и укажите, при каких значениях $A, B, C$ оно истинно ($F = 1$).',
    ans: '<p>1. По закону де Моргана $\\neg(A \\lor B) = \\neg A \\land \\neg B$.</p><p>2. Чтобы $\\neg A \\land \\neg B = 1$, нужно $A = 0$ и $B = 0$.</p><p>3. Тогда $(0 \\lor C) = C = 1$. Единственный набор: <b>$A = 0, B = 0, C = 1$</b>.</p>',
  },
  {
    stem: 'Напишите программу на Python, которая вычисляет <b>факториал</b> числа $n = 6$ ($6! = 1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6$) с помощью цикла, и укажите итоговое значение.',
    ans: '<p><code>fact = 1</code><br><code>for i in range(1, 7):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;fact *= i</code><br><code>print(fact)</code></p><p>Ответ: <b>720</b>.</p>',
  },
  {
    stem: 'Моноаудиофайл записывается с частотой дискретизации $16\\,000\\text{ Гц}$ и глубиной кодирования $16\\text{ бит}$ в течение $32\\text{ секунд}$. Вычислите размер файла в килобайтах (без сжатия).',
    ans: '<p>1. $I = f \\cdot i \\cdot t \\cdot k = 16\\,000 \\cdot 16 \\cdot 32 \\cdot 1\\text{ бит}$.</p><p>2. В Кбайтах: $\\frac{16\\,000 \\cdot 2 \\cdot 32}{1024} = \\frac{16\\,000 \\cdot 64}{1024} = \\frac{16\\,000}{16} = 1000\\text{ Кбайт}$.</p>',
  },
  {
    stem: 'Объясните разницу между <b>оперативной памятью (RAM)</b> и <b>постоянной памятью (ROM / SSD)</b> компьютера, указав два отличия (энергозависимость, назначение или скорость).',
    ans: '<p>1. <b>RAM (ОЗУ):</b> энергозависимая память (данные стираются при выключении питания), очень быстрая, хранит запущенные программы и текущие данные для процессора.</p><p>2. <b>ROM / SSD:</b> энергонезависимая память (данные сохраняются без питания), хранит прошивку BIOS/UEFI (ROM) и ОС/файлы пользователя (SSD).</p>',
  },
];

export const extraInformaticsTypes = [
  {
    id: 'informatics.python-while-str',
    subject: 'informatics',
    topic: 'Алгоритмы и программирование (Python)',
    title: 'Цикл while, условный оператор и списки в Python',
    format: 'single',
    difficulty: [2, 3],
    weight: 1.5,
    generate(rng, { difficulty }) {
      const mode = rng.pick(['while', 'list-sum', 'str-len']);
      if (mode === 'while') {
        const start = rng.int(1, 4);
        const add = rng.int(2, 4);
        const limit = rng.int(12, 22);
        let x = start;
        let cnt = 0;
        while (x < limit) {
          x += add;
          cnt++;
        }
        const { options, answer } = buildNumericSingle(rng, x, '', [limit, x - add, x + add, cnt]);
        return {
          stem: `Что выведет фрагмент кода на Python?<br><code>x = ${start}</code><br><code>while x &lt; ${limit}:</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;x += ${add}</code><br><code>print(x)</code>`,
          options,
          answer,
          explanation: `Цикл выполнится $${cnt}$ раз(а), пока $x$ не станет $\\ge ${limit}$: итог <code>${x}</code>.`,
          difficulty,
        };
      }
      if (mode === 'list-sum') {
        const a = rng.int(2, 10);
        const b = rng.int(11, 20);
        const c = rng.int(2, 10);
        const d = rng.int(11, 20);
        const thr = 10;
        const ans = b + d;
        const { options, answer } = buildNumericSingle(rng, ans, '', [a + c, a + b + c + d, 2, ans + a]);
        return {
          stem: `Чему равно значение <code>res</code> после выполнения кода?<br><code>arr = [${a}, ${b}, ${c}, ${d}]</code><br><code>res = sum(x for x in arr if x &gt; ${thr})</code>`,
          options,
          answer,
          explanation: `Суммируются только элементы строго больше 10: $${b} + ${d} = ${ans}$.`,
          difficulty,
        };
      }
      const words = [
        ['INFORMATIKA', 2, 7],
        ['ALGORITM', 1, 5],
        ['PROGRAMMING', 3, 8],
        ['AZERBAIJAN', 0, 5],
        ['PYTHONCODE', 4, 10],
        ['DATABASE', 2, 6],
      ];
      const [w, i1, i2] = rng.pick(words);
      const ans = w.slice(i1, i2);
      const dists = [w.slice(i1, i2 + 1), w.slice(Math.max(0, i1 - 1), i2), w.slice(i1 + 1, i2), w.slice(0, i2 - i1)];
      const { options, answer } = buildShuffledSingle(rng, `<code>${ans}</code>`, dists.filter((d) => d && d !== ans).map((d) => `<code>${d}</code>`).concat([`<code>${w}</code>`, `<code>${w.slice(0, 3)}</code>`]));
      return {
        stem: `Какую строку вернёт срез Python <code>"${w}"[${i1}:${i2}]</code>?`,
        options,
        answer,
        explanation: `Срез <code>[${i1}:${i2}]</code> берёт символы с индекса $${i1}$ включительно до $${i2}$ не включительно → <code>${ans}</code>.`,
        difficulty,
      };
    },
  },
  {
    id: 'informatics.hardware-os',
    subject: 'informatics',
    topic: 'Базы данных и таблицы',
    title: 'Архитектура ПК, Excel (ЕСЛИ/СЧЁТЕСЛИ) и файловые системы',
    format: 'single',
    difficulty: [1, 3],
    weight: 1.4,
    generate(rng, { difficulty }) {
      const bank = [
        { q: 'Какое устройство компьютера выполняет арифметические и логические операции и управляет выполнением программ?', ok: 'Центральный процессор (CPU)', bad: ['Жёсткий диск (HDD)', 'Блок питания', 'Сетевая карта', 'Плоттер'], exp: 'Центральный процессор (АЛУ + УУ) — главный вычислительный и управляющий компонент ПК.' },
        { q: 'Какая память является энергозависимой (теряет содержимое при выключении питания)?', ok: 'Оперативная память (RAM)', bad: ['ПЗУ (ROM)', 'SSD-накопитель', 'Флеш-память USB', 'Оптический диск'], exp: 'RAM очищается при отключении электропитания.' },
        { q: 'В Excel формула <code>=ЕСЛИ(A1&gt;50; "Сдал"; "Нет")</code> при <code>A1 = 72</code> вернёт:', ok: 'Сдал', bad: ['Нет', '72', 'ИСТИНА', '50'], exp: 'Условие $72 > 50$ истинно, поэтому возвращается первый аргумент — «Сдал».' },
        { q: 'Какой протокол используется для отправки электронной почты (e-mail)?', ok: 'SMTP', bad: ['FTP', 'HTTP', 'DNS', 'DHCP'], exp: 'SMTP (Simple Mail Transfer Protocol) — протокол отправки писем; POP3/IMAP — получения.' },
        { q: 'Какое максимальное число можно записать в одном байте (8 бит без знака)?', ok: '255', bad: ['256', '128', '127', '512'], exp: '8 бит кодируют $2^8 = 256$ значений от $0$ до $255$.' },
        { q: 'Какая из следующих записей НЕ может быть корректным IPv4-адресом?', ok: '<code>192.168.300.12</code>', bad: ['<code>192.168.1.1</code>', '<code>10.0.0.254</code>', '<code>127.0.0.1</code>', '<code>172.16.45.0</code>'], exp: 'Каждый из 4 октетов IPv4 должен лежать в диапазоне $0\\dots 255$; число $300$ недопустимо.' },
        { q: 'Что определяет первичный ключ (PRIMARY KEY) в таблице реляционной базы данных?', ok: 'Уникальный идентификатор каждой записи (строки)', bad: ['Цвет оформления таблицы', 'Максимальный размер файла', 'Повторяющееся текстовое примечание', 'Пароль администратора'], exp: 'Первичный ключ однозначно идентифицирует каждую строку и не может содержать повторов или NULL.' },
      ];
      const item = rng.pick(bank);
      const { options, answer } = buildShuffledSingle(rng, item.ok, item.bad);
      return { stem: item.q, options, answer, explanation: item.exp, difficulty };
    },
  },
  {
    id: 'informatics.octal-short',
    subject: 'informatics',
    topic: 'Системы счисления',
    title: 'Восьмеричная и шестнадцатеричная системы (краткий ответ)',
    format: 'short',
    difficulty: [1, 3],
    weight: 1.0,
    generate(rng, { difficulty }) {
      const val = rng.int(16, 120);
      const oct = val.toString(8);
      return {
        stem: `Переведите восьмеричное число $${oct}_8$ в десятичную систему счисления.`,
        answer: String(val),
        explanation: `Раскладывая по степеням 8, получаем $${oct}_8 = ${val}_{10}$.`,
        difficulty,
      };
    },
  },
  {
    id: 'informatics.excel-copy',
    subject: 'informatics',
    topic: 'Базы данных и таблицы',
    title: 'Аудиофайл: расчёт объёма звука (краткий ответ)',
    format: 'short',
    difficulty: [2, 3],
    weight: 1.0,
    generate(rng, { difficulty }) {
      const f = rng.pick([8000, 16000, 32000]);
      const iBytes = rng.pick([1, 2]);
      const iBits = iBytes * 8;
      const t = rng.pick([16, 32, 64]);
      const kb = (f * iBytes * t) / 1024;
      if (!Number.isInteger(kb)) {
        const kb2 = (16000 * 2 * 32) / 1024;
        return {
          stem: `Одноканальная (моно) аудиозапись длительностью $32\\text{ с}$ оцифрована с частотой $16\\,000\\text{ Гц}$ и разрешением $16\\text{ бит}$. Найдите её объём в Кбайтах.`,
          answer: String(kb2),
          explanation: `$I = \\frac{16\\,000 \\cdot 2 \\cdot 32}{1024} = ${kb2}\\text{ Кбайт}$.`,
          difficulty,
        };
      }
      return {
        stem: `Одноканальная (моно) аудиозапись длительностью $${t}\\text{ с}$ оцифрована с частотой $${f.toLocaleString('en-US').replace(/,/g, '\\,')}\\text{ Гц}$ и глубиной $${iBits}\\text{ бит}$. Найдите объём файла в Кбайтах.`,
        answer: String(kb),
        explanation: `$I = \\frac{${f} \\cdot ${iBytes}\\text{ байт} \\cdot ${t}}{1024} = ${kb}\\text{ Кбайт}$.`,
        difficulty,
      };
    },
  },
  {
    id: 'informatics.open-extra',
    subject: 'informatics',
    topic: 'Алгоритмы и программирование (Python)',
    title: 'Ситуационная задача по информатике (Python / сети / кодирование)',
    format: 'open',
    difficulty: [2, 3],
    weight: 1.0,
    generate(rng, { difficulty }) {
      const item = rng.pick(EXTRA_INFO_OPEN);
      return {
        stem: item.stem,
        points: 2,
        answer: item.ans,
        rubric: '<b>2 балла:</b> полный, точный алгоритм/расчёт и верный ответ.<br><b>1 балл:</b> верная логика с мелкой неточностью.<br><b>0 баллов:</b> неверное решение.',
        explanation: item.ans,
        difficulty,
      };
    },
  },
];
