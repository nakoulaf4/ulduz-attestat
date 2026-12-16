# Self-Test Report: `history` (История)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 19
- **Originals count**: 0 ({})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `history.ancient-az` | Древний Азербайджан (Атропатена и Кавказская Албания) | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `history.medieval-az` | Средневековый Азербайджан (Ширваншахи и Сефевиды) | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `history.dynasties-match` | Средневековый Азербайджан (Ширваншахи и Сефевиды) | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `history.khanates-19c` | Ханства и XIX век | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `history.adr-20c` | АДР (1918–1920) и XX век | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `history.chronology-order` | АДР (1918–1920) и XX век | `order` | 150/150 | YES | 150 | 0% | 0 |
| `history.modern-az` | Независимый Азербайджан и современность | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `history.dates-short` | Независимый Азербайджан и современность | `short` | 150/150 | YES | 9 | 94% | 0 |
| `history.world-history` | Всемирная история | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `history.source-open` | Всемирная история | `open` | 150/150 | YES | 3 | 98% | 0 |
| `history.ancient-extra` | Древний Азербайджан (Атропатена и Кавказская Албания) | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `history.medieval-extra` | Средневековый Азербайджан (Ширваншахи и Сефевиды) | `single` | 150/150 | YES | 139 | 7.3% | 0 |
| `history.khanates-extra` | Ханства и XIX век | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `history.modern-extra` | Независимый Азербайджан и современность | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `history.world-extra` | Всемирная история | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `history.treaties-match` | Ханства и XIX век | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `history.chronology-extra` | Независимый Азербайджан и современность | `order` | 150/150 | YES | 150 | 0% | 0 |
| `history.dates-extra` | Средневековый Азербайджан (Ширваншахи и Сефевиды) | `short` | 150/150 | YES | 13 | 91.3% | 0 |
| `history.source-open-extra` | АДР (1918–1920) и XX век | `open` | 150/150 | YES | 10 | 93.3% | 0 |

### Generator Issues
#### `history.dates-short` (Ключевые годы истории Азербайджана (краткий ответ))
- *WARN*: Very low variety: only 9 unique tasks across 150 seeds

#### `history.source-open` (Развёрнутый анализ исторического события)
- *WARN*: Very low variety: only 3 unique tasks across 150 seeds

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 30
- **Total raw points per exam**: 33
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/history.json`)

- **File exists**: NO
- **Valid JSON**: NO
- **Total tasks**: 0
- **By PDF**: `{}`
- **Errors**: None
