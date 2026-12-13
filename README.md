# DuoBrowso

Eine kleine, humorvolle Lern-App im Stil bekannter Sprachlern-Apps: Browser, Speicherorte, Teilen und gemeinsames Arbeiten, erklärt von der Truppe des fiktiven „Verein zur Förderung des Ordentlichen e.V.“ (VFO).

Live: https://designzwang.github.io/bufang-duobrowso/

## Lokal starten

Die App ist eine statische Web-App (PWA) im Ordner `docs/`. Sie braucht einen kleinen Webserver, ein Doppelklick auf `index.html` reicht nicht (die Lektionen werden per `fetch` geladen).

```bash
cd docs
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

Am Handy im selben WLAN: `http://<IP-des-Rechners>:8000`.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `docs/index.html` | Einstieg |
| `docs/css/app.css` | Optik und alle Animationen |
| `docs/js/app.js` | Lernpfad, Lektionsablauf, Feedback, Album, Einstellungen |
| `docs/js/exercises.js` | Die Übungsformate |
| `docs/js/characters.js` | Die Figuren als SVG |
| `docs/js/scenes.js` | Symbole und nachgebaute Mini-Bildschirme |
| `docs/js/sound.js` | Geräusche, live per Web Audio erzeugt |
| `docs/js/store.js` | Fortschritt im `localStorage` (nur auf dem Gerät) |
| `docs/lessons/index.json` | Lernpfad: Reihenfolge, Titel, Figur, Sticker, `available` |
| `docs/lessons/L*.json` | Eine Datei pro Lektion |
| `docs/spickzettel.html` | Druckbares Kärtchen „Hintereingang“ |

## Lektionen bearbeiten

Jede Lektion hat `intro` (Figur + Sätze), `outro` und eine Liste `exercises`. Gemeinsame Felder jeder Aufgabe:

- `type`: Format (siehe unten)
- `speaker`: Figur, die fragt: `ordi`, `paul`, `bernd`, `kevin`, `chantal`, `hedwig`, `broesel`, `rita`, `guenther`
- `prompt`: Frage
- `explain`: Erklärung bei falscher Antwort
- optional `praise` (Text bei richtiger Antwort), `explainRight` (kurze Erklärung bei richtiger Antwort), `cheer` (welche Figur jubelt)

| `type` | Zusätzliche Felder |
| --- | --- |
| `mc` | `options` (Texte), `answer` (Index der richtigen, ab 0) |
| `bild` | `options` (`{icon, label}`), `answer` |
| `wf` | `statement`, `answer` (`true`/`false`) |
| `luecke` | `text` mit `___` als Lücke, `words`, `answer` (das richtige Wort) |
| `order` | `items` in der richtigen Reihenfolge (werden gemischt angezeigt) |
| `sort` | `bins` (`{id, label, icon}`), `cards` (`{text, bin}`) |
| `sim` | `scene`, optional `sceneOptions`, `hots` (antippbare Bereiche), `answer` |
| `chat` | `messages` (`{from, text}`), `options`, `answer` |
| `fall` | `panels` (`{speaker, text, icon}`), `answer` (Index des Bilds mit dem Fehler) |
| `zuord` | `pairs` (`{left, right, leftIcon?, rightIcon?}`), links antippen, dann rechts den Partner |

Symbole für `icon`: `tree`, `waves`, `compass`, `calculator`, `folder`, `camera`, `mail`, `attachment`, `chatapp`, `usb`, `link`, `portal`, `copy`, `printer`, `door`, `search`.

Bildschirme für `scene`: `laptop-browser` (Bereiche `frame`, `address`, `page`, `pagesearch`), `iphone-browser` (dieselben; `sceneOptions.addressbar`: `top` oder `bottom`), `laptop-taskbar` und `iphone-home` (Bereiche = Symbolnamen). Mit `sceneOptions.page: "portal"` zeigen beide Browser-Bildschirme das erfundene VFO-Portal.

Weitere Bildschirme: `iphone-photo` (`share`, `fav`, `info`, `trash`, `edit`), `iphone-sharesheet` (`person`, `mail`, `chat`, `portal`, `more`, `copy`, `files`, `print`), `laptop-files` (Seitenleiste `desktop`, `downloads`, `documents`, `pictures`, `cloud`, `pc`; Dateien `ok`, `sync`, `err`, `only`; eigene Dateien über `sceneOptions.files` als `[Name, Symbol, Bereich]`), `portal-doc` (`cursor`, `comment`, `history`, `share`, `download`), `portal-board` (`title`, `assignee`, `due`, `save`), `portal-plan` (`<dienst>-1` / `<dienst>-2`, z. B. `kuchen-1`), `portal-sharedialog` (`invite`, `perm-team`, `perm-bernd`, `link`, `cancel`, `done`).

Eine Lektion mit `"finale": true` zeigt am Ende ein Feuerwerk mit der ganzen Truppe.

Nach dem Ändern von Dateien in `docs/lessons/` beim Ausrollen in `docs/sw.js` die Liste `CORE` prüfen, falls neue Lektionsdateien dazukommen.
