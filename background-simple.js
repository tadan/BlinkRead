console.log('[STUTTER] Background script START');

try {
  console.log('[STUTTER] Setting up browserAction...');
  browser.browserAction.onClicked.addListener(function(tab) {
    console.log('[STUTTER] Icon clicked!', tab.id);
    browser.tabs.executeScript(tab.id, {
      allFrames: true,
      file: 'dist-content/index.js'
    }).then(function() {
      console.log('[STUTTER] Content script injected');
      return browser.tabs.sendMessage(tab.id, {
        functiontoInvoke: 'stutterFullPage'
      });
    }).then(function(response) {
      console.log('[STUTTER] Response:', response);
    }).catch(function(err) {
      console.error('[STUTTER] Error:', err);
    });
  });

  console.log('[STUTTER] Setting up message listener...');
  browser.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    console.log('[STUTTER] Message received:', request);
    if (request.functiontoInvoke === 'openSettings') {
      browser.runtime.openOptionsPage();
    }
  });

  console.log('[STUTTER] Creating context menu...');
  browser.contextMenus.create({
    id: 'stutterSelection',
    title: 'Stutter Selection',
    contexts: ['selection']
  }, function() {
    if (browser.runtime.lastError) {
      console.error('[STUTTER] Context menu error:', browser.runtime.lastError);
    } else {
      console.log('[STUTTER] Context menu created successfully!');
    }
  });

  console.log('[STUTTER] Setting up context menu listener...');
  browser.contextMenus.onClicked.addListener(function(info, tab) {
    console.log('[STUTTER] Context menu clicked:', info.menuItemId);
    if (info.menuItemId === 'stutterSelection') {
      console.log('[STUTTER] Selected text length:', info.selectionText.length);
      browser.tabs.executeScript(tab.id, {
        allFrames: true,
        file: 'dist-content/index.js'
      }).then(function() {
        console.log('[STUTTER] Content script injected for selection');
        return browser.tabs.sendMessage(tab.id, {
          functiontoInvoke: 'stutterSelectedText',
          selectedText: info.selectionText
        });
      }).then(function(response) {
        console.log('[STUTTER] Response:', response);
      }).catch(function(err) {
        console.error('[STUTTER] Error:', err);
      });
    }
  });

  console.log('[STUTTER] Background script initialized successfully!');
} catch (e) {
  console.error('[STUTTER] Initialization error:', e);
}
