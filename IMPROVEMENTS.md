# Stutter Enhanced - SwiftRead-Inspired Improvements

This is an enhanced version of the [stutter](https://github.com/jamestomasino/stutter) Firefox extension with modern UI and additional features inspired by SwiftRead.

## 🎨 What's New

### 1. Modern, Shadcn-Inspired UI
- **Clean, dark theme** with proper contrast and shadows
- **Centered modal design** instead of top bar
- **Smooth animations** and transitions
- **Responsive layout** that works on all screen sizes
- **Better typography** with system fonts

### 2. Enhanced Control Panel (Top Bar)
- **WPM control** with +/- buttons (visible at all times)
- **Font size control** with +/- buttons (20-120px range)
- **Settings button** for options
- **Close button** for quick exit

### 3. Context Display
- **Previous text** shown above current word (dimmed)
- **Upcoming text** shown below current word (dimmed)
- **Larger reading area** to accommodate context
- Helps maintain reading flow and comprehension

### 4. Bottom Control Bar
- **Time elapsed** display
- **Playback controls**: Restart, Skip Back, Play/Pause, Skip Forward
- **Fullscreen button** for distraction-free reading
- **Progress bar** showing reading position

### 5. Enhanced Keyboard Shortcuts

| Action | Shortcut | Description |
|--------|----------|-------------|
| Play/Pause | `Alt + P` | Toggle playback |
| Restart | `Alt + R` | Restart from beginning |
| Skip Forward | `Alt + →` | Jump forward |
| Skip Back | `Alt + ←` | Jump backward |
| Speed Up | `Alt + ↑` | Increase WPM by 50 |
| Speed Down | `Alt + ↓` | Decrease WPM by 50 |
| **Font Up** | `Alt + ]` | **NEW**: Increase font size by 5px |
| **Font Down** | `Alt + [` | **NEW**: Decrease font size by 5px |
| Close | `Esc` | Close reader |

### 6. Fullscreen Mode
- Click the fullscreen button or press F11
- Immersive reading experience
- Larger text area with maximum focus

## 📦 Installation

### For Firefox

1. **Build the extension** (if not already built):
   ```bash
   npm install
   npm run build
   ```

2. **Load in Firefox**:
   - Open Firefox
   - Go to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on..."
   - Navigate to the `stutter-improved` folder
   - Select the `manifest.json` file

3. **Use the extension**:
   - Select text on any webpage
   - Press `Alt + R` or right-click and select "stutter"
   - The enhanced reader will appear!

### For Chrome/Edge

1. Build the extension (same as above)

2. **Load in Chrome/Edge**:
   - Open `chrome://extensions` (or `edge://extensions`)
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `stutter-improved` folder

## 🎯 Features Comparison

| Feature | Original Stutter | Stutter Enhanced |
|---------|-----------------|------------------|
| RSVP Reading | ✅ | ✅ |
| Keyboard Controls | ✅ | ✅ Enhanced |
| WPM Adjustment | ⚙️ Settings only | ✅ Always visible |
| Font Size Control | ❌ | ✅ Dynamic |
| Context Display | ❌ | ✅ Before/After text |
| Modern UI | ❌ | ✅ Shadcn-inspired |
| Playback Controls | Basic | ✅ Full transport bar |
| Progress Bar | Background only | ✅ Visible bar |
| Fullscreen Mode | ❌ | ✅ |
| Responsive Design | Basic | ✅ Mobile-optimized |

## 🎨 Design Philosophy

The enhanced version follows modern design principles:
- **Minimalism**: Clean interface without clutter
- **Accessibility**: High contrast, readable fonts
- **Usability**: All controls one click away
- **Consistency**: Follows shadcn design system patterns
- **Performance**: Smooth animations without lag

## 🔧 Technical Improvements

1. **Options System**: Added `fontSize` and `showContext` options
2. **Block Context**: New methods `getContextBefore()` and `getContextAfter()`
3. **UI Structure**: Completely redesigned component hierarchy
4. **Styling**: Modern CSS with flexbox, transitions, and shadows
5. **Responsive**: Media queries for mobile devices

## 📸 Screenshots

### Main Reader
![Main Interface](screenshot-main.png)
- Large centered reading area
- Top controls for WPM and font size
- Context text above and below
- Bottom playback controls
- Progress bar

### Paused State
![Paused](screenshot-paused.png)
- Blurred text with play button overlay
- Clear visual feedback

### Fullscreen Mode
![Fullscreen](screenshot-fullscreen.png)
- Immersive reading experience
- Maximum focus, minimal distractions

## 🚀 Future Improvements

Potential additions for future versions:
- [ ] Variable reading speed (faster for common words)
- [ ] Multiple color themes
- [ ] Reading statistics and history
- [ ] Bookmarking/saving position
- [ ] Voice control
- [ ] Speed reading courses/tutorials
- [ ] Export reading sessions

## 🙏 Credits

- **Original Stutter**: [James Tomasino](https://github.com/jamestomasino/stutter)
- **Design Inspiration**: [SwiftRead](https://swiftread.com/)
- **UI Framework Inspiration**: [shadcn/ui](https://ui.shadcn.com/)

## 📄 License

GPL-3.0 (same as original Stutter)

## 🐛 Known Issues

- Context text may not display correctly for languages without spaces (CJK)
- Fullscreen API may not work in all browsers
- Some keyboard shortcuts may conflict with browser shortcuts

## 💬 Feedback

For issues or suggestions:
1. Test the original stutter first to see if it's a core issue
2. If it's an enhancement-specific issue, document it clearly
3. Consider contributing improvements via pull request

---

**Enjoy enhanced speed reading! 🚀**
