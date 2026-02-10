# Stutter Enhanced 🚀

[![License](https://img.shields.io/badge/license-GPL--3.0-green)](LICENSE)
[![Original](https://img.shields.io/badge/based%20on-stutter%20v2.2.2-blue)](https://github.com/jamestomasino/stutter)

> **A modern, SwiftRead-inspired enhancement of the [stutter](https://github.com/jamestomasino/stutter) speed-reading extension**

<p align="center">
  <img src="./icons/stutter.svg" width="128">
</p>

This enhanced version maintains all the power of the original stutter RSVP reader while adding a modern, feature-rich interface inspired by SwiftRead.

---

## 📚 Table of Contents

- [What's Enhanced](#-whats-enhanced)
- [Quick Start](#-quick-start)
- [Features](#-features)
- [Keyboard Shortcuts](#️-keyboard-shortcuts)
- [Documentation](#-documentation)
- [About RSVP](#-about-rsvp)
- [Contributing](#-contributing)
- [Credits](#-credits)
- [License](#-license)

---

## ✨ What's Enhanced

### Visual Improvements
- **Modern Dark Theme** - Clean, shadcn-inspired interface
- **Centered Modal Design** - Replaces thin top bar with spacious reader
- **Context Display** - See text before and after current word
- **Progress Bar** - Visual tracking of reading position
- **Responsive Layout** - Works beautifully on all screen sizes

### Feature Additions
- **Always-Visible Controls** - Adjust WPM and font size on the fly
- **Font Size Control** - Dynamic sizing from 20-120px (NEW!)
- **Playback Controls** - Full transport bar (restart, skip, play/pause)
- **Fullscreen Mode** - Distraction-free reading (NEW!)
- **Enhanced Shortcuts** - Font size keyboard controls (NEW!)

### UX Improvements
- **One-Click Adjustments** - No diving into settings for basic changes
- **Better Visual Hierarchy** - Clear, organized interface
- **Smooth Animations** - Polished interactions and transitions
- **Modern Typography** - System fonts for better readability

---

## 🚀 Quick Start

### Installation

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/yourusername/stutter-improved.git
   cd stutter-improved
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the extension:**
   ```bash
   npm run build
   ```

4. **Load in your browser:**

   **Firefox:**
   - Navigate to `about:debugging#/runtime/this-firefox`
   - Click "Load Temporary Add-on..."
   - Select `manifest.json`

   **Chrome/Edge:**
   - Navigate to `chrome://extensions` or `edge://extensions`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `stutter-improved` folder

### First Use

1. **Select text** on any webpage
2. **Press Alt+R** or right-click → "stutter"
3. The enhanced reader will appear!

> 📖 **See [QUICK_START.md](./QUICK_START.md) for detailed instructions and tips**

---

## 🎯 Features

### Top Control Bar
```
┌─────────────────────────────────────────────┐
│  WPM [−] 400 [+]   Font [−] 60 [+]   ⚙️  ✕ │
└─────────────────────────────────────────────┘
```
- **WPM Control**: Adjust reading speed (100-1800 WPM)
- **Font Size Control**: Change text size (20-120px) *(NEW!)*
- **Settings**: Access full options panel
- **Close**: Exit reader

### Reading Area
```
      ...previous text dimmed...

            I feel fine)

      ...upcoming text dimmed...
```
- **Context Display**: See 10 words before/after *(NEW!)*
- **Highlighted Focus**: Current word in orange
- **Large, Clear Text**: Dynamic sizing

### Bottom Control Bar
```
┌─────────────────────────────────────────────┐
│  0:23      ↺  ⏮  ▶  ⏭             ⛶       │
└─────────────────────────────────────────────┘
```
- **Time Display**: Elapsed reading time
- **Restart**: Jump to beginning
- **Skip Controls**: Navigate by 10 words
- **Play/Pause**: Toggle reading
- **Fullscreen**: Immersive mode *(NEW!)*

### Progress Bar
```
▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░░░░░░░░░░░░░
```
- Visual indicator of reading position
- Smooth, gradient fill

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Notes |
|----------|--------|-------|
| `Alt + R` | Open/Restart | Start reading or restart from beginning |
| `Alt + P` | Play/Pause | Toggle playback |
| `Alt + ←` | Skip Back | Jump backward 10 words |
| `Alt + →` | Skip Forward | Jump forward 10 words |
| `Alt + ↑` | Speed Up | Increase WPM by 50 |
| `Alt + ↓` | Speed Down | Decrease WPM by 50 |
| **`Alt + ]`** | **Font Bigger** | **NEW:** Increase by 5px |
| **`Alt + [`** | **Font Smaller** | **NEW:** Decrease by 5px |
| `Esc` | Close | Exit reader |

> All shortcuts are configurable in settings (⚙️)

---

## 📖 Documentation

- **[IMPROVEMENTS.md](./IMPROVEMENTS.md)** - Detailed comparison with original
- **[QUICK_START.md](./QUICK_START.md)** - Get started in 5 minutes
- **[CHANGES.md](./CHANGES.md)** - Technical documentation for developers

---

## 🧠 About RSVP

**Stutter** uses [Rapid Serial Visual Presentation](https://en.wikipedia.org/wiki/Rapid_serial_visual_presentation) (RSVP) to help you read faster with less eye movement.

### How It Works
- Words appear one at a time at a fixed position
- Your eyes don't need to move across the page
- Reduces subvocalization (saying words in your mind)
- Enables reading speeds of 600+ WPM

### Benefits
- ✅ Read 2-3x faster than normal
- ✅ Better comprehension through focus
- ✅ Less eye strain (no scanning)
- ✅ Works with any text on any website

### Supported Languages
- **40+ languages** with hyphenization support
- Full internationalization for basic usage
- Works with non-space-delimited languages (CJK)

---

## 🤝 Contributing

This project is built on the original [stutter](https://github.com/jamestomasino/stutter). For core functionality:
- Report issues to the [original repository](https://github.com/jamestomasino/stutter/issues)
- Join the [#stutter IRC channel on Libera.Chat](https://kiwiirc.com/nextclient/#irc://irc.libera.chat/#stutter)

For enhancement-specific features:
1. Check existing issues
2. Test your changes thoroughly
3. Document clearly
4. Submit a pull request

### Development Setup
```bash
npm install              # Install dependencies
npm run build            # Build extension
npm run extension        # Test with web-ext
```

---

## 🙏 Credits

### Original Project
- **Original Stutter**: [James Tomasino](https://github.com/jamestomasino)
- **Mozilla Readability**: Apache 2.0 License
- **Hyphenization Library**: Multiple language support

### Enhancement Inspiration
- **SwiftRead**: UI/UX inspiration
- **shadcn/ui**: Design system principles
- **Modern Web Standards**: CSS Grid, Flexbox, Custom Properties

### Community
- All contributors to the original stutter project
- Users who provided feedback and suggestions

---

## 🌟 Show Your Support

If you find this enhanced version useful:
- ⭐ Star this repository
- ⭐ Star the [original stutter repository](https://github.com/jamestomasino/stutter)
- 📢 Share with speed readers
- 🐛 Report issues
- 🤝 Contribute improvements

---

## 📊 Comparison Table

| Feature | Original Stutter | Enhanced Version |
|---------|-----------------|------------------|
| **RSVP Reading** | ✅ | ✅ |
| **Interface** | Minimal bar | Modern modal |
| **WPM Control** | Settings only | Always visible |
| **Font Size** | Fixed | Dynamic (20-120) |
| **Context Display** | ❌ | ✅ 10 words each side |
| **Progress Bar** | Background only | Visible gradient bar |
| **Playback Controls** | Keyboard only | Buttons + keyboard |
| **Fullscreen** | ❌ | ✅ |
| **Keyboard Shortcuts** | 7 | 9 (+font controls) |
| **Visual Theme** | Basic | Modern dark theme |
| **Responsive** | Limited | Fully responsive |

---

## 🔒 Privacy Policy

**Zero data collection.** This extension:
- ✅ Collects no user data
- ✅ Makes no external requests
- ✅ Stores settings locally only
- ✅ Works completely offline

Same privacy-first approach as the original stutter.

---

## 📄 License

[GPL-3.0](LICENSE) - Same as original stutter

This project is an enhancement and maintains the same license as the original work.

### Third-Party Licenses
- **Mozilla Readability**: Apache 2.0
- **Hyphenization Libraries**: Various open-source licenses

---

## 🐛 Known Issues

- Context display may not be optimal for non-space-delimited languages (CJK)
- Fullscreen API requires user gesture
- Some keyboard shortcuts may conflict with browser defaults
- Font size changes don't persist between sessions (use settings for permanent changes)

---

## 📈 Roadmap

Future enhancements under consideration:
- [ ] Variable reading speed (intelligent pacing)
- [ ] Multiple color themes
- [ ] Reading statistics and analytics
- [ ] Session bookmarking
- [ ] Voice control integration
- [ ] Reading achievement system
- [ ] Export reading history

---

<p align="center">
  <strong>Made with ❤️ for speed readers everywhere</strong><br>
  <em>Read faster. Understand more. Achieve more.</em>
</p>

<p align="center">
  <a href="https://github.com/jamestomasino/stutter">Original Stutter</a> •
  <a href="./IMPROVEMENTS.md">What's New</a> •
  <a href="./QUICK_START.md">Get Started</a> •
  <a href="./CHANGES.md">Developer Docs</a>
</p>
