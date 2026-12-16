# Self-Test Report: `math` (Математика)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 60
- **Originals count**: 50 ({"Attestat_all_09.03.2026_1773051095.pdf":25,"Attestat_all_15.03.2026_1773569675.pdf":25})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `math.interval-count` | Числа, дроби и проценты | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.fractions-percent` | Числа, дроби и проценты | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.percent-word` | Числа, дроби и проценты | `short` | 150/150 | YES | 150 | 0% | 0 |
| `math.train-motion` | Числа, дроби и проценты | `short` | 150/150 | YES | 140 | 6.7% | 0 |
| `math.sets-ops` | Множества | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.venn-ineq` | Множества | `short` | 150/150 | YES | 150 | 0% | 0 |
| `math.combinatorics` | Комбинаторика, вероятность и статистика | `single` | 150/150 | YES | 146 | 2.7% | 0 |
| `math.probability-subsets` | Комбинаторика, вероятность и статистика | `single` | 150/150 | YES | 147 | 2% | 0 |
| `math.probability-digits` | Комбинаторика, вероятность и статистика | `short` | 150/150 | YES | 60 | 60% | 0 |
| `math.gcd-lcm` | Числа, дроби и проценты | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.statistics` | Комбинаторика, вероятность и статистика | `short` | 150/150 | YES | 150 | 0% | 0 |
| `math.diff-squares-eval` | Алгебраические выражения | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.poly-factor` | Алгебраические выражения | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.rational-simplify` | Алгебраические выражения | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.real-power` | Степени и логарифмы | `single` | 150/150 | YES | 147 | 2% | 0 |
| `math.abs-eval` | Алгебраические выражения | `short` | 150/150 | YES | 149 | 0.7% | 0 |
| `math.log-eval` | Степени и логарифмы | `short` | 150/150 | YES | 145 | 3.3% | 0 |
| `math.log-equation` | Степени и логарифмы | `short` | 150/150 | YES | 47 | 68.7% | 0 |
| `math.linear-ineq` | Неравенства | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.exp-ineq` | Неравенства | `short` | 150/150 | YES | 43 | 71.3% | 0 |
| `math.quad-ineq` | Неравенства | `short` | 150/150 | YES | 101 | 32.7% | 0 |
| `math.rational-motion-eq` | Уравнения и системы уравнений | `short` | 150/150 | YES | 129 | 14% | 0 |
| `math.linear-eq-table` | Уравнения и системы уравнений | `short` | 150/150 | YES | 145 | 3.3% | 0 |
| `math.linear-system-word` | Уравнения и системы уравнений | `short` | 150/150 | YES | 146 | 2.7% | 0 |
| `math.arith-prog-diff` | Прогрессии | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.arith-prog-sum` | Прогрессии | `short` | 150/150 | YES | 106 | 29.3% | 0 |
| `math.vieta-quad` | Уравнения и системы уравнений | `short` | 150/150 | YES | 90 | 40% | 0 |
| `math.geom-prog` | Прогрессии | `short` | 150/150 | YES | 65 | 56.7% | 0 |
| `math.func-eval` | Функции и графики | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.coords-quadrant` | Метод координат | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.midpoint-param` | Метод координат | `short` | 150/150 | YES | 148 | 1.3% | 0 |
| `math.parabola-right-tri` | Функции и графики | `short` | 150/150 | YES | 16 | 89.3% | 0 |
| `math.trig-sum-prod` | Тригонометрия | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.trig-special-val` | Тригонометрия | `single` | 150/150 | YES | 146 | 2.7% | 0 |
| `math.trig-quadrant-signs` | Тригонометрия | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.trig-half-angle` | Тригонометрия | `single` | 150/150 | YES | 146 | 2.7% | 0 |
| `math.trig-equation` | Тригонометрия | `single` | 150/150 | YES | 148 | 1.3% | 0 |
| `math.parallel-angles` | Планиметрия | `short` | 150/150 | YES | 13 | 91.3% | 0 |
| `math.right-tri-trig` | Планиметрия | `single` | 150/150 | YES | 138 | 8% | 0 |
| `math.tri-similarity` | Планиметрия | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.ships-similarity` | Планиметрия | `short` | 150/150 | YES | 34 | 77.3% | 0 |
| `math.bisector-area` | Планиметрия | `short` | 150/150 | YES | 82 | 45.3% | 0 |
| `math.rect-perimeter` | Планиметрия | `single` | 150/150 | YES | 149 | 0.7% | 0 |
| `math.polygon-diagonals` | Планиметрия | `single` | 150/150 | YES | 139 | 7.3% | 0 |
| `math.trapezoid-area` | Планиметрия | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.circle-inscribed-angles` | Планиметрия | `single` | 150/150 | YES | 144 | 4% | 0 |
| `math.circle-tangent-secant` | Планиметрия | `short` | 150/150 | YES | 25 | 83.3% | 0 |
| `math.prism-base` | Стереометрия | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.prism-lateral` | Стереометрия | `short` | 150/150 | YES | 132 | 12% | 0 |
| `math.cone-angle` | Стереометрия | `short` | 150/150 | YES | 62 | 58.7% | 0 |
| `math.cone-rotation` | Стереометрия | `short` | 150/150 | YES | 18 | 88% | 0 |
| `math.vectors-2d` | Векторы | `single` | 150/150 | YES | 149 | 0.7% | 0 |
| `math.cylinder-sphere` | Стереометрия | `short` | 150/150 | YES | 89 | 40.7% | 0 |
| `math.derivative-point` | Производная и интеграл | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.tangent-slope` | Производная и интеграл | `short` | 150/150 | YES | 150 | 0% | 0 |
| `math.definite-integral` | Производная и интеграл | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.complex-ops` | Комплексные числа | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.circle-equation` | Метод координат | `single` | 150/150 | YES | 150 | 0% | 0 |
| `math.mixture-work` | Уравнения и системы уравнений | `short` | 150/150 | YES | 33 | 78% | 0 |
| `math.extremum-short` | Производная и интеграл | `short` | 150/150 | YES | 62 | 58.7% | 0 |

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 25
- **Total raw points per exam**: 32
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/math.json`)

- **File exists**: YES
- **Valid JSON**: YES
- **Total tasks**: 50
- **By PDF**: `{"Attestat_all_09.03.2026_1773051095.pdf":25,"Attestat_all_15.03.2026_1773569675.pdf":25}`
- **Errors**: None
