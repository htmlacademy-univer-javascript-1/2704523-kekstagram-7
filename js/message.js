import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;
const ALERT_Z_INDEX = '100';
const MODAL_Z_INDEX = '1000';

const successTemplateElement = document.querySelector('#success')
  .content
  .querySelector('.success');

const errorTemplateElement = document.querySelector('#error')
  .content
  .querySelector('.error');

/**
 * Показывает баннер с сообщением об ошибке загрузки данных.
 * @param {string} message - Текст ошибки.
 */
const showAlert = (message) => {
  const alertContainerElement = document.createElement('div');
  alertContainerElement.classList.add('data-error');
  alertContainerElement.style.zIndex = ALERT_Z_INDEX;
  alertContainerElement.style.position = 'fixed';
  alertContainerElement.style.left = '0';
  alertContainerElement.style.top = '0';
  alertContainerElement.style.right = '0';
  alertContainerElement.style.padding = '12px 10px';
  alertContainerElement.style.fontSize = '18px';
  alertContainerElement.style.textAlign = 'center';
  alertContainerElement.style.backgroundColor = '#e33b2b';
  alertContainerElement.style.color = '#ffffff';

  alertContainerElement.textContent = message;
  document.body.append(alertContainerElement);

  setTimeout(() => {
    alertContainerElement.remove();
  }, ALERT_SHOW_TIME);
};

/**
 * Показывает модальное сообщение по переданному шаблону.
 * @param {HTMLElement} templateElement - Шаблон сообщения.
 * @param {string} buttonSelector - Селектор кнопки закрытия.
 */
const showModalMessage = (templateElement, buttonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  messageElement.style.zIndex = MODAL_Z_INDEX;
  const closeButtonElement = messageElement.querySelector(buttonSelector);

  const closeMessage = () => {
    messageElement.remove();
    closeButtonElement.removeEventListener('click', onCloseButtonClick);
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  };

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

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);

  document.body.append(messageElement);
};

/**
 * Показывает сообщение об успешной отправке формы.
 */
const showSuccessMessage = () => {
  showModalMessage(successTemplateElement, '.success__button');
};

/**
 * Показывает сообщение об ошибке отправки формы.
 */
const showErrorMessage = () => {
  showModalMessage(errorTemplateElement, '.error__button');
};

export { showAlert, showSuccessMessage, showErrorMessage };
