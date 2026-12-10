const pictureTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const container = document.querySelector('.pictures');

let currentPhotos = [];
let onThumbnailClickCallback = null;
let isListenerAttached = false;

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

function onContainerClick(evt) {
  const thumbnail = evt.target.closest('[data-thumbnail-id]');
  if (!thumbnail || !onThumbnailClickCallback) {
    return;
  }

  evt.preventDefault();
  const photo = currentPhotos.find((item) => item.id === Number(thumbnail.dataset.thumbnailId));
  if (photo) {
    onThumbnailClickCallback(photo);
  }
}

/**
 * Отрисовывает миниатюры фотографий в контейнер .pictures и вешает обработчик клика.
 * @param {Array<Object>} photos - Массив объектов фотографий.
 * @param {Function} onThumbnailClick - Колбэк при клике на миниатюру.
 */
function renderThumbnails(photos, onThumbnailClick) {
  currentPhotos = photos;
  onThumbnailClickCallback = onThumbnailClick;

  container.querySelectorAll('.picture').forEach((element) => element.remove());

  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    fragment.appendChild(createThumbnail(photo));
  });

  container.appendChild(fragment);

  if (!isListenerAttached) {
    container.addEventListener('click', onContainerClick);
    isListenerAttached = true;
  }
}

export { renderThumbnails };
