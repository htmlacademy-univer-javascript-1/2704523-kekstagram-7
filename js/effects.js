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

const previewImageElement = document.querySelector('.img-upload__preview img');
const effectsContainerElement = document.querySelector('.effects');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const effectLevelInputElement = document.querySelector('.effect-level__value');

let currentEffect = DEFAULT_EFFECT;
let currentEffectClass = '';

const isDefaultEffect = () => currentEffect === DEFAULT_EFFECT;

const showSlider = () => {
  sliderContainerElement.classList.remove('hidden');
};

const hideSlider = () => {
  sliderContainerElement.classList.add('hidden');
};

const updateSlider = () => {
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
};

const onSliderUpdate = () => {
  const sliderValue = Number(sliderElement.noUiSlider.get());
  effectLevelInputElement.value = sliderValue;

  previewImageElement.style.filter = isDefaultEffect()
    ? DEFAULT_EFFECT.filter
    : `${currentEffect.filter}(${sliderValue}${currentEffect.unit})`;
};

const onEffectsChange = (evt) => {
  if (!evt.target.classList.contains('effects__radio')) {
    return;
  }

  if (currentEffectClass) {
    previewImageElement.classList.remove(currentEffectClass);
  }

  currentEffect = EFFECTS[evt.target.value] || DEFAULT_EFFECT;
  currentEffectClass = `effects__preview--${currentEffect.name}`;
  previewImageElement.classList.add(currentEffectClass);
  updateSlider();
};

/**
 * Сбрасывает эффект на «Оригинал» и скрывает слайдер.
 */
const resetEffects = () => {
  if (currentEffectClass) {
    previewImageElement.classList.remove(currentEffectClass);
    currentEffectClass = '';
  }

  currentEffect = DEFAULT_EFFECT;
  updateSlider();
};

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

effectsContainerElement.addEventListener('change', onEffectsChange);
sliderElement.noUiSlider.on('update', onSliderUpdate);

export { resetEffects };
