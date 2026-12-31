# Сводные таблицы 28670 и линии 29052

[Ретест Windows 22 декабря](https://gitlab.example.internal/autotests/charts-autotests/-/blob/bb50980/docs/qa/28670-windows-98994.md):
на 98994 и 98996 дроби сводной сохраняются. В PowerPoint 98994 при
массовом обновлении обычных связей сверять каждый слайд с источником,
включая копии после вставки. Статус «Данные актуальны» оказался ошибочным.

При повторной проверке 28670 обязательна [21196 из группы «Обратная связь»](https://tracker.example.internal/company/personal/user/7768/tasks/task/view/21196/).
[Контекст 22 декабря и критерии Windows](https://gitlab.example.internal/autotests/slider-charts-control-plane/-/blob/f0daca4/docs/slider-diagram-autotests/28670-context-delta-2026-12-22.md):
проверить отзывчивость Excel при открытии книги и при привязке данных.
Сравнить файлы от 10 МБ с формулами, ссылками и разным числом имён.
Отдельно измерить открытый и закрытый источник. Предел пока не установлен.

При сокращении числа категорий проверьте и видимые линии, и объекты в файле.
После открытия расширьте диапазон. Отдельно проверьте, можно ли создать
линию сразу за краем оси. Для импорта сводной сравните всю таблицу и D8.

[Общий план и номера сценариев](https://gitlab.example.internal/autotests/charts-autotests/-/blob/8ca0db8/docs/qa/28670-29052-design.md) ·
[Книги Excel и эталонные значения](https://gitlab.example.internal/autotests/charts-autotests/-/blob/8ca0db8/fixtures/28670-29052/excel/data.md) ·
[Шаги воспроизведения Mac](https://gitlab.example.internal/autotests/charts-autotests/-/blob/fed908c/docs/bugs/28670-29052-mac-98876.md).

## Сопоставление 21.12.2026

Для повтора скачайте [восемь матриц Windows](https://gitlab.example.internal/autotests/charts-autotests/-/blob/78a2389/docs/qa/28670-windows-observations.json)
и [измерения линий](https://gitlab.example.internal/autotests/charts-autotests/-/blob/9b2d74b/docs/qa/29052-windows-observations.json).
В PowerPoint 98872 повторили вариант Mac с семью категориями. После ввода
600 потребовалось показать H. Шкала расширилась до 600, остался уровень 111.
При сравнении учитывайте этот дополнительный шаг.

| Сценарий | Windows, 98872 Office и 98874 Р‑7 | macOS, 98876 Excel и PowerPoint |
|---|---|---|
| L-29052-01…04 | A–E, уровни 20 и 80. После сокращения остались B и 20. Снаружи оси команда заблокирована. | В повторе на A–E во всех восьми сохранённых моделях остались четыре объекта. При расширении вернулись E и 80. |
| P-28670-01/02 | В Office есть выбор режима и список сводных. Одна ячейка ValuesColumns подключила таблицу. | В обоих хостах на 17 типах отсутствует выбор сводной, D8 отклонена. |
| P-28670-08 | [Во всех четырёх хостах](https://gitlab.example.internal/autotests/charts-autotests/-/blob/f67fb56/docs/qa/28670-29052-windows-final.md) импорт и обновление смешанных рядов дают 44 вместо 40,04. Для Р‑7 книгу создали в Таблицах. | Сводная связь не создана. |
| X-28670-29052-01 | Все четыре хоста: East оставил A и B, линия D не вернулась. | Заблокировано созданием сводной связи. |

Для сопоставимого повтора используйте одинаковые входы. Линия между
категориями и линия с привязкой к точке проверяются отдельно. Для каждой
поставки сохраните в `charts-autotests/docs/qa/` номер сценария, приложение
создания книги, хост, пакет, ожидаемые и фактические числа, состояние после
открытия и ограничения. Добавьте ссылку на коммит ниже. Сохраняйте результаты
другой платформы. Привязка пакетов к SHA исходников пока не подтверждена.
Номера в таблице относятся к плану. Поле `case_ids` предназначено для
зарегистрированных исполняемых тестов.

```json
[
  {
    "id": "PIVOT-28670-WIN-98994-BULK",
    "statement": "28670, FB-21196-04: в двух из трёх новых презентаций на 53 слайдах при статусе актуальности всех связей остались 45 и 42 старых значения. На слайде 12 после перезапуска 777 вместо 202.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/bb50980/docs/bugs/28670-windows-bulk-links.md",
    "applies_to": "Windows Excel → PowerPoint 98994, две закрытые книги, обычные привязки",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-22"
  },
  {
    "id": "PIVOT-28670-WIN-98994-98996-PERCENT",
    "statement": "P-28670-08: в четырёх хостах при импорте и обновлении ряды сохранили дроби, сумма A равна 40,04. Для 21196 в 42 циклах Excel на ПК с 16 ГБ зависания не наблюдали. Максимальный проверенный размер 52 240 091 байт.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/bb50980/docs/qa/28670-windows-98994.md",
    "applies_to": "Windows Excel и PowerPoint 98994, Р‑7 Таблицы и Презентации 98996; 21196 только MS Office",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-22"
  },
  {
    "id": "PIVOT-28670-FEEDBACK-21196",
    "statement": "21196 обязательна при проверке 28670. В журналах клиента есть 0x8007000E при перечислении имён Excel. Проверить LL-08 и LL-03, замерить границы по составу книги. Подсказка 25–30 МБ не устанавливает критерий приёмки.",
    "status": "gap",
    "source": "https://gitlab.example.internal/autotests/slider-charts-control-plane/-/blob/f0daca4/docs/slider-diagram-autotests/28670-context-delta-2026-12-22.md",
    "applies_to": "Windows Excel и Excel → PowerPoint, пакет 98994. Остаются условия клиента с 8 ГБ и think-cell, согласование лимита.",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-22"
  },
  {
    "id": "PIVOT-28670-WIN-98872-PERCENT",
    "statement": "28670, P-28670-08: FAIL по 1051578. В 03_percent.xlsx для A Excel даёт 40,04. Slider показывает 44 и сохраняет 10; 1; 30; 3. Проверено импортом и обновлением.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/d782a09/docs/bugs/28670-windows-percent.md",
    "applies_to": "Windows Excel и PowerPoint 98872, ValuesColumns, столбчатая с накоплением",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  },
  {
    "id": "PIVOT-28670-WIN-98874-EAST",
    "statement": "28670 и 29052, X-28670-29052-01: фильтр East оставил B, удалил D, разница отступа с контролем 0 пикселей. Сброс фильтра не вернул D.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/9b2d74b/docs/qa/28670-29052-windows-stage3.md",
    "applies_to": "Windows Р‑7 Таблицы и Презентации 98874, закрытая книга Р‑7, ValuesColumns",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  },
  {
    "id": "LINES-29052-WIN-98872-EXPAND",
    "statement": "29052: после скрытия H, удаления G и F, открытия, ввода G2=4 и H2=600 и показа H линии 5,5 и 433 не вернулись. После повторного открытия остался уровень 111.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/950fed8/docs/qa/28670-29052-windows-stage3.md",
    "applies_to": "Windows PowerPoint 16.0.20625.20254, пакет 98872, столбчатая с накоплением, команды через контроллер",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  },
  {
    "id": "PIVOT-28670-WIN-98872",
    "statement": "28670: выбор сводной связи и обе матрицы 8×2 и 4×4 подтверждены на столбчатой диаграмме с накоплением.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/8ca0db8/docs/qa/28670-29052-windows-stage2.md",
    "applies_to": "Windows Excel и PowerPoint 16.0.20625.20254, пакет 98872",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  },
  {
    "id": "LINES-29052-WIN-98874-98872",
    "statement": "29052: при скрытии и удалении E остались B и уровень 20, разница отступа с контролем 0 пикселей.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/8ca0db8/docs/qa/28670-29052-windows-stage2.md",
    "applies_to": "Windows Excel и PowerPoint 98872, Р‑7 Таблицы и Презентации 98874, столбчатая и график",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  },
  {
    "id": "PIVOT-28670-MAC-98876",
    "statement": "28670: исполнитель Mac зафиксировал FAIL в Excel и PowerPoint. На 17 поддерживаемых типах нет выбора сводной. В Excel нет списка сводных закрытой книги.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/0e3ed99/docs/qa/28670-29052-mac-98876-stage2.md",
    "applies_to": "macOS 27.2.1, Excel и PowerPoint 16.118, пакет 98876",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  },
  {
    "id": "LINES-29052-MAC-98876",
    "statement": "29052: исполнитель Mac подтвердил возврат E и 80 в обоих хостах. В Excel на графике создалась линия X=3,001425 при границе 3.",
    "status": "observation",
    "source": "https://gitlab.example.internal/autotests/charts-autotests/-/blob/0e3ed99/docs/qa/28670-29052-mac-98876-stage2.md",
    "applies_to": "macOS 27.2.1, Excel и PowerPoint 16.118, пакет 98876, гистограмма с накоплением и график",
    "case_ids": [],
    "owner": "QA Slider Diagram",
    "last_verified": "2026-12-21"
  }
]
```
