import { isEscapeKey } from './util.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const uploadForm = document.querySelector('#upload-select-image');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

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
 * Закрывает форму редактирования изображения и сбрасывает значения полей.
 */
function closeUploadModal() {
  uploadForm.reset();
  fileInput.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

/**
 * Обработчик нажатия клавиш при открытой форме редактирования.
 * @param {KeyboardEvent} evt - Событие клавиатуры.
 */
function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused()) {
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

function onFileInputChange() {
  openUploadModal();
}

function onCancelButtonClick() {
  closeUploadModal();
}

function onUploadFormSubmit(evt) {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
}

fileInput.addEventListener('change', onFileInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
uploadForm.addEventListener('submit', onUploadFormSubmit);
