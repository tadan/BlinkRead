/* global DOMParser */
import '../style.scss'
import { EventEmitter } from 'events'
import StutterOptions from '../../src-common/stutterOptions'
var browser = require('webextension-polyfill')

var template = `
  <div class="__stutter_screen"></div>

  <div class="__stutter_controls_top">
    <div class="__stutter_control_group">
      <label class="__stutter_control_label">WPM</label>
      <button class="__stutter_wpm_down">−</button>
      <span class="__stutter_wpm_display">400</span>
      <button class="__stutter_wpm_up">+</button>
    </div>

    <div class="__stutter_control_group">
      <label class="__stutter_control_label">Font size</label>
      <button class="__stutter_font_down">−</button>
      <span class="__stutter_font_display">60</span>
      <button class="__stutter_font_up">+</button>
    </div>

    <div class="__stutter_control_right">
      <button class="__stutter_options" title="Options">⚙</button>
      <button class="__stutter_close" title="Close">✕</button>
    </div>
  </div>

  <div class="__stutter_reader">
    <div class="__stutter_context_before"></div>
    <div class="__stutter_text">
      <span class="__stutter_pausebtn"></span>
      <span class="__stutter_left"></span>
      <span class="__stutter_right">
        <span class="__stutter_center"></span><span class="__stutter_remainder"></span><span class="__stutter_flanker"></span>
      </span>
    </div>
    <div class="__stutter_context_after"></div>
    <span class="__stutter_pause"></span>
  </div>

  <div class="__stutter_controls_bottom">
    <div class="__stutter_control_left">
      <span class="__stutter_duration">
        <span class="__stutter_duration_time">0:00</span>
      </span>
    </div>

    <div class="__stutter_playback_controls">
      <button class="__stutter_restart" title="Restart (Alt+R)">↺</button>
      <button class="__stutter_skip_back" title="Skip Back (Alt+←)">⏮</button>
      <button class="__stutter_play_pause" title="Play/Pause (Alt+P)">▶</button>
      <button class="__stutter_skip_forward" title="Skip Forward (Alt+→)">⏭</button>
    </div>

    <div class="__stutter_control_right">
      <button class="__stutter_fullscreen" title="Fullscreen">⛶</button>
    </div>
  </div>

  <div class="__stutter_progress_bar">
    <div class="__stutter_progress_fill"></div>
  </div>`

function toHHMMSS (t) {
  t = Math.round(t / 1000)
  let hours = Math.floor(t / 3600)
  let minutes = Math.floor((t - (hours * 3600)) / 60)
  let seconds = t - (hours * 3600) - (minutes * 60)

  if (hours) {
    if (hours < 10) {
      hours = '0' + hours
    }
    hours += ':'
  } else {
    hours = ''
  }
  if (minutes < 10) {
    minutes = '0' + minutes
  }
  minutes += ':'
  if (seconds < 10) { seconds = '0' + seconds }
  return hours + minutes + seconds
}

export default class UI extends EventEmitter {
  constructor () {
    super()
    this.holder = document.createElement('div')
    this.holder.classList.add('__stutter')
    this.holder.id = '__stutter'
    // Avoids use of innerHTML
    var dom = new DOMParser().parseFromString('<template>' + template + '</template>', 'text/html').head
    this.holder.appendChild(dom.firstElementChild.content)
    this.progress = 0
    this.bindDOM()
    this.wakeLock = null
    this.currentTextFragment = ''
    document.documentElement.style.setProperty('--bgFilter', '0')
  }

  bindDOM () {
    // UI Elements
    this.text = this.holder.getElementsByClassName('__stutter_text')[0]
    this.left = this.holder.getElementsByClassName('__stutter_left')[0]
    this.center = this.holder.getElementsByClassName('__stutter_center')[0]
    this.remainder = this.holder.getElementsByClassName('__stutter_remainder')[0]
    this.flanker = this.holder.getElementsByClassName('__stutter_flanker')[0]
    this.contextBefore = this.holder.getElementsByClassName('__stutter_context_before')[0]
    this.contextAfter = this.holder.getElementsByClassName('__stutter_context_after')[0]
    this.durationTime = this.holder.getElementsByClassName('__stutter_duration_time')[0]
    this.wpmDisplay = this.holder.getElementsByClassName('__stutter_wpm_display')[0]
    this.fontDisplay = this.holder.getElementsByClassName('__stutter_font_display')[0]
    this.progressFill = this.holder.getElementsByClassName('__stutter_progress_fill')[0]
    this.close = this.holder.getElementsByClassName('__stutter_close')[0]
    this.options = this.holder.getElementsByClassName('__stutter_options')[0]
    this.pausebtn = this.holder.getElementsByClassName('__stutter_pausebtn')[0]
    this.playPauseBtn = this.holder.getElementsByClassName('__stutter_play_pause')[0]
    this.restartBtn = this.holder.getElementsByClassName('__stutter_restart')[0]
    this.skipBackBtn = this.holder.getElementsByClassName('__stutter_skip_back')[0]
    this.skipForwardBtn = this.holder.getElementsByClassName('__stutter_skip_forward')[0]
    this.fullscreenBtn = this.holder.getElementsByClassName('__stutter_fullscreen')[0]
    this.wpmUpBtn = this.holder.getElementsByClassName('__stutter_wpm_up')[0]
    this.wpmDownBtn = this.holder.getElementsByClassName('__stutter_wpm_down')[0]
    this.fontUpBtn = this.holder.getElementsByClassName('__stutter_font_up')[0]
    this.fontDownBtn = this.holder.getElementsByClassName('__stutter_font_down')[0]

    this.onClose = this.onClose.bind(this)
    this.onPauseToggle = this.onPauseToggle.bind(this)
    this.onOptions = this.onOptions.bind(this)
    this.onOptionsUpdate = this.onOptionsUpdate.bind(this)
    this.onKeypress = this.onKeypress.bind(this)
    this.onRestart = this.onRestart.bind(this)
    this.onSkipBack = this.onSkipBack.bind(this)
    this.onSkipForward = this.onSkipForward.bind(this)
    this.onFullscreen = this.onFullscreen.bind(this)
    this.onWpmUp = this.onWpmUp.bind(this)
    this.onWpmDown = this.onWpmDown.bind(this)
    this.onFontUp = this.onFontUp.bind(this)
    this.onFontDown = this.onFontDown.bind(this)

    this.close.addEventListener('click', this.onClose)
    this.pausebtn.addEventListener('click', this.onPauseToggle)
    this.playPauseBtn.addEventListener('click', this.onPauseToggle)
    this.restartBtn.addEventListener('click', this.onRestart)
    this.skipBackBtn.addEventListener('click', this.onSkipBack)
    this.skipForwardBtn.addEventListener('click', this.onSkipForward)
    this.fullscreenBtn.addEventListener('click', this.onFullscreen)
    this.wpmUpBtn.addEventListener('click', this.onWpmUp)
    this.wpmDownBtn.addEventListener('click', this.onWpmDown)
    this.fontUpBtn.addEventListener('click', this.onFontUp)
    this.fontDownBtn.addEventListener('click', this.onFontDown)
    this.options.addEventListener('click', this.onOptions)

    this.stutterOptions = new StutterOptions()
    this.stutterOptions.addListener(StutterOptions.UPDATE, this.onOptionsUpdate)
    document.addEventListener('keydown', this.onKeypress, true)
  }

  onKeypress (e) {
    var keybindPauseModifier = this.stutterOptions.getProp('keybindPauseModifier')
    var keybindRestartModifier = this.stutterOptions.getProp('keybindRestartModifier')
    var keybindPreviousModifier = this.stutterOptions.getProp('keybindPreviousModifier')
    var keybindForwardModifier = this.stutterOptions.getProp('keybindForwardModifier')
    var keybindSpeedUpModifier = this.stutterOptions.getProp('keybindSpeedUpModifier')
    var keybindSpeedDownModifier = this.stutterOptions.getProp('keybindSpeedDownModifier')
    var keybindFontUpModifier = this.stutterOptions.getProp('keybindFontUpModifier')
    var keybindFontDownModifier = this.stutterOptions.getProp('keybindFontDownModifier')
    var keybindCloseModifier = this.stutterOptions.getProp('keybindCloseModifier')
    var keybindPauseKey = this.stutterOptions.getProp('keybindPauseKey')
    var keybindRestartKey = this.stutterOptions.getProp('keybindRestartKey')
    var keybindPreviousKey = this.stutterOptions.getProp('keybindPreviousKey')
    var keybindForwardKey = this.stutterOptions.getProp('keybindForwardKey')
    var keybindSpeedUpKey = this.stutterOptions.getProp('keybindSpeedUpKey')
    var keybindSpeedDownKey = this.stutterOptions.getProp('keybindSpeedDownKey')
    var keybindFontUpKey = this.stutterOptions.getProp('keybindFontUpKey')
    var keybindFontDownKey = this.stutterOptions.getProp('keybindFontDownKey')
    var keybindCloseKey = this.stutterOptions.getProp('keybindCloseKey')

    var anyModifier = ['Alt', 'OS', 'Control'].some(s => e.getModifierState(s))

    if ((keybindPauseModifier ? e.getModifierState(keybindPauseModifier) : !anyModifier) && e.key === keybindPauseKey) {
      this.onPauseToggle()
      e.preventDefault()
    } else if ((keybindRestartModifier ? e.getModifierState(keybindRestartModifier) : !anyModifier) && e.key === keybindRestartKey) {
      this.emit('restart')
      e.preventDefault()
    } else if ((keybindPreviousModifier ? e.getModifierState(keybindPreviousModifier) : !anyModifier) && e.key === keybindPreviousKey) {
      this.emit('skipPrevious')
      e.preventDefault()
    } else if ((keybindForwardModifier ? e.getModifierState(keybindForwardModifier) : !anyModifier) && e.key === keybindForwardKey) {
      this.emit('skipForward')
      e.preventDefault()
    } else if ((keybindSpeedUpModifier ? e.getModifierState(keybindSpeedUpModifier) : !anyModifier) && e.key === keybindSpeedUpKey) {
      this.stutterOptions.setProp('wpm', parseInt(this.stutterOptions.getProp('wpm'), 10) + 50)
      e.preventDefault()
    } else if ((keybindSpeedDownModifier ? e.getModifierState(keybindSpeedDownModifier) : !anyModifier) && e.key === keybindSpeedDownKey) {
      this.stutterOptions.setProp('wpm', parseInt(this.stutterOptions.getProp('wpm'), 10) - 50)
      e.preventDefault()
    } else if ((keybindFontUpModifier ? e.getModifierState(keybindFontUpModifier) : !anyModifier) && e.key === keybindFontUpKey) {
      this.stutterOptions.setProp('fontSize', parseInt(this.stutterOptions.getProp('fontSize'), 10) + 5)
      e.preventDefault()
    } else if ((keybindFontDownModifier ? e.getModifierState(keybindFontDownModifier) : !anyModifier) && e.key === keybindFontDownKey) {
      this.stutterOptions.setProp('fontSize', parseInt(this.stutterOptions.getProp('fontSize'), 10) - 5)
      e.preventDefault()
    } else if ((keybindCloseModifier ? e.getModifierState(keybindCloseModifier) : !anyModifier) && e.key === keybindCloseKey) {
      this.emit('close')
      e.preventDefault()
    }
  }

  static get INIT () {
    return (document.querySelector('.__stutter_text'))
  }

  get progress () {
    return this.holder.dataset.progress
  }

  set progress (val) {
    this.holder.dataset.progress = val
    if (this.progressFill) {
      this.progressFill.style.width = val + '%'
    }
  }

  updateTime (d) {
    this.durationTime.textContent = toHHMMSS(d)
    this.wpmDisplay.textContent = this.stutterOptions.getProp('wpm')
    this.fontDisplay.textContent = this.stutterOptions.getProp('fontSize')
  }

  onRestart (e) {
    if (e) e.stopPropagation()
    this.emit('restart')
  }

  onSkipBack (e) {
    if (e) e.stopPropagation()
    this.emit('skipPrevious')
  }

  onSkipForward (e) {
    if (e) e.stopPropagation()
    this.emit('skipForward')
  }

  onFullscreen (e) {
    if (e) e.stopPropagation()
    if (!document.fullscreenElement) {
      this.holder.requestFullscreen().catch(err => {
        console.log('Fullscreen request failed:', err)
      })
    } else {
      document.exitFullscreen()
    }
  }

  onWpmUp (e) {
    if (e) e.stopPropagation()
    this.stutterOptions.setProp('wpm', parseInt(this.stutterOptions.getProp('wpm'), 10) + 25)
  }

  onWpmDown (e) {
    if (e) e.stopPropagation()
    this.stutterOptions.setProp('wpm', parseInt(this.stutterOptions.getProp('wpm'), 10) - 25)
  }

  onFontUp (e) {
    if (e) e.stopPropagation()
    this.stutterOptions.setProp('fontSize', parseInt(this.stutterOptions.getProp('fontSize'), 10) + 5)
  }

  onFontDown (e) {
    if (e) e.stopPropagation()
    this.stutterOptions.setProp('fontSize', parseInt(this.stutterOptions.getProp('fontSize'), 10) - 5)
  }

  onDragStart (e) {
    e.preventDefault()
    e.stopPropagation()
    document.addEventListener('mousemove', this.onMouseMove)
    document.addEventListener('mouseup', this.onDragEnd)
    document.addEventListener('touchmove', this.onTouchMove)
    document.addEventListener('touchend', this.onDragEnd)
  }

  onDragEnd () {
    document.removeEventListener('mousemove', this.onMouseMove)
    document.removeEventListener('mouseup', this.onDragEnd)
    document.removeEventListener('touchmove', this.onTouchMove)
    document.removeEventListener('touchend', this.onDragEnd)
  }

  onTouchMove (e) {
    e.preventDefault()
    let viewportHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0)
    this.pos = e.touches[0].clientY / viewportHeight
  }

  onMouseMove (e) {
    let viewportHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0)
    this.pos = e.clientY / viewportHeight
  }

  onClose (e) {
    e.stopPropagation()
    this.emit('close')
  }

  onPauseToggle () {
    this.emit('pauseToggle')
  }

  onOptions (e) {
    e.stopPropagation()
    this.emit('pause')
    browser.runtime.sendMessage({
      'functiontoInvoke': 'openSettings'
    })
  }

  onOptionsUpdate () {
    if (this.stutterOptions.getProp('pos')) {
      this.holder.style.top = (this.stutterOptions.getProp('pos') * 100) + 'vh'
    }

    let fontSize = this.stutterOptions.getProp('fontSize')
    if (fontSize) {
      document.documentElement.style.setProperty('--fontSize', fontSize + 'px')
      if (this.fontDisplay) this.fontDisplay.textContent = fontSize
    }

    if (this.wpmDisplay) {
      this.wpmDisplay.textContent = this.stutterOptions.getProp('wpm')
    }

    let theme = this.stutterOptions.getProp('theme')
    Array.from(this.holder.classList).map(themeClass => {
      if (/^theme-/.test(themeClass)) {
        if (theme !== 'theme-' + theme) {
          this.holder.classList.remove(themeClass)
        }
      }
    })
    this.holder.classList.add('theme-' + theme)
    if (this.stutterOptions.getProp('bgBlur')) {
      document.documentElement.style.setProperty('--bgFilter', '4px')
    } else {
      document.documentElement.style.setProperty('--bgFilter', '0')
    }
  }

  pause () {
    this.holder.classList.add('__stutter_paused')
    if (this.playPauseBtn) this.playPauseBtn.textContent = '▶'
  }

  resume () {
    this.holder.classList.remove('__stutter_paused')
    if (this.playPauseBtn) this.playPauseBtn.textContent = '⏸'
  }

  show (word, nextword = null, contextBefore = '', contextAfter = '') {
    this.left.textContent = word.val.substr(0, word.index)
    this.center.textContent = word.val.substr(word.index, 1)
    this.remainder.textContent = word.val.substr(word.index + 1)

    if (this.stutterOptions.getProp('showFlankers') && nextword) {
      this.flanker.textContent = ' ' + nextword.val
    } else {
      this.flanker.textContent = ''
    }

    if (this.stutterOptions.getProp('showContext')) {
      if (this.contextBefore) this.contextBefore.textContent = contextBefore
      if (this.contextAfter) this.contextAfter.textContent = contextAfter
    }
  }

  hide () {
    if (this.holder.parentNode) {
      this.holder.parentNode.removeChild(this.holder)
      if (this.wakeLock) {
        this.wakeLock.release().then(() => { this.wakeLock = null })
      }
    }
  }

  async reveal () {
    if (!this.holder.parentNode) {
      document.body.insertBefore(this.holder, document.body.childNodes[0])

      // prevent screen timeout when stutter runs if supported
      if ('wakeLock' in navigator) {
        try {
          this.wakeLock = await navigator.wakeLock.request('screen')
        } catch (_) {}
      }
    }
  }

  get pos () {
    let stutterTop = this.holder.getBoundingClientRect().top
    let viewportHeight = Math.max(document.documentElement.clientHeight, window.innerHeight || 0)
    return stutterTop / viewportHeight
  }

  set pos (val) {
    this.stutterOptions.setProp('pos', val)
  }
}
