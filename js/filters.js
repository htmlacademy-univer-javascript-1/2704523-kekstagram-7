const RANDOM_PICTURES_COUNT = 10;
const RANDOM_SORT_THRESHOLD = 0.5;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

let activeButtonElement = filtersFormElement.querySelector('.img-filters__button--active');
let currentFilter = Filter.DEFAULT;
let sourcePhotos = [];
let discussedPhotos = [];

/**
 * Возвращает отфильтрованный массив фотографий в соответствии с текущим фильтром.
 * @returns {Array<Object>} Отфильтрованный массив фотографий.
 */
const getFilteredPhotos = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return [...sourcePhotos]
        .sort(() => Math.random() - RANDOM_SORT_THRESHOLD)
        .slice(0, RANDOM_PICTURES_COUNT);
    case Filter.DISCUSSED:
      return discussedPhotos;
    default:
      return sourcePhotos;
  }
};

/**
 * Инициализирует панель фильтрации изображений.
 * @param {Array<Object>} photos - Исходный массив фотографий с сервера.
 * @param {Function} onFilterChange - Колбэк перерисовки при смене фильтра.
 */
const initFilters = (photos, onFilterChange) => {
  sourcePhotos = photos;
  discussedPhotos = [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);
  filtersElement.classList.remove('img-filters--inactive');

  const onFiltersFormClick = (evt) => {
    const clickedButtonElement = evt.target.closest('.img-filters__button');
    if (!clickedButtonElement || clickedButtonElement.id === currentFilter) {
      return;
    }

    if (activeButtonElement) {
      activeButtonElement.classList.remove('img-filters__button--active');
    }

    clickedButtonElement.classList.add('img-filters__button--active');
    activeButtonElement = clickedButtonElement;
    currentFilter = clickedButtonElement.id;
    onFilterChange(getFilteredPhotos());
  };

  filtersFormElement.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
