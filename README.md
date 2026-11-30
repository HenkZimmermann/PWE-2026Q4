<h1>
  <img src="frontend/public/forum-logo.png" alt="" width="40" align="middle">
  PWE-2026Q4
</h1>

Repository für das Uni-Modul **Projekt: Webenticklung**. Ziel dieses Projektes ist es, ein funktionsfähiges, web-basiertes und einfach aufzusetzendes Frage-Anwtort-Forum,
ähnlich wie [Reddit](https://www.reddit.com/), zu entwickeln. Der Fokus liegt hierbau auf der Funktionalität des Forums. Das Forum ermöglicht einen weltweiten und
interaktiven Austausch von unterschiedlichsten Themen und Personen.

![Screenshot](/documentation/screenshot_dashboard.jpg?raw=true "Screenshot")

## Dokumentation

| Betriebssystem | Installation |
| --- | --- |
| Linux | Docker Engine mit Docker CLI, Buildx und Docker Compose Plugin. [Installationsanleitung](https://docs.docker.com/engine/install/) |
| Windows | Docker Desktop mit WSL 2 und aktivierten Linux-Containern. Docker Compose ist enthalten. [Installationsanleitung](https://docs.docker.com/desktop/setup/install/windows-install/) |

Docker muss vor dem Start laufen. Python, Node.js und PostgreSQL werden in den Containern bereitgestellt.
Vor dem ersten Start die Datei `backend/.env` nach dem Muster von [`backend/.env.example`](backend/.env.example) anlegen und `POSTGRES_PASSWORD` setzen.

```bash
# VORSICHT Die Startskripte löschen bei jedem Aufruf das
# PostgreSQL-Volume. Alle darin gespeicherten Daten gehen verloren.
# Anschließend wird die Datenbank mit Beispieldaten neu angelegt.

# Linux
cd docker
bash start.sh

# Windows
# !WICHTIG Docker Desktop muss im Hintergrund laufen!
cd docker
cmd /c start.bat
```

| Dienst | Port | Adresse |
| --- | --- | --- |
| Frontend | `5173` | [http://localhost:5173](http://localhost:5173) |
| Backend (API-Dokumentation) | `8000` | [http://localhost:8000/docs](http://localhost:8000/docs) |
| PostgreSQL | `5432` | `localhost:5432` |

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

---

### Projektstruktur
> Wichtige PRs:
> [#1](https://github.com/HenkZimmermann/PWE-2026Q4/pull/1)
> [#3](https://github.com/HenkZimmermann/PWE-2026Q4/pull/3)
> [#4](https://github.com/HenkZimmermann/PWE-2026Q4/pull/4)
> [#6](https://github.com/HenkZimmermann/PWE-2026Q4/pull/6)
> [#7](https://github.com/HenkZimmermann/PWE-2026Q4/pull/7)
> [#8](https://github.com/HenkZimmermann/PWE-2026Q4/pull/8)
> [#11](https://github.com/HenkZimmermann/PWE-2026Q4/pull/11)

Das Projekt besteht aus einem **React-Frontend**, einem **FastAPI-Backend** und einer **PostgreSQL-Datenbank**. Das Frontend stellt die Benutzeroberfläche bereit und wird mit Vite gebaut. Der Datenaustausch mit dem Backend erfolgt über eine REST-API. Öffnet ein Nutzer beispielsweise einen Beitrag, sendet das Frontend eine Anfrage mit der Thread-ID an das Backend. Dieses liest die zugehörigen Daten aus PostgreSQL und gibt sie als JSON an das Frontend zurück. Dort werden sie in der Beitragsansicht dargestellt.

#### Frontend
Das Frontend ist nach den Bereichen des Forums gegliedert. Für Ansichten wie das Dashboard, die Benutzerübersicht und das Profil gibt es jeweils eine eigene sogenannte Section mit einer zugehörigen Route und , wenn nötig, Sub-Routen. Komponenten, die an mehreren Stellen verwendet werden, liegen im Verzeichnis ```page```. So kann dieselbe Statistikkomponente sowohl im eigenen Profil als auch beim Aufruf eines anderen Benutzers eingebunden werden. Die Funktionen für die Anfragen an das Backend sind im Verzeichnis ```api``` zusammengefasst.

| Verzeichnis | Inhalt |
| --- | --- |
| [`frontend/src/sections/`](frontend/src/sections/) | Ansichten des Forums aus der Sidebar / Module |
| [`frontend/src/page/`](frontend/src/page/) | Wiederverwendbare Komponenten, z.B.: Thread Ansichten |
| [`frontend/src/api/`](frontend/src/api/) | Funktionen für REST-Anfragen an das Backend |
| [`frontend/public/`](frontend/public/) | Öffentliche Ressourcen wie Bilder |

#### Backend
Auch das Backend ist nach den Sections organisiert. Die API-Routen, die Verarbeitung der Anfragen und die zugehörigen SQL-Abfragen sind unter ```backend/src/sections/``` dem jeweiligen Bereich zugeordnet. Die Skripte zum Einrichten der Datenbank und die automatisierten Tests liegen in eigenen Verzeichnissen.

| Verzeichnis | Inhalt |
| --- | --- |
| [`backend/src/sections/`](backend/src/sections/) | API-Routen, Logik und SQL-Abfragen, gegliedert nach Funktion analog zum Frontend |
| [`backend/src/database_operations/`](backend/src/database_operations/) | Skripte zum Anlegen, Befüllen und Löschen des Datenbankschemas |
| [`backend/tests/`](backend/tests/) | Automatisierte Backend-Tests |
| [`docker/`](docker/) | Compose-Konfigurationen sowie Start- und Testskripte |

#### Heartbeat

Nach der Anmeldung prüft das Forum regelmäßig, ob die Anwendung erreichbar ist. Schlagen zwei Prüfungen
in Folge fehl, erscheint der Hinweis **Server derzeit nicht erreichbar**. Die Prüfungen laufen im Hintergrund
weiter. Sobald beide Dienste wieder erreichbar sind, lädt der Browser die aktuelle Seite automatisch neu.
Die React-Komponente [ConnectionMonitor.jsx](frontend/src/page/ConnectionMonitor.jsx) fragt den Frontend-Server
und das Backend parallel ab. Beim Frontend prüft sie den Inhalt der statischen Datei
[`health.txt`](frontend/public/health.txt). Das Backend prüft über [`/health`](backend/src/main.py) zusätzlich,
ob es eine Verbindung zu PostgreSQL herstellen kann. Die Anfragen umgehen den Browsercache und haben ein
Zeitlimit von vier Sekunden. Nach Abschluss einer Prüfung wartet die Komponente fünf Sekunden bis zur nächsten Prüfung. So soll verhindert werden, dass der User nicht weiss,
warum die Anwendung nicht (richtig) reagiert in dem Fall. 

---

### Datenmodell
 
Zur relationalen Speicherung der Daten des Forums wird eine Postgresql Datenbank verwendet. Die vollständige Definition der Datenbank ist in [schema.sql](/backend/src/database_operations/create/schema.sql) festgehalten. 
![Screenshot ER](/documentation/Entity-Relationship-Diagram.jpg?raw=true "Screenshot Suche") 
Die erstellten Benuterkonten werden mit den Nutzerdetails in der Tabelle **Users** gespeichert. Die role_id des Nutzers verweist auf die Tabelle **roles**, in der die Rollen des Forums mit ihren Namen und Berechtigungen hinterlegt sind. Jeder Benutzer erhält beim erstellen eine automatisch vergeben user_id. Die Gruppen des Forums werden in der Tabelle **groups** gespeichert. Jede Gruppe erhält eine eigene group_id. Zu einer Gruppe werden der Name, die Kategorie, eine Beschreibung und die Mitgliederzahl erfasst. Tritt ein Benutzer einer Gruppe bei, wird die Mitgliedschaft in der Tabelle **member_of** festgehalten. Erstellt ein Benutzer innerhalb einer Gruppe einen neuen Thread, wird dieser in der Tabelle **threads** gespeichert. Jeder Thread erhält eine eindeutige thread_id. Neben dem Titel, dem Beitragstext und dem Erstellungszeitpunkt enthält der Eintrag die user_id des Autors und die group_id der ausgewählten Gruppe.
Verfasst ein Benutzer einen Kommentar, wird dieser in der Tabelle **comments** gespeichert. Jeder Kommentar erhält eine einmalige comment_id und ist über die thread_id dem zugehörigen Thread zugeordnet. Die user_id gibt an, wer den Kommentar verfasst hat. Antworten Nutzer direkt auf einen anderen Kommentar, wird dessen ID zusätzlich im Feld parent_comment_id hinterlegt. Bei einem Kommentar direkt zum Thread bleibt das Feld leer. Neben dem Erstellungszeitpunkt kann über deleted_at auch festgehalten werden, wann ein Kommentar gelöscht wurde.
Bewertet ein Benutzer einen Thread, wird seine Stimme in der Tabelle **votes** gespeichert. Für die Bewertung eines Kommentars wird die Tabelle **comment_votes** verwendet. Beide Tabellen enthalten die ID des bewertenden Benutzers, die ID des bewerteten Threads oder Kommentars und den Zeitpunkt der Bewertung. Im Feld direction steht 1 für eine positive und -1 für eine negative Stimme. Die Benutzer-ID und die ID des bewerteten Eintrags bilden zusammen den Primärschlüssel. Dadurch kann jeder Benutzer pro Thread oder Kommentar höchstens eine Stimme abgeben.
Folgt ein Benutzer einem anderen Mitglied, wird diese Verbindung in der Tabelle **follows** gespeichert. Dabei bezeichnet user_id den Benutzer, der auf den Follow-Button geklickt hat, und followed_user_id das Mitglied, dem er folgt. Anhand der beiden IDs lässt sich ermitteln, wem ein Benutzer folgt und wie viele Follower er selbst hat.

---

### Automatisierte Tests
> Wichtige PRs:
> [#26](https://github.com/HenkZimmermann/PWE-2026Q4/pull/26)

Als Teil der Entwicklung kommen automatisierte Backend-tests zum Einsatz. Sie sollen sicherstelen, dass 
Anfragen an das Backend korrekt ausgeführt werden und die Ergebnisse wie erwartet sind. So können ungewollte
oder vergessen Änderungen schneller Erkannt und identifiziert werden. Die Backend-Tests verwenden als
Framework ```pytest``` und liegen im Ordner [`backend/tests/`](backend/tests/), wobei sie thematisch auf
mehrere Dateien afgeteilt sind. Sie prüfen unter anderem die Anmeldung, die Gültigkeit von JWTs, die
Thread-Suche und das Bearbeiten, Löschen und Bewerten von Inhalten. Zusätzlich können über den mitgelieferten
`TestClient` von FastAPI auf die Routen vollständig simuliert aufgerufen werden ohne das Backend starten zu müssen. Die Tests ersetzen dabei Datenbankzugriffe durch Testobjekte und benötigen daher auch keine laufende PostgreSQL-Instanz.

#### Ausführung
Für die lokalen Tests wird Python 3.12 mit `venv` vorrausgesetzt. Unter Ubuntu und Debian ist gegebenenfalls
das Paket `python3-venv` erforderlich. Unter Windows muss `python` in PowerShell verfügbar sein.
Die Testskripte richten `backend/.venv` ein und führen `pytest` aus mit allen Testfällen aus:

```bash
# Linux
cd docker
bash test.sh

# Windows
cd docker
cmd /c test.bat
```
---

### CI/CD
> Wichtige PRs:
> [#33](https://github.com/HenkZimmermann/PWE-2026Q4/pull/33)
> [#34](https://github.com/HenkZimmermann/PWE-2026Q4/pull/34)
> [#36](https://github.com/HenkZimmermann/PWE-2026Q4/pull/36)

#### Automatische Prüfung mit GitHub Actions

Die bereits vorhandenen Backend-Tests wurden anschließend in eine Pipeline eingebunden. Wird ein Pull Request mit dem Zielbranch **main** erstellt startet GitHub Actions zwei getrennte Jobs. Der Backend Job installiert unter Python 3.15 die benötigten Testabhängigkeiten und führt die Tests mit pytest aus. Der Frontend Job installiert unter Node.js 22 die Abhängigkeiten mit npm ci und erstellt mit npm run build die Produktionsversion der React-Anwendung. Die Ergebnisse beider Jobs sind direkt im Pull Request sichtbar. Der Ablauf ist im [GitHub Actions Workflow](.github/workflows/ci.yml) festgelegt.

#### Automatisches Erstellen der Docker-Images

Wird der Pull Request in main übernommen, führt GitHub Actions die Prüfungen erneut aus. Sobald beide Jobs erfolgreich abgeschlossen sind, baut die Pipeline jeweils ein Docker-Image für das Frontend und das Backend und veröffentlicht beide in der GitHub Container Registry. Jedes Image erhält einen Tag mit dem zugehörigen Commit-Hash, damit es einer bestimmten Version des Projekts zugeordnet werden kann. Der zusätzliche Tag main verweist auf den zuletzt erfolgreich veröffentlichten Stand.
[GitHub Actions Abbild](/documentation/Github-Actions-Workflow.png)

#### Automatisches Server Deployment 

In der Produktiven Umgebung läuft das Forum auf einem Docker Server. Frontend, Backend und PostgreSQL werden jeweils in jeweils eigenen Container betrieben. Die drei vorgegeben Container werden mit Docker Compose gemeinsam gestartet und über das Tool "Arcane" verwaltet. Welche Images verwendet werden und wie die Container miteinander verbunden sind, ist in der [`compose.prod.yaml`](docker/compose.prod.yaml) festgelegt.
Für das Frontend und Backend lädt Arcane die vom Github Workflow veröffentlichen Images mit dem Tag `main` aus der Container Registry automatisch herunter und erstellt die zugehörigen Container. Somit stehen die Änderungen nach einem erfolgreichen Merge in **main** zeitnah im Produktivsystem zur verfügung.
![CI-CD Pipeline](documentation/CI-CD-Pipeline.jpg?raw=true "Screenshot Pipeline")

---

### User Authentifizierung

#### Regestrierung neuer Nutzer

> Wichtige PRs:
> [#21](https://github.com/HenkZimmermann/PWE-2026Q4/pull/21)

Ziel des Projekts war es ein Ort für einen offenen, freizugänglichen Online Diskurs zu schaffen. Aufgrund dessen ist das Forum für alle Nutzer frei verfügbar. Dafür wird über das Registrierungsformular ein Benutzerkonto mit einem Benutzernamen, einer gültigen E-Mail-Adresse und einem selbst gewählten Passwort angelegt. 
![Regestration](documentation/screenshot_regestration.png?raw=true "Screenshot Regestration")
Nach dem Absenden des Formulars werden die erfassten Daten an die Route `/users/create` des Backends im JSON Format übermittelt. Das Backend prüft, ob die E-Mail-Adresse bereits einem Nutzer Konto zugeordnet ist. Ist dies nicht der Fall, legt das System den Benutzer mit der Standardrolle User an. Vor dem Speichern verarbeitet das Backend das Passwort mit dem Hashverfahren bcrypt. Dabei wird für jedes Passwort ein zufälliger Saltwert erzeugt. So entstehen auch für selbe Passwort Eingaben unterschiedliche Hashwerte. Das Backend eine erstellte Zeichenfolge, die den Hashwert, den Salt und den Kostenfaktor enthält. Damit kann das Backend bei einer späteren Anmeldung prüfen, ob das eingegebene Passwort korrekt ist.

#### Login der Benutzer

> Wichtige PRs:
> [#19](https://github.com/HenkZimmermann/PWE-2026Q4/pull/19)
> [#23](https://github.com/HenkZimmermann/PWE-2026Q4/pull/23)

Sowohl nach der Regestrierung, als auch beim normalen Aufrufen des Forums werden die Nutzer auf die Login Seite verwiesen. Im Loginformular melden sich die Nutzer mit der regestrierten E-Mail Adresse und ihrem Passwort an. ![Login](documentation/screenshot_login.png?raw=true "Screenshot Login")
Beim Absenden des Loginformulars übermittelt das Frontend die Angaben an die Backend Route `api/users/login`. Das Backend sucht anhand der E-Mail-Adresse das zugehörige Benutzerkonto und liest die gespeicherte Zeichenfolge aus. Zur Prüfung des eingegebenen Passworts verwendet bcrypt den darin enthaltenen Salt und Kostenfaktor. Mit diesen Angaben berechnet bcrypt aus dem eingegebenen Passwort der Login Inputs erneut einen Hashwert und vergleicht ihn mit dem bereits gespeicherten Hashwert in der Datenbank. Ist die E-Mail-Adresse unbekannt oder stimmen die Hashwerte nicht überein, antwortet das Backend mit dem Statuscode 401. Bei erfolgreicher Anmeldung erstellt das Backend ein JSON Web Token (JWT) mit einer Gültigkeit von 60 Minuten. Das JWT enthält die Benutzer-ID, den Benutzernamen, die E-Mail Adresse, die Rolle und den Ablaufzeitpunkt. Das Backend signiert das Token mit einem geheimen Schlüssel um Maniplationen festellen zu können und sendet es anschließend an das Frontend zurück. 
Das Frontend speichert das Token im localStorage des Browsers und sendet es beim Abruf der Benutzerdaten über `api/users/me` als Bearer-Token im Authorization-Header mit. Das Backend prüft die Signatur und den Ablaufzeitpunkt. Nach erfolgreicher Prüfung übernimmt das Frontend die Benutzerdaten in den UserContext und leitet den Nutzer zur Startseite des Forums weiter. Der UserContent stellt die Benutzerdaten im Frontend zentral bereit. So können weitere Komponenten wie die Sidebar darauf zugreifen ohne sie erneut vom Backend anzufordern.
Beim erneuten Laden der Website verwendet das Frontend das gespeicherte Token, um die Anmeldung über `api/users/me` wiederherzustellen. Ist das Token gültig wird der Benutzer direkt auf das Dashboard des Forum weitergeleitet. Beim Abmelden des Nutzers über die Sidebar entfernt das Frontend das Token aus dem local Storage und leert den UserContext.

---

### Suche
> Wichtige PRs:
> [#14](https://github.com/HenkZimmermann/PWE-2026Q4/pull/14)
> [#30](https://github.com/HenkZimmermann/PWE-2026Q4/pull/30)
> [#35](https://github.com/HenkZimmermann/PWE-2026Q4/pull/35)

Die Section Suche ist über die Seitenleiste und unter ```/search``` erreichbar. Sie bietet verschiedene Filter an: Ein Dropwdown
unterscheidet zwischen der Suche nach **Benutzern** oder nach **Beiträgen**. Dabei werden die Namen
der Benutzer oder der Titel und Inhalt des Suchtextes direkt über eine SQL Abfrage verglichen.
Wird nach Beiträgen gesucht, kann zusätzlich eine bestimmte Gruppe ausgewählt werden, um diese zu durchsuchen.
Die Suche findet auch Teile eines Wortes und ignoriert Groß- und Kleinschreibung.

![Screenshot Suche](/documentation/screenshot_suche.png?raw=true "Screenshot Suche")

Die Ergebnisliste zeigt die Gesamtzahl der Treffer und zunächst bis zu zehn Ergebnisse. Weitere
Treffer lassen sich nach und nach über einen Button dazuladen. In Beitrags-Treffern wird der Suchbegriff im
Titel und in der Textvorschau hervorgehoben. Bei einer Fundstelle im Beitrag zeigt die Vorschau den Text um diese Stelle. Ein Klick auf den Titel oder den Benutzernamen öffnet die jeweilige Detailseite des Beitrags oder Benutzers. 

Wer von einem Treffer über die Zurück-Schaltfläche zur Suche zurückkehrt, sieht die zuvor geladenen
Ergebnisse und landet wieder an derselben Scrollposition. Die Suche lässt sich auch als Lesezeichen
im Browser speichern, weil die Adresse den Suchbegriff, die Suchart und einen gewählten Gruppenfilter enthält.

#### Technischer Ablauf

Die React-Komponente [SearchSection.jsx](frontend/src/sections/search/SearchSection.jsx) liest die
Sucheinstellungen aus der Adresse und stößt die Anfrage an das FastAPI-Backend an. Das Backend fragt
die Treffer und ihre Gesamtzahl in PostgreSQL ab.
Die Abfragen stehen in [search_threads.sql](backend/src/sections/thread/sql/search_threads.sql)
und [search_users.sql](backend/src/sections/user/sql/search_users.sql). Die Vorschau entsteht im
Frontend. [ThreadCard.jsx](frontend/src/page/ThreadCard.jsx) wandelt den Markdown-Text für die 
Vorschau in der Card in unformatierten Text um und markiert die Fundstellen.

---

### Dashboard
> Wichtige PRs:
> [#10](https://github.com/HenkZimmermann/PWE-2026Q4/pull/10)
> [#13](https://github.com/HenkZimmermann/PWE-2026Q4/pull/13)
> [#13](https://github.com/HenkZimmermann/PWE-2026Q4/pull/18)
> [#24](https://github.com/HenkZimmermann/PWE-2026Q4/pull/24)
> [#30](https://github.com/HenkZimmermann/PWE-2026Q4/pull/30)

Nach der Anmeldung gelangt der Nutzer als Landing-Page unter ```/``` zum Dashboard des
Forums. Beim Aufruf der
Section fordert das Frontend zunächst bis zu zehn Beiträge vom Backend an und zeigt diese
nach dem Erstellzeitpunkt sortiert an, die neusten zuerst. Über den Gruppenfilter kann der
Nutzer auswählen, ob er
Beiträge aus allen Gruppen oder nur aus einer bestimmten Gruppe sehen möchte. Wechselt er 
die Gruppe, lädt das Frontend die ersten zehn Beiträge für die neue Auswahl. Sind weitere 
Beiträge vorhanden, lässt sich die Ansicht über den Button *Weitere Beiträge laden* 
um bis zu zehn Beiträge erweitern.

![Screenshot Dashboard](/documentation/screenshot_dashboard.jpg?raw=true "Screenshot Dashboard")

Über den *(+)*-Button öffnet sich ein Dialog, in dem der Nutzer einen neuen Thread erstellen 
kann. Diese Funktionalität ist auch an anderen Stellen angebunden. Dazu gibt er einen Titel und den Beitragstext ein und wählt die Gruppe aus, in der der
Beitrag veröffentlicht werden soll. Beim Absenden übermittelt das Frontend die Angaben
zusammen mit der Benutzer-ID aus dem UserContext an das Backend. Nach erfolgreicher 
Erstellung lädt das Frontend die Beiträge für den aktuell ausgewählten Gruppenfilter erneut.
Ein Klick auf den Titel eines Threads öffnet unter ```/threads/{threadId}``` die zugehörige 
Detailansicht mit dem vollständigen Beitrag und seinen Kommentaren. Über den Namen des
Autors kann auch die Profilansicht des Autors aufgerufen werden.

![Screenshot Thread](/documentation/screenshot_thread.png?raw=true "Screenshot Thread")

Der Nutzer kann den  Thread kommentieren oder direkt auf einen vorhandenen Kommentar antworten. Sowohl Beiträge
als auch Kommentare unterstützen Markdown und können positiv oder negativ bewertet werden. 
Jeder benutzer kann eine bewertung pro Beitrag abgeben.
Autoren sowie Administratoren können ihre eigenen Inhalte bearbeiten oder löschen. 
Beim Öffnen eines Threads merkt sich das Dashboard den Gruppenfilter, die Anzahl der
bereits geladenen Beiträge und die Scrollposition. Kehrt der Nutzer über die Zurück-Funktion
des Browsers zum Dashboard zurück, kann er an der vorherigen Scrollposition weiterlesen.

---

### Gruppen
> Wichtige PRs:
> [#32](https://github.com/HenkZimmermann/PWE-2026Q4/pull/32)
> [#37](https://github.com/HenkZimmermann/PWE-2026Q4/pull/37)

Über die Section Gruppen in der Sidebar gelangen die Nutzer unter ```/groups``` zur Gruppenübersicht des Forums. Für jede Gruppe wird angezeigt, wie viele Mitglieder sie hat und wie viele Beiträge dort bereits erstellt wurden. Über den *(+)*-Button öffnet sich ein Dialog zum Anlegen einer neuen Gruppe. Der Nutzer gibt dafür einen Gruppennamen und eine Kategorie an. Zusätzlich kann er eine Beschreibung hinterlegen, die anderen Mitgliedern erklärt, für welche Themen die Gruppe gedacht ist.
Ein Klick auf eine Gruppe öffnet die zugehörige Detailansicht. Dort werden die Kategorie, die Beschreibung und die Beiträge der ausgewählten Gruppe angezeigt. So kann sich der Nutzer vor dem Beitritt einen Eindruck davon verschaffen, welche Themen dort bereits diskutiert werden. Über einen Button kann er der Gruppe beitreten oder sie später wieder verlassen. Möchte er eine eigene Diskussion beginnen, kann er direkt aus dieser Ansicht einen Thread für diese Gruppe erstellen.
Für Administratoren steht in der Detailansicht zusätzlich ein Button zum Löschen der Gruppe zur Verfügung. Beim Löschen werden die Mitgliedschaften in dieser Gruppe sowie alle dort veröffentlichten Threads entfernt. Das umfasst auch die Kommentare zu diesen Threads und die Bewertungen der betroffenen Beiträge und Kommentare.

![Screenshot Gruppe](/documentation/screenshot_gruppen.png?raw=true "Screenshot Gruppe")

---

### Benutzer

> Wichtige PRs:
> [#29](https://github.com/HenkZimmermann/PWE-2026Q4/pull/29)
> [#27](https://github.com/HenkZimmermann/PWE-2026Q4/pull/27) 

Über die Section `Benutzer` in der Sidebar gelangen die Nutzer zur einer Benutzerübersicht des Forums. Beim Aufruf der Section fordert das Frontend über `/api/users/all` eine Liste aller im Forum regestrierten Benuter an. Das Frontend stellt jeden Benutzer in einer eigenen Karte übersichtlich dar.
![Screenshot Benutzer](/documentation/screenshot_benutzer.png?raw=true "Screenshot Benutzer")
Diese zeigt den Benutzernamen, die Rolle und die aus dem Benutzernamen gebildeten Initialen an. Zusätzlich werden auf der Benutzerkarte die Anzahl der verfassten Threads und Kommentare sowie die Gruppe angezeigt, in der der Nutzer die meisten Threads erstellt hat.
Über die Buttons der Benutercard kann der angemeldete Nutzer einem anderen Mitglied folgen oder entfolgen. Dazu verwendet das Frontend zwei IDs. Die ID des angemeldeten Nutzers stammt aus dem UserContext, die ID des ausgewählten Mitglieds aus der jeweiligen Benutzerkarte. Beim Laden der Karte fragt das Frontend mit beiden IDs den Follow Status beim Backend an der Route `api/follows/following/{user_id}/{followed_user_id}`an. Klickt der Nutzer auf den Follow-Button, wird die Verbindung über das Backend angelegt oder aufgehoben. Anschließend lädt das Frontend die Benutzerliste neu.
Für Administratoren und Moderatoren zeigt die Benutzerkarte zusätzlich eine Schaltfläche zum Löschen eines Kontos an. Ob diese sichtbar ist, bestimmt das Frontend anhand der Rolle des angemeldeten Nutzers. Beim Löschen sendet das Frontend eine Anfrage mit der ID des ausgewählten Kontos an DELETE `/api/users/{userId}`. Anschließend lädt das Frontend die Benutzerliste neu.
Ein Klick auf den Benutzernamen der jeweligen Card öffnet unter `/users/{userId}` die Statistikansicht des ausgewählten Nutzers.
![Screenshot Stats](/documentation/screenshot_statistiken.png?raw=true "Screenshot Stats")
Die Seite liest die Benutzer-ID aus der URL und übergibt sie an dieselbe Statistikkomponente, die auch im eigenen Profil verwendet wird. Dort können die Nutzer unter anderem das Beitrittsdatum, die Gruppenmitgliedschaften und den Aktivitätsverlauf des Mitglieds einsehen. 

---

### Profil
 
> Wichtige PRs:
> [#28](https://github.com/HenkZimmermann/PWE-2026Q4/pull/28)
> [#27](https://github.com/HenkZimmermann/PWE-2026Q4/pull/27)

Über die Section `Profil` in der Sidebar gelangt der angemeldete Nutzer unter `/profile` zu seiner eigenen Profil Ansicht. Die Ansicht ist in die Bereiche „Accountdaten“ und „Statistiken“ unterteilt.
![Screenshot Profil](/documentation/screenshot_profil.png?raw=true "Screenshot Profil")
In der oberen Karte werden der Benutzername, die E-Mail-Adresse, die Rolle und die Benutzer-ID angezeigt. Diese Daten liest das Frontend aus dem UserContext.
Über den Stift Floating Action Button öffnet sich ein Dialog in dem der Benuter seine Accountdaten bearbeiten kann. Beim Öffnen des Dialogs sind die Eingabefelder bereits mit den aktuell hinterlegten Weren ausgefüllt. In dem Dialog kann der Benutzer seine E-Mail Adresse und sein Passwort anpassen. 
![Screenshot Profil](/documentation/screenshot_profil_bearbeiten.png?raw=true "Screenshot Profil")Klickt der Nutzer auf „Speichern“, sendet das Frontend die bearbeiteten Daten an die Backend Route `/api/users/{userId}`. Nach erfolgreicher Aktualisierung übernimmt das Frontend den Benutzernamen und die E-Mail-Adresse in den UserContext. Dadurch werden die Änderungen direkt im Profil und in der Sidebar sichtbar.
Im selben Dialog kann der Nutzer über „Account löschen“ sein eigenes Konto entfernen. Um ein versehentliches Löschen zu verhindern, erscheint zunächst ein Bestätigungsfenster. Bestätigt der Nutzer den Vorgang, sendet das Frontend eine Anfrage mit der ID des ausgewählten Kontos an DELETE `/api/users/{userId}`. Sowohl beim Bearbeiten als auch beim Löschen übermittelt das Frontend das gespeicherte Zugriffstoken als Bearer-Token im Authorization-Header. Nach erfolgreichem Löschen entfernt das Frontend das Token aus dem localStorage und leert den UserContext. Der Nutzer wird daraufhin zur Loginseite weitergeleitet.
Unterhalb der Accountdaten werden die persönlichen Statistiken angezeigt. Dafür übergibt die Profilseite die Benutzer-ID aus dem UserContext an dieselbe Statistikkomponente, die auch in der Benutzerübersicht verwendet wird. Diese lädt die Daten über `/api/stats/{userId}`. Angezeigt werden unter anderem das Beitrittsdatum, die Anzahl der verfassten Threads und Kommentare oder die Anzahl der erhaltenen Votes auf eigene Threads. 

---

### Fazit

Mit dem Forum wurde ein Ort für den Austausch in thematischen Gruppen geschaffen. Nutzer können einer Gruppe beitreten, eigene Diskussionen eröffnen und auf Beiträge anderer Mitglieder antworten. Über die Suche lassen sich bestehende Diskussionen und andere Nutzer finden. Die Profilstatistiken zeigen unter anderem, in welchen Gruppen ein Mitglied aktiv ist und wie sich seine Beteiligung am Forum im Laufe der Zeit entwickelt hat.

Mit Docker Compose lassen sich Frontend, Backend und Datenbank sowohl lokal als auch auf dem Server gemeinsam starten. Bei Änderungen am Projekt führt GitHub Actions die Backend-Tests aus und prüft, ob sich das Frontend bauen lässt. Nach einem Merge in `main` veröffentlicht der Workflow die Docker-Images, sobald beide Prüfungen erfolgreich abgeschlossen sind. Arcane lädt die neuen Images und aktualisiert die Container auf dem Server. So stehen neue Funktionen nach dem Merge zeitnah im Forum zur Verfügung.

Wie KI bei der Gestaltung der Oberfläche, der Entwicklung einzelner Funktionen und der Fehlersuche eingesetzt wurde, ist im [KI Engineering Journal](documentation/AI-Engineering-Journal.md) dokumentiert.

#### Autoren
 
- [Henk Zimmermann](https://github.com/HenkZimmermann)
- [Tim Holtkötter](https://github.com/TymHolt)

