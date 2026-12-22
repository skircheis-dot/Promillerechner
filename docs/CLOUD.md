# Speicherort einrichten (Dropbox / Google Drive)

Die App kann ihre Daten im eigenen Konto der Nutzer ablegen, in einem App-Ordner. Es gibt keinen Server und keine Nutzerverwaltung. Dafür muss einmalig eine App-Kennung registriert und in `src/ui.html` eingetragen werden:

```js
const CLOUD_KONFIG = { dropboxAppKey: "", googleClientId: "" };
```

Solange beide Kennungen leer sind, zeigt die App die Auswahl des Speicherorts nicht an (ab 1.3.14). Ist mindestens eine eingetragen, erscheint sie unter Mehr › Speicher & Backup und beim ersten Start.

Nach dem Eintragen `node build.js`, committen und pushen. Beide Kennungen sind öffentlich und keine Geheimnisse (die Anmeldung läuft ohne Client-Secret).

Wichtig: Die Seite wurde bisher nur mit nachgebauten Servern getestet, nicht mit den echten Anbietern. Der erste echte Test steht aus.

## Dropbox

1. https://www.dropbox.com/developers/apps → *Create app* → *Scoped access* → *App folder* → Name frei wählen.
2. Reiter *Permissions*: `files.content.write` und `files.content.read` anhaken, speichern.
3. Reiter *Settings*: bei *Redirect URIs* genau die Adresse der Seite eintragen, z. B. `https://skircheis-dot.github.io/Promillerechner/` (mit Schrägstrich am Ende).
4. *App key* kopieren und als `dropboxAppKey` eintragen.

Neue Dropbox-Apps sind zunächst im Entwicklungsstatus und auf wenige Nutzer begrenzt. Für mehr Nutzer muss man sie bei Dropbox zur Produktion freigeben lassen (genaue Grenze bitte dort nachlesen).

## Google Drive

1. https://console.cloud.google.com → Projekt anlegen → *APIs & Services* → *Google Drive API* aktivieren.
2. *OAuth consent screen*: Typ *External*, App-Name, Support-Mail. Bereich `https://www.googleapis.com/auth/drive.appdata` hinzufügen.
3. *Credentials* → *Create credentials* → *OAuth client ID* → *Web application*. Bei *Authorized JavaScript origins* `https://skircheis-dot.github.io` eintragen.
4. Die *Client ID* als `googleClientId` eintragen.

Solange die Zustimmungsseite im Status *Testing* ist, dürfen sich nur eingetragene Testnutzer anmelden. Ob für `drive.appdata` eine Prüfung durch Google nötig ist, bitte in der Google-Dokumentation nachlesen. Google gibt im Browser keine dauerhaften Anmeldungen aus, deshalb muss man etwa stündlich per Tipp erneut bestätigen.

## So gleicht die App ab

- Datei im App-Ordner: `promillerechner.json` (dieselbe Form wie die Sicherungsdatei).
- Beim Start, nach Änderungen (nach 4 Sekunden Ruhe), beim Zurückkehren in die App und bei „Jetzt abgleichen“.
- Zusammenführung pro Person und pro Abend: Abende beider Seiten bleiben erhalten, gelöschte Abende und Personen bleiben gelöscht (Löschmarken werden 90 Tage mitgeführt). Profil, Mischungen und der laufende Abend einer Person kommen von der Seite, die diese Person zuletzt geändert hat.
- Eine beschädigte Datei im Speicher wird nicht überschrieben, die App zeigt eine Fehlermeldung.
