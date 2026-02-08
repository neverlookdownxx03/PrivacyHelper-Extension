// Privacy Guard für KI-Chatbots
// Ersetzt Telefonnummern und E-Mail-Adressen durch Platzhalter

console.log('Content.js wird geladen!');

try {
(function() {
  'use strict';
  console.log('Content Script startet...');

  // Konfiguration
  const config = {
    phonePlaceholder: '[TELEFONNUMMER]',
    emailPlaceholder: '[E-MAIL-ADRESSE]',
    enabled: true
  };

  // Counter für Ersetzungen
  let replacementCount = 0;

  // Telefonnummer Pattern - Deutsche Formate optimiert
  const phonePatterns = [
    // Deutsche Formate mit +49 oder 0049 oder 0
    // Beispiele: +49 30 123456789, 0049301234567, 030 123456789, (030) 123456789
    /(\+49|0049)[\s\-]?(\d{2,5})[\s\-]?(\d{3,4})[\s\-]?(\d{3,4})(?:[\s\-]?(\d{1,4}))?/g,
    // Format mit führender 0
    /\b0[\d\s\-()]{9,18}\d\b/g,
    // Klammer-Format: (030) 123456 oder (0341) 123456
    /\(\s*0\d{1,5}\s*\)[\s\-]?\d{3,4}[\s\-]?\d{3,4}(?:[\s\-]?\d{1,4})?/g
  ];

  // E-Mail Pattern - Verbessert für alle Varianten
  // Unterstützt: xxx@yyy.de, xxx.yyy@zzz.de, xxx+yyy@zzz.co.uk
  const emailPattern = /[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

  // Gespeicherte Ersetzungen (um doppelte Ersetzungen zu vermeiden)
  const replacedTexts = new Set();

  // Debounce-Timer für Input-Felder
  const inputTimers = new WeakMap();
  const DEBOUNCE_DELAY = 1500; // 1.5 Sekunden nach dem Tippen

  // Counter aktualisieren
  function updateCounter() {
    try {
      chrome.storage.local.get(['replacementCount'], (result) => {
        const currentCount = result.replacementCount || 0;
        chrome.storage.local.set({ replacementCount: currentCount + 1 });
      });
    } catch(e) {
      console.error('Fehler beim Update Counter:', e);
    }
  }

  // Funktion zum Ersetzen von Text in einem Node
  function replaceTextInNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      let text = node.textContent;
      let modified = false;
      let replacements = 0;

      // E-Mail-Adressen ersetzen
      if (emailPattern.test(text)) {
        text = text.replace(emailPattern, (match) => {
          if (!replacedTexts.has(match)) {
            replacedTexts.add(match);
            replacements++;
            console.log('📧 E-Mail ersetzt:', match, '→', config.emailPlaceholder);
            return config.emailPlaceholder;
          }
          return match;
        });
        modified = true;
      }

      // Telefonnummern ersetzen
      for (const pattern of phonePatterns) {
        if (pattern.test(text)) {
          text = text.replace(pattern, (match) => {
            const digits = match.replace(/\D/g, '');
            if (digits.length >= 7 && digits.length <= 15 && !replacedTexts.has(match)) {
              replacedTexts.add(match);
              replacements++;
              console.log('📞 Telefon ersetzt:', match, '→', config.phonePlaceholder);
              return config.phonePlaceholder;
            }
            return match;
          });
          modified = true;
        }
      }

      if (modified && text !== node.textContent) {
        node.textContent = text;
        // Counter aktualisieren
        for (let i = 0; i < replacements; i++) {
          updateCounter();
        }
      }
    } else {
      // Rekursiv durch Kindknoten gehen
      for (let child of node.childNodes) {
        replaceTextInNode(child);
      }
    }
  }

  // MutationObserver für dynamisch hinzugefügten Content
  const observer = new MutationObserver((mutations) => {
    if (!config.enabled) return;

    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            // Nur ersetzen wenn es kein Input-Feld ist
            if (!node.closest || !node.closest('textarea, input')) {
              replaceTextInNode(node);
            }
          }
        });
      }
    });
  });

  // Funktion zum Starten des Observers
  function startObserving() {
    if (!config.enabled) return;
    
    console.log('🔍 Observer startet...');

    // Initiale Ersetzung für gesamte Seite
    replaceTextInNode(document.body);
    console.log('✅ Initiale Ersetzung abgeschlossen');

    // Observer für Änderungen starten
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    
    console.log('👁️ MutationObserver aktiv');
  }

  // Ersetzung für Input-Felder (nach Abschluss)
  function setupInputInterception() {
    // Funktion zum Ersetzen in Input-Feld
    function processInputField(element) {
      if (!config.enabled || !element) return;

      let value = element.value;
      let modified = false;
      let replacements = 0;

      // E-Mails ersetzen
      if (emailPattern.test(value)) {
        value = value.replace(emailPattern, (match) => {
          if (!replacedTexts.has(match)) {
            replacedTexts.add(match);
            replacements++;
            return config.emailPlaceholder;
          }
          return match;
        });
        modified = true;
      }

      // Telefonnummern ersetzen
      for (const pattern of phonePatterns) {
        if (pattern.test(value)) {
          value = value.replace(pattern, (match) => {
            const digits = match.replace(/\D/g, '');
            if (digits.length >= 7 && digits.length <= 15 && !replacedTexts.has(match)) {
              replacedTexts.add(match);
              replacements++;
              return config.phonePlaceholder;
            }
            return match;
          });
          modified = true;
        }
      }

      if (modified && value !== element.value) {
        const cursorPosition = element.selectionStart;
        element.value = value;
        // Cursor-Position anpassen
        const newPosition = Math.min(cursorPosition, value.length);
        element.setSelectionRange(newPosition, newPosition);
        
        // Counter aktualisieren
        for (let i = 0; i < replacements; i++) {
          updateCounter();
        }
      }
    }

    // Event-Handler für Input-Felder
    function handleInputEvent(e) {
      if (!config.enabled) return;

      const element = e.target;
      
      // Alten Timer löschen
      if (inputTimers.has(element)) {
        clearTimeout(inputTimers.get(element));
      }

      // Neuen Timer setzen (Ersetzung nach Pause)
      const timer = setTimeout(() => {
        processInputField(element);
        inputTimers.delete(element);
      }, DEBOUNCE_DELAY);

      inputTimers.set(element, timer);
    }

    // Event-Handler für Enter/Tab (sofortige Ersetzung)
    function handleKeyDown(e) {
      if (!config.enabled) return;
      if (e.key === 'Enter' || e.key === 'Tab') {
        const element = e.target;
        if (element.tagName === 'TEXTAREA' || element.tagName === 'INPUT') {
          // Timer löschen
          if (inputTimers.has(element)) {
            clearTimeout(inputTimers.get(element));
            inputTimers.delete(element);
          }
          // Sofort ersetzen
          setTimeout(() => processInputField(element), 100);
        }
      }
    }

    // Event-Handler für Blur (Feld verlassen)
    function handleBlur(e) {
      if (!config.enabled) return;
      const element = e.target;
      if (element.tagName === 'TEXTAREA' || element.tagName === 'INPUT') {
        // Timer löschen
        if (inputTimers.has(element)) {
          clearTimeout(inputTimers.get(element));
          inputTimers.delete(element);
        }
        // Sofort ersetzen
        processInputField(element);
      }
    }

    // Event-Handler für Paste
    function handlePaste(e) {
      if (!config.enabled) return;

      const element = e.target;
      if (element.tagName === 'TEXTAREA' || element.tagName === 'INPUT') {
        // Nach Paste kurz warten, dann ersetzen
        setTimeout(() => {
          processInputField(element);
        }, 200);
      }
    }

    // Event-Listener hinzufügen
    document.addEventListener('input', handleInputEvent, true);
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('blur', handleBlur, true);
    document.addEventListener('paste', handlePaste, true);

    // Für dynamisch hinzugefügte Input-Felder
    const inputObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const inputs = node.querySelectorAll ? node.querySelectorAll('textarea, input[type="text"], input[type="email"], input[type="tel"]') : [];
            inputs.forEach(input => {
              input.addEventListener('input', handleInputEvent);
              input.addEventListener('keydown', handleKeyDown);
              input.addEventListener('blur', handleBlur);
              input.addEventListener('paste', handlePaste);
            });
          }
        });
      });
    });

    inputObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Konfiguration vom Storage laden
  chrome.storage.sync.get(['enabled'], (result) => {
    if (result.enabled !== undefined) {
      config.enabled = result.enabled;
      console.log('⚙️ Config vom Storage geladen - Enabled:', config.enabled);
    } else {
      console.log('⚙️ Keine Konfiguration im Storage, nutze Defaults');
    }

    if (config.enabled) {
      console.log('🚀 Starte Privacy Guard...');
      startObserving();
      setupInputInterception();
    } else {
      console.log('⛔ Privacy Guard ist deaktiviert');
    }
  });

  // Auf Storage-Änderungen hören
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (changes.enabled) {
      config.enabled = changes.enabled.newValue;
      if (config.enabled) {
        startObserving();
        setupInputInterception();
      } else {
        observer.disconnect();
      }
    }
  });

  // Auf Nachrichten vom Popup hören
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'toggle') {
      config.enabled = request.enabled;
      if (config.enabled) {
        startObserving();
        setupInputInterception();
      } else {
        observer.disconnect();
      }
      sendResponse({ success: true });
    }
  });

  // Initialisierung wenn DOM bereit ist
  function initialize() {
    if (config.enabled) {
      // Für Gemini: Warten auf vollständiges Laden
      if (window.location.hostname.includes('gemini.google.com') || 
          window.location.hostname.includes('aistudio.google.com')) {
        setTimeout(() => {
          startObserving();
          setupInputInterception();
        }, 2000);
      } else {
        startObserving();
        setupInputInterception();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

  // Für dynamische Seiten (wie Gemini): Periodisch prüfen
  if (window.location.hostname.includes('gemini.google.com') || 
      window.location.hostname.includes('aistudio.google.com')) {
    setInterval(() => {
      if (config.enabled && !observer) {
        startObserving();
      }
    }, 3000);
  }
})();
} catch(e) {
  console.error('KRITISCHER FEHLER in Content Script:', e);
  console.error('Stack:', e.stack);
}
