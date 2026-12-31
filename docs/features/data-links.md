# Привязки данных

При импорте сравните текст ячейки в книге и таблице редактора.
Статус изменения данных проверяйте отдельно от сохранности текста.

```json
[
  {
    "id": "LINK-TEXT-SUFFIX",
    "statement": "При привязке и обновлении строка 12$ сохраняет суффикс. Замена на 12; должна переноситься после обновления.",
    "status": "accepted",
    "source": "https://tracker.example.internal/online/?IM_TASK=chat34418&IM_MESSAGE=1066806",
    "applies_to": "Редактор MS Office, привязка данных XLSX",
    "case_ids": ["SD-19112-01"],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-14"
  },
  {
    "id": "LINK-EMPTY-STATUS",
    "statement": "При пустой ячейке данных возможен статус user сразу после привязки. Пользователь подтвердил известное поведение. Это не признак потери суффикса.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/feddcf8/docs/qa/excel-link-status-2026-12-14.md",
    "applies_to": "Windows Excel 16.0 build 20625, Slider Diagram 12.1.0.0",
    "case_ids": ["SD-19112-01"],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-14"
  }
]
```
