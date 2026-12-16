# Self-Test Report: `geography` (География)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 18
- **Originals count**: 0 ({})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `geography.map-scale` | План, масштаб и координаты | `short` | 150/150 | YES | 71 | 52.7% | 0 |
| `geography.timezones` | План, масштаб и координаты | `single` | 150/150 | YES | 150 | 0% | 0 |
| `geography.relief-lapse` | Литосфера и рельеф | `single` | 150/150 | YES | 150 | 0% | 0 |
| `geography.pressure-calc` | Литосфера и рельеф | `short` | 150/150 | YES | 8 | 94.7% | 0 |
| `geography.climate-belts` | Атмосфера и климат | `single` | 150/150 | YES | 133 | 11.3% | 0 |
| `geography.humidity-calc` | Атмосфера и климат | `single` | 150/150 | YES | 148 | 1.3% | 0 |
| `geography.hydrosphere` | Гидросфера и Мировой океан | `single` | 150/150 | YES | 143 | 4.7% | 0 |
| `geography.rivers-match` | Гидросфера и Мировой океан | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `geography.azerbaijan-geo` | География Азербайджана | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `geography.population-demo` | Экономическая география и население | `single` | 150/150 | YES | 148 | 1.3% | 0 |
| `geography.az-regions-open` | География Азербайджана | `open` | 150/150 | YES | 5 | 96.7% | 0 |
| `geography.az-extra` | География Азербайджана | `single` | 150/150 | YES | 138 | 8% | 0 |
| `geography.world-extra` | Гидросфера и Мировой океан | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `geography.river-fall` | Гидросфера и Мировой океан | `short` | 150/150 | YES | 108 | 28% | 0 |
| `geography.azimuth-time` | План, масштаб и координаты | `single` | 150/150 | YES | 149 | 0.7% | 0 |
| `geography.moisture-calc` | Атмосфера и климат | `short` | 150/150 | YES | 31 | 79.3% | 0 |
| `geography.az-regions-match` | География Азербайджана | `match` | 150/150 | YES | 149 | 0.7% | 0 |
| `geography.situation-open-extra` | Экономическая география и население | `open` | 150/150 | YES | 8 | 94.7% | 0 |

### Generator Issues
#### `geography.pressure-calc` (Атмосферное давление и высота рельефа (краткий ответ))
- *WARN*: Very low variety: only 8 unique tasks across 150 seeds

#### `geography.az-regions-open` (Развёрнутая задача: природные зоны и экономика Азербайджана)
- *WARN*: Very low variety: only 5 unique tasks across 150 seeds

#### `geography.situation-open-extra` (Ситуационная задача по географии (ДИМ))
- *WARN*: Very low variety: only 8 unique tasks across 150 seeds

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 30
- **Total raw points per exam**: 33
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/geography.json`)

- **File exists**: NO
- **Valid JSON**: NO
- **Total tasks**: 0
- **By PDF**: `{}`
- **Errors**: None
