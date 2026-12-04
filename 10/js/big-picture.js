import { isEscapeKey } from './util.js';

const COMMENTS_PER_PORTION = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImage = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsCountElement = bigPictureElement.querySelector('.comments-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const commentCountBlock = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButton = bigPictureElement.querySelector('.comments-loader');
const cancelButton = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let commentsShown = 0;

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
 * Отрисовывает следующую порцию комментариев и обновляет счётчик.
 */
function renderCommentsPortion() {
  const previousShown = commentsShown;
  commentsShown = Math.min(commentsShown + COMMENTS_PER_PORTION, currentComments.length);

  const fragment = document.createDocumentFragment();
  for (let i = previousShown; i < commentsShown; i++) {
    fragment.appendChild(createCommentElement(currentComments[i]));
  }
  commentsListElement.appendChild(fragment);

  commentCountBlock.firstChild.textContent = `${commentsShown} из `;
  commentsCountElement.textContent = currentComments.length;

  if (commentsShown >= currentComments.length) {
    commentsLoaderButton.classList.add('hidden');
  } else {
    commentsLoaderButton.classList.remove('hidden');
  }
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

/**
 * Обработчик клика по кнопке «Загрузить ещё».
 */
function onCommentsLoaderClick() {
  renderCommentsPortion();
}

cancelButton.addEventListener('click', onCancelButtonClick);
commentsLoaderButton.addEventListener('click', onCommentsLoaderClick);

/**
 * Открывает окно полноразмерного просмотра и заполняет его данными фотографии.
 * @param {Object} photo - Объект с данными фотографии.
 */
function openBigPicture({ url, description, likes, comments }) {
  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCountElement.textContent = likes;
  socialCaptionElement.textContent = description;

  currentComments = comments;
  commentsShown = 0;
  commentsListElement.innerHTML = '';

  commentCountBlock.classList.remove('hidden');
  renderCommentsPortion();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

export { openBigPicture };
