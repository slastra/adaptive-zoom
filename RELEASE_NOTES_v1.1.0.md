# Adaptive Zoom v1.1.0 Release Notes

## What's New

### Configurable Settings Page
We've added a comprehensive settings page that allows you to customize every aspect of how Adaptive Zoom works! Access it through Firefox's Add-ons Manager or the extension's preferences.

### New Features

#### Customizable Zoom Ranges
- **Minimum Width**: Set the window width for your minimum zoom level (default: 1000px)
- **Maximum Width**: Set the window width for your maximum zoom level (default: 4000px)
- **Minimum Zoom**: Configure the zoom percentage at minimum width (default: 100%)
- **Maximum Zoom**: Configure the zoom percentage at maximum width (default: 200%)

#### Animation Controls
- **Enable/Disable Animations**: Toggle smooth zoom transitions on or off
- **Animation Step**: Adjust how much zoom changes per frame (default: 2%)
- **Animation Interval**: Control the time between animation frames in milliseconds (default: 10ms)

#### Performance Tuning
- **Polling Interval**: Adjust how often the extension checks for window size changes (default: 100ms)
  - Lower values = more responsive but slightly higher CPU usage
  - Higher values = less CPU usage but slightly less responsive

### Settings Persistence
All your settings are automatically saved using Firefox Sync, so they'll be preserved across browser restarts and synced across your Firefox installations.

### Visual Improvements
- Settings page uses Firefox's native in-content design system
- Automatic light/dark mode support matching your Firefox theme
- Clean, accessible interface with proper focus indicators

## Technical Changes

- Added `options_ui` for settings page
- Added `storage` permission for settings persistence
- Refactored zoom calculation to use dynamic settings instead of hardcoded values
- Implemented Firefox's in-content styling system using `chrome://global/skin/in-content/common.css`
- Removed legacy `browser-style` classes in favor of native Firefox styling

## Upgrading from v1.0.0

When you upgrade, Adaptive Zoom will continue to work with the same default behavior as before (1000px-4000px → 100%-200% zoom). You can now customize these values to match your preferences.

## Feedback

Found a bug or have a feature request? Please open an issue on our GitHub repository!

---

**Full Changelog**: https://github.com/yourusername/adaptive-zoom/compare/v1.0.0...v1.1.0
