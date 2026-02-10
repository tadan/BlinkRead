# Technical Changes Documentation

This document details all technical changes made to enhance the original stutter extension.

## File Modifications

### 1. `src-common/stutterOptions.js`

**Added Options:**
```javascript
fontSize: 60,              // NEW: Dynamic font size (20-120px)
showContext: true,         // NEW: Toggle context display
keybindFontUpModifier: 'Alt',   // NEW: Font size increase modifier
keybindFontUpKey: ']',          // NEW: Font size increase key
keybindFontDownModifier: 'Alt', // NEW: Font size decrease modifier
keybindFontDownKey: '[',        // NEW: Font size decrease key
```

**Modified `setProp()` method:**
- Added `fontSize` case with range 20-120
- Added `showContext` case for boolean toggle

### 2. `src-content/lib/block.js`

**New Methods:**
```javascript
getContextBefore(count = 10) {
  // Returns string of previous 'count' words
  const start = Math.max(0, this.index - count)
  return this.words.slice(start, this.index).map(w => w.val).join(' ')
}

getContextAfter(count = 10) {
  // Returns string of next 'count' words
  const end = Math.min(this.words.length, this.index + count + 1)
  return this.words.slice(this.index + 1, end).map(w => w.val).join(' ')
}
```

**Purpose:** Enable context display by providing access to words before and after current position.

### 3. `src-content/lib/stutter.js`

**Modified `showWord()` method:**
```javascript
showWord() {
  if (!this.currentWord.val.match(/[\n\r\s]+/)) {
    let n = null
    if (this.nextWord && !this.nextWord.val.match(/[\n\r\s]+/)) {
      n = this.nextWord
    }
    // NEW: Get context and pass to UI
    const contextBefore = this.block.getContextBefore(10)
    const contextAfter = this.block.getContextAfter(10)
    this.ui.show(this.currentWord, n, contextBefore, contextAfter)
    this.ui.progress = parseInt(this.block.progress * 100, 10)
  }
}
```

**Purpose:** Pass context information to UI for display.

### 4. `src-content/lib/ui.js`

#### Template Changes

**Before:**
- Simple horizontal bar with minimal controls
- Hidden settings in options page
- No visible WPM/font controls
- No context display
- No bottom controls

**After:**
```html
<div class="__stutter_controls_top">
  <!-- WPM control group -->
  <!-- Font size control group -->
  <!-- Settings & close buttons -->
</div>

<div class="__stutter_reader">
  <div class="__stutter_context_before"></div>
  <div class="__stutter_text">
    <!-- Main reading area -->
  </div>
  <div class="__stutter_context_after"></div>
  <span class="__stutter_pause"></span>
</div>

<div class="__stutter_controls_bottom">
  <!-- Time display -->
  <!-- Playback controls -->
  <!-- Fullscreen button -->
</div>

<div class="__stutter_progress_bar">
  <div class="__stutter_progress_fill"></div>
</div>
```

#### Method Changes

**New Event Handlers:**
```javascript
onRestart(e)          // Restart reading
onSkipBack(e)         // Skip backward
onSkipForward(e)      // Skip forward
onFullscreen(e)       // Toggle fullscreen
onWpmUp(e)           // Increase WPM by 25
onWpmDown(e)         // Decrease WPM by 25
onFontUp(e)          // Increase font size by 5
onFontDown(e)        // Decrease font size by 5
```

**Modified Methods:**

`bindDOM()`:
- Added references to all new UI elements
- Bound all new event handlers
- Removed drag functionality (not needed in centered modal)

`onKeypress()`:
- Added font size keyboard shortcuts (Alt+[, Alt+])
- Enhanced existing shortcuts

`show()`:
```javascript
// Before
show(word, nextword = null)

// After
show(word, nextword = null, contextBefore = '', contextAfter = '')
```
- Now displays context text in context divs

`pause()` / `resume()`:
- Updates play/pause button text (▶/⏸)

`updateTime()`:
- Updates WPM and font size displays

`onOptionsUpdate()`:
- Sets CSS variable `--fontSize` for dynamic sizing
- Updates display elements

`set progress()`:
- Updates progress bar fill width

### 5. `src-content/style.scss`

**Complete rewrite** with modern design:

#### Key Changes:

**Layout:**
- Changed from `position: fixed; top: calc(50vh - 25px)` to centered modal
- Added `display: flex; flex-direction: column` structure
- Centered with `top: 50%; left: 50%; transform: translate(-50%, -50%)`

**Sizing:**
- Width: `90vw` (max `1000px`)
- Min-height: `400px` (vs. fixed `50px`)
- Dynamic font size via CSS variable `--fontSize`

**Colors:**
- Background: `#1a1a1a` (dark)
- Border: `#2a2a2a` (subtle)
- Text: `#ccc` (light gray)
- Highlight: `#ff6b35` (orange)
- Controls: `#0f0f0f` (darker sections)

**Spacing:**
- Top bar: `padding: 16px 20px`
- Reader: `padding: 40px 60px`
- Bottom bar: `padding: 12px 20px`
- Control gaps: `8px` - `16px`

**Visual Effects:**
- Box shadow: `0 10px 40px rgba(0, 0, 0, 0.6)`
- Border radius: `16px` (8px for buttons)
- Transitions: `all 0.15s ease`
- Hover states: `transform: scale(1.05)` / `translateY(-1px)`
- Active states: `transform: scale(0.95)`

**Typography:**
- System fonts: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto`
- Monospace for time: `'SF Mono', Monaco, 'Cascadia Code'`
- Font weights: 500-600 for labels

**New Components:**

1. **Control groups:**
   - Flex layout with gaps
   - Button + display + button pattern
   - Labels with uppercase styling

2. **Context display:**
   - Font size: `calc(var(--fontSize) * 0.35)`
   - Opacity: `0.6`
   - Max-width: `800px`

3. **Playback controls:**
   - Centered flex layout
   - Play button: larger, orange highlight
   - Other buttons: gray, hover effects

4. **Progress bar:**
   - Height: `3px`
   - Gradient fill: `linear-gradient(90deg, #ff6b35, #ff8c66)`
   - Smooth transition

**Responsive:**
- Media query at `768px`
- Smaller paddings
- Flexible wrapping
- Reduced button sizes

**Fullscreen:**
- Special `:fullscreen` selector
- Full viewport dimensions
- No border radius
- Increased padding

## Architecture Changes

### Before
```
UI (thin bar)
├─ Text display (center)
├─ Options button (hidden)
└─ Close button
```

### After
```
UI (centered modal)
├─ Top Controls
│  ├─ WPM Control Group
│  ├─ Font Size Control Group
│  └─ Settings/Close
├─ Reader
│  ├─ Context Before
│  ├─ Text Display
│  └─ Context After
├─ Bottom Controls
│  ├─ Time Display
│  ├─ Playback Controls
│  └─ Fullscreen
└─ Progress Bar
```

## CSS Variables

```css
--fontSize: 60px;        /* Dynamic font size */
--bgFilter: 0;           /* Background blur amount */
```

Used throughout for:
- Main text sizing
- Context text sizing (35% of main)
- Background effects

## Performance Considerations

1. **CSS Transitions:** Limited to `0.15s ease` for snappy feel
2. **Transform over position:** Using `transform` for animations (GPU accelerated)
3. **Progress bar:** Simple width transition, not re-rendering
4. **Context calculation:** Only 10 words each direction (configurable)

## Compatibility Notes

### Works With:
- Firefox 90+
- Chrome 90+
- Edge 90+
- Safari 14+ (with webkit prefixes)

### Requirements:
- Fullscreen API support
- CSS Grid/Flexbox
- CSS Variables
- Modern event handlers

### Known Limitations:
- Context display for CJK languages may not be ideal
- Fullscreen API requires user gesture
- Some keyboard shortcuts may conflict with browser

## Build Process

No changes to build process:
```bash
npm install          # Install dependencies
npm run build        # Build all components
npm run extension    # Test with web-ext
```

Output files:
- `dist-bg/index.js` - Background script
- `dist-content/index.js` - Content script (includes styles)
- `dist-options/` - Options page

## Testing Checklist

- [ ] WPM controls work (buttons and keyboard)
- [ ] Font size controls work (buttons and keyboard)
- [ ] Context display shows before/after text
- [ ] Play/pause toggles correctly
- [ ] Skip forward/back works
- [ ] Restart resets to beginning
- [ ] Fullscreen mode works
- [ ] Progress bar updates
- [ ] Keyboard shortcuts don't conflict
- [ ] Responsive on mobile
- [ ] Pause state blurs text correctly
- [ ] Settings button opens options
- [ ] Close button works

## Future Enhancement Ideas

### Code Improvements:
- Split UI into smaller components
- Add unit tests for Block context methods
- Add E2E tests for keyboard shortcuts
- Optimize context calculation for large texts

### Feature Additions:
- Variable speed (slow on complex, fast on simple)
- Color theme picker
- Reading statistics
- Session history
- Position bookmarking

### Performance:
- Virtual scrolling for very large texts
- Web Worker for text processing
- RequestAnimationFrame for smoother display
- Lazy load context only when needed

## Migration from Original

If users have the original stutter installed:
1. Disable/remove original
2. Install enhanced version
3. Settings will be preserved (uses same storage key)
4. All keyboard shortcuts remain compatible
5. New features available immediately

---

**Last Updated:** 2024-02-10
**Version:** 2.2.2-enhanced
