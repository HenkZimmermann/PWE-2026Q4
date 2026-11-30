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

### Suche
> Wichtige PRs:
> [#14](https://github.com/HenkZimmermann/PWE-2026Q4/pull/14)
> [#30](https://github.com/HenkZimmermann/PWE-2026Q4/pull/30)
> [#35](https://github.com/HenkZimmermann/PWE-2026Q4/pull/35)

Die Section uche ist über die Seitenleiste und unter ```/search``` erreichbar. Sie bietet verschiedene Filter an: Ein Dropwdown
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

### Gruppen
> Wichtige PRs:
> [#32](https://github.com/HenkZimmermann/PWE-2026Q4/pull/32)
> [#37](https://github.com/HenkZimmermann/PWE-2026Q4/pull/37)

Über die Section Gruppen in der Sidebar gelangen die Nutzer unter ```/groups``` zur Gruppenübersicht des Forums. Für jede Gruppe wird angezeigt, wie viele Mitglieder sie hat und wie viele Beiträge dort bereits erstellt wurden. Über den *(+)*-Button öffnet sich ein Dialog zum Anlegen einer neuen Gruppe. Der Nutzer gibt dafür einen Gruppennamen und eine Kategorie an. Zusätzlich kann er eine Beschreibung hinterlegen, die anderen Mitgliedern erklärt, für welche Themen die Gruppe gedacht ist.
Ein Klick auf eine Gruppe öffnet die zugehörige Detailansicht. Dort werden die Kategorie, die Beschreibung und die Beiträge der ausgewählten Gruppe angezeigt. So kann sich der Nutzer vor dem Beitritt einen Eindruck davon verschaffen, welche Themen dort bereits diskutiert werden. Über einen Button kann er der Gruppe beitreten oder sie später wieder verlassen. Möchte er eine eigene Diskussion beginnen, kann er direkt aus dieser Ansicht einen Thread für diese Gruppe erstellen.
Für Administratoren steht in der Detailansicht zusätzlich ein Button zum Löschen der Gruppe zur Verfügung. Beim Löschen werden die Mitgliedschaften in dieser Gruppe sowie alle dort veröffentlichten Threads entfernt. Das umfasst auch die Kommentare zu diesen Threads und die Bewertungen der betroffenen Beiträge und Kommentare.

![Screenshot Gruppe](/documentation/screenshot_gruppen.png?raw=true "Screenshot Gruppe")

## Autoren
- [Henk Zimmermann](https://github.com/HenkZimmermann)
- [Tim Holtkötter](https://github.com/TymHolt)
