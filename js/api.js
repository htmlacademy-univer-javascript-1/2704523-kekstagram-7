const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/',
};

const Method = {
  GET: 'GET',
  POST: 'POST',
};

const ErrorText = {
  GET_DATA: 'Не удалось загрузить данные. Попробуйте обновить страницу',
  SEND_DATA: 'Не удалось отправить форму. Попробуйте ещё раз',
};

/**
 * Выполняет HTTP-запрос к серверу.
 * @param {string} route - Путь запроса.
 * @param {string} errorText - Текст ошибки.
 * @param {string} [method='GET'] - HTTP-метод.
 * @param {FormData|null} [body=null] - Тело запроса.
 * @returns {Promise<*>} Распарсенный JSON-ответ.
 */
const load = async (route, errorText, method = Method.GET, body = null) => {
  const response = await fetch(`${BASE_URL}${route}`, { method, body });
  if (!response.ok) {
    throw new Error(errorText);
  }
  if (method === Method.POST) {
    return response;
  }
  return response.json();
};

/**
 * Загружает массив фотографий с сервера.
 * @returns {Promise<Array<Object>>} Массив фотографий.
 */
const getData = () => load(Route.GET_DATA, ErrorText.GET_DATA);

/**
 * Отправляет данные формы на сервер.
 * @param {FormData} body - Данные формы.
 * @returns {Promise<*>} Ответ сервера.
 */
const sendData = (body) => load(Route.SEND_DATA, ErrorText.SEND_DATA, Method.POST, body);

export { getData, sendData };
