'use strict';

/**
 * Лабораторна робота №7 — Завдання №2
 * Форма зворотного зв'язку зі збереженням стану у localStorage ("feedback-form-state").
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (Варіант №1).
 */

const FEEDBACK_STORAGE_KEY = 'feedback-form-state';

const formData = {
  email: '',
  message: '',
};

function restoreFeedbackForm(
  formEl,
  storage = typeof localStorage !== 'undefined' ? localStorage : null
) {
  if (!formEl || !storage || typeof storage.getItem !== 'function') {
    return false;
  }

  let savedRaw = null;
  try {
    savedRaw = storage.getItem(FEEDBACK_STORAGE_KEY);
  } catch (error) {
    console.warn('[2-form] Не вдалося прочитати localStorage:', error);
    return false;
  }

  if (!savedRaw) {
    formData.email = '';
    formData.message = '';
    return false;
  }

  try {
    const parsed = JSON.parse(savedRaw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return false;
    }

    const restoredEmail = typeof parsed.email === 'string' ? parsed.email.trim() : '';
    const restoredMessage = typeof parsed.message === 'string' ? parsed.message.trim() : '';

    formData.email = restoredEmail;
    formData.message = restoredMessage;

    if (formEl.elements.email) {
      formEl.elements.email.value = restoredEmail;
    }
    if (formEl.elements.message) {
      formEl.elements.message.value = restoredMessage;
    }
    return true;
  } catch (error) {
    console.warn('[2-form] Пошкоджений JSON у localStorage["feedback-form-state"]:', error);
    return false;
  }
}

function initFeedbackForm(
  doc = typeof document !== 'undefined' ? document : null,
  storage = typeof localStorage !== 'undefined' ? localStorage : null,
  notify = (message) => {
    if (typeof window !== 'undefined' && typeof window.alert === 'function') {
      window.alert(message);
    }
  }
) {
  if (!doc) {
    return false;
  }

  const formEl = doc.querySelector('form.feedback-form');
  if (!formEl) {
    return false;
  }

  const statusEl = doc.getElementById('feedback-form-status');
  const restored = restoreFeedbackForm(formEl, storage);
  if (statusEl && restored && (formData.email || formData.message)) {
    statusEl.textContent = 'Відновлено невідправлену чернетку з localStorage.';
  }

  // Делегування події input на формі: оновлюємо лише змінене поле з trim()
  formEl.addEventListener('input', (event) => {
    const target = event.target;
    if (!target || (target.name !== 'email' && target.name !== 'message')) {
      return;
    }

    formData[target.name] = target.value.trim();

    if (storage && typeof storage.setItem === 'function') {
      try {
        storage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(formData));
      } catch (error) {
        console.warn('[2-form] Не вдалося зберегти стан у localStorage:', error);
      }
    }

    if (statusEl) {
      statusEl.textContent = 'Чернетку автоматично збережено у localStorage["feedback-form-state"].';
    }
  });

  // Валідація та відправлення форми
  formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailField = formEl.elements.email;
    const messageField = formEl.elements.message;
    formData.email = emailField ? emailField.value.trim() : '';
    formData.message = messageField ? messageField.value.trim() : '';

    if (formData.email === '' || formData.message === '') {
      notify('Fill please all fields');
      if (statusEl) {
        statusEl.textContent = 'Попередження: заповніть обидва поля перед відправленням.';
      }
      return;
    }

    console.log({ ...formData });

    if (storage && typeof storage.removeItem === 'function') {
      try {
        storage.removeItem(FEEDBACK_STORAGE_KEY);
      } catch (error) {
        console.warn('[2-form] Не вдалося очистити localStorage:', error);
      }
    }

    formData.email = '';
    formData.message = '';
    formEl.reset();

    if (statusEl) {
      statusEl.textContent =
        'Форму успішно надіслано: об’єкт виведено у Console, localStorage і поля очищено.';
    }
  });

  return true;
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initFeedbackForm(
      document,
      typeof localStorage !== 'undefined' ? localStorage : null
    );
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    FEEDBACK_STORAGE_KEY,
    formData,
    restoreFeedbackForm,
    initFeedbackForm,
  };
}
