# Self-Test Report: `en` (Английский язык)

- **Status**: **PASS**
- **Seeds per TaskType**: 150
- **Exam runs**: 10
- **TaskTypes count**: 37
- **Originals count**: 60 ({"Attestat_all_09.03.2026_1773051095.pdf":30,"Attestat_all_15.03.2026_1773569675.pdf":30})

## 1. TaskType Generators (150 seeds each)

| TaskType ID | Topic | Format | Valid / N | Determ. | Unique | Dup % | Errors |
|---|---|---|---|---|---|---|---|
| `en.listening-true` | Аудирование | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.listening-main` | Аудирование | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.listening-multi` | Аудирование | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.listening-qa` | Аудирование | `open` | 150/150 | YES | 30 | 80% | 0 |
| `en.listening-adj` | Аудирование | `short` | 150/150 | YES | 30 | 80% | 0 |
| `en.tenses` | Глагол и времена | `single` | 150/150 | YES | 146 | 2.7% | 0 |
| `en.passive` | Глагол и времена | `single` | 150/150 | YES | 147 | 2% | 0 |
| `en.modals` | Глагол и времена | `single` | 150/150 | YES | 138 | 8% | 0 |
| `en.nonfinite` | Глагол и времена | `single` | 150/150 | YES | 147 | 2% | 0 |
| `en.conditionals` | Глагол и времена | `single` | 150/150 | YES | 142 | 5.3% | 0 |
| `en.nouns` | Существительные, артикли и местоимения | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.articles` | Существительные, артикли и местоимения | `single` | 150/150 | YES | 142 | 5.3% | 0 |
| `en.pronouns` | Существительные, артикли и местоимения | `single` | 150/150 | YES | 140 | 6.7% | 0 |
| `en.quantifiers` | Существительные, артикли и местоимения | `single` | 150/150 | YES | 140 | 6.7% | 0 |
| `en.adjectives-adverbs` | Прилагательные, наречия и предлоги | `single` | 150/150 | YES | 140 | 6.7% | 0 |
| `en.prepositions` | Прилагательные, наречия и предлоги | `single` | 150/150 | YES | 140 | 6.7% | 0 |
| `en.questions` | Синтаксис и структура | `single` | 150/150 | YES | 145 | 3.3% | 0 |
| `en.subordinate-clauses` | Синтаксис и структура | `single` | 150/150 | YES | 128 | 14.7% | 0 |
| `en.word-order` | Синтаксис и структура | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.sentence-order` | Синтаксис и структура | `order` | 150/150 | YES | 145 | 3.3% | 0 |
| `en.conjunctions` | Синтаксис и структура | `single` | 150/150 | YES | 140 | 6.7% | 0 |
| `en.agreement` | Синтаксис и структура | `single` | 150/150 | YES | 137 | 8.7% | 0 |
| `en.reported-speech` | Синтаксис и структура | `single` | 150/150 | YES | 134 | 10.7% | 0 |
| `en.vocab-definitions` | Лексика и словообразование | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.vocab-match` | Лексика и словообразование | `match` | 150/150 | YES | 150 | 0% | 0 |
| `en.vocab-antonyms` | Лексика и словообразование | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.vocab-context` | Лексика и словообразование | `single` | 150/150 | YES | 144 | 4% | 0 |
| `en.word-formation` | Лексика и словообразование | `single` | 150/150 | YES | 142 | 5.3% | 0 |
| `en.dialogues` | Функциональный язык | `single` | 150/150 | YES | 135 | 10% | 0 |
| `en.reading-true` | Чтение | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.reading-complete` | Чтение | `single` | 150/150 | YES | 149 | 0.7% | 0 |
| `en.reading-detail` | Чтение | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.reading-main` | Чтение | `single` | 150/150 | YES | 150 | 0% | 0 |
| `en.reading-definition` | Чтение | `short` | 150/150 | YES | 28 | 81.3% | 0 |
| `en.reading-synonym` | Чтение | `short` | 150/150 | YES | 28 | 81.3% | 0 |
| `en.reading-paraphrase` | Чтение | `open` | 150/150 | YES | 14 | 90.7% | 0 |
| `en.reading-opinion` | Чтение | `open` | 150/150 | YES | 14 | 90.7% | 0 |

## 2. Exam Builder (`buildExam`)

- **Runs tested**: 10/10
- **Deterministic**: YES
- **Task count per exam**: 30
- **Total raw points per exam**: 37
- **Score check**: 0 pts → 0, full pts → 100
- **Errors**: None

## 3. Originals (`site/data/original/en.json`)

- **File exists**: YES
- **Valid JSON**: YES
- **Total tasks**: 60
- **By PDF**: `{"Attestat_all_09.03.2026_1773051095.pdf":30,"Attestat_all_15.03.2026_1773569675.pdf":30}`
- **Errors**: None
