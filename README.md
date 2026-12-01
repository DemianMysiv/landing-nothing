# Nothing — Adaptive Landing Page (Lab 10)

Фінальний проєкт з курсу веб-розробки (Варіант 2 — **Nothing**).
Стек: **Vite**, **Pug**, **SCSS**, **PostCSS (Autoprefixer)**, **Sharp**, **Prettier**, **Stylelint**, **Husky**.
Архітектура стилів: **BEM + ITCSS** (без JavaScript та CSS-фреймворків).

## Модульна сітка (Figma `v2 Nothing`)

| Версія  | Ширина фрейму | Колонки | Ширина колонки | Gutter | Margin (поля) | Контент |
| :------ | :-----------: | :-----: | :------------: | :----: | :-----------: | :-----: |
| Mobile  |     320px     |    2    |     130px      |  20px  |     20px      |  280px  |
| Tablet  |     744px     |    6    |      80px      |  24px  |     72px      |  600px  |
| Desktop | 1260px (max)  |   12    |      63px      |  24px  |     120px     | 1020px  |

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
- **`c-menu`** — повноекранне навігаційне меню-оверлей (на чистому CSS)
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
