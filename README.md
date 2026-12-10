# Operation Schwerelos

Eine kleine weihnachtliche Geschenkseite mit digitalem Jumphouse-Gutschein.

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
Ändere dort Empfängerin, Gutschein-Titel, Beschreibung, Datum und Ort.

## Druckkarte
`print-card-preview.html` ist eine eigenständige Druckvorlage im A6-Querformat.
Sie verwendet den vollständigen QR-Code aus `extended.svg`. Beide Dateien müssen
im selben Ordner bleiben. Öffne die HTML-Datei im Browser und drucke sie mit
Papierformat A6, Querformat, 100 % Skalierung und aktivierten Hintergrundgrafiken.

## GitHub Pages
Das Projekt wird als separates Repository `operation-schwerelos` unter
`https://freshDumbl3dore.github.io/operation-schwerelos/` veröffentlicht.

Im GitHub-Repository unter **Settings → Pages → Build and deployment** die Source
**GitHub Actions** auswählen. Der Workflow in `.github/workflows/deploy.yml`
erstellt bei jedem Push auf `main` den Build und veröffentlicht `dist`.

`vite.config.js` setzt den Unterpfad nur in GitHub Actions; lokal läuft Vite
weiterhin unter `/`.

## Hinweise
- Die Geschenkseite läuft vollständig lokal im Browser; es gibt kein Backend.
- Über „Gutschein herunterladen“ wird ein PDF mit denselben Texten, Weihnachts-Emojis, dem Jumphouse-Foto sowie Datum und Ort der dargestellten Karte erzeugt.
