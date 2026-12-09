import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { showAlert } from './message.js';
import './form.js';

getData()
  .then((photos) => {
    renderThumbnails(photos, openBigPicture);
  })
  .catch((err) => {
    showAlert(err.message);
  });
