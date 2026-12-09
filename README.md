# Operation Schwerelos · JUMP.EXE

Ein interaktiver, responsiver Gutschein als kleine React/Vite-Web-App.

## Voraussetzungen
- Node.js 18 oder neuer
- npm

## Lokal starten
```bash
npm install
npm run dev
```
Vite zeigt anschließend die lokale URL (standardmäßig http://localhost:5173).

## Produktions-Build
```bash
npm run build
npm run preview
```

## Gutschein personalisieren
Die zentralen Texte stehen in `src/data/missionConfig.js`.
Ändere dort Empfängerin, Begrüßung, Beschreibung, Ziele und Termin.
Zusätzlich sind in `src/components/Voucher.jsx` die sichtbare Anrede und der PDF-Name als `Lisa` hinterlegt. Passe diese Stellen ebenfalls an, falls gewünscht.

## GitHub Pages
Das Projekt wird als separates Repository `operation-schwerelos` unter
`https://freshDumbl3dore.github.io/operation-schwerelos/` veröffentlicht.

Im GitHub-Repository unter **Settings → Pages → Build and deployment** die Source
**GitHub Actions** auswählen. Der Workflow in `.github/workflows/deploy.yml`
erstellt bei jedem Push auf `main` den Build und veröffentlicht `dist`.

`vite.config.js` setzt den Unterpfad nur in GitHub Actions; lokal läuft Vite
weiterhin unter `/`.

## Hinweise
- Die Challenge-Daten und der Fortschritt laufen vollständig lokal im Browser; es gibt kein Backend.
- Der PDF-Gutschein wird clientseitig mit jsPDF erzeugt.
- Der Sound-Schalter im Terminal ist derzeit eine dekorative UI-Option; es werden keine Audiodateien abgespielt.
- Die externe Google-Fonts-Verbindung ist optional. Bei fehlender Verbindung werden lokale System-Fallbacks verwendet.
