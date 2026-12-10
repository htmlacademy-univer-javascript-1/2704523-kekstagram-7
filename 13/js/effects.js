const EFFECTS = {
  none: {
    name: 'none',
    filter: '',
    min: 0,
    max: 100,
    step: 1,
    unit: '',
  },
  chrome: {
    name: 'chrome',
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    name: 'sepia',
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    name: 'marvin',
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    name: 'phobos',
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    name: 'heat',
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
  },
};

const DEFAULT_EFFECT = EFFECTS.none;

const previewImage = document.querySelector('.img-upload__preview img');
const effectsContainer = document.querySelector('.effects');
const sliderContainer = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelInput = document.querySelector('.effect-level__value');

let currentEffect = DEFAULT_EFFECT;

function isDefaultEffect() {
  return currentEffect === DEFAULT_EFFECT;
}

function showSlider() {
  sliderContainer.classList.remove('hidden');
}

function hideSlider() {
  sliderContainer.classList.add('hidden');
}

function updateSlider() {
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: currentEffect.min,
      max: currentEffect.max,
    },
    step: currentEffect.step,
    start: currentEffect.max,
  });

  if (isDefaultEffect()) {
    hideSlider();
  } else {
    showSlider();
  }
}

function onSliderUpdate() {
  const sliderValue = Number(sliderElement.noUiSlider.get());
  effectLevelInput.value = sliderValue;

  if (isDefaultEffect()) {
    previewImage.style.filter = DEFAULT_EFFECT.filter;
  } else {
    previewImage.style.filter = `${currentEffect.filter}(${sliderValue}${currentEffect.unit})`;
  }
}

function onEffectsChange(evt) {
  if (!evt.target.classList.contains('effects__radio')) {
    return;
  }

  currentEffect = EFFECTS[evt.target.value] || DEFAULT_EFFECT;
  previewImage.className = `effects__preview--${currentEffect.name}`;
  updateSlider();
}

/**
 * Сбрасывает эффект на «Оригинал» и скрывает слайдер.
 */
function resetEffects() {
  currentEffect = DEFAULT_EFFECT;
  previewImage.className = '';
  updateSlider();
}

noUiSlider.create(sliderElement, {
  range: {
    min: DEFAULT_EFFECT.min,
    max: DEFAULT_EFFECT.max,
  },
  start: DEFAULT_EFFECT.max,
  step: DEFAULT_EFFECT.step,
  connect: 'lower',
});

hideSlider();

effectsContainer.addEventListener('change', onEffectsChange);
sliderElement.noUiSlider.on('update', onSliderUpdate);

export { resetEffects };
