# Nothing — Adaptive Landing Page (Lab 10)

Фінальний проєкт з курсу веб-розробки (**Варіант 2 — Nothing**, методологія **BEM + ITCSS**).
Стек: **Vite**, **Pug**, **SCSS**, **PostCSS (Autoprefixer + Browserslist)**, **Sharp**, **Prettier**, **Stylelint**, **Husky**, **lint-staged**.
Виконано без JavaScript та сторонніх CSS-фреймворків.

- **Макет у Figma:** [Nothing (`v2 Nothing`)](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6802-139&p=f&t=tAUceb5DWq1YiU9g-0)
- **Демо (GitHub Pages):** [https://demianmysiv.github.io/landing-nothing/](https://demianmysiv.github.io/landing-nothing/)

## Команди запуску

```bash
npm install      # встановлення залежностей
npm run dev      # запуск dev-сервера Vite
npm run build    # продакшн-збірка в dist/
npm run preview  # локальний перегляд зібраного проєкту
npm run lint     # перевірка стилів Stylelint
npm run format   # форматування коду Prettier
npm run images   # генерація адаптивних зображень (AVIF, WebP, JPG)
```

## Модульна сітка (Figma `v2 Nothing`)

| Версія  | Ширина фрейму | Колонки | Ширина колонки | Gutter | Margin (поля) | Контент |
| :------ | :-----------: | :-----: | :------------: | :----: | :-----------: | :-----: |
| Mobile  |     320px     |    2    |     130px      |  20px  |     20px      |  280px  |
| Tablet  |     744px     |    6    |      80px      |  24px  |     72px      |  600px  |
| Desktop | 1260px (max)  |   12    |      63px      |  24px  |     120px     | 1020px  |

### Реалізація сітки

- Сітка реалізована на **CSS Grid** як перевикористовуваний об’єкт `.o-grid` (`src/styles/5-objects/_grid.scss`) усередині обмежувача `.o-container` (`src/styles/5-objects/_container.scss`, `max-width: 1260px`).
- Усі параметри сітки й брейкпоінти винесені в дизайн-токени (`src/styles/1-settings/_tokens.scss`), а переходи між `320px` → `744px` → `1260px` виконуються за принципом **mobile first** через міксин `mq()` (`src/styles/2-tools/_mixins.scss`).
- Елементи секцій розміщуються по колонках сітки (`grid-column`), зокрема асиметрична галерея категорій (`1 + 1` на мобільному, `4 + 2` / `2 + 4` на планшеті, `8 + 4` / `4 + 8` на десктопі).
- Повноширинні банери (Hero та розділовий банер перед секцією «About us») виходять за межі контейнера на всю ширину viewport.
- Для звірки з макетом передбачено режим налагодження `.o-grid--debug`, що підсвічує колонки через `repeating-linear-gradient`.

## Архітектура стилів (BEM + ITCSS)

### Структура `src/styles/`

1. `1-settings/` — дизайн-токени (SCSS-змінні, map-и брейкпоінтів і кольорів, CSS custom properties `:root`). Не генерує зайвого CSS.
2. `2-tools/` — SCSS-міксини (`mq`) та функції.
3. `3-generic/` — базове скидання стилів (`reset`, `box-sizing`).
4. `4-elements/` — стилізація голих HTML-тегів (`html`, `h1–h4`, `a`, `img`) без класів.
5. `5-objects/` — структурні об’єкти без візуального оформлення (`.o-container`, `.o-grid`).
6. `6-components/` — ізольовані UI-компоненти за BEM (один блок — один SCSS-partial).
7. `7-utilities/` — допоміжні класи з найвищим пріоритетом (`.u-visually-hidden`, `.u-text-center`), єдиний шар із дозволеним `!important`.

### Правила іменування

Використовується **BEM** у поєднанні з **ITCSS-префіксами**:

- `o-` — об’єкти сітки та структури (`.o-container`, `.o-grid`);
- `c-` — компоненти (`.c-product-card`, `.c-product-card__title`, `.c-button--full`);
- `u-` — утиліти (`.u-visually-hidden`).

Обмеження (контролюються через `.stylelintrc.json`):

- заборонено `id` у селекторах (`selector-max-id: 0`);
- максимальна вкладеність — 3 рівні (`max-nesting-depth: 3`);
- заборонено `!important` скрізь, окрім `src/styles/7-utilities/`;
- зовнішні відступи та позиціонування блоку задаються через мікс від батьківського блоку.

### Порядок каскаду

У `src/styles/main.scss` шари підключаються строго від `1-settings` до `7-utilities` за принципом «перевернутого трикутника»: зверху — найширша область дії та мінімальна специфічність (змінні, reset, теги), знизу — локальні компоненти та утиліти. Це гарантує передбачуване перевизначення стилів без конфліктів специфічності.

## БЕМ-декомпозиція сторінки

- **`c-header`** — верхня панель та перший екран (Hero)
  - `c-header__top`, `c-header__logo`, `c-header__actions`, `c-header__phone`, `c-header__burger`, `c-header__title`
- **`c-menu`** — повноекранне навігаційне меню-оверлей (на чистому CSS через `:target`)
  - `c-menu__top`, `c-menu__close`, `c-menu__nav`, `c-menu__phone`, `c-menu__cta`
- **`c-nav`** — список навігаційних посилань усередині меню
  - `c-nav__list`, `c-nav__item`, `c-nav__link`
- **`c-section`** — універсальна обгортка секції сторінки
  - `c-section__title`, `c-section__content`
- **`c-product-card`** — картка рекомендованого товару (`Phone (1)`, `Ear (2)`, `Ear (stick)`)
  - `c-product-card__image`, `c-product-card__title`, `c-product-card__description`, `c-product-card__price`
- **`c-category`** — блок категорії товарів (`All products`, `Audio`, `Accessories`) із двома фото
  - `c-category__photos`, `c-category__photo`, `c-category__photo--wide`, `c-category__photo--square`, `c-category__title`
- **`c-about`** — секція «About us» із повноширинним розділовим зображенням
  - `c-about__banner`, `c-about__title`, `c-about__text`
- **`c-contacts`** — секція «Contact us» (форма зворотного зв’язку + контактні дані)
  - `c-contacts__form`, `c-contacts__info`, `c-contacts__label`, `c-contacts__value`
- **`c-button`** — універсальна кнопка (`View all`, `Send`)
  - `c-button--full`
- **`c-field`** — універсальне поле форми (текстовий інпут і `textarea`)
  - `c-field__input`, `c-field__input--textarea`

## Pixel Perfect (320 / 744 / 1260)

### Mobile — 320px

![PerfectPixel 320px](docs/pixel-perfect/pixel-perfect-320.png)

### Tablet — 744px

![PerfectPixel 744px](docs/pixel-perfect/pixel-perfect-744.png)

### Desktop — 1260px

![PerfectPixel 1260px](docs/pixel-perfect/pixel-perfect-1260.png)

## Якість: W3C Validator та PageSpeed Insights

### W3C Markup Validator

Результат: **0 помилок, 0 попереджень**.

![W3C Validator](docs/quality/w3c-validator.png)

### PageSpeed Insights — Mobile

Показники: **Performance — 96**, **Accessibility — 96**, **Best Practices — 100**, **SEO — 100**.

![PageSpeed Insights Mobile](docs/quality/pagespeed-mobile.png)

### PageSpeed Insights — Desktop

Показники: **Performance — 100**, **Accessibility — 96**, **Best Practices — 100**, **SEO — 100**.

![PageSpeed Insights Desktop](docs/quality/pagespeed-desktop.png)
