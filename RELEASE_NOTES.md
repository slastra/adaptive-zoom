# Release Notes

## Version 1.0.0 (Initial Release)

### Features
- **Dynamic Zoom Scaling** - Automatically adjusts from 100% (1000px) to 200% (4000px) window width
- **Smooth Animations** - Gradual transitions in 2% increments every 10ms for buttery smooth zoom changes
- **Real-time Response** - Polls window size every 100ms for instant zoom adjustments
- **Tab Persistence** - Maintains zoom levels when switching tabs or loading new pages
- **Optimized Performance** - Efficient caching and early exit logic to minimize resource usage
- **Zero Configuration** - Works perfectly out of the box with sensible defaults

### Technical Details
- Minimum Firefox version: 58.0
- Manifest version: 2
- File size: ~11KB
- Permissions: `tabs`, `<all_urls>`

### Installation
Download `adaptive-zoom.xpi` from the release assets and install via Firefox's Add-ons manager.

### Known Issues
None

### Future Plans
- Options page for user-configurable zoom levels
- Per-site zoom preferences
- Keyboard shortcuts
- Preset zoom profiles
