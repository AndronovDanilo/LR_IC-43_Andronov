'use strict';

/**
 * Лабораторна робота №7 — Завдання №1
 * Галерея зображень тематики «MandryStay» із делегуванням подій та модальним вікном basicLightbox.
 * Виконавець: Андронов Данило Юрійович, група ІС-43 (Варіант №1).
 */

const images = [
  {
    preview: 'images/gallery/item-01-preview.svg',
    original: 'images/gallery/item-01-original.svg',
    description: 'Буковель — автентичне карпатське шале серед смерек',
  },
  {
    preview: 'images/gallery/item-02-preview.svg',
    original: 'images/gallery/item-02-original.svg',
    description: 'Панорамний люкс із видом на гірські вершини',
  },
  {
    preview: 'images/gallery/item-03-preview.svg',
    original: 'images/gallery/item-03-original.svg',
    description: 'Яремче — гірський водоспад Пробій поруч із готелем',
  },
  {
    preview: 'images/gallery/item-04-preview.svg',
    original: 'images/gallery/item-04-original.svg',
    description: 'Морське око Карпат — високогірне озеро Синевир',
  },
  {
    preview: 'images/gallery/item-05-preview.svg',
    original: 'images/gallery/item-05-original.svg',
    description: 'Історичний центр Львова та бутик-готель біля площі Ринок',
  },
  {
    preview: 'images/gallery/item-06-preview.svg',
    original: 'images/gallery/item-06-original.svg',
    description: 'Світанок на вершині Говерли під час дводенного туру',
  },
  {
    preview: 'images/gallery/item-07-preview.svg',
    original: 'images/gallery/item-07-original.svg',
    description: 'Каньйон Бакота та прогулянковий круїз Дністром',
  },
  {
    preview: 'images/gallery/item-08-preview.svg',
    original: 'images/gallery/item-08-original.svg',
    description: 'Приватна SPA-вілла з відкритим термальним басейном у Косино',
  },
  {
    preview: 'images/gallery/item-09-preview.svg',
    original: 'images/gallery/item-09-original.svg',
    description: 'Глемпінг-купол під зоряним небом у Верховині',
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildGalleryMarkup(items = images) {
  return items
    .map(
      ({ preview, original, description }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${escapeHtml(original)}">
          <img
            class="gallery-image"
            src="${escapeHtml(preview)}"
            data-source="${escapeHtml(original)}"
            alt="${escapeHtml(description)}"
          />
        </a>
      </li>`
    )
    .join('');
}

function initGallery(
  doc = typeof document !== 'undefined' ? document : null,
  lightboxApi = typeof basicLightbox !== 'undefined' ? basicLightbox : null
) {
  if (!doc) {
    return false;
  }

  const galleryEl = doc.querySelector('ul.gallery');
  if (!galleryEl) {
    return false;
  }

  galleryEl.innerHTML = buildGalleryMarkup(images);

  const statusEl = doc.getElementById('gallery-status');
  let activeInstance = null;

  function handleEscapeKey(event) {
    if (event.key === 'Escape' && activeInstance) {
      activeInstance.close();
    }
  }

  galleryEl.addEventListener('click', (event) => {
    const linkEl =
      event.target && typeof event.target.closest === 'function'
        ? event.target.closest('a.gallery-link')
        : null;

    if (!linkEl || !galleryEl.contains(linkEl)) {
      return;
    }

    event.preventDefault();
    const imgEl = linkEl.querySelector('img.gallery-image');
    if (!imgEl) {
      return;
    }

    const largeImageUrl = imgEl.dataset.source;
    const description = imgEl.getAttribute('alt') || '';
    console.log(largeImageUrl);

    if (statusEl) {
      statusEl.textContent = `Обрано зображення: ${description} (${largeImageUrl})`;
    }

    if (!lightboxApi || typeof lightboxApi.create !== 'function') {
      return;
    }

    const modalHtml = `
      <figure class="gallery-modal-figure">
        <img
          class="gallery-modal-img"
          src="${escapeHtml(largeImageUrl)}"
          alt="${escapeHtml(description)}"
          width="1112"
          height="640"
        />
        <figcaption class="gallery-modal-caption">${escapeHtml(description)}</figcaption>
      </figure>
    `;

    activeInstance = lightboxApi.create(modalHtml, {
      onShow: () => {
        doc.addEventListener('keydown', handleEscapeKey);
      },
      onClose: () => {
        doc.removeEventListener('keydown', handleEscapeKey);
        activeInstance = null;
      },
    });

    activeInstance.show();
  });

  return true;
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const lib = typeof window !== 'undefined' ? window.basicLightbox : null;
    initGallery(document, lib);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    images,
    buildGalleryMarkup,
    initGallery,
  };
}
