const characterTypes = [
  {
    id: 'animals',
    label: '🐾 Dier',
    description: 'Magische dieren die jouw vibe versterken.'
  },
  {
    id: 'fruits_vegetables',
    label: '🍅 Groente of Fruit',
    description: 'Juicy personages met onverwachte smaken.'
  },
  {
    id: 'fantasy_heroes',
    label: '⚔️ Fantasy Held',
    description: 'Epische helden rechtstreeks uit jouw verbeelding.'
  },
  {
    id: 'pixar_disney',
    label: '🎬 Pixar of Disney Figuur',
    description: 'Cinematische types met grote emoties.'
  },
  {
    id: 'fairy_tales',
    label: '📚 Sprookjesfiguur',
    description: 'Klassieke legendes met een moderne twist.'
  }
];

const sliderDefinitions = [
  { id: 'dreamy_pragmatic', left: 'Dromerig', right: 'Pragmatisch' },
  { id: 'introverted_social', left: 'Introvert', right: 'Sociaal' },
  { id: 'chaotic_organized', left: 'Chaotisch', right: 'Georganiseerd' },
  { id: 'cautious_reckless', left: 'Voorzichtig', right: 'Roekeloos' },
  { id: 'serious_lighthearted', left: 'Serieus', right: 'Luchtig' }
];

const STORAGE_KEY = 'MEpromoSession';

function renderCharacterTypes(container) {
  const fragment = document.createDocumentFragment();

  characterTypes.forEach(({ id, label, description }) => {
    const option = document.createElement('label');
    option.className = 'character-option';
    option.dataset.characterType = id;

    option.innerHTML = `
      <input type="radio" name="characterType" value="${id}" />
      <span class="option-content">
        <span class="option-label">${label}</span>
        <span class="option-description">${description}</span>
      </span>
    `;

    fragment.appendChild(option);
  });

  container.appendChild(fragment);
}

function renderSliders(container) {
  const fragment = document.createDocumentFragment();

  sliderDefinitions.forEach(({ id, left, right }) => {
    const sliderGroup = document.createElement('div');
    sliderGroup.className = 'slider-group';
    sliderGroup.innerHTML = `
      <div class="slider-labels">
        <span>${left}</span>
        <span>${right}</span>
      </div>
      <div class="slider-control">
        <input type="range" min="1" max="9" step="1" value="5" data-slider-id="${id}" />
        <span class="slider-value">5</span>
      </div>
    `;

    const range = sliderGroup.querySelector('input[type="range"]');
    const valueDisplay = sliderGroup.querySelector('.slider-value');
    range.addEventListener('input', (event) => {
      valueDisplay.textContent = event.target.value;
    });

    fragment.appendChild(sliderGroup);
  });

  container.appendChild(fragment);
}

function getSelectedCharacterType() {
  return document.querySelector('input[name="characterType"]:checked');
}

function collectSliderValues() {
  const sliders = document.querySelectorAll('input[type="range"][data-slider-id]');
  return Array.from(sliders).reduce((acc, slider) => {
    acc[slider.dataset.sliderId] = Number(slider.value);
    return acc;
  }, {});
}

function persistSession(payload) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function handleSubmit(event) {
  event.preventDefault();

  const watBenJeInput = document.getElementById('watBenJe');
  const watBenJe = watBenJeInput.value.trim();
  const characterTypeInput = getSelectedCharacterType();

  if (!watBenJe) {
    watBenJeInput.focus();
    watBenJeInput.classList.add('input-error');
    return;
  }

  if (!characterTypeInput) {
    document.querySelector('.option-grid').classList.add('option-grid-error');
    return;
  }

  const sliders = collectSliderValues();

  const sessionPayload = {
    watBenJe,
    characterType: characterTypeInput.value,
    characterLabel: characterTypes.find((type) => type.id === characterTypeInput.value)?.label || '',
    sliders,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  persistSession(sessionPayload);

  window.location.href = 'loading.html';
}

function hydrateFormFromSession() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const session = JSON.parse(raw);
    if (session.watBenJe) {
      document.getElementById('watBenJe').value = session.watBenJe;
    }
    if (session.characterType) {
      const input = document.querySelector(`input[name="characterType"][value="${session.characterType}"]`);
      if (input) {
        input.checked = true;
        input.closest('label').classList.add('selected');
      }
    }
    if (session.sliders) {
      Object.entries(session.sliders).forEach(([id, value]) => {
        const slider = document.querySelector(`input[data-slider-id="${id}"]`);
        if (slider) {
          slider.value = value;
          slider.dispatchEvent(new Event('input'));
        }
      });
    }
  } catch (error) {
    console.warn('Failed to hydrate session', error);
  }
}

function attachInteractions() {
  const options = document.querySelectorAll('.character-option');
  options.forEach((option) => {
    const input = option.querySelector('input');
    input.addEventListener('change', () => {
      document.querySelector('.option-grid').classList.remove('option-grid-error');
      document
        .querySelectorAll('.character-option')
        .forEach((opt) => opt.classList.remove('selected'));
      option.classList.add('selected');
    });
  });

  const textInput = document.getElementById('watBenJe');
  textInput.addEventListener('input', () => {
    textInput.classList.remove('input-error');
  });
}

function init() {
  const typeContainer = document.getElementById('characterTypeOptions');
  const sliderContainer = document.getElementById('sliderContainer');
  if (!typeContainer || !sliderContainer) return;

  renderCharacterTypes(typeContainer);
  renderSliders(sliderContainer);
  hydrateFormFromSession();
  attachInteractions();

  const form = document.getElementById('intakeForm');
  form.addEventListener('submit', handleSubmit);
}

document.addEventListener('DOMContentLoaded', init);
