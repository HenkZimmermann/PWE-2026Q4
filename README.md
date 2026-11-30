<h1>
  <img src="frontend/public/forum-logo.png" alt="" width="40" align="middle">
  PWE-2026Q4
</h1>

Repository für das Uni-Modul **Projekt: Webenticklung**. Ziel dieses Projektes ist es, ein funktionsfähiges, web-basiertes und einfach aufzusetzendes Frage-Anwtort-Forum,
ähnlich wie [Reddit](https://www.reddit.com/), zu entwickeln. Der Fokus liegt hierbau auf der Funktionalität des Forums. Das Forum ermöglicht einen weltweiten und
interaktiven Austausch von unterschiedlichsten Themen und Personen.

![Screenshot](/screenshot.jpg?raw=true "Screenshot")

## Starten

| Betriebssystem | Installation |
| --- | --- |
| Linux | Docker Engine mit Docker CLI, Buildx und Docker Compose Plugin. [Installationsanleitung](https://docs.docker.com/engine/install/) |
| Windows | Docker Desktop mit WSL 2 und aktivierten Linux-Containern. Docker Compose ist enthalten. [Installationsanleitung](https://docs.docker.com/desktop/setup/install/windows-install/) |

Docker muss vor dem Start laufen. Python, Node.js und PostgreSQL werden in den Containern bereitgestellt.
Vor dem ersten Start die Datei `backend/.env` nach dem Muster von [`backend/.env.example`](backend/.env.example) anlegen und `POSTGRES_PASSWORD` setzen.

### Start und Stopp

```bash
# VORSICHT Die Startskripte löschen bei jedem Aufruf das
# PostgreSQL-Volume. Alle darin gespeicherten Daten gehen verloren.
# Anschließend wird die Datenbank mit Beispieldaten neu angelegt.

# Linux
cd docker
bash start.sh

# Windows
cd docker
cmd /c start.bat
```

### Dienste

Die aufgeführten Ports müssen vor dem Start frei sein.

| Dienst | Port | Adresse |
| --- | --- | --- |
| Frontend | `5173` | [http://localhost:5173](http://localhost:5173) |
| Backend (API-Dokumentation) | `8000` | [http://localhost:8000/docs](http://localhost:8000/docs) |
| PostgreSQL | `5432` | `localhost:5432` |

### Anmeldedaten

| Rolle | E-Mail-Adresse | Passwort |
| --- | --- | --- |
| Administrator | `admin@example.com` | `1234` |
| Moderator | `anna@example.com` | `1234` |
| Benutzer | `max@example.com` | `1234` |
| Benutzer | `lisa@example.com` | `1234` |
| Benutzer | `tom@example.com` | `1234` |
| Benutzer | `sarah@example.com` | `1234` |
| Benutzer | `ben@example.com` | `1234` |
| Benutzer | `mia@example.com` | `1234` |

### Backend-Tests

Für die lokalen Tests wird Python 3.12 mit `venv` empfohlen. Unter Ubuntu und Debian ist gegebenenfalls das Paket `python3-venv` erforderlich. Unter Windows muss `python` in PowerShell verfügbar sein.
Die Befehle im Hauptverzeichnis des Projekts ausführen. Die Testskripte richten `backend/.venv` ein und führen `pytest` aus.

```bash
# Linux
cd docker
bash test.sh

# Windows
cd docker
cmd /c test.bat
```

## Dokumentation
 
Das Forum bietet einen Ort für den Austausch in thematischen Gruppen. Angemeldete Benutzer können einer Gruppe beitreten und dort mit einem eigenen Beitrag (Thread) eine Diskussion eröffnen. Andere Mitglieder können den Beitrag kommentieren, auf einzelne Kommentare antworten und sowohl Threads als auch Kommentare bewerten. Über die Seitenleiste gelangen die Nutzer zum Dashboard, zur Suche, zur Gruppen- und Benutzerübersicht sowie zum eigenen Profil.

### Projektstruktur

### Datenmodell
 
Zur relationalen Speicherung der Daten des Forums wird eine Postgresql Datenbank verwendet. Die vollständige Definition der Datenbank ist in [schema.sql](/backend/src/database_operations/create/schema.sql) festgehalten. Das dazugehörige ER Modell befindet sich [hier](/documentation/Entity-Relationship-Diagram.jpg). Die erstellten Benuterkonten werden mit den Nutzerdetails in der Tabelle **Users** gespeichert. Die role_id des Nutzers verweist auf die Tabelle **roles**, in der die Rollen des Forums mit ihren Namen und Berechtigungen hinterlegt sind. Jeder Benutzer erhält beim erstellen eine automatisch vergeben user_id. Die Gruppen des Forums werden in der Tabelle **groups** gespeichert. Jede Gruppe erhält eine eigene group_id. Zu einer Gruppe werden der Name, die Kategorie, eine Beschreibung und die Mitgliederzahl erfasst. Tritt ein Benutzer einer Gruppe bei, wird die Mitgliedschaft in der Tabelle **member_of** festgehalten. Erstellt ein Benutzer innerhalb einer Gruppe einen neuen Thread, wird dieser in der Tabelle **threads** gespeichert. Jeder Thread erhält eine eindeutige thread_id. Neben dem Titel, dem Beitragstext und dem Erstellungszeitpunkt enthält der Eintrag die user_id des Autors und die group_id der ausgewählten Gruppe.
Verfasst ein Benutzer einen Kommentar, wird dieser in der Tabelle **comments** gespeichert. Jeder Kommentar erhält eine einmalige comment_id und ist über die thread_id dem zugehörigen Thread zugeordnet. Die user_id gibt an, wer den Kommentar verfasst hat. Antworten Nutzer direkt auf einen anderen Kommentar, wird dessen ID zusätzlich im Feld parent_comment_id hinterlegt. Bei einem Kommentar direkt zum Thread bleibt das Feld leer. Neben dem Erstellungszeitpunkt kann über deleted_at auch festgehalten werden, wann ein Kommentar gelöscht wurde.
Bewertet ein Benutzer einen Thread, wird seine Stimme in der Tabelle **votes** gespeichert. Für die Bewertung eines Kommentars wird die Tabelle **comment_votes** verwendet. Beide Tabellen enthalten die ID des bewertenden Benutzers, die ID des bewerteten Threads oder Kommentars und den Zeitpunkt der Bewertung. Im Feld direction steht 1 für eine positive und -1 für eine negative Stimme. Die Benutzer-ID und die ID des bewerteten Eintrags bilden zusammen den Primärschlüssel. Dadurch kann jeder Benutzer pro Thread oder Kommentar höchstens eine Stimme abgeben.
Folgt ein Benutzer einem anderen Mitglied, wird diese Verbindung in der Tabelle **follows** gespeichert. Dabei bezeichnet user_id den Benutzer, der auf den Follow-Button geklickt hat, und followed_user_id das Mitglied, dem er folgt. Anhand der beiden IDs lässt sich ermitteln, wem ein Benutzer folgt und wie viele Follower er selbst hat.

#### Automatisierte Tests

#### CI/CD
 
##### Automatische Prüfung mit GitHub Actions

Die bereits vorhandenen Backend-Tests wurden anschließend in eine Pipeline eingebunden. Wird ein Pull Request mit dem Zielbranch **main** erstellt startet GitHub Actions zwei getrennte Jobs. Der Backend Job installiert unter Python 3.15 die benötigten Testabhängigkeiten und führt die Tests mit pytest aus. Der Frontend Job installiert unter Node.js 22 die Abhängigkeiten mit npm ci und erstellt mit npm run build die Produktionsversion der React-Anwendung. Die Ergebnisse beider Jobs sind direkt im Pull Request sichtbar. Der Ablauf ist im [GitHub Actions Workflow](.github/workflows/ci.yml) festgelegt.

##### Automatisches Erstellen der Docker-Images

Wird der Pull Request in main übernommen, führt GitHub Actions die Prüfungen erneut aus. Sobald beide Jobs erfolgreich abgeschlossen sind, baut die Pipeline jeweils ein Docker-Image für das Frontend und das Backend und veröffentlicht beide in der GitHub Container Registry. Jedes Image erhält einen Tag mit dem zugehörigen Commit-Hash, damit es einer bestimmten Version des Projekts zugeordnet werden kann. Der zusätzliche Tag main verweist auf den zuletzt erfolgreich veröffentlichten Stand.
[GitHub Actions Abbild](/documentation/Github-Actions-Workflow.png)

##### Automatisches Server Deployment 

In der Produktiven Umgebung läuft das Forum auf einem Docker Server. Frontend, Backend und PostgreSQL werden jeweils in jeweils eigenen Container betrieben. Die drei vorgegeben Container werden mit Docker Compose gemeinsam gestartet und über das Tool "Arcane" verwaltet. Welche Images verwendet werden und wie die Container miteinander verbunden sind, ist in der [`compose.prod.yaml`](docker/compose.prod.yaml) festgelegt.
Für das Frontend und Backend lädt Arcane die vom Github Workflow veröffentlichen Images mit dem Tag `main` aus der Container Registry automatisch herunter und erstellt die zugehörigen Container. Somit stehen die Änderungen nach einem erfolgreichen Merge in **main** zeitnah im Produktivsystem zur verfügung.
[CI-CD Pipeline](documentation/CI-CD-Pipeline.jpg)

### User Authentifizierung

#### Regestrierung neuer Nutzer

Ziel des Projekts war es ein Ort für einen offenen, freizugänglichen Online Diskurs zu schaffen. Aufgrund dessen ist das Forum für alle Nutzer frei verfügbar. Dafür wird über das Registrierungsformular ein Benutzerkonto mit einem Benutzernamen, einer gültigen E-Mail-Adresse und einem selbst gewählten Passwort angelegt. Nach dem Absenden des Formulars werden die erfassten Daten an die Route `/users/create` des Backends im JSON Format übermittelt. Das Backend prüft, ob die E-Mail-Adresse bereits einem Nutzer Konto zugeordnet ist. Ist dies nicht der Fall, legt das System den Benutzer mit der Standardrolle User an. Vor dem Speichern verarbeitet das Backend das Passwort mit dem Hashverfahren bcrypt. Dabei wird für jedes Passwort ein zufälliger Saltwert erzeugt. So entstehen auch für selbe Passwort Eingaben unterschiedliche Hashwerte. Das Backend eine erstellte Zeichenfolge, die den Hashwert, den Salt und den Kostenfaktor enthält. Damit kann das Backend bei einer späteren Anmeldung prüfen, ob das eingegebene Passwort korrekt ist.

#### Login der Benutzer

Sowohl nach der Regestrierung, als auch beim normalen Aufrufen des Forums werden die Nutzer auf die Login Seite verwiesen. Im Loginformular melden sich die Nutzer mit der regestrierten E-Mail Adresse und ihrem Passwort an. Beim Absenden des Loginformulars übermittelt das Frontend die Angaben an die Backend Route `api/users/login`. Das Backend sucht anhand der E-Mail-Adresse das zugehörige Benutzerkonto und liest die gespeicherte Zeichenfolge aus. Zur Prüfung des eingegebenen Passworts verwendet bcrypt den darin enthaltenen Salt und Kostenfaktor. Mit diesen Angaben berechnet bcrypt aus dem eingegebenen Passwort der Login Inputs erneut einen Hashwert und vergleicht ihn mit dem bereits gespeicherten Hashwert in der Datenbank. Ist die E-Mail-Adresse unbekannt oder stimmen die Hashwerte nicht überein, antwortet das Backend mit dem Statuscode 401. Bei erfolgreicher Anmeldung erstellt das Backend ein JSON Web Token (JWT) mit einer Gültigkeit von 60 Minuten. Das JWT enthält die Benutzer-ID, den Benutzernamen, die E-Mail Adresse, die Rolle und den Ablaufzeitpunkt. Das Backend signiert das Token mit einem geheimen Schlüssel um Maniplationen festellen zu können und sendet es anschließend an das Frontend zurück. 
Das Frontend speichert das Token im localStorage des Browsers und sendet es beim Abruf der Benutzerdaten über `api/users/me` als Bearer-Token im Authorization-Header mit. Das Backend prüft die Signatur und den Ablaufzeitpunkt. Nach erfolgreicher Prüfung übernimmt das Frontend die Benutzerdaten in den UserContext und leitet den Nutzer zur Startseite des Forums weiter. Der UserContent stellt die Benutzerdaten im Frontend zentral bereit. So können weitere Komponenten wie die Sidebar darauf zugreifen ohne sie erneut vom Backend anzufordern.
Beim erneuten Laden der Website verwendet das Frontend das gespeicherte Token, um die Anmeldung über `api/users/me` wiederherzustellen. Ist das Token gültig wird der Benutzer direkt auf das Dashboard des Forum weitergeleitet. Beim Abmelden des Nutzers über die Sidebar entfernt das Frontend das Token aus dem local Storage und leert den UserContext.

### Suche


### Dashboard

### Gruppen


### Benutzer
 
Über die Section `Benutzer` in der Sidebar gelangen die Nutzer zur einer Benutzerübersicht des Forums. Beim Aufruf der Section fordert das Frontend über `/api/users/all` eine Liste aller im Forum regestrierten Benuter an. Das Frontend stellt jeden Benutzer in einer eigenen Karte übersichtlich dar. Diese zeigt den Benutzernamen, die Rolle und die aus dem Benutzernamen gebildeten Initialen an. Zusätzlich werden auf der Benutzerkarte die Anzahl der verfassten Threads und Kommentare sowie die Gruppe angezeigt, in der der Nutzer die meisten Threads erstellt hat.
Über die Buttons der Benutercard kann der angemeldete Nutzer einem anderen Mitglied folgen oder entfolgen. Dazu verwendet das Frontend zwei IDs. Die ID des angemeldeten Nutzers stammt aus dem UserContext, die ID des ausgewählten Mitglieds aus der jeweiligen Benutzerkarte. Beim Laden der Karte fragt das Frontend mit beiden IDs den Follow Status beim Backend an der Route `api/follows/following/{user_id}/{followed_user_id}`an. Klickt der Nutzer auf den Follow-Button, wird die Verbindung über das Backend angelegt oder aufgehoben. Anschließend lädt das Frontend die Benutzerliste neu.
Für Administratoren und Moderatoren zeigt die Benutzerkarte zusätzlich eine Schaltfläche zum Löschen eines Kontos an. Ob diese sichtbar ist, bestimmt das Frontend anhand der Rolle des angemeldeten Nutzers. Beim Löschen sendet das Frontend eine Anfrage mit der ID des ausgewählten Kontos an DELETE `/api/users/{userId}`. Anschließend lädt das Frontend die Benutzerliste neu.
Ein Klick auf den Benutzernamen der jeweligen Card öffnet unter `/users/{userId}` die Statistikansicht des ausgewählten Nutzers. Die Seite liest die Benutzer-ID aus der URL und übergibt sie an dieselbe Statistikkomponente, die auch im eigenen Profil verwendet wird. Dort können die Nutzer unter anderem das Beitrittsdatum, die Gruppenmitgliedschaften und den Aktivitätsverlauf des Mitglieds einsehen. 
 
### Profil
 
Über die Section `Profil` in der Sidebar gelangt der angemeldete Nutzer unter `/profile` zu seiner eigenen Profil Ansicht. Die Ansicht ist in die Bereiche „Accountdaten“ und „Statistiken“ unterteilt. In der oberen Karte werden der Benutzername, die E-Mail-Adresse, die Rolle und die Benutzer-ID angezeigt. Diese Daten liest das Frontend aus dem UserContext.
Über den Stift Floating Action Button öffnet sich ein Dialog in dem der Benuter seine Accountdaten bearbeiten kann. Beim Öffnen des Dialogs sind die Eingabefelder bereits mit den aktuell hinterlegten Weren ausgefüllt. In dem Dialog kann der Benutzer seine E-Mail Adresse und sein Passwort anpassen. Klickt der Nutzer auf „Speichern“, sendet das Frontend die bearbeiteten Daten an die Backend Route `/api/users/{userId}`. Nach erfolgreicher Aktualisierung übernimmt das Frontend den Benutzernamen und die E-Mail-Adresse in den UserContext. Dadurch werden die Änderungen direkt im Profil und in der Sidebar sichtbar.
Im selben Dialog kann der Nutzer über „Account löschen“ sein eigenes Konto entfernen. Um ein versehentliches Löschen zu verhindern, erscheint zunächst ein Bestätigungsfenster. Bestätigt der Nutzer den Vorgang, sendet das Frontend eine Anfrage mit der ID des ausgewählten Kontos an DELETE `/api/users/{userId}`. Sowohl beim Bearbeiten als auch beim Löschen übermittelt das Frontend das gespeicherte Zugriffstoken als Bearer-Token im Authorization-Header. Nach erfolgreichem Löschen entfernt das Frontend das Token aus dem localStorage und leert den UserContext. Der Nutzer wird daraufhin zur Loginseite weitergeleitet.
Unterhalb der Accountdaten werden die persönlichen Statistiken angezeigt. Dafür übergibt die Profilseite die Benutzer-ID aus dem UserContext an dieselbe Statistikkomponente, die auch in der Benutzerübersicht verwendet wird. Diese lädt die Daten über `/api/stats/{userId}`. Angezeigt werden unter anderem das Beitrittsdatum, die Anzahl der verfassten Threads und Kommentare oder die Anzahl der erhaltenen Votes auf eigene Threads. 

#### Fazit

Mit dem Forum wurde ein Ort für den Austausch in thematischen Gruppen geschaffen. Nutzer können einer Gruppe beitreten, eigene Diskussionen eröffnen und auf Beiträge anderer Mitglieder antworten. Über die Suche lassen sich bestehende Diskussionen und andere Nutzer finden. Die Profilstatistiken zeigen unter anderem, in welchen Gruppen ein Mitglied aktiv ist und wie sich seine Beteiligung am Forum im Laufe der Zeit entwickelt hat.

Mit Docker Compose lassen sich Frontend, Backend und Datenbank sowohl lokal als auch auf dem Server gemeinsam starten. Bei Änderungen am Projekt führt GitHub Actions die Backend-Tests aus und prüft, ob sich das Frontend bauen lässt. Nach einem Merge in `main` veröffentlicht der Workflow die Docker-Images, sobald beide Prüfungen erfolgreich abgeschlossen sind. Arcane lädt die neuen Images und aktualisiert die Container auf dem Server. So stehen neue Funktionen nach dem Merge zeitnah im Forum zur Verfügung.

Wie KI bei der Gestaltung der Oberfläche, der Entwicklung einzelner Funktionen und der Fehlersuche eingesetzt wurde, ist im [KI Engineering Journal](documentation/AI-Engineering-Journal.md) dokumentiert.
#### Autoren
 
- [Henk Zimmermann](HenkZimmermann - Overview)
- [Tim Holtkötter](https://github.com/TymHolt)

