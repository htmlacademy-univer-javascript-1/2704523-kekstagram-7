import { isEscapeKey } from './util.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './message.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;
const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const uploadFormElement = document.querySelector('#upload-select-image');
const fileInputElement = uploadFormElement.querySelector('.img-upload__input');
const overlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const cancelButtonElement = uploadFormElement.querySelector('.img-upload__cancel');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');
const previewImageElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectsPreviewElements = uploadFormElement.querySelectorAll('.effects__preview');

let currentImageUrl = '';

const pristine = new Pristine(uploadFormElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

/**
 * Разбивает строку хэш-тегов на массив непустых тегов.
 * @param {string} value - Значение поля ввода хэш-тегов.
 * @returns {Array<string>} Массив хэш-тегов.
 */
const parseHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

/**
 * Проверяет, соответствует ли каждый хэш-тег формату и длине.
 * @param {string} value - Значение поля ввода.
 * @returns {boolean} true, если все хэш-теги валидны.
 */
const validateHashtagFormat = (value) => {
  const tags = parseHashtags(value);
  return tags.every((tag) => VALID_HASHTAG_REGEX.test(tag));
};

/**
 * Проверяет, что количество хэш-тегов не превышает допустимый лимит.
 * @param {string} value - Значение поля ввода.
 * @returns {boolean} true, если хэш-тегов не больше MAX_HASHTAG_COUNT.
 */
const validateHashtagCount = (value) => {
  const tags = parseHashtags(value);
  return tags.length <= MAX_HASHTAG_COUNT;
};

/**
 * Проверяет уникальность хэш-тегов без учёта регистра.
 * @param {string} value - Значение поля ввода.
 * @returns {boolean} true, если дубликатов нет.
 */
const validateHashtagUniqueness = (value) => {
  const tags = parseHashtags(value.toLowerCase());
  return new Set(tags).size === tags.length;
};

/**
 * Проверяет длину комментария.
 * @param {string} value - Значение поля комментария.
 * @returns {boolean} true, если длина не превышает MAX_COMMENT_LENGTH.
 */
const validateCommentLength = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsInputElement,
  validateHashtagFormat,
  'Хэш-тег должен начинаться с #, содержать только буквы и цифры (до 20 символов)'
);
pristine.addValidator(
  hashtagsInputElement,
  validateHashtagCount,
  `Нельзя указать больше ${MAX_HASHTAG_COUNT} хэш-тегов`
);
pristine.addValidator(
  hashtagsInputElement,
  validateHashtagUniqueness,
  'Хэш-теги не должны повторяться'
);
pristine.addValidator(
  descriptionInputElement,
  validateCommentLength,
  `Длина комментария не может превышать ${MAX_COMMENT_LENGTH} символов`
);

/**
 * Проверяет, находится ли фокус в текстовом поле формы.
 * @returns {boolean} true, если фокус в поле хэш-тегов или комментария.
 */
const isTextFieldFocused = () =>
  document.activeElement === hashtagsInputElement || document.activeElement === descriptionInputElement;

/**
 * Блокирует кнопку отправки формы на время запроса.
 */
const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

/**
 * Разблокирует кнопку отправки формы после завершения запроса.
 */
const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

/**
 * Закрывает форму редактирования изображения и сбрасывает значения полей.
 */
const closeUploadModal = () => {
  uploadFormElement.reset();
  fileInputElement.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = '';
  }
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
};

/**
 * Обработчик нажатия клавиш при открытой форме редактирования.
 * @param {KeyboardEvent} evt - Событие клавиатуры.
 */
function onDocumentKeydown(evt) {
  const isErrorModalOpen = Boolean(document.querySelector('.error'));
  if (isEscapeKey(evt) && !isTextFieldFocused() && !isErrorModalOpen) {
    evt.preventDefault();
    closeUploadModal();
  }
}

/**
 * Обработчик клика по кнопке закрытия формы.
 */
function onCancelButtonClick() {
  closeUploadModal();
}

/**
 * Открывает форму редактирования изображения.
 */
const openUploadModal = () => {
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
};

/**
 * Подставляет выбранное изображение в превью формы и превью эффектов.
 */
const updatePreviewImage = () => {
  const file = fileInputElement.files[0];
  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const matches = FILE_TYPES.some((type) => fileName.endsWith(type));
  if (!matches) {
    return;
  }

  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
  }

  currentImageUrl = URL.createObjectURL(file);
  previewImageElement.src = currentImageUrl;
  effectsPreviewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url(${currentImageUrl})`;
  });
};

const onFileInputChange = () => {
  updatePreviewImage();
  openUploadModal();
};

const onUploadFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  blockSubmitButton();
  sendData(new FormData(evt.target))
    .then(() => {
      closeUploadModal();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(unblockSubmitButton);
};

fileInputElement.addEventListener('change', onFileInputChange);
uploadFormElement.addEventListener('submit', onUploadFormSubmit);
