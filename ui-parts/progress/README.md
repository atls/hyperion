# Progress

## Переход на 2.0.0

В 2.0.0 вместо `Line` и `Circle` используются `LinearProgress` и `CircleProgress`.
Числовой `percent` передаётся как `value` от 0 до 100. Без `value` индикатор
показывает неопределённый прогресс.

```tsx
// 1.x
import { Circle, Line } from '@atls-ui-parts/progress'

<Line percent={45} />
<Circle percent={45} />
```

```tsx
// 2.x
import { CircleProgress, LinearProgress } from '@atls-ui-parts/progress'

<LinearProgress aria-label='Загрузка' value={45} />
<CircleProgress aria-label='Загрузка' value={45} />
```

- Для цвета трека и индикатора используй `appearance`. Прежние `trailColor` и
  `strokeColor` заменяются на `appearance.track` и `appearance.indicator`.
  Готовые варианты — `primary` и `secondary`.
- Размеры и толщину задавай через `shape`. У линейного индикатора настраивается
  `shape.track`, у кругового — `shape.container` и `shape.indicator.strokeWidth`.
  Начни с `linearProgressShapes` или `circleProgressShapes`.
- Пользовательский контент внутри круга по-прежнему передаётся как `children`.
- Массивы `percent`, форма концов штриха и настройки разрыва круга не имеют
  прямого аналога. `animation.segments` задаёт сегменты анимации
  неопределённого прогресса. Для нескольких определённых значений используй
  отдельные индикаторы.
