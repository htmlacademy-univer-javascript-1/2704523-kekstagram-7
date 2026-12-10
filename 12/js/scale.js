const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleInput = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

/**
 * Применяет указанный масштаб к изображению и обновляет поле значения.
 * @param {number} value - Значение масштаба в процентах.
 */
function scaleImage(value) {
  previewImage.style.transform = `scale(${value / 100})`;
  scaleInput.value = `${value}%`;
}

function onSmallerButtonClick() {
  const currentValue = parseInt(scaleInput.value, 10);
  const newValue = Math.max(currentValue - SCALE_STEP, MIN_SCALE);
  scaleImage(newValue);
}

function onBiggerButtonClick() {
  const currentValue = parseInt(scaleInput.value, 10);
  const newValue = Math.min(currentValue + SCALE_STEP, MAX_SCALE);
  scaleImage(newValue);
}

/**
 * Сбрасывает масштаб изображения к значению по умолчанию (100%).
 */
function resetScale() {
  scaleImage(DEFAULT_SCALE);
}

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

export { resetScale };
