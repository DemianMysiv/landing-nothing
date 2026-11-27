# Nothing — Adaptive Landing Page (Lab 10)

Фінальний проєкт з курсу веб-розробки (Варіант 2 — **Nothing**).  
Стек: **Vite**, **Pug**, **SCSS**, **PostCSS (Autoprefixer)**, **Sharp**, **Prettier**, **Stylelint**, **Husky**.  
Архітектура стилів: **BEM + ITCSS** (без JavaScript та CSS-фреймворків).

## Модульна сітка (Figma `v2 Nothing`)

| Версія | Ширина фрейму | Колонки | Ширина колонки | Gutter | Margin (поля) | Контент |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Mobile | 320px | 2 | 130px | 20px | 20px | 280px |
| Tablet | 744px | 6 | 80px | 24px | 72px | 600px |
| Desktop | 1260px (max) | 12 | 63px | 24px | 120px | 1020px |

## БЕМ-декомпозиція сторінки

- **`header`** — верхня панель та перший екран (Hero)
  - `header__top`, `header__logo`, `header__actions`, `header__phone`, `header__burger`, `header__title`
- **`menu`** — повноекранне навігаційне меню-оверлей (на чистому CSS)
  - `menu__top`, `menu__close`, `menu__nav`, `menu__phone`, `menu__cta`
- **`nav`** — список навігаційних посилань усередині меню
  - `nav__list`, `nav__item`, `nav__link`
- **`section`** — універсальна обгортка секції сторінки
  - `section__title`, `section__content`
- **`product-card`** — картка рекомендованого товару (`Phone (1)`, `Ear (2)`, `Ear (stick)`)
  - `product-card__image`, `product-card__title`, `product-card__description`, `product-card__price`
- **`category`** — блок категорії товарів (`Products`, `Audio`, `Accessories`) із двома фото
  - `category__photos`, `category__photo`, `category__photo--wide`, `category__photo--square`, `category__title`
- **`about`** — секція «About us» із повноширинним розділовим зображенням
  - `about__banner`, `about__title`, `about__text`
- **`contacts`** — секція «Contact us» (форма зворотного зв’язку + контактні дані)
  - `contacts__form`, `contacts__info`, `contacts__label`, `contacts__value`
- **`button`** — універсальна кнопка (перевикористовується в `View all` та `Send`)
  - модифікатори станів та ширини: `button--full`
- **`field`** — універсальне поле форми (текстовий інпут і багаторядкове поле)
  - `field__input`, `field__input--textarea`

## Структура стилів (ITCSS)

1. `settings/` — дизайн-токени (SCSS-змінні, map-и, CSS custom properties `:root`)
2. `tools/` — SCSS-міксини (медіазапити, сітка, ховери) та функції
3. `generic/` — скидання стилів (`reset`, `box-sizing`)
4. `elements/` — базові стилі HTML-тегів (`body`, `h1–h3`, `a`, `img`)
5. `objects/` — структурні об’єкти (`.o-container`, `.o-grid`)
6. `components/` — ізольовані БЕМ-блоки (`_header.scss`, `_menu.scss`, `_product-card.scss`, тощо)
7. `utilities/` — допоміжні класи (`.u-visually-hidden`)
