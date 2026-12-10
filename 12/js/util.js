/**
 * Генерирует случайное целое число в диапазоне [min, max].
 * @param {number} min - Минимальное значение.
 * @param {number} max - Максимальное значение.
 * @returns {number} Случайное целое число.
 */
function getRandomInteger(min, max) {
  const lower = Math.ceil(min);
  const upper = Math.floor(max);
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
}

/**
 * Генерирует случайный элемент из массива.
 * @param {Array} items - Массив элементов.
 * @returns {*} Случайный элемент массива.
 */
function getRandomArrayElement(items) {
  return items[getRandomInteger(0, items.length - 1)];
}

/**
 * Проверяет, нажата ли клавиша Escape.
 * @param {KeyboardEvent} evt - Событие клавиатуры.
 * @returns {boolean} true, если нажата клавиша Escape.
 */
function isEscapeKey(evt) {
  return evt.key === 'Escape';
}

/**
 * Устраняет дребезг вызовов функции.
 * @param {Function} callback - Целевая функция.
 * @param {number} [timeoutDelay=500] - Задержка в миллисекундах.
 * @returns {Function} Обёртка с задержкой.
 */
function debounce(callback, timeoutDelay = 500) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

export { getRandomInteger, getRandomArrayElement, isEscapeKey, debounce };
