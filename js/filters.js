const RANDOM_PICTURES_COUNT = 10;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersForm = filtersElement.querySelector('.img-filters__form');

let currentFilter = Filter.DEFAULT;
let sourcePhotos = [];

/**
 * Возвращает отфильтрованный массив фотографий в соответствии с текущим фильтром.
 * @returns {Array<Object>} Отфильтрованный массив фотографий.
 */
function getFilteredPhotos() {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...sourcePhotos]
        .sort(() => Math.random() - 0.5)
        .slice(0, RANDOM_PICTURES_COUNT);
    case Filter.DISCUSSED:
      return [...sourcePhotos]
        .sort((a, b) => b.comments.length - a.comments.length);
    default:
      return [...sourcePhotos];
  }
}

/**
 * Инициализирует панель фильтрации изображений.
 * @param {Array<Object>} photos - Исходный массив фотографий с сервера.
 * @param {Function} onFilterChange - Колбэк перерисовки при смене фильтра.
 */
function initFilters(photos, onFilterChange) {
  sourcePhotos = photos;
  filtersElement.classList.remove('img-filters--inactive');

  filtersForm.addEventListener('click', (evt) => {
    const clickedButton = evt.target.closest('.img-filters__button');
    if (!clickedButton || clickedButton.id === currentFilter) {
      return;
    }

    const activeButton = filtersForm.querySelector('.img-filters__button--active');
    if (activeButton) {
      activeButton.classList.remove('img-filters__button--active');
    }

    clickedButton.classList.add('img-filters__button--active');
    currentFilter = clickedButton.id;
    onFilterChange(getFilteredPhotos());
  });
}

export { initFilters };
