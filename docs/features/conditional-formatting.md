# Условное форматирование

Сравните заливку каждой ячейки с отображением в исходной книге.
Одинаковое количество цветов не гарантирует их правильного распределения.

## Бэклог разработки · [29482](https://tracker.example.internal/company/personal/user/7768/tasks/task/view/29482/)

17.12.2026 пользователь подтвердил публикацию обоих сообщений. В QA учитываем
два открытых дефекта: округление цвета R2 и нарушение приоритета правил T2.
Они не блокируют 29182. Для ретеста сохранены [примеры R2 и T2 при
переносе из Excel в PowerPoint](https://gitlab.example.internal/autotests/charts-autotests/-/blob/main/docs/bugs/29182-scale-midpoint.md).
После исправления сравните видимые цвета с листом Excel при импорте из открытой
и закрытой книги, затем повторите сравнение после открытия сохранённого PPTX.

```json
[
  {
    "id": "CF-29168-DELETE",
    "statement": "Критерий протокола CF-29168-01 выполнен: фон ячеек обновился сразу после подтверждения удаления локального правила.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/9caaeb50788b5a1746c90048ec867942a89e9b54/docs/qa/29168-r7.md",
    "applies_to": "29168, Windows x64, Р-7 Презентации 2026.3.1.3906, Slider Diagram 12.1.2, вложение 98846",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-18"
  },
  {
    "id": "R7-CF-01",
    "statement": "При импорте закрытой книги одно правило заливки B2:B4 появляется дважды. После удаления первой копии заливка остаётся.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/d3701a400d92f833e05416ce4d119e8c040ec1c4/docs/bugs/29168-cf.md",
    "applies_to": "29168, Windows x64, Р-7 Таблицы и Презентации 2026.3.1.3906, Slider Diagram 12.1.2, вложение 98846",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-18"
  },
  {
    "id": "R7-CF-02",
    "statement": "При импорте закрытой книги средний цвет шкалы H3 меняется с #5E80A2 на #5F81A3.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/d3701a400d92f833e05416ce4d119e8c040ec1c4/docs/bugs/29168-cf.md",
    "applies_to": "29168, Windows x64, Р-7 Таблицы и Презентации 2026.3.1.3906, Slider Diagram 12.1.2, вложение 98846",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-18"
  },
  {
    "id": "CF-29482-SCALE-MIDPOINT",
    "statement": "Открытый баг бэклога разработки 29482. В R2 при значении 5 на чёрно-белой шкале 0–10 Excel показывает #7F7F7F, диаграмма в PowerPoint — #808080. При ретесте требуется точное совпадение с Excel.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/2e709d5/docs/bugs/29182-scale-midpoint.md",
    "applies_to": "29482, выявлено в 29182, MS Office Slider Diagram 12.1.0, Windows x64 и macOS, Excel → PowerPoint",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-16"
  },
  {
    "id": "CF-29482-STOP-IF-TRUE",
    "statement": "Открытый баг бэклога разработки 29482. В T2 правило шрифта с stopIfTrue должно остановить красную заливку. Видимый фон Excel #123456, в PowerPoint #FF0000. При ретесте T2 должна остаться #123456, контрольная U2 — #FF0000. Разница 9 и 7 правил относится к конкретной книге на Mac, а не к числу поддерживаемых типов.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/2e709d5/docs/bugs/29182-excel-mac-local-cf.md",
    "applies_to": "29482, выявлено в 29182, MS Office Slider Diagram 12.1.0, Windows x64 и macOS, Excel → PowerPoint",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-16"
  },
  {
    "id": "CF-HOST-PAIRS",
    "statement": "Проверять Excel → PowerPoint и Р‑7 Таблицы → Р‑7 Презентации. Перенос между пакетами в приёмку не входит.",
    "status": "accepted",
    "source": "https://gitlab.example.internal/autotests/slider-charts-control-plane/-/blob/b6fec6c/AGENTS.md",
    "applies_to": "Перенос данных из таблиц в презентации",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-14"
  },
  {
    "id": "CF-MAC-29182-MS",
    "statement": "Для листа из Excel заливки I2 (равенство среднему), D2 и K2 (верхние и нижние 10%) красные в обоих хостах. В R2 модель сохранила #808080 вместо #7F7F7F. В T2 при значении 5 правило шрифта с stopIfTrue блокирует красную заливку. На листе Excel и в локальной модели фон #123456, в PowerPoint #FF0000. Для T2 проверять видимый фон: DisplayFormat вернул красный вопреки снимку. U2 красная в обоих. При известном предупреждении старого документа проверить вкладку, при её отсутствии подключить Slider Diagram в надстройках, открыть и закрыть «Аккаунт» и повторить сценарий.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/4317b9b/docs/qa/29182-ms-macos-2026-12-16.md",
    "applies_to": "29182, macOS 27.2.1, MS 12.1.0 e7071e95, Excel локально и Excel → PowerPoint 16.115.3",
    "case_ids": ["CF-AVERAGE-INCLUSIVE-001", "CF-TOP-PERCENT-001"],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-16"
  },
  {
    "id": "CF-MAC-29182-VISIBLE",
    "statement": "При сравнении с листом Excel снять выделение, для обоих концов градиента выбрать заливку из таблицы, яркость и прозрачность 0%. В редакторе и после перезапуска Office T2 тёмная в Excel и красная в PowerPoint, U2 красная в обоих. R2 на листе #7F7F7F, на обеих диаграммах #808080. Сверены три позиции по снимкам без масштабирования.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/cc89ef7/docs/bugs/29182-excel-mac-local-cf.md",
    "applies_to": "29182, macOS 27.2.1, MS 12.1.0 e7071e95, Excel локально и открытый Excel → PowerPoint 16.115.3",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-16"
  },
  {
    "id": "CF-BOUNDARIES-RECHECK",
    "statement": "Требуется проверить I2 (равенство среднему) и D2/K2 (верхние и нижние 10%) на книгах своего пакета. Различия 19 из 21 цвета между пакетами исключены из вердикта.",
    "status": "gap",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/4098518/docs/qa/conditional-formatting-2026-12-14.md",
    "applies_to": "Обе пары из CF-HOST-PAIRS, релиз 29182",
    "case_ids": ["CF-AVERAGE-INCLUSIVE-001", "CF-TOP-PERCENT-001"],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-14"
  }
]
```
