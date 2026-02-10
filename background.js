console.log('STUTTER: Background script START');

// Simplest possible background script
var browserAPI = browser;

console.log('STUTTER: browserAPI type:', typeof browserAPI);
console.log('STUTTER: browserAPI.browserAction:', typeof browserAPI.browserAction);

try {
  // Extension icon click
  browserAPI.browserAction.onClicked.addListener(function(tab) {
    console.log('STUTTER: Icon clicked!', tab.id);
    browserAPI.tabs.executeScript(tab.id, {
      file: 'dist-content/index.js'
    });
  });
  console.log('STUTTER: Browser action OK');
} catch (e) {
  console.error('STUTTER: Browser action ERROR:', e);
}

try {
  // Context menu
  browserAPI.contextMenus.create({
    id: 'stutterSelection',
    title: 'Stutter Selection',
    contexts: ['selection']
  });
  console.log('STUTTER: Context menu OK');
} catch (e) {
  console.error('STUTTER: Context menu ERROR:', e);
}

try {
  // Context menu click
  browserAPI.contextMenus.onClicked.addListener(function(info, tab) {
    console.log('STUTTER: Context clicked!');
    if (info.menuItemId === 'stutterSelection') {
      browserAPI.tabs.executeScript(tab.id, {
        file: 'dist-content/index.js'
      });
      browserAPI.tabs.sendMessage(tab.id, {
        functiontoInvoke: 'stutterSelectedText',
        selectedText: info.selectionText
      });
    }
  });
  console.log('STUTTER: Context listener OK');
} catch (e) {
  console.error('STUTTER: Context listener ERROR:', e);
}

console.log('STUTTER: Background script END');
