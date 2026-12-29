# Jena in 3D

Interaktives 3D-Modell von Jena (9 × 11 km) für den Browser, mit simuliertem Verkehr. Statische Dateien, kein Server-Code.

| Ordner | Inhalt |
|---|---|
| `fertig/` | Das fertige Modell. Nur dieser Ordner kommt auf die Website. |
| `web/` | Quellcode (three.js, Vite) |
| `build/` | Aufbereitung der Geodaten (Node.js) |
| `quellen/` | Heruntergeladene Rohdaten |

## Ansehen

`index.html` lässt sich nicht per Doppelklick öffnen, es braucht einen kleinen Webserver:

    cd web
    npm run preview

Dann http://127.0.0.1:5179/ öffnen.

## Auf die Website bringen

Den Inhalt von `fertig/` in einen eigenen Ordner der Website legen, zum Beispiel `jena/`. Alle Pfade sind relativ.
In eine andere Seite einbetten:

    <iframe src="/jena/?ui=0" title="Jena in 3D" style="width:100%;aspect-ratio:16/9;border:0" loading="lazy"></iframe>

Parameter: `ansicht` (innenstadt, paradies, westviertel, lobeda, saaletal, fuchsturm), `zeit` (0 bis 24), `verkehr` (0 bis 4000),
`drehen=1` (Rundflug), `namen=0` (ohne Ortsnamen), `ui=0` (ohne Bedienfeld).

## Neu bauen

    node build/1_laden.mjs osm        (ebenso: gelaende, dop-uebersicht, dop-mittel, dop-cir)
    node build/fein_auswahl.mjs
    node build/1_laden.mjs dop-fein
    node build/2_gelaende.mjs
    node build/3_luftbilder.mjs umland   (ebenso: stadt, mittel, fein)
    node build/4_gebaeude.mjs
    node build/5_verkehr.mjs
    node build/6_baeume.mjs
    cd web && npm run build

LoD2-Kacheln vorher von Hand beim Geoportal Thüringen laden und die GML-Dateien nach `quellen/lod2/gml/` entpacken.

## Echt und geschätzt

- Amtlich: Gelände, Luftbild, Gebäudeform und Dachform (LoD2). Außerhalb der LoD2-Kacheln am Rand: OpenStreetMap mit teils geschätzten Höhen.
- OpenStreetMap: Straßen, Schienen, Ampelstandorte, Brücken, ein Teil der Bäume.
- Erfunden: Fassaden und Fenster, Wandfarben ohne OSM-Angabe, Baumhöhen, Ampelphasen und der gesamte Verkehr (Simulation, keine Echtzeitdaten).

## Quellen und Lizenzen

Der Quellenhinweis unten im Bild muss stehen bleiben.

- Gebäude (LoD2), Luftbilder (DOP20): © GDI-Th, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), verändert
- Gelände: DGM1 © GDI-Th, über [Mapterhorn](https://mapterhorn.com/attribution) (dort als Datenlizenz Deutschland Namensnennung 2.0 geführt), verändert
- Straßen, Schienen, Randgebäude, Bäume: © [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright), ODbL. Die daraus abgeleiteten Dateien `netz.bin`, `gebaeude.bin` und `baeume.bin` stehen ebenfalls unter der ODbL.
- three.js: MIT. Schriften Atkinson Hyperlegible und Bricolage Grotesque: SIL OFL.
