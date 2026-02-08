// Background Service Worker
console.log("Privacy Guard Background Service Worker aktiv!");

try {
  chrome.runtime.onInstalled.addListener(() => {
    console.log("Privacy Guard Extension installiert!");
    
    // Standardwerte setzen
    chrome.storage.sync.set({
      enabled: true
    }, () => {
      console.log("Extension-Einstellungen gespeichert");
    });
  });
} catch(e) {
  console.error("Fehler in background.js:", e);
}
