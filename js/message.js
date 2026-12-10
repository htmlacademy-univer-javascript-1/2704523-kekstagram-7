import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;

const successTemplate = document.querySelector('#success')
  .content
  .querySelector('.success');

const errorTemplate = document.querySelector('#error')
  .content
  .querySelector('.error');

/**
 * Показывает баннер с сообщением об ошибке загрузки данных.
 * @param {string} message - Текст ошибки.
 */
function showAlert(message) {
  const alertContainer = document.createElement('div');
  alertContainer.classList.add('data-error');
  alertContainer.style.zIndex = '100';
  alertContainer.style.position = 'fixed';
  alertContainer.style.left = '0';
  alertContainer.style.top = '0';
  alertContainer.style.right = '0';
  alertContainer.style.padding = '12px 10px';
  alertContainer.style.fontSize = '18px';
  alertContainer.style.textAlign = 'center';
  alertContainer.style.backgroundColor = '#e33b2b';
  alertContainer.style.color = '#ffffff';

  alertContainer.textContent = message;
  document.body.append(alertContainer);

  setTimeout(() => {
    alertContainer.remove();
  }, ALERT_SHOW_TIME);
}

/**
 * Показывает модальное сообщение по переданному шаблону.
 * @param {HTMLElement} template - Шаблон сообщения.
 * @param {string} buttonSelector - Селектор кнопки закрытия.
 */
function showModalMessage(template, buttonSelector) {
  const messageElement = template.cloneNode(true);
  messageElement.style.zIndex = '1000';
  const closeButton = messageElement.querySelector(buttonSelector);

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  }

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      closeMessage();
    }
  }

  function onDocumentClick(evt) {
    if (evt.target === messageElement) {
      closeMessage();
    }
  }

  function onCloseButtonClick() {
    closeMessage();
  }

  closeButton.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);

  document.body.append(messageElement);
}

/**
 * Показывает сообщение об успешной отправке формы.
 */
function showSuccessMessage() {
  showModalMessage(successTemplate, '.success__button');
}

/**
 * Показывает сообщение об ошибке отправки формы.
 */
function showErrorMessage() {
  showModalMessage(errorTemplate, '.error__button');
}

export { showAlert, showSuccessMessage, showErrorMessage };
