# World of Eldoria – Alpha 5.7.4 (Teststand, 19.12.2026)

Original: Alpha 5.7.3, main 89b2dbf21814695d4ee2b977d9f04f0ef2a4fec9.

## Stabilität beim Modellwechsel
- Befund: Wenn ein GLTF bereits an die Spielfigur angehängt wurde und danach Mixer, Idle-Animation oder Waffenausrüstung fehlschlugen, war der Ersatzkörper ausgeblendet und die Lade-Kennung bereits auf erfolgreich gestellt. Der nächste Ladeversuch wurde daher übersprungen.
- Änderung: Richtigen Ersatzkörper schon vor Modellabruf vorbereiten. Erst nach erfolgreichem Modell-, Mixer-, Animations- und Ausrüstungsaufbau ausblenden. Bei Fehlern den unvollständigen Actor aufräumen und die vorhandene Ersatzfigur sichtbar lassen; erneuter Ladeversuch bleibt möglich. Veraltete Anfragen bleiben wirkungslos.
- Kein neues Charakterdesign, keine Geometrie-, Waffen-, Kampfregel-, Progressions-, Speicher- oder Onlineänderung. Arcane Duel außerhalb des Ordners bleibt unverändert.

## Prüfungen
- `node --test eldoria-test/tests/model-load.test.mjs`: 17/17 bestanden mit simulierten Modell-/Mixer-/Ausrüstungs- und Netzfehlern, vier Völkern, schnellen Charakterwechseln und vollständiger Modul-Syntaxprüfung. Dieselbe Suite auf Alpha 5.7.3: 5 bestanden, 12 fehlgeschlagen (gezielte Vorher-/Nachher-Prüfung der neuen Garantien).
- Referenz für vorhandenen Mixer-Abbau: https://threejs.org/docs/pages/AnimationMixer.html (Aktionen stoppen, dann Root aus Cache entfernen; der vorhandene Abbau wird wiederverwendet).
- Keine tatsächliche WebGL-/iPhone-Prüfung mit Originalmodellen: sichtbare Figuren, Waffenhaltung, Animationen und Ladezeiten sind nicht als visuell korrigiert bestätigt. Daher nur Draft-Branch, kein Merge.

## Nächster Schritt
In einem autorisierten 3D-Teststand alle vier Völker und acht verfügbaren Klassen mit vorhandenen Assets laden; speziell Wechsel, Inventarvorschau und Waffenaufnahme, pausieren/fortsetzen, sowie absichtlich fehlendes Modell prüfen. Erst danach die optische Waffen-/Laufanimation separat überarbeiten.
