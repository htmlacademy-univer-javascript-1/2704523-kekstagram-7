const pictureTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

/**
 * Создаёт DOM-элемент миниатюры фотографии по шаблону.
 * @param {Object} photo - Объект с данными фотографии.
 * @returns {HTMLElement} DOM-элемент миниатюры.
 */
function createThumbnail({ url, description, likes, comments }) {
  const thumbnail = pictureTemplate.cloneNode(true);
  const image = thumbnail.querySelector('.picture__img');

  image.src = url;
  image.alt = description;
  thumbnail.querySelector('.picture__likes').textContent = likes;
  thumbnail.querySelector('.picture__comments').textContent = comments.length;

  return thumbnail;
}

/**
 * Отрисовывает миниатюры фотографий в контейнер .pictures.
 * @param {Array<Object>} photos - Массив объектов фотографий.
 */
function renderThumbnails(photos) {
  const container = document.querySelector('.pictures');
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.appendChild(createThumbnail(photo));
  });

  container.appendChild(fragment);
}

export { renderThumbnails };
