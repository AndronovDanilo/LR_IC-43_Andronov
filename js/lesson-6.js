'use strict';

/**
 * Лабораторна робота №6
 * Тема: Прототипи. Класи. Об'єктна модель документа (DOM). Події. Об'єкт події. Делегування подій.
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (№1 у списку, Варіант №1: завдання 1, 3, 5, 7, 8, 9, 10).
 */

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

/*
 * Завдання №1 (Варіант 1)
 * HTML-розмітка складається з тексту (ЗАВДАННЯ №1), кнопки "SHOW ME" та поля введення.
 * Натискання на кнопку "SHOW ME" виводить значення з поля введення у консоль.
 */
function initTask1(doc = document) {
  const showMeBtn = doc.getElementById('task-1-btn');
  const showMeInput = doc.getElementById('task-1-input');
  if (!showMeBtn || !showMeInput) {
    return false;
  }

  const statusEl = doc.getElementById('task-1-status');
  showMeBtn.addEventListener('click', () => {
    const currentValue = showMeInput.value;
    console.log(currentValue);
    if (statusEl) {
      statusEl.textContent = `Виведено у Console: ${JSON.stringify(currentValue)}`;
    }
  });
  return true;
}

/*
 * Завдання №3 (Варіант 1)
 * HTML-розмітка складається з тексту (ЗАВДАННЯ 3), інпута та кнопки "Приховати".
 * Кнопка "Приховати" ховає текст (зірочки/крапки, type="password") і змінює напис на "Розкрити";
 * повторне натискання повертає видимий текст (type="text") і кнопку "Приховати".
 */
function initTask3(doc = document) {
  const toggleBtn = doc.getElementById('task-3-toggle-btn');
  const toggleInput = doc.getElementById('task-3-input');
  if (!toggleBtn || !toggleInput) {
    return false;
  }

  const statusEl = doc.getElementById('task-3-status');
  toggleBtn.addEventListener('click', () => {
    const isCurrentlyHidden = toggleInput.type === 'password';
    toggleInput.type = isCurrentlyHidden ? 'text' : 'password';
    toggleBtn.textContent = isCurrentlyHidden ? 'Приховати' : 'Розкрити';

    if (statusEl) {
      statusEl.textContent =
        toggleInput.type === 'password'
          ? 'Стан поля: приховано (type="password")'
          : 'Стан поля: відкрито (type="text")';
    }
  });
  return true;
}

/*
 * Завдання №5 (Варіант 1)
 * Розмітка: текст з класом "taskTitle" (ЗАВДАННЯ 5) та div з id="place".
 * Слухач кліку на window визначає, чи клікнув користувач у div#place:
 * true при кліку на зеленому прямокутнику, false у протилежному випадку.
 */
function initTask5(doc = document, win = typeof window !== 'undefined' ? window : null) {
  const placeEl = doc.getElementById('place');
  if (!placeEl || !win) {
    return false;
  }

  const statusEl = doc.getElementById('task-5-status');
  win.addEventListener('click', (event) => {
    const isInsidePlace = event.target === placeEl || placeEl.contains(event.target);
    console.log(isInsidePlace);
    if (statusEl) {
      statusEl.textContent = `Результат у Console: ${isInsidePlace} (${
        isInsidePlace ? 'клік у межах div#place' : 'клік поза div#place'
      })`;
    }
  });
  return true;
}

/*
 * Завдання №7 (Обов'язкове для всіх)
 * Список категорій ul#categories: із використанням forEach() і властивостей навігації по DOM
 * вивести кількість категорій, заголовок <h2> кожної категорії та кількість вкладених <li>.
 */
function logCategoriesSummary(categoriesEl) {
  if (!categoriesEl) {
    return [];
  }

  const categoryItems = categoriesEl.querySelectorAll('li.item');
  const summary = [];
  console.log(`Number of categories: ${categoryItems.length}`);

  categoryItems.forEach((item) => {
    const titleEl = item.firstElementChild;
    const subListEl = item.lastElementChild;
    const categoryName = titleEl ? titleEl.textContent.trim() : '';
    const elementsCount = subListEl ? subListEl.children.length : 0;

    console.log(`Category: ${categoryName}`);
    console.log(`Elements: ${elementsCount}`);
    summary.push({ category: categoryName, elements: elementsCount });
  });

  return summary;
}

function initTask7(doc = document) {
  const categoriesEl = doc.getElementById('categories');
  if (!categoriesEl) {
    return false;
  }

  logCategoriesSummary(categoriesEl);
  const rerunBtn = doc.getElementById('task-7-rerun-btn');
  if (rerunBtn) {
    rerunBtn.addEventListener('click', () => {
      logCategoriesSummary(categoriesEl);
    });
  }
  return true;
}

/*
 * Завдання №8 (Обов'язкове для всіх)
 * Управління формою form.login-form за подією submit без перезавантаження сторінки:
 * без required на інпутах; порожні поля -> alert('All form fields must be filled in');
 * заповнені -> об'єкт { email, password } через form.elements з trim(), console.log і form.reset().
 */
function initTask8(
  doc = document,
  notify = (message) => {
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(message);
    }
  }
) {
  const loginForm = doc.querySelector('form.login-form');
  if (!loginForm) {
    return false;
  }

  const statusEl = doc.getElementById('task-8-status');
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const { email, password } = event.currentTarget.elements;
    const emailValue = email ? email.value.trim() : '';
    const passwordValue = password ? password.value.trim() : '';

    if (emailValue === '' || passwordValue === '') {
      notify('All form fields must be filled in');
      if (statusEl) {
        statusEl.textContent = 'Попередження: усі поля форми мають бути заповнені.';
      }
      return;
    }

    const formData = {
      email: emailValue,
      password: passwordValue,
    };

    console.log(formData);
    event.currentTarget.reset();

    if (statusEl) {
      statusEl.textContent = `Успішний сабміт: об'єкт { email: "${emailValue}", password: "..." } виведено в Console, форму скинуто.`;
    }
  });
  return true;
}

/*
 * Завдання №9 (Обов'язкове для всіх)
 * Зміна кольору фону <body> через інлайн-стиль по кліку на button.change-color
 * за допомогою getRandomHexColor() та запис значення в span.color.
 */
function initTask9(doc = document, colorGenerator = getRandomHexColor) {
  const changeBtn = doc.querySelector('.widget .change-color');
  const colorSpan = doc.querySelector('.widget .color');
  if (!changeBtn || !colorSpan) {
    return false;
  }

  changeBtn.addEventListener('click', () => {
    const nextColor = colorGenerator();
    doc.body.style.backgroundColor = nextColor;
    colorSpan.textContent = nextColor;
  });
  return true;
}

/*
 * Завдання №10 (Обов'язкове для всіх)
 * Створення та очищення колекції елементів у div#boxes:
 * createBoxes(amount) — перша коробка 30x30px, кожна наступна +10px, колір з getRandomHexColor();
 * destroyBoxes() — очищує вміст div#boxes.
 */
function destroyBoxes(
  boxesEl = typeof document !== 'undefined' ? document.getElementById('boxes') : null
) {
  if (!boxesEl) {
    return false;
  }
  boxesEl.innerHTML = '';
  return true;
}

function createBoxes(
  amount,
  boxesEl = typeof document !== 'undefined' ? document.getElementById('boxes') : null,
  colorGenerator = getRandomHexColor
) {
  if (!boxesEl || !Number.isInteger(amount) || amount < 1 || amount > 100) {
    return [];
  }

  destroyBoxes(boxesEl);
  const doc = boxesEl.ownerDocument || document;
  const fragment = doc.createDocumentFragment();
  const created = [];

  for (let i = 0; i < amount; i += 1) {
    const size = 30 + i * 10;
    const box = doc.createElement('div');
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = colorGenerator();
    box.style.borderRadius = '4px';
    box.setAttribute('title', `${size}px × ${size}px`);
    fragment.append(box);
    created.push(box);
  }

  boxesEl.append(fragment);
  return created;
}

function initTask10(doc = document, colorGenerator = getRandomHexColor) {
  const controls = doc.getElementById('controls');
  const boxesEl = doc.getElementById('boxes');
  if (!controls || !boxesEl) {
    return false;
  }

  const amountInput = controls.querySelector('input[type="number"]');
  const createBtn = controls.querySelector('button[data-create]');
  const destroyBtn = controls.querySelector('button[data-destroy]');
  const statusEl = doc.getElementById('task-10-status');

  if (!amountInput || !createBtn || !destroyBtn) {
    return false;
  }

  createBtn.addEventListener('click', () => {
    const rawValue = amountInput.value.trim();
    const amount = rawValue === '' ? NaN : Number(rawValue);

    if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
      if (statusEl) {
        statusEl.textContent = 'Некоректна кількість: введіть ціле число від 1 до 100 включно.';
      }
      return;
    }

    createBoxes(amount, boxesEl, colorGenerator);
    amountInput.value = '';
    if (statusEl) {
      const maxSize = 30 + (amount - 1) * 10;
      statusEl.textContent = `Згенеровано блоків: ${amount} (від 30×30 px до ${maxSize}×${maxSize} px).`;
    }
  });

  destroyBtn.addEventListener('click', () => {
    destroyBoxes(boxesEl);
    if (statusEl) {
      statusEl.textContent = 'Колекцію div#boxes повністю очищено.';
    }
  });

  return true;
}

function initLesson6(doc = document, win = typeof window !== 'undefined' ? window : null) {
  return {
    task1: initTask1(doc),
    task3: initTask3(doc),
    task5: initTask5(doc, win),
    task7: initTask7(doc),
    task8: initTask8(doc),
    task9: initTask9(doc),
    task10: initTask10(doc),
  };
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initLesson6(document, window);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getRandomHexColor,
    logCategoriesSummary,
    createBoxes,
    destroyBoxes,
    initTask1,
    initTask3,
    initTask5,
    initTask7,
    initTask8,
    initTask9,
    initTask10,
    initLesson6,
  };
}
