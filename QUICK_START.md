# Quick Start Guide - Stutter Enhanced

## Installation (5 minutes)

### Firefox
1. Open terminal in the `stutter-improved` folder
2. Run: `npm install && npm run build`
3. Open Firefox
4. Navigate to: `about:debugging#/runtime/this-firefox`
5. Click "Load Temporary Add-on..."
6. Select `manifest.json` from the `stutter-improved` folder
7. Done! ✅

### Chrome/Edge
1. Open terminal in the `stutter-improved` folder
2. Run: `npm install && npm run build`
3. Open Chrome/Edge
4. Navigate to: `chrome://extensions` (or `edge://extensions`)
5. Enable "Developer mode" (toggle in top right)
6. Click "Load unpacked"
7. Select the `stutter-improved` folder
8. Done! ✅

## Basic Usage

### Starting to Read
1. Select any text on a webpage
2. Press `Alt + R` OR right-click → "stutter"
3. The enhanced reader opens automatically!

### Controls at a Glance

**Top Bar:**
- **WPM buttons** (− / +): Adjust reading speed by 25
- **Font size buttons** (− / +): Adjust text size by 5px
- **⚙️ Settings**: Open full options
- **✕ Close**: Exit reader

**Bottom Bar:**
- **Time**: Shows elapsed reading time
- **↺ Restart**: Jump to beginning
- **⏮ Back**: Skip backward 10 words
- **▶ Play/Pause**: Toggle reading
- **⏭ Forward**: Skip forward 10 words
- **⛶ Fullscreen**: Enter fullscreen mode

### Keyboard Shortcuts (Power User)

```
Alt + P      = Play/Pause
Alt + R      = Restart
Alt + ←      = Skip back
Alt + →      = Skip forward
Alt + ↑      = Speed up (+50 WPM)
Alt + ↓      = Speed down (-50 WPM)
Alt + ]      = Font bigger (+5px)
Alt + [      = Font smaller (-5px)
Esc          = Close reader
```

## Pro Tips

1. **Find Your Speed**: Start at 300 WPM, increase by 50 until uncomfortable, then back down
2. **Context Helps**: The dimmed text above/below helps track where you are
3. **Pause on Complex**: Hit spacebar or click to pause on difficult passages
4. **Fullscreen Focus**: Use fullscreen for long articles
5. **Font Size Matters**: Larger fonts (70-80) can be easier at high speeds

## Common Questions

**Q: The text is too fast!**
A: Click the WPM − button or press `Alt + ↓` to slow down

**Q: I lost my place!**
A: Look at the dimmed context text - it shows what you just read and what's coming

**Q: Can I adjust settings permanently?**
A: Yes! Click ⚙️ Settings to save your preferred WPM, font size, etc.

**Q: Does it work on PDFs?**
A: Yes! Select text in a PDF and press `Alt + R`

**Q: What WPM should I target?**
- Beginner: 250-300 WPM
- Average: 300-400 WPM
- Advanced: 400-600 WPM
- Expert: 600+ WPM

## Troubleshooting

**Extension won't load:**
- Make sure you ran `npm install && npm run build`
- Check that `dist-content`, `dist-bg`, and `dist-options` folders exist
- Try reloading the extension

**No text appears:**
- Make sure you selected text first
- Try pressing `Alt + R` while text is selected
- Check browser console for errors (F12)

**Keyboard shortcuts don't work:**
- Make sure the reader is open and focused
- Some shortcuts may conflict with browser shortcuts
- Try using the on-screen buttons instead

**Context text is weird:**
- This is expected for languages without spaces (Chinese, Japanese, etc.)
- Context display works best with space-delimited text

## What's Different from Original Stutter?

### 🎨 Visual Improvements
- Modern dark theme (vs. thin bar)
- Centered modal (vs. top bar)
- Visible controls (vs. hidden)
- Context display (vs. current word only)
- Progress bar (vs. background only)

### ⚡ Functional Improvements
- Font size control (NEW!)
- Always-visible WPM control (vs. settings only)
- Context before/after current word (NEW!)
- Fullscreen mode (NEW!)
- Enhanced playback controls (NEW!)
- Better keyboard shortcuts (NEW!)

## Next Steps

1. **Try it out**: Select some text and press `Alt + R`
2. **Experiment**: Adjust WPM and font size to your liking
3. **Practice**: Start with easy content, work up to complex
4. **Customize**: Click ⚙️ to explore all settings

**Happy speed reading! 🚀**
