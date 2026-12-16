# Self-Test Report: `biology` (Биология)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 19
- **Originals count**: 0 ({})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `biology.cell-organelles` | Цитология и строение клетки | `single` | 150/150 | YES | 149 | 0.7% | 0 |
| `biology.organelles-match` | Цитология и строение клетки | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `biology.genetics-cross` | Генетика и законы Менделя | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `biology.genetics-short` | Генетика и законы Менделя | `short` | 150/150 | YES | 7 | 95.3% | 0 |
| `biology.dna-chargaff` | ДНК, РНК и биосинтез белка | `short` | 150/150 | YES | 87 | 42% | 0 |
| `biology.human-anatomy` | Анатомия и физиология человека | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `biology.blood-circulation` | Анатомия и физиология человека | `order` | 150/150 | YES | 117 | 22% | 0 |
| `biology.botany-zoology` | Ботаника и зоология | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `biology.ecology-chains` | Эволюция и экология | `single` | 150/150 | YES | 143 | 4.7% | 0 |
| `biology.dna-rna-open` | ДНК, РНК и биосинтез белка | `open` | 150/150 | YES | 20 | 86.7% | 0 |
| `biology.ecology-open` | Эволюция и экология | `open` | 150/150 | YES | 8 | 94.7% | 0 |
| `biology.cell-extra` | Цитология и строение клетки | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `biology.anatomy-extra` | Анатомия и физиология человека | `single` | 150/150 | YES | 139 | 7.3% | 0 |
| `biology.botzoo-extra` | Ботаника и зоология | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `biology.evogen-extra` | Эволюция и экология | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `biology.atp-calc` | Цитология и строение клетки | `short` | 150/150 | YES | 33 | 78% | 0 |
| `biology.dna-length` | ДНК, РНК и биосинтез белка | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `biology.hormones-match` | Анатомия и физиология человека | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `biology.situation-open-extra` | Генетика и законы Менделя | `open` | 150/150 | YES | 8 | 94.7% | 0 |

### Generator Issues
#### `biology.genetics-short` (Число типов гамет и фенотипов (краткий ответ))
- *WARN*: Very low variety: only 7 unique tasks across 150 seeds

#### `biology.ecology-open` (Развёрнутая задача: расчёт биомассы по правилу 10%)
- *WARN*: Very low variety: only 8 unique tasks across 150 seeds

#### `biology.situation-open-extra` (Ситуационная задача по биологии (ДИМ))
- *WARN*: Very low variety: only 8 unique tasks across 150 seeds

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 30
- **Total raw points per exam**: 33
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/biology.json`)

- **File exists**: NO
- **Valid JSON**: NO
- **Total tasks**: 0
- **By PDF**: `{}`
- **Errors**: None
