# Privacy Guard für KI-Chatbots

Eine professionelle Chrome-Browser-Erweiterung, die automatisch Telefonnummern und E-Mail-Adressen durch Platzhalter ersetzt, wenn Sie mit KI-Chatbots wie ChatGPT, Gemini, Claude und anderen interagieren.

## 🛡️ Features

- **Automatischer Schutz**: Ersetzt Telefonnummern und E-Mail-Adressen in Echtzeit
- **Unterstützte Plattformen**: ChatGPT, Google Gemini, Claude AI, Perplexity, Microsoft Copilot und mehr
- **Anpassbare Platzhalter**: Konfigurieren Sie Ihre eigenen Platzhaltertexte
- **Einfache Bedienung**: Ein-/Ausschalten mit einem Klick
- **Professionelles Design**: Moderne, benutzerfreundliche Oberfläche
- **Echtzeit-Ersetzung**: Funktioniert auch bei dynamisch hinzugefügtem Content

## 📦 Installation

### Manuelle Installation

1. Laden Sie alle Dateien in einen Ordner herunter
2. Öffnen Sie Chrome und navigieren Sie zu `chrome://extensions/`
3. Aktivieren Sie den "Entwicklermodus" (oben rechts)
4. Klicken Sie auf "Entpackte Erweiterung laden"
5. Wählen Sie den Ordner mit den Extension-Dateien aus

### Icons erstellen

Die Extension benötigt Icons in verschiedenen Größen. Sie haben zwei Optionen:

**Option 1: Icon Generator verwenden**
1. Öffnen Sie `icon-generator.html` in Ihrem Browser
2. Klicken Sie auf die Buttons, um die Icons (16x16, 48x48, 128x128) zu generieren
3. Speichern Sie die generierten PNG-Dateien im `icons/` Ordner

**Option 2: Eigene Icons erstellen**
- Erstellen Sie PNG-Dateien mit den Namen:
  - `icon16.png` (16x16 Pixel)
  - `icon48.png` (48x48 Pixel)
  - `icon128.png` (128x128 Pixel)
- Speichern Sie sie im `icons/` Ordner

## 🚀 Verwendung

1. Nach der Installation erscheint das Privacy Guard Icon in Ihrer Chrome-Toolbar
2. Klicken Sie auf das Icon, um das Popup zu öffnen
3. Aktivieren/Deaktivieren Sie die Extension mit dem Toggle-Schalter
4. Passen Sie die Platzhaltertexte nach Bedarf an
5. Die Extension funktioniert automatisch auf unterstützten KI-Chatbot-Seiten

## ⚙️ Einstellungen

- **Aktiviert/Deaktiviert**: Schaltet die Extension ein oder aus
- **Telefonnummer Platzhalter**: Standard: `[TELEFONNUMMER]`
- **E-Mail Platzhalter**: Standard: `[E-MAIL-ADRESSE]`

## 🔒 Datenschutz

- Alle Daten werden lokal in Chrome gespeichert
- Keine Daten werden an externe Server gesendet
- Die Extension funktioniert vollständig offline

## 🛠️ Technische Details

- **Manifest Version**: 3
- **Unterstützte Browser**: Chrome, Edge, Brave (Chromium-basiert)
- **Erkannte Formate**:
  - Telefonnummern: Deutsche und internationale Formate
  - E-Mail-Adressen: Standard E-Mail-Format

## 📝 Unterstützte Seiten

- ChatGPT (chat.openai.com, chatgpt.com)
- Google Gemini (gemini.google.com, bard.google.com)
- Claude AI (claude.ai)
- Perplexity (perplexity.ai)
- Microsoft Copilot (copilot.microsoft.com, bing.com)
- Poe (poe.com)

## 🐛 Fehlerbehebung

**Extension funktioniert nicht:**
- Stellen Sie sicher, dass die Extension aktiviert ist
- Überprüfen Sie, ob Sie sich auf einer unterstützten Seite befinden
- Laden Sie die Seite neu (F5)

**Icons werden nicht angezeigt:**
- Stellen Sie sicher, dass alle Icon-Dateien im `icons/` Ordner vorhanden sind
- Verwenden Sie den Icon-Generator oder erstellen Sie eigene Icons

## 📄 Lizenz

Diese Extension ist für den persönlichen Gebrauch frei verfügbar.

## 🤝 Beitragen

Verbesserungsvorschläge und Fehlerberichte sind willkommen!

---

**Wichtig**: Diese Extension ersetzt Text nur visuell in der Browser-Oberfläche. Sie verhindert nicht, dass Daten über andere Kanäle übertragen werden. Verwenden Sie sie als zusätzliche Sicherheitsebene, nicht als einzige Schutzmaßnahme.

