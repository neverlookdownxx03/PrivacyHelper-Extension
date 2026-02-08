// Popup JavaScript für Privacy Guard Extension
console.log('popup.js wird geladen');

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOMContentLoaded Event in popup');
  const toggleEnabled = document.getElementById('toggleEnabled');
  const statusText = document.getElementById('statusText');
  const counterValue = document.getElementById('counterValue');
  
  // Fehler-Check
  if (!toggleEnabled || !statusText || !counterValue) {
    console.error('Fehler: Popup-Elemente nicht gefunden!', {toggleEnabled, statusText, counterValue});
    return;
  }
  console.log('Alle Popup-Elemente gefunden!');

  // Standardwerte
  const defaults = {
    enabled: true
  };

  // Einstellungen laden
  chrome.storage.sync.get(['enabled'], (result) => {
    toggleEnabled.checked = result.enabled !== undefined ? result.enabled : defaults.enabled;
    updateStatusText();
    updateCounter();
  });

  // Counter aktualisieren
  function updateCounter() {
    chrome.storage.local.get(['replacementCount'], (result) => {
      const count = result.replacementCount || 0;
      counterValue.textContent = count;
    });
  }

  // Toggle-Status aktualisieren
  function updateStatusText() {
    statusText.textContent = toggleEnabled.checked ? 'Aktiviert' : 'Deaktiviert';
    statusText.className = toggleEnabled.checked ? 'status-text active' : 'status-text inactive';
  }

  // Toggle-Event
  toggleEnabled.addEventListener('change', () => {
    chrome.storage.sync.set({ enabled: toggleEnabled.checked }, () => {
      updateStatusText();
      // Content Script benachrichtigen
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, { action: 'toggle', enabled: toggleEnabled.checked });
        }
      });
    });
  });

  // Counter regelmäßig aktualisieren
  setInterval(updateCounter, 1000);

  // Auf Storage-Änderungen hören (für Counter)
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.replacementCount) {
      updateCounter();
    }
    if (changes.enabled) {
      toggleEnabled.checked = changes.enabled.newValue;
      updateStatusText();
    }
  });
});

