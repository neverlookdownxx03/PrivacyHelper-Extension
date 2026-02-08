#!/usr/bin/env python3
"""
Icon Generator für Privacy Guard Extension
Erstellt die benötigten PNG-Icons automatisch.
"""

import os
try:
    from PIL import Image, ImageDraw
except ImportError:
    print("PIL (Pillow) ist nicht installiert.")
    print("Bitte installieren Sie es mit: pip install Pillow")
    print("\nODER verwenden Sie stattdessen: create-icons-simple.html im Browser")
    exit(1)

def create_icon(size):
    """Erstellt ein Icon in der angegebenen Größe"""
    # Neues Bild mit transparentem Hintergrund
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Gradient-Hintergrund (vereinfacht - solid color mit Gradient-Effekt)
    # Für echten Gradient bräuchten wir numpy, daher verwenden wir einen Mix
    color1 = (102, 126, 234)  # #667eea
    color2 = (118, 75, 162)   # #764ba2
    
    # Einfacher Gradient durch Mischen der Farben
    for y in range(size):
        ratio = y / size
        r = int(color1[0] * (1 - ratio) + color2[0] * ratio)
        g = int(color1[1] * (1 - ratio) + color2[1] * ratio)
        b = int(color1[2] * (1 - ratio) + color2[2] * ratio)
        draw.rectangle([(0, y), (size, y+1)], fill=(r, g, b, 255))
    
    # Schild-Form (Hexagon)
    center_x = size // 2
    center_y = size // 2
    shield_size = int(size * 0.55)
    
    # Schild-Punkte berechnen
    points = [
        (center_x, center_y - int(shield_size * 0.45)),
        (center_x + int(shield_size * 0.35), center_y - int(shield_size * 0.15)),
        (center_x + int(shield_size * 0.35), center_y + int(shield_size * 0.15)),
        (center_x, center_y + int(shield_size * 0.45)),
        (center_x - int(shield_size * 0.35), center_y + int(shield_size * 0.15)),
        (center_x - int(shield_size * 0.35), center_y - int(shield_size * 0.15)),
    ]
    
    # Schild zeichnen (weiß)
    draw.polygon(points, fill=(255, 255, 255, 255))
    
    # Häkchen (nur bei größeren Icons)
    if size >= 32:
        line_width = max(1, size // 12)
        # Häkchen-Linien
        check_points = [
            (center_x - int(shield_size * 0.2), center_y),
            (center_x - int(shield_size * 0.05), center_y + int(shield_size * 0.12)),
            (center_x + int(shield_size * 0.2), center_y - int(shield_size * 0.12)),
        ]
        # Zeichne Häkchen mit dicken Linien
        for i in range(len(check_points) - 1):
            draw.line([check_points[i], check_points[i+1]], 
                     fill=color1, width=line_width)
    
    return img

def main():
    # Icons-Verzeichnis erstellen
    icons_dir = 'icons'
    if not os.path.exists(icons_dir):
        os.makedirs(icons_dir)
        print(f"✓ Verzeichnis '{icons_dir}' erstellt")
    
    # Icons generieren
    sizes = [16, 48, 128]
    print("Generiere Icons...")
    
    for size in sizes:
        icon = create_icon(size)
        filename = os.path.join(icons_dir, f'icon{size}.png')
        icon.save(filename, 'PNG')
        print(f"✓ Icon {size}x{size} erstellt: {filename}")
    
    print("\n✅ Alle Icons erfolgreich generiert!")
    print("Sie können die Extension jetzt in Chrome laden.")

if __name__ == '__main__':
    main()

