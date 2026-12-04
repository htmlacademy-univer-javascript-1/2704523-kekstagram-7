import { isEscapeKey } from './util.js';

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImage = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsCountElement = bigPictureElement.querySelector('.comments-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const commentCountBlock = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButton = bigPictureElement.querySelector('.comments-loader');
const cancelButton = bigPictureElement.querySelector('.big-picture__cancel');

/**
 * Создаёт DOM-элемент одного комментария.
 * @param {Object} comment - Объект комментария.
 * @returns {HTMLLIElement} Элемент списка комментариев.
 */
function createCommentElement({ avatar, name, message }) {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const avatarImg = document.createElement('img');
  avatarImg.classList.add('social__picture');
  avatarImg.src = avatar;
  avatarImg.alt = name;
  avatarImg.width = 35;
  avatarImg.height = 35;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = message;

  commentItem.appendChild(avatarImg);
  commentItem.appendChild(commentText);

  return commentItem;
}

/**
 * Отрисовывает список комментариев в окне полноразмерного просмотра.
 * @param {Array<Object>} comments - Массив комментариев.
 */
function renderComments(comments) {
  commentsListElement.innerHTML = '';
  const fragment = document.createDocumentFragment();

  comments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsListElement.appendChild(fragment);
}

/**
 * Закрывает окно полноразмерного просмотра фотографии.
 */
function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

/**
 * Обработчик нажатия клавиш на документе при открытом окне.
 * @param {KeyboardEvent} evt - Событие клавиатуры.
 */
function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

/**
 * Обработчик клика по кнопке закрытия окна.
 */
function onCancelButtonClick() {
  closeBigPicture();
}

cancelButton.addEventListener('click', onCancelButtonClick);

/**
 * Открывает окно полноразмерного просмотра и заполняет его данными фотографии.
 * @param {Object} photo - Объект с данными фотографии.
 */
function openBigPicture({ url, description, likes, comments }) {
  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCountElement.textContent = likes;
  commentsCountElement.textContent = comments.length;
  socialCaptionElement.textContent = description;

  renderComments(comments);

  commentCountBlock.classList.add('hidden');
  commentsLoaderButton.classList.add('hidden');

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

export { openBigPicture };
