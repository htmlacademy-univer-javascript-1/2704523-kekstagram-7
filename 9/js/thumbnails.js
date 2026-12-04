const pictureTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

/**
 * Создаёт DOM-элемент миниатюры фотографии по шаблону.
 * @param {Object} photo - Объект с данными фотографии.
 * @returns {HTMLElement} DOM-элемент миниатюры.
 */
function createThumbnail({ id, url, description, likes, comments }) {
  const thumbnail = pictureTemplate.cloneNode(true);
  const image = thumbnail.querySelector('.picture__img');

  thumbnail.dataset.thumbnailId = id;
  image.src = url;
  image.alt = description;
  thumbnail.querySelector('.picture__likes').textContent = likes;
  thumbnail.querySelector('.picture__comments').textContent = comments.length;

  return thumbnail;
}

/**
 * Отрисовывает миниатюры фотографий в контейнер .pictures и вешает обработчик клика.
 * @param {Array<Object>} photos - Массив объектов фотографий.
 * @param {Function} onThumbnailClick - Колбэк при клике на миниатюру.
 */
function renderThumbnails(photos, onThumbnailClick) {
  const container = document.querySelector('.pictures');
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.appendChild(createThumbnail(photo));
  });

  container.appendChild(fragment);

  container.addEventListener('click', (evt) => {
    const thumbnail = evt.target.closest('[data-thumbnail-id]');
    if (!thumbnail) {
      return;
    }

    evt.preventDefault();
    const photo = photos.find((item) => item.id === Number(thumbnail.dataset.thumbnailId));
    if (photo) {
      onThumbnailClick(photo);
    }
  });
}

export { renderThumbnails };
