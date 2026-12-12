# Практичні JavaScript-завдання (`LR_IC-43_Andronov`)

Репозиторій виконання практичних JavaScript-завдань із дисципліни **«Web-орієнтовані технології. Frontend розробка»**  
Кафедра інформаційних систем та технологій, ФІОТ, КПІ ім. Ігоря Сікорського.

## Відомості про студента
- **Виконавець:** Андронов Данило Юрійович
- **Група:** ІС-43 (№1 у списку → Варіант №1 / непарні номери)
- **Викладач:** ст. викл. Проскура Світлана Леонідівна
- **Жива сторінка (GitHub Pages):** https://andronovdanilo.github.io/LR_IC-43_Andronov/

## Структура репозиторію
```text
├── index.html        # Головна сторінка завдань ЛР №5 (підключає js/lesson-5.js, форма 7.6 і навігація)
├── lab4.html         # Сторінка завдань ЛР №4 (завдання 1–9, підключає js/lesson-4.js)
├── lab6.html         # Навігаційна сторінка ЛР №6 (Варіант 1: завдання 1, 3, 5, 7, 8, 9, 10)
├── lab7.html         # Навігаційна сторінка ЛР №7 (Галерея basicLightbox та Форма localStorage)
├── lab7-gallery.html # ЛР №7 — Завдання №1 (галерея зображень ul.gallery + basicLightbox)
├── 2-form.html       # ЛР №7 — Завдання №2 (форма зворотного зв'язку з localStorage)
├── task-1.html       # ЛР №6 — Завдання №1 (SHOW ME → Console)
├── task-3.html       # ЛР №6 — Завдання №3 (Приховати / Розкрити)
├── task-5.html       # ЛР №6 — Завдання №5 (слухач на window та #place)
├── task-7.html       # ЛР №6 — Завдання №7 (DOM-навігація ul#categories)
├── task-8.html       # ЛР №6 — Завдання №8 (форма form.login-form)
├── task-9.html       # ЛР №6 — Завдання №9 (генератор кольору фону body)
├── task-10.html      # ЛР №6 — Завдання №10 (createBoxes / destroyBoxes у #boxes)
├── style.css         # Таблиця стилів для ЛР №4 (синхронізована зі стилями ЛР №6)
├── css/
│   └── style.css     # Спільна таблиця стилів для ЛР №5 та ЛР №6
├── js/
│   ├── lesson-4.js   # Скрипт завдань 1–9 ЛР №4 (умови завдань у коментарях)
│   ├── lesson-5.js   # Скрипт усіх 19 завдань Варіанта №1 ЛР №5 (умови у коментарях)
│   ├── lesson-6.js   # Модуль завдань 1, 3, 5, 7, 8, 9, 10 ЛР №6
│   ├── gallery.js    # ЛР №7 — Завдання №1 (динамічна галерея ul.gallery та basicLightbox)
│   └── 2-form.js     # ЛР №7 — Завдання №2 (форма feedback-form і localStorage)
├── images/
│   └── gallery/      # Локальні preview/original SVG-зображення тематики «MandryStay»
└── README.md         # Документація репозиторію
```

## Зміст лабораторних робіт

### Лабораторна робота №7 (`lab7.html` + `lab7-gallery.html` + `2-form.html` + `js/gallery.js` + `js/2-form.js`)
Реалізовано практичні завдання з Web Storage API та бібліотекою `basicLightbox`:
- **Завдання 1 (`lab7-gallery.html`, `js/gallery.js`):** масив `images` (9 зображень `preview`/`original`/`description`), динамічна генерація розмітки в `ul.gallery`, делегування кліків (кліки між елементами ігноруються) і відкриття модального вікна `basicLightbox` через CDN jsDelivr.
- **Завдання 2 (`2-form.html`, `js/2-form.js`):** форма `form.feedback-form`, глобальний об’єкт `formData = { email: "", message: "" }`, збереження введених даних із `trim()` під ключем `"feedback-form-state"` у `localStorage`, відновлення після оновлення без `undefined`, перевірка `alert('Fill please all fields')` та повне очищення після сабміту.
- *(Кошик і пагінацію каталогу по 3 картки на сторінку інтегровано в `IC-43_appWEB-AndronovDanilo-FIOT-2026` — `js/catalog-cart.js`).*

### Лабораторна робота №6 (`lab6.html` + `task-{1,3,5,7,8,9,10}.html` + `js/lesson-6.js`)
Реалізовано **7 завдань Варіанта №1** (непарні номери) зі спільним файлом стилів `css/style.css`:
- **Завдання 1 (`task-1.html`):** кнопка `"SHOW ME"` виводить поточне значення інпута у Console.
- **Завдання 3 (`task-3.html`):** перемикання `type="text"` ↔ `type="password"` та кнопки `"Приховати"` ↔ `"Розкрити"`.
- **Завдання 5 (`task-5.html`):** слухач кліку на `window`, що перевіряє клік усередині зеленого прямокутника `div#place` (`true` / `false`).
- **Завдання 7 (`task-7.html`):** підрахунок категорій і вкладених `<li>` у `ul#categories` через `forEach()` та `firstElementChild` / `lastElementChild.children`.
- **Завдання 8 (`task-8.html`):** сабміт `form.login-form` без перезавантаження сторінки, JS-валідація без `required`, `alert('All form fields must be filled in')`, об’єкт `{ email, password }` із `trim()` та `reset()`.
- **Завдання 9 (`task-9.html`):** зміна `document.body.style.backgroundColor` через `getRandomHexColor()` та виведення кольору в `span.color`.
- **Завдання 10 (`task-10.html`):** `createBoxes(amount)` (крок `+10px` від `30×30px`, заміна попередньої колекції, очищення інпута) та `destroyBoxes()`.
- *(Завдання з делегування подій та класів ES6 інтегровано в `IC-43_appWEB-AndronovDanilo-FIOT-2026` — `js/room-modal.js`).*

### Лабораторна робота №5 (`index.html` + `js/lesson-5.js`)
Реалізовано **19 завдань Варіанта №1** у 8 підтемах:
1. **1.1 Об’єкт (1, 9):** створення `student` та вкладеного `user.address`.
2. **1.2 Методи об’єкта (1, 8):** `Object.keys()`, поверхнева копія `Object.assign()`.
3. **1.3 Масив об’єктів (1, 7):** масив `students`, пошук товару за `id` і видалення через `splice()`.
4. **1.4 Деструктуризація об’єктів (1, 5, 10):** базова, `...rest`, вкладена деструктуризація відповіді сервера з перейменуванням.
5. **1.5 Callback-функції (1, 7):** `processValue(value, callback)` та відкладений виклик `setTimeout()` на 3000 мс.
6. **1.6 Стрілочні функції (1, 10):** `greeting` / `greetingArrow` та порівняння `this` у методі об’єкта `car.getInfo()` і стрілочній функції.
7. **1.7 Стрілочні функції як колбеки (1, 6, 9):** `processNumber`, слухач події `input` (`addEventListener('input', ...)`) у завданні 7.6 та `Promise` (`.then()` / `.catch()`).
8. **1.8 Перебираючі методи масиву (1, 5, 8):** `forEach()`, `findIndex()`, `reduce()`.

### Лабораторна робота №4 (`lab4.html` + `js/lesson-4.js`)
- **Завдання 1–3:** `prompt()`, `alert()`, шаблонні рядки у Console, `switch-case`, ідентифікація `Admin`/`User`.
- **Завдання 4–6:** чисті функції `makeTransaction(quantity, pricePerDroid)`, `checkForSpam(message)` та `filterArray(numbers, value)` з автоматичним виводом у Console.
- **Завдання 7 (Варіант 1):** генерація масиву заданої довжини, обмін максимального парного елемента та мінімального елемента з парним індексом, сортування за зростанням методом вставки (`insertionSort`).
- **Завдання 8:** двовимірний масив `4×4`, поділ на масиви додатних і від’ємних чисел, заміна 3-го додатного елемента.
- **Завдання 9 (Варіант 1):** валідація HTML-форми реєстрації (обов’язкові поля `*`, ціле число, дійсне число, календарна дата `DD.MM.YYYY`, збіг паролів).
- *(Завдання 10 — вікно авторизації — інтегровано безпосередньо у вебзастосунок [`IC-43_appWEB-AndronovDanilo-FIOT-2026`](https://andronovdanilo.github.io/IC-43_appWEB-AndronovDanilo-FIOT-2026/)).*

## Як перевірити роботу
1. Відкрийте https://andronovdanilo.github.io/LR_IC-43_Andronov/ (`index.html` для ЛР №5, `lab4.html` для ЛР №4 або `lab6.html` для ЛР №6).
2. Натисніть `F12` → вкладка **Console**, щоб переглянути вивід `console.log()` усіх завдань.
