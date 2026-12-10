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

const uploadForm = document.querySelector('#upload-select-image');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectsPreviews = uploadForm.querySelectorAll('.effects__preview');

let currentImageUrl = '';

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

/**
 * Разбивает строку хэш-тегов на массив непустых тегов.
 * @param {string} value - Значение поля ввода хэш-тегов.
 * @returns {Array<string>} Массив хэш-тегов.
 */
function parseHashtags(value) {
  return value.trim().split(/\s+/).filter(Boolean);
}

/**
 * Проверяет, соответствует ли каждый хэш-тег формату и длине.
 * @param {string} value - Значение поля ввода.
 * @returns {boolean} true, если все хэш-теги валидны.
 */
function validateHashtagFormat(value) {
  const tags = parseHashtags(value);
  return tags.every((tag) => VALID_HASHTAG_REGEX.test(tag));
}

/**
 * Проверяет, что количество хэш-тегов не превышает допустимый лимит.
 * @param {string} value - Значение поля ввода.
 * @returns {boolean} true, если хэш-тегов не больше MAX_HASHTAG_COUNT.
 */
function validateHashtagCount(value) {
  const tags = parseHashtags(value);
  return tags.length <= MAX_HASHTAG_COUNT;
}

/**
 * Проверяет уникальность хэш-тегов без учёта регистра.
 * @param {string} value - Значение поля ввода.
 * @returns {boolean} true, если дубликатов нет.
 */
function validateHashtagUniqueness(value) {
  const tags = parseHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(tags).size === tags.length;
}

/**
 * Проверяет длину комментария.
 * @param {string} value - Значение поля комментария.
 * @returns {boolean} true, если длина не превышает MAX_COMMENT_LENGTH.
 */
function validateCommentLength(value) {
  return value.length <= MAX_COMMENT_LENGTH;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtagFormat,
  'Хэш-тег должен начинаться с #, содержать только буквы и цифры (до 20 символов)'
);
pristine.addValidator(
  hashtagsInput,
  validateHashtagCount,
  `Нельзя указать больше ${MAX_HASHTAG_COUNT} хэш-тегов`
);
pristine.addValidator(
  hashtagsInput,
  validateHashtagUniqueness,
  'Хэш-теги не должны повторяться'
);
pristine.addValidator(
  descriptionInput,
  validateCommentLength,
  `Длина комментария не может превышать ${MAX_COMMENT_LENGTH} символов`
);

/**
 * Проверяет, находится ли фокус в текстовом поле формы.
 * @returns {boolean} true, если фокус в поле хэш-тегов или комментария.
 */
function isTextFieldFocused() {
  return document.activeElement === hashtagsInput || document.activeElement === descriptionInput;
}

/**
 * Блокирует кнопку отправки формы на время запроса.
 */
function blockSubmitButton() {
  submitButton.disabled = true;
  submitButton.textContent = SubmitButtonText.SENDING;
}

/**
 * Разблокирует кнопку отправки формы после завершения запроса.
 */
function unblockSubmitButton() {
  submitButton.disabled = false;
  submitButton.textContent = SubmitButtonText.IDLE;
}

/**
 * Закрывает форму редактирования изображения и сбрасывает значения полей.
 */
function closeUploadModal() {
  uploadForm.reset();
  fileInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = '';
  }
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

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
 * Открывает форму редактирования изображения.
 */
function openUploadModal() {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

/**
 * Подставляет выбранное изображение в превью формы и превью эффектов.
 */
function updatePreviewImage() {
  const file = fileInput.files[0];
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
  previewImage.src = currentImageUrl;
  effectsPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${currentImageUrl})`;
  });
}

function onFileInputChange() {
  updatePreviewImage();
  openUploadModal();
}

function onCancelButtonClick() {
  closeUploadModal();
}

function onUploadFormSubmit(evt) {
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
}

fileInput.addEventListener('change', onFileInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
uploadForm.addEventListener('submit', onUploadFormSubmit);
