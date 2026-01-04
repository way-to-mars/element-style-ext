document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggle');
  chrome.storage.sync.get('enabled', (data) => {
    toggle.checked = data.enabled !== false;
  });
  toggle.addEventListener('change', () => {
    chrome.storage.sync.set({enabled: toggle.checked});
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.reload(tabs[0].id);
    });
  });
});
