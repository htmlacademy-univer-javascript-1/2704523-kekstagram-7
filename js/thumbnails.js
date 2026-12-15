const pictureTemplateElement = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const picturesContainerElement = document.querySelector('.pictures');

let currentPhotos = [];
let onThumbnailClickCallback = null;
let isListenerAttached = false;

/**
 * Создаёт DOM-элемент миниатюры фотографии по шаблону.
 * @param {Object} photo - Объект с данными фотографии.
 * @returns {HTMLElement} DOM-элемент миниатюры.
 */
const createThumbnail = ({ id, url, description, likes, comments }) => {
  const thumbnailElement = pictureTemplateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');

  thumbnailElement.dataset.thumbnailId = id;
  imageElement.src = url;
  imageElement.alt = description;
  thumbnailElement.querySelector('.picture__likes').textContent = likes;
  thumbnailElement.querySelector('.picture__comments').textContent = comments.length;

  return thumbnailElement;
};

const onPicturesContainerClick = (evt) => {
  const thumbnailElement = evt.target.closest('[data-thumbnail-id]');
  if (!thumbnailElement || !onThumbnailClickCallback) {
    return;
  }

  evt.preventDefault();
  const photo = currentPhotos.find((item) => item.id === Number(thumbnailElement.dataset.thumbnailId));
  if (photo) {
    onThumbnailClickCallback(photo);
  }
};

/**
 * Отрисовывает миниатюры фотографий в контейнер .pictures и вешает обработчик клика.
 * @param {Array<Object>} photos - Массив объектов фотографий.
 * @param {Function} onThumbnailClick - Колбэк при клике на миниатюру.
 */
const renderThumbnails = (photos, onThumbnailClick) => {
  currentPhotos = photos;
  onThumbnailClickCallback = onThumbnailClick;

  picturesContainerElement.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());

  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    fragment.append(createThumbnail(photo));
  });

  picturesContainerElement.append(fragment);

  if (!isListenerAttached) {
    picturesContainerElement.addEventListener('click', onPicturesContainerClick);
    isListenerAttached = true;
  }
};

export { renderThumbnails };
