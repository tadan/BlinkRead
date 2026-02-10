/* global browser chrome */

// Use native browser API (Firefox) or chrome API
if (typeof browser === 'undefined') {
  globalThis.browser = chrome
}

try {
  browser.action.onClicked.addListener(async (tab) => {
    try {
      await browser.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        files: ['dist-content/index.js']
      })
      await browser.tabs.sendMessage(tab.id, {
        functiontoInvoke: 'stutterFullPage'
      })
    } catch (err) {
      console.error('[STUTTER]', err)
    }
  })

  browser.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    switch (request.functiontoInvoke) {
      case 'openSettings':
        browser.runtime.openOptionsPage()
        break
    }
  })

  browser.contextMenus.create({
    id: 'stutterSelection',
    title: 'Stutter Selection',
    contexts: ['selection']
  })

  browser.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === 'stutterSelection') {
      try {
        await browser.scripting.executeScript({
          target: { tabId: tab.id, allFrames: true },
          files: ['dist-content/index.js']
        })
        await browser.tabs.sendMessage(tab.id, {
          functiontoInvoke: 'stutterSelectedText',
          selectedText: info.selectionText
        })
      } catch (err) {
        console.error('[STUTTER]', err)
      }
    }
  })

  browser.commands.onCommand.addListener((command) => {})
} catch (e) {
  console.error('[STUTTER]', e)
}
