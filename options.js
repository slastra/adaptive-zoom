/**
 * Adaptive Zoom Options Page
 * Handles saving and loading user preferences
 */

// Default settings
const DEFAULT_SETTINGS = {
  minWidth: 1000,
  maxWidth: 4000,
  minZoom: 100,
  maxZoom: 200,
  animationStep: 2,
  animationInterval: 10,
  enableAnimation: true,
  pollingInterval: 100
};

// DOM elements
const elements = {
  minWidth: document.getElementById('minWidth'),
  maxWidth: document.getElementById('maxWidth'),
  minZoom: document.getElementById('minZoom'),
  maxZoom: document.getElementById('maxZoom'),
  animationStep: document.getElementById('animationStep'),
  animationInterval: document.getElementById('animationInterval'),
  enableAnimation: document.getElementById('enableAnimation'),
  pollingInterval: document.getElementById('pollingInterval'),
  saveButton: document.getElementById('save'),
  resetButton: document.getElementById('reset'),
  status: document.getElementById('status')
};

/**
 * Load settings from storage
 */
async function loadSettings() {
  try {
    const result = await browser.storage.sync.get('settings');
    const settings = result.settings || DEFAULT_SETTINGS;

    // Populate form fields
    elements.minWidth.value = settings.minWidth;
    elements.maxWidth.value = settings.maxWidth;
    elements.minZoom.value = settings.minZoom;
    elements.maxZoom.value = settings.maxZoom;
    elements.animationStep.value = settings.animationStep;
    elements.animationInterval.value = settings.animationInterval;
    elements.enableAnimation.checked = settings.enableAnimation;
    elements.pollingInterval.value = settings.pollingInterval;

  } catch (error) {
    console.error('Error loading settings:', error);
    showStatus('Error loading settings', 'error');
  }
}

/**
 * Save settings to storage
 */
async function saveSettings() {
  try {
    const settings = {
      minWidth: parseInt(elements.minWidth.value) || DEFAULT_SETTINGS.minWidth,
      maxWidth: parseInt(elements.maxWidth.value) || DEFAULT_SETTINGS.maxWidth,
      minZoom: parseInt(elements.minZoom.value) || DEFAULT_SETTINGS.minZoom,
      maxZoom: parseInt(elements.maxZoom.value) || DEFAULT_SETTINGS.maxZoom,
      animationStep: parseFloat(elements.animationStep.value) || DEFAULT_SETTINGS.animationStep,
      animationInterval: parseInt(elements.animationInterval.value) || DEFAULT_SETTINGS.animationInterval,
      enableAnimation: elements.enableAnimation.checked,
      pollingInterval: parseInt(elements.pollingInterval.value) || DEFAULT_SETTINGS.pollingInterval
    };

    // Validate settings
    if (settings.minWidth >= settings.maxWidth) {
      showStatus('Minimum width must be less than maximum width', 'error');
      return;
    }

    if (settings.minZoom >= settings.maxZoom) {
      showStatus('Minimum zoom must be less than maximum zoom', 'error');
      return;
    }

    // Save to storage
    await browser.storage.sync.set({ settings });

    // Notify background script to reload settings
    await browser.runtime.sendMessage({ action: 'reloadSettings' });

    showStatus('Settings saved successfully!', 'success');
  } catch (error) {
    console.error('Error saving settings:', error);
    showStatus('Error saving settings', 'error');
  }
}

/**
 * Reset settings to defaults
 */
async function resetSettings() {
  try {
    await browser.storage.sync.set({ settings: DEFAULT_SETTINGS });
    await loadSettings();

    // Notify background script to reload settings
    await browser.runtime.sendMessage({ action: 'reloadSettings' });

    showStatus('Settings reset to defaults', 'success');
  } catch (error) {
    console.error('Error resetting settings:', error);
    showStatus('Error resetting settings', 'error');
  }
}

/**
 * Show status message
 */
function showStatus(message, type) {
  elements.status.textContent = message;
  elements.status.style.display = 'block';
  elements.status.style.color = type === 'success' ? '#0a6e31' : '#a4000f';
  elements.status.style.backgroundColor = type === 'success' ? '#d7f5e4' : '#ffe8e8';

  setTimeout(() => {
    elements.status.style.display = 'none';
  }, 3000);
}

// Event listeners
elements.saveButton.addEventListener('click', saveSettings);
elements.resetButton.addEventListener('click', resetSettings);

// Load settings on page load
loadSettings();
