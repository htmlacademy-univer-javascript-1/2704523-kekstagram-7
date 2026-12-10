import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { initFilters } from './filters.js';
import { showAlert } from './message.js';
import { debounce } from './util.js';
import './form.js';

const RERENDER_DELAY = 500;

getData()
  .then((photos) => {
    renderThumbnails(photos, openBigPicture);
    initFilters(
      photos,
      debounce((filteredPhotos) => renderThumbnails(filteredPhotos, openBigPicture), RERENDER_DELAY)
    );
  })
  .catch((err) => {
    showAlert(err.message);
  });
