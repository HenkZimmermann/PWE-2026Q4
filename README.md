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
TODO Einleitung

### Projektstruktur
> Wichtige PRs:
> [#1](https://github.com/HenkZimmermann/PWE-2026Q4/pull/1)
> [#3](https://github.com/HenkZimmermann/PWE-2026Q4/pull/3)
> [#4](https://github.com/HenkZimmermann/PWE-2026Q4/pull/4)
> [#6](https://github.com/HenkZimmermann/PWE-2026Q4/pull/6)
> [#7](https://github.com/HenkZimmermann/PWE-2026Q4/pull/7)
> [#11](https://github.com/HenkZimmermann/PWE-2026Q4/pull/11)

Das Projekt ist als Web-App unterteilt in zwei Hauptbereiche: Das Frontend und das Backend. Diese beiden
Komponenten interagieren mithilfe einer REST-API.

#### Frontend
Das Frontend nutzt React und wird mit Vite gebaut. Der Quellcode für das Frontend ist in ```frontend/src/``` zu finden.
In ```frontend/public/``` finden sich öffentlich zugängliche Ressourcen der App, wie beispielsweise die Bilddatei für das Icon.

Der Quellcode unterteilt sich in folgende Hauptbereiche:
| Verzeichnis | Inhalt |
| --- | --- |
| [`frontend/src/sections/`](frontend/src/sections/) | Ansichten des Forums aus der Sidebar / Module |
| [`frontend/src/page/`](frontend/src/page/) | Wiederverwendbare Komponenten, z.B.: Thread Ansichten |
| [`frontend/src/api/`](frontend/src/api/) | Funktionen für REST-Anfragen an das Backend |

#### Backend
Das Backend stellt die API mit FastAPI bereit und führt die SQL-Abfragen gegen PostgreSQL aus.
Der Quellcode unterteilt sich in folgende Hauptbereiche:
| Verzeichnis | Inhalt |
| --- | --- |
| [`backend/src/sections/`](backend/src/sections/) | API-Routen, Logik und SQL-Abfragen, gegliedert nach Funktion analog zum Frontend |
| [`backend/src/database_operations/`](backend/src/database_operations/) | Skripte zum Anlegen, Befüllen und Löschen des Datenbankschemas |
| [`backend/tests/`](backend/tests/) | Automatisierte Backend-Tests |
| [`docker/`](docker/) | Compose-Konfigurationen sowie Start- und Testskripte |

## Autoren
- [Henk Zimmermann](https://github.com/HenkZimmermann)
- [Tim Holtkötter](https://github.com/TymHolt)
