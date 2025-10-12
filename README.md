# Adaptive Zoom - Firefox Extension

[![Firefox](https://img.shields.io/badge/Firefox-58%2B-orange.svg)](https://www.mozilla.org/firefox/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Automatically adjusts your browser's zoom level based on window width for optimal readability. Smoothly scales from 100% to 200% as you resize, with seamless animated transitions.

![Demo](https://via.placeholder.com/800x400?text=Adaptive+Zoom+Demo)

## Features

- 🔄 **Dynamic Zoom Scaling** - Automatically adjusts from 100% (1000px) to 200% (4000px)
- ✨ **Smooth Animations** - Gradual transitions in 2% increments every 10ms
- ⚡ **Real-time Response** - Polls window size every 100ms for instant adjustments
- 🎯 **Tab Persistence** - Maintains zoom when switching tabs or loading pages
- 🚀 **Optimized Performance** - Efficient caching and early exit logic
- 🎨 **Zero Configuration** - Works perfectly out of the box

## Installation

### From Firefox Add-ons (Coming Soon)
Once published on [addons.mozilla.org](https://addons.mozilla.org):
1. Visit the extension page
2. Click "Add to Firefox"
3. Enjoy automatic zoom!

### From Source (For Testing)
1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
3. Click "Load Temporary Add-on..."
4. Select the `manifest.json` file
5. The extension will be active until Firefox restarts

### From Release Package
1. Download `adaptive-zoom.xpi` from the [Releases](../../releases) page
2. Open Firefox and go to `about:addons`
3. Click the gear icon → "Install Add-on From File..."
4. Select the downloaded `.xpi` file

## How It Works

### Zoom Calculation
The extension uses a linear interpolation formula:

```
zoom = 1.0 + ((width - 1000) / 3000)
```

**Examples:**
- 1000px window = 100% zoom
- 2500px window = 150% zoom
- 4000px window = 200% zoom

### Animation System
When the window is resized, the zoom smoothly animates to the target:
- Steps: 2% increments
- Interval: 10ms per step
- Result: Buttery smooth transitions

### Architecture
- **Background Script**: Monitors window size and manages zoom
- **Polling**: Checks window dimensions every 100ms
- **Event Listeners**: Responds to tab switches and page loads
- **Performance**: Cached tab IDs and optimized API calls

## Customization

Want to tweak the behavior? Edit `background.js`:

### Adjust Zoom Range
```javascript
function calculateZoom(width) {
  const zoom = 1.0 + ((width - 1000) / 3000);
  return Math.min(Math.max(zoom, 1.0), 2.0); // Min 100%, Max 200%
}
```

### Change Animation Speed
```javascript
// Faster: Increase step size or decrease interval
animationInterval = setInterval(async () => {
  currentZoom += diff > 0 ? 0.02 : -0.02; // 2% steps
}, 10); // 10ms interval
```

### Modify Polling Rate
```javascript
setInterval(checkWindowSize, 100); // Check every 100ms
```

## Technical Details

**Manifest Version:** 2 (Firefox Standard)
**Minimum Firefox:** 58.0
**Permissions:** `tabs`, `<all_urls>`
**File Size:** ~11KB

**Files:**
- `manifest.json` - Extension configuration
- `background.js` - Core zoom logic
- `adaptive-zoom-48.png` - Icon (48×48)
- `adaptive-zoom-96.png` - Icon (96×96)

## Browser Compatibility

- ✅ Firefox 58+
- ✅ Firefox Developer Edition
- ✅ Firefox Nightly
- ❌ Chrome/Edge (Firefox-specific APIs)

## Development

### Building from Source
```bash
# Clone the repository
git clone https://github.com/yourusername/adaptive-zoom.git
cd adaptive-zoom

# Package the extension
python -m zipfile -c adaptive-zoom.xpi manifest.json background.js adaptive-zoom-48.png adaptive-zoom-96.png
```

### Testing
1. Load the extension in `about:debugging`
2. Open Browser Console (`Ctrl+Shift+J`)
3. Resize your window and watch the console logs
4. Test with various window sizes

## Troubleshooting

**Zoom not applying?**
- Check Browser Console for errors
- Ensure extension is enabled in `about:addons`
- Try reloading the extension

**Animation too slow/fast?**
- Edit the interval timing in `background.js`
- Adjust the step size (currently 2%)

**Zoom too aggressive?**
- Modify the formula in `calculateZoom()`
- Adjust the width range (1000-4000px)

## Roadmap

Future enhancements we're considering:

- [ ] Options page for user configuration
- [ ] Per-site zoom preferences
- [ ] Keyboard shortcuts
- [ ] Preset zoom profiles
- [ ] Export/import settings
- [ ] Dark mode UI

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows the existing style and includes appropriate comments.

## License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Support

- 🐛 [Report a Bug](../../issues/new?labels=bug)
- 💡 [Request a Feature](../../issues/new?labels=enhancement)
- 💬 [Ask a Question](../../discussions)

## Acknowledgments

- Built with ❤️ using Firefox WebExtension APIs
- Inspired by the need for better readability across different screen sizes
- Thanks to the Mozilla Add-ons community for their excellent documentation

---

**Made with Firefox in mind** 🦊
