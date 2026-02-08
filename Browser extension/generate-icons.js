// Node.js Skript zum Generieren der Extension-Icons
// Benötigt: npm install canvas (oder verwenden Sie create-icons.html im Browser)

const fs = require('fs');
const path = require('path');

// Prüfen ob canvas verfügbar ist
let Canvas;
try {
  Canvas = require('canvas');
} catch (e) {
  console.log('Canvas-Modul nicht gefunden.');
  console.log('Bitte verwenden Sie stattdessen create-icons.html im Browser.');
  console.log('Oder installieren Sie canvas mit: npm install canvas');
  process.exit(1);
}

function createIcon(size) {
  const canvas = Canvas.createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Hintergrund mit Gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Schild-Symbol
  ctx.fillStyle = 'white';
  const centerX = size / 2;
  const centerY = size / 2;
  const shieldSize = size * 0.55;

  // Schild-Form
  ctx.beginPath();
  ctx.moveTo(centerX, centerY - shieldSize * 0.45);
  ctx.lineTo(centerX + shieldSize * 0.35, centerY - shieldSize * 0.15);
  ctx.lineTo(centerX + shieldSize * 0.35, centerY + shieldSize * 0.15);
  ctx.lineTo(centerX, centerY + shieldSize * 0.45);
  ctx.lineTo(centerX - shieldSize * 0.35, centerY + shieldSize * 0.15);
  ctx.lineTo(centerX - shieldSize * 0.35, centerY - shieldSize * 0.15);
  ctx.closePath();
  ctx.fill();

  // Häkchen (nur bei größeren Icons)
  if (size >= 32) {
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = Math.max(1, size / 12);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(centerX - shieldSize * 0.2, centerY);
    ctx.lineTo(centerX - shieldSize * 0.05, centerY + shieldSize * 0.12);
    ctx.lineTo(centerX + shieldSize * 0.2, centerY - shieldSize * 0.12);
    ctx.stroke();
  }

  return canvas;
}

// Icons-Verzeichnis erstellen
const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Icons generieren
const sizes = [16, 48, 128];
sizes.forEach(size => {
  const canvas = createIcon(size);
  const buffer = canvas.toBuffer('image/png');
  const filePath = path.join(iconsDir, `icon${size}.png`);
  fs.writeFileSync(filePath, buffer);
  console.log(`✓ Icon ${size}x${size} erstellt: ${filePath}`);
});

console.log('\n✅ Alle Icons erfolgreich generiert!');

