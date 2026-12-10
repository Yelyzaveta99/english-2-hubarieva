# Англійська мова. 2 клас — Губарєва

Статичний сайт для уроків за підручником Губарєвої С. С., Павліченко О. М., Залюбовської Л. В. (Ранок, 2024). Зараз відкритий **Unit 3. Tasty Food / Смачна їжа** (с. 37–54).

Відкрийте `index.html` у браузері або через GitHub Pages. Збірки немає.

## Як додати наступний юніт

1. Скопіюйте `js/unit3.js` у `js/unit4.js` і заповніть `window.UNIT` (уроки, завдання, словник).
2. Скопіюйте `unit3.html` у `unit4.html` і змініть підключення скрипта на `js/unit4.js`.
3. У `js/course.js` поставте цьому юніту `status: "ready"` і `href: "unit4.html"`.

Спільний рендер — `js/engine.js`. Типи завдань: `script`, `choice`, `multi`, `match`, `baskets`, `order`, `yesno`, `scramble`, `memory`, `guess`, `menu`, `board`.
