/**
 * Adaptive Zoom Background Script
 * Automatically adjusts browser zoom based on window width
 */

/**
 * Calculate zoom level based on window width
 * Linear scale: 1000px = 100%, 4000px = 200%
 * Formula: zoom = 1.0 + ((width - 1000) / 3000)
 *
 * @param {number} width - Window width in pixels
 * @returns {number} Zoom level (1.0 to 2.0)
 */
function calculateZoom(width) {
  // Linear interpolation between 1000px (100%) and 4000px (200%)
  // For every 3000px increase from 1000px, zoom increases by 1.0 (100%)
  const zoom = 1.0 + ((width - 1000) / 3000);
  // Clamp between 100% and 200%
  return Math.min(Math.max(zoom, 1.0), 2.0);
}

// Animation state
let targetZoom = 1.0;
let currentZoom = 1.0;
let animationInterval = null;
let activeTabId = null;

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
    if (Math.abs(newTargetZoom - currentZoom) < 0.02) {
      return;
    }

    targetZoom = newTargetZoom;

    // Clear any existing animation
    if (animationInterval) {
      clearInterval(animationInterval);
    }

    // Animate zoom in 2% increments
    animationInterval = setInterval(async () => {
      const diff = targetZoom - currentZoom;

      if (Math.abs(diff) < 0.02) {
        // Close enough, set to exact target and stop
        currentZoom = targetZoom;
        await browser.tabs.setZoom(activeTabId, targetZoom);
        clearInterval(animationInterval);
        animationInterval = null;
        console.log(`Reached target zoom ${(targetZoom * 100).toFixed(0)}%`);
      } else {
        // Step by 2% toward target
        currentZoom += diff > 0 ? 0.02 : -0.02;
        await browser.tabs.setZoom(activeTabId, currentZoom);
      }
    }, 10); // Update every 10ms for smooth animation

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

// Check for window resize every 100ms and apply immediately
setInterval(checkWindowSize, 100);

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

// Apply zoom when extension loads
applyZoom();
