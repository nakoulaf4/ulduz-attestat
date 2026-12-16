# Self-Test Report: `chemistry` (Химия)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 16
- **Originals count**: 0 ({})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `chemistry.atom-structure` | Строение атома и Периодический закон | `single` | 150/150 | YES | 147 | 2% | 0 |
| `chemistry.bond-types` | Химическая связь и степени окисления | `single` | 150/150 | YES | 138 | 8% | 0 |
| `chemistry.oxidation-state` | Химическая связь и степени окисления | `short` | 150/150 | YES | 10 | 93.3% | 0 |
| `chemistry.molar-mass` | Молярная масса и расчёты по формулам | `short` | 150/150 | YES | 55 | 63.3% | 0 |
| `chemistry.mass-fraction` | Молярная масса и расчёты по формулам | `single` | 150/150 | YES | 148 | 1.3% | 0 |
| `chemistry.solutions-percent` | Растворы и концентрация | `single` | 150/150 | YES | 150 | 0% | 0 |
| `chemistry.reactions-single` | Классы неорганических соединений и реакции | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `chemistry.inorganic-classes` | Классы неорганических соединений и реакции | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `chemistry.hydrocarbons` | Органическая химия | `single` | 150/150 | YES | 148 | 1.3% | 0 |
| `chemistry.dilution-open` | Растворы и концентрация | `open` | 150/150 | YES | 12 | 92% | 0 |
| `chemistry.organic-open` | Органическая химия | `open` | 150/150 | YES | 12 | 92% | 0 |
| `chemistry.facts-extra` | Классы неорганических соединений и реакции | `single` | 150/150 | YES | 141 | 6% | 0 |
| `chemistry.molarity-density` | Растворы и концентрация | `single` | 150/150 | YES | 148 | 1.3% | 0 |
| `chemistry.valence-short` | Строение атома и Периодический закон | `short` | 150/150 | YES | 15 | 90% | 0 |
| `chemistry.organic-match` | Органическая химия | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `chemistry.situation-open-extra` | Классы неорганических соединений и реакции | `open` | 150/150 | YES | 6 | 96% | 0 |

### Generator Issues
#### `chemistry.situation-open-extra` (Ситуационная расчётная задача по химии (ДИМ))
- *WARN*: Very low variety: only 6 unique tasks across 150 seeds

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 30
- **Total raw points per exam**: 33
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/chemistry.json`)

- **File exists**: NO
- **Valid JSON**: NO
- **Total tasks**: 0
- **By PDF**: `{}`
- **Errors**: None
