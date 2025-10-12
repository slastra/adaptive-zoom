/**
 * Adaptive Zoom Background Script
 * Automatically adjusts browser zoom based on window width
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

// Current settings
let settings = { ...DEFAULT_SETTINGS };

// Animation state
let targetZoom = 1.0;
let currentZoom = 1.0;
let animationInterval = null;
let activeTabId = null;
let pollingInterval = null;

/**
 * Load settings from storage
 */
async function loadSettings() {
  try {
    const result = await browser.storage.sync.get('settings');
    settings = result.settings || DEFAULT_SETTINGS;
    console.log('Settings loaded:', settings);

    // Restart polling with new interval if changed
    if (pollingInterval) {
      clearInterval(pollingInterval);
    }
    startPolling();
  } catch (error) {
    console.error('Error loading settings:', error);
    settings = DEFAULT_SETTINGS;
  }
}

/**
 * Calculate zoom level based on window width using current settings
 * @param {number} width - Window width in pixels
 * @returns {number} Zoom level
 */
function calculateZoom(width) {
  const widthRange = settings.maxWidth - settings.minWidth;
  const zoomRange = (settings.maxZoom - settings.minZoom) / 100;

  // Linear interpolation
  const zoom = (settings.minZoom / 100) + ((width - settings.minWidth) / widthRange) * zoomRange;

  // Clamp between min and max
  return Math.min(Math.max(zoom, settings.minZoom / 100), settings.maxZoom / 100);
}

/**
 * Apply zoom to the current active tab based on window width
 */
async function applyZoom() {
  try {
    // Get the current window with its dimensions
    const currentWindow = await browser.windows.getCurrent();

    // Query the active tab in the current window
    const tabs = await browser.tabs.query({ active: true, windowId: currentWindow.id });

    if (tabs.length === 0) {
      console.log('No active tab found');
      return;
    }

    const activeTab = tabs[0];
    activeTabId = activeTab.id;
    const windowWidth = currentWindow.width;

    // Calculate the target zoom level
    const newTargetZoom = calculateZoom(windowWidth);

    // Get current zoom level
    currentZoom = await browser.tabs.getZoom(activeTabId);

    // Early exit if already at target
    const threshold = settings.animationStep / 100;
    if (Math.abs(newTargetZoom - currentZoom) < threshold) {
      return;
    }

    targetZoom = newTargetZoom;

    // Clear any existing animation
    if (animationInterval) {
      clearInterval(animationInterval);
    }

    // If animation is disabled, jump directly to target
    if (!settings.enableAnimation) {
      await browser.tabs.setZoom(activeTabId, targetZoom);
      currentZoom = targetZoom;
      console.log(`Set zoom ${(targetZoom * 100).toFixed(0)}%`);
      return;
    }

    // Animate zoom with configurable step and interval
    const step = settings.animationStep / 100;
    animationInterval = setInterval(async () => {
      const diff = targetZoom - currentZoom;

      if (Math.abs(diff) < step) {
        // Close enough, set to exact target and stop
        currentZoom = targetZoom;
        await browser.tabs.setZoom(activeTabId, targetZoom);
        clearInterval(animationInterval);
        animationInterval = null;
        console.log(`Reached target zoom ${(targetZoom * 100).toFixed(0)}%`);
      } else {
        // Step toward target
        currentZoom += diff > 0 ? step : -step;
        await browser.tabs.setZoom(activeTabId, currentZoom);
      }
    }, settings.animationInterval);

  } catch (error) {
    console.error('Error applying zoom:', error);
  }
}

// Poll for window size changes (Firefox doesn't support onBoundsChanged)
let lastWindowWidth = 0;

async function checkWindowSize() {
  try {
    const currentWindow = await browser.windows.getCurrent();
    if (currentWindow.width !== lastWindowWidth) {
      lastWindowWidth = currentWindow.width;
      await applyZoom();
    }
  } catch (error) {
    console.error('Error checking window size:', error);
  }
}

/**
 * Start polling for window size changes
 */
function startPolling() {
  pollingInterval = setInterval(checkWindowSize, settings.pollingInterval);
  console.log(`Polling started with ${settings.pollingInterval}ms interval`);
}

// Listen for tab activation (switching between tabs)
browser.tabs.onActivated.addListener(() => {
  applyZoom();
});

// Listen for tab updates (page loads, URL changes)
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.active) {
    applyZoom();
  }
});

// Listen for settings changes from options page
browser.runtime.onMessage.addListener((message) => {
  if (message.action === 'reloadSettings') {
    console.log('Reloading settings...');
    loadSettings();
  }
});

// Initialize: Load settings and start
(async () => {
  await loadSettings();
  await applyZoom();
})();
