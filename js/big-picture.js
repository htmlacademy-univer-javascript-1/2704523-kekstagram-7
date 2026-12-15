import { isEscapeKey } from './util.js';

const COMMENTS_PER_PORTION = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsCountElement = bigPictureElement.querySelector('.comments-count');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const commentCountBlockElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButtonElement = bigPictureElement.querySelector('.comments-loader');
const cancelButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let commentsShown = 0;

/**
 * Создаёт DOM-элемент одного комментария.
 * @param {Object} comment - Объект комментария.
 * @returns {HTMLLIElement} Элемент списка комментариев.
 */
const createCommentElement = ({ avatar, name, message }) => {
  const commentItemElement = document.createElement('li');
  commentItemElement.classList.add('social__comment');

  const avatarImageElement = document.createElement('img');
  avatarImageElement.classList.add('social__picture');
  avatarImageElement.src = avatar;
  avatarImageElement.alt = name;
  avatarImageElement.width = AVATAR_SIZE;
  avatarImageElement.height = AVATAR_SIZE;

  const commentTextElement = document.createElement('p');
  commentTextElement.classList.add('social__text');
  commentTextElement.textContent = message;

  commentItemElement.append(avatarImageElement, commentTextElement);

  return commentItemElement;
};

/**
 * Отрисовывает следующую порцию комментариев и обновляет счётчик.
 */
const renderCommentsPortion = () => {
  const previousShown = commentsShown;
  commentsShown = Math.min(commentsShown + COMMENTS_PER_PORTION, currentComments.length);

  const fragment = document.createDocumentFragment();
  for (let i = previousShown; i < commentsShown; i++) {
    fragment.append(createCommentElement(currentComments[i]));
  }
  commentsListElement.append(fragment);

  commentCountBlockElement.firstChild.textContent = `${commentsShown} из `;
  commentsCountElement.textContent = currentComments.length;

  if (commentsShown >= currentComments.length) {
    commentsLoaderButtonElement.classList.add('hidden');
  } else {
    commentsLoaderButtonElement.classList.remove('hidden');
  }
};

/**
 * Обработчик клика по кнопке «Загрузить ещё».
 */
const onCommentsLoaderClick = () => {
  renderCommentsPortion();
};

/**
 * Закрывает окно полноразмерного просмотра фотографии.
 */
const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  commentsLoaderButtonElement.removeEventListener('click', onCommentsLoaderClick);
};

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
 * Открывает окно полноразмерного просмотра и заполняет его данными фотографии.
 * @param {Object} photo - Объект с данными фотографии.
 */
const openBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImageElement.src = url;
  bigPictureImageElement.alt = description;
  likesCountElement.textContent = likes;
  socialCaptionElement.textContent = description;

  currentComments = comments;
  commentsShown = 0;
  commentsListElement.innerHTML = '';

  commentCountBlockElement.classList.remove('hidden');
  renderCommentsPortion();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  commentsLoaderButtonElement.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
