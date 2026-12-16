# Self-Test Report: `informatics` (Информатика)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 17
- **Originals count**: 0 ({})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `informatics.radix-single` | Системы счисления | `single` | 150/150 | YES | 150 | 0% | 0 |
| `informatics.radix-conv` | Системы счисления | `short` | 150/150 | YES | 106 | 29.3% | 0 |
| `informatics.info-volume` | Кодирование и объём информации | `single` | 150/150 | YES | 143 | 4.7% | 0 |
| `informatics.image-sound-short` | Кодирование и объём информации | `short` | 150/150 | YES | 27 | 82% | 0 |
| `informatics.boolean-logic` | Алгебра логики | `single` | 150/150 | YES | 150 | 0% | 0 |
| `informatics.logic-match` | Алгебра логики | `match` | 150/150 | YES | 150 | 0% | 0 |
| `informatics.python-trace` | Алгоритмы и программирование (Python) | `short` | 150/150 | YES | 90 | 40% | 0 |
| `informatics.algo-complexity` | Алгоритмы и программирование (Python) | `single` | 150/150 | YES | 150 | 0% | 0 |
| `informatics.sql-excel` | Базы данных и таблицы | `single` | 150/150 | YES | 146 | 2.7% | 0 |
| `informatics.networks-ip` | Компьютерные сети и Интернет | `single` | 150/150 | YES | 142 | 5.3% | 0 |
| `informatics.url-order` | Компьютерные сети и Интернет | `order` | 150/150 | YES | 119 | 20.7% | 0 |
| `informatics.algo-open` | Алгоритмы и программирование (Python) | `open` | 150/150 | YES | 9 | 94% | 0 |
| `informatics.python-while-str` | Алгоритмы и программирование (Python) | `single` | 150/150 | YES | 147 | 2% | 0 |
| `informatics.hardware-os` | Базы данных и таблицы | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `informatics.octal-short` | Системы счисления | `short` | 150/150 | YES | 78 | 48% | 0 |
| `informatics.excel-copy` | Базы данных и таблицы | `short` | 150/150 | YES | 18 | 88% | 0 |
| `informatics.open-extra` | Алгоритмы и программирование (Python) | `open` | 150/150 | YES | 8 | 94.7% | 0 |

### Generator Issues
#### `informatics.algo-open` (Развёрнутая задача: алгоритм на Python)
- *WARN*: Very low variety: only 9 unique tasks across 150 seeds

#### `informatics.open-extra` (Ситуационная задача по информатике (Python / сети / кодирование))
- *WARN*: Very low variety: only 8 unique tasks across 150 seeds

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 30
- **Total raw points per exam**: 33
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/informatics.json`)

- **File exists**: NO
- **Valid JSON**: NO
- **Total tasks**: 0
- **By PDF**: `{}`
- **Errors**: None
