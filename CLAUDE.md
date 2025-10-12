# Adaptive Zoom - Firefox Extension

## Project Overview
Create a Firefox browser extension called "Adaptive Zoom" that automatically adjusts the browser's zoom level based on the window width. The extension should monitor window resize events and apply appropriate zoom levels to maintain optimal readability across different window sizes.

## Core Functionality
- Monitor browser window width changes in real-time
- Automatically calculate and apply zoom levels based on window width
- Persist zoom settings when switching between tabs
- Apply zoom on initial load and when tabs become active

## Technical Specifications

### Extension Structure
Create a Firefox WebExtension with the following files:
1. `manifest.json` - Extension configuration
2. `background.js` - Background script with zoom logic
3. `README.md` - Installation and usage instructions

### manifest.json Requirements
- Use manifest version 2 (Firefox standard)
- Name: "Adaptive Zoom"
- Version: "1.0.0"
- Description: "Automatically adjusts zoom based on window width for optimal readability"
- Required permissions:
  - `tabs` - To control tab zoom levels
  - `<all_urls>` - To apply zoom to all websites
- Background script: `background.js`

### background.js Requirements

#### Zoom Calculation Function
Implement a `calculateZoom(width)` function that returns zoom levels proportionally scaled:
- Use a linear formula where 4000px = 200% zoom (2.0)
- Formula: `zoom = width / 2000`
- Apply minimum zoom of 0.5 (50%) to prevent too-small text on narrow windows
- Apply maximum zoom of 2.0 (200%) to prevent too-large text on ultra-wide displays

Implementation:
```javascript
function calculateZoom(width) {
  // Scale proportionally: 4000px = 200%, 2000px = 100%, etc.
  const zoom = width / 2000;
  // Clamp between 50% and 200%
  return Math.min(Math.max(zoom, 0.5), 2.0);
}
```

Examples:
- 1000px width = 0.5 zoom (50%)
- 2000px width = 1.0 zoom (100%)
- 3000px width = 1.5 zoom (150%)
- 4000px width = 2.0 zoom (200%)

#### Event Listeners
Implement the following event listeners:
1. `browser.windows.onBoundsChanged` - Trigger zoom adjustment when window is resized
2. `browser.tabs.onActivated` - Trigger zoom adjustment when switching tabs
3. Initial execution - Apply zoom when extension loads

#### Zoom Application Function
Create an `applyZoom()` async function that:
1. Gets the current window using `browser.windows.getCurrent()`
2. Queries the active tab in the current window
3. Calculates the appropriate zoom level based on window width
4. Applies zoom using `browser.tabs.setZoom()`
5. Includes error handling with console.error for debugging

### README.md Requirements
Include the following sections:
1. **Project Description** - What the extension does
2. **Features** - List key features
3. **Installation** - Step-by-step instructions for:
   - Temporary installation (for testing)
   - Permanent installation (when published to AMO)
4. **Customization** - How to modify zoom levels in the code
5. **How It Works** - Brief technical explanation
6. **License** - Suggest MIT License

### Code Quality Standards
- Use modern JavaScript (async/await)
- Include error handling for all API calls
- Add clear comments explaining zoom calculation logic
- Use descriptive variable names
- Follow Firefox WebExtension best practices

## Testing Instructions
After implementation, test the following scenarios:
1. Load the extension and verify initial zoom is applied
2. Resize the browser window and verify zoom changes appropriately
3. Switch between tabs and verify zoom persists correctly
4. Test with windows of various widths (< 800px, 1000px, 1500px, 2000px+)
5. Check browser console for any errors

## Future Enhancement Ideas (Optional, Not Required for v1.0)
- Add options page for user-configurable zoom levels
- Create popup UI to enable/disable the extension
- Add per-site zoom preferences
- Include smooth zoom transitions
- Add keyboard shortcuts for manual zoom adjustment

## Development Notes
- This extension uses Firefox WebExtension APIs
- Compatible with Firefox 57+
- No external dependencies required
- Extension runs entirely in background script (no content scripts needed)
