chrome.storage.sync.get('enabled', (data) => {
  if (data.enabled !== false) {
    // Стили уже в CSS, но можно добавить динамически
    console.log('Стили применены!');
  } else {
    // Убрать стили при выкл (опционально)
    document.documentElement.classList.remove('extension-styles');
  }
});
