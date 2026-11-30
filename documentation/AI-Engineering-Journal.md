# KI Engineering Journal

Hier werden Beiträge und Einsätze von künstlicher Intelligenz in diesem Projekt dokumentiert. Das Projekt hat das Ziel,
weitestgehend von *Menschen* entwickelt zu werden und **KI** nur in unterstützender Rolle zu verwenden, beispielsweise
zur schnellen Recherche und Analyse von Fehlern. 

## KI Einsätze

#### Modelle / Dienste
- [ChatGPT](https://chatgpt.com/)
- [Grok](https://grok.com/)

### Design und Styling

- "Gib mir ein Farbschema für ein moderne Website für CSS"
- "Wie kann ich diesen CSS Code besser gestalten [...]"
- "Wie kriege ich eine feste breite zwischen diesen beiden Elementen: [...]"
- "Wie mache ich eine Tabelle in Markdown"
- "Wieso ist der Text im Button nicht richtig zentriert [...]"
- "Wie kann ich den angehängten css code verbessern und einfacher machen"
- "Mach Vorschläge wie die Styles bis jetzt einheitlicher und generell besser für UX werden"
- "Designe für das Projekt ein Logo/Icon"
- "Erstelle mir basieren auf dem Dashboard Design, ein Login Design mit CSS"
- "Ich habe in der Sidebar diese Elemente [...] zum Anzeigen der Userinfos hinzugefügt. Kannst du mir die CSS dafür erweitern?"
- "Erstelle mir für meine User Statistiken noch ein passendes CSS zum designen."
- "Anbei ist meine .JSX Datei für das bearbeiten zum Anzeigen des Userprofils inkl. Bearbeitungs Dialog. Scheribe dafür eine CSS Datei."
- "Wie bekomme ich Benutzername, E-Mail, Rolle und User-ID gleichmäßig nebeneinander in eine Card, sodass unter jeder Beschriftung der jeweilige Wert steht? Die Überschrift ‚Mein Profil‘ soll mittig über der Card stehen."
- "Guck dir mal diese css dateien an, wir haben hier Elemente die nicht zum style der restlichen website passen, verbesser das mal [...]"
- "Kannst du mir für die Benutzerübersicht eine CSS Datei erstellen, hier die .JSX. Orientiere dich am Design des Dashboards".
- "Bitte ändere die Farbe der Buttons der User Card und passe das Design mehr an das des Dashboards an"
- "Kannst du die Rolle der User in der Card noch von Hintegrund abheben?" 

### Debugging von schweren Fehlern

- "Ich versuche [...] zu installieren und kriege diesen Fehler: [...]"
- "React wirft diesen Fehler [...]"
- "Meine React App findet die neu hinzugefügten JS packages nicht"

### Entwicklung (Dashboard)

- "Wie kann ich das aktuelle Datum in jsx verarbeiten"
- "JSX formular bauen, mach mir dazu eine Übersicht"
- "Wieso klappt diese SQL Abfrage nicht? [...] Kriege Fehler [...]"
- "Guck mal hier über die async logik, wie mache ich das hier mit den Signals? [...]"
- "Wie kann ich Elemente aus dem Backend live nachladen? Ohne die Seite vollständig neu aufzubauen"
- "Hat React einen Standard um Client sided Health checks durchzuführen?"
- "Gib mir eine grobe SQL Abfrage um Thread Titel via String zu durchsuchen"
- "Wie kann ich mit react markdown render ohne viel Aufwand"
- "Schreib dieses seed script neu mit mehr daten und markdown Inhalten [...]"
- "Gib mir Ideen für Vote Buttons wie bei Reddit. Gibts dafür ASCII Zeichen? Oder bessere Alternativen"
- "Gib mir für diese Routen passende SQL statements [...]"
- "Nimm diese SQL statements der thread votes [...] und pass die an für Kommentare"
- "Löschroute wirft immer Fehler, findest du was [...] [...]"
- "Wieso löscht das hier den thread nicht [...]"
- "Wie baue ich die Comment lösch route auf, damit wir den quasi nur als gelöscht markieren, scripts: [...]"
- "Generier für das neue Voting system Testfälle für Unittests mit nonkeypatch und FastAPI Tesclient"

### Entwicklung (Suche)

- "Gib mir eine grobe SQL Abfrage um Thread Titel via String zu durchsuchen"
- "Wie könnte ich so simpel wie möglich Suchergebnisse in Text finden und markieren"
- "Skizzier mir den besten und schnellsten Weg, um in React Markdown Formatierung aus Text zu entfernen"
- "So baue ich grade die Thread cards auf, was wäre hier der beste Weg um einen Autor link einzubetten ohne die card zu zerschießen [...]"
- "So sehen Schem und abfragen für Thread suche aus, übertrag das mal auf User [...]"
- "Wie kann ich in dieser JSX Datei am besten verschiedene Suchtypen unterscheiden (zb threads ODER User) [...]"

### Entwicklung (Login / Registrierung)

- "Ich klicke auf Login, doch die onSubmit Methode wird nicht ausgeführt. Die API bekommt wohl auch keine Anfrage. Woran kann das liegen?"
- "Die App bleibt nach dem Login bei "Anmeldung wird geprüft" hängen. Warum wird das Backend nicht angefragt?"
- "Wie kann ich mir den JWT Token am besten lokal zwischenspeichern?"
- "Das Login liefert Status 200 Ok, im Localstorage wird das Token mit dem Wert undefined angelegt. Users/me antwortet danach mit unauthorized, weil das Token weg ist. Wo geht das Token verloren?"
- "Die SQL Abfrage findet den Benutzer, aber bei user["password_hash"] meldet Python TypeError: tuple indices must be integers or slices, not str. Wie lese ich die Spalte richtig aus?"
- "Was bedeutet Context in React, und wie kann ich Benutzername, Rolle und ID in mehreren Komponenten verwenden"
- "Wie lege ich Testbenutzer mit gehashten Passwörtern direkt in meiner SQL-Seed-Datei an?"
- "Wie ergänze ich auf der Login Sectione einen Link zur Registrierung"
- "Kannst du mir basierend auf dem login.css und dem register.jsx ein register.css erstellen?"

### Entwicklung (User Profil)

- "Beim Löschen kommt im Backend DELETE /users/%5Bobject%20Object%5D statt /users/1 an. An welcher Stelle übergebe ich ein Objekt statt der ID?"
- "Beim Bearbeiten erreicht PUT /users/1 das Backend, aber FastAPI antwortet mit 422. Der Dialog übergibt onSave({ username, email }), während meine Funktion handleSave(username, email) erwartet. Warum kommt username als Objekt an und email fehlt im JSON?" 
- "Mein Dialog ruft onDelete() auf, und in der Profilseite steht handleDelete({id}). Warum bekomme ich TypeError: (destructured parameter) is undefined, obwohl die User-ID im Profil angezeigt wird?"

### Entwicklung (User Statistiken)

- "Ich möchte verschiedene Statistiken der Benutzer des Forums auswerten und anzeigen lassen, wie das Beitrittsdatum, die Anzahl an Threads oder Kommentaren. Was für interessante Statistiken kann man aus meinem Datenbankschema noch hervorheben?"
- "Kannst du mir eine SQL Abfrage erstellen die mir die interessanten Statistiken der Benutzer anhand der user_id zurückliefert?"
- "Mein Backend stellt die Daten per API bereit. Das Frontend kann die Route schon korrekt abfragen. Kannst du mir eine JSX Komponente bauen, die die Statistiken übersichtlich anzeigt, sodass ich sie in meiner Profile Page integrieren kann?"
- "Kannst du die Anzahl an Threads und Kommentaren pro woche noch als Balkendiagramm darstellen?"
- "Füg mir unter den Statistiken noch ein Link zu dem letzen Thread des Users ein."

### Entwicklung (User Übersicht)

- "Wie regestreiere ich subrouten für jeden Benutzer, um auf dessen Statistik Ansicht zu gelangen?"
- "Nachdem ich den Pfad auf /stats/1 korrigiert habe, bekomme ich 405 Method Not Allowed. Mein Frontend verwendet fetch(url) und im Backend funktioniert POST /stats/1. Welche Methode sendet fetch hier?"
- "Beim Löschen und beim Folgen rufe ich danach await onReload() auf. Nach dem Löschen verschwindet die UserCard sofort, aber beim Folgen oder Entfolgen ändert sich das Symbol nicht. Warum verhält sich die Karte trotz desselben Callbacks unterschiedlich?"
- "Wieso führt die onDelete Funktion keinen API Call aus?"


### Entwicklung (Tests)

- "Welche Möglichkeiten für Tests würden in unser Projekt passen?"
- "Gib mir ein paar Idee für erste Tests"
- "Übersetz dieses bash script [...] in ein .bat Script"
- "Gib mir Unit Tests für unsere jwtProvider implementierung"
- "Halte dich an das Schema der folgenden Tests, und generier Testfälle für das bearbeiten von threads und kommentaren [...]"
- "Mach das gleiche auch für das Löschen"

### Entwicklung (Gruppen)

- "Entwickel eine SQL Abfrage um die existierenden gruppen aus diesem Schema abzufragen [...]"
- "Übertrag die styles der user Cards als neue Gruppen Card [...]"
- "Für dieses Schema eine Abfrage, ob ein User Teil einer Gruppe ist und eins fürs Beitreten zur Gruppe [...]"
- "Hier einmal Styles für den Button ausgeben [...]"
- "Mach den SQL code so, dass der beitritt nur passiert wenn es ihn noch nicht gibt [...]"
- "Das Gleiche jetzt auchz nochmal analog für den Austritt"
- "Ich hab den Aufbau der Detail Seite überarbeitet, prüf das mal und mach schönes CSS dafür: [...]"
- "Was bräuchte ich alles, damit wir jetzt noch gruppen erstellen können? Ohne zu viel neu zu bauen"
- "Kannst du das in ein Statement zusammenfassen, dass die Gruppe erstellt und der user beitritt?"
- "Wir haben die User cards überarbeitet, kannst du eine eigene css style aus der vorherigen card für Gruppen machen? Vorher: [...]"
- "pass diese SQL Statements an, dass im aktuellen Schem die Gruppen und Inhalte richtig gelöscht werden [...]"
- "Ich brauche hier einen weiteren Button für das Löschen, style den richtig rein [...]"
- "Kriegen wir die Buttons in eine Reihe?"

### Entwicklung (Docker)

- "Ich habe noch nicht so oft mit Docker gearbeitet. Kannst du mir ein bisschen bei der Erstellung der Compose Dateien helfen? Hier mein aktueller Stand, die DB läuft schon. Wie mach ist das mit dem Backend jetz?"
- "Kannst du mir eine standart compose.yaml für React Frontend erstellen, damit ich das als Grundlage für mein Projekt nehmen kann?"
- "Ich habe für Frontend und Backend getrennte Composes. Wie fasse ich das alles in einer Compose gemeinsamen zusammen?"
- "Wie schreibe ich eine start.bat, die die Container startet, auf die Datenbank wartet, das Schema anlegt die Beispieldaten lädt und anschließend die Logs anzeigt?"
- "Nginx antwortet im Container auf Port 80, aber über die Server-IP auf Port 5173 bekomme ich einen Verbindungsfehler. Docker zeigt 5173->5173/tcp an. Wie muss ich das Portmapping ändern?"

### Entwicklung CI/CD Pipeline

- "Wie richte ich GitHub Actions für mein Forum ein? Wenn ich einen PR auf main erstelle, soll das React-Frontend gebaut werden und pytest meine Backend-Tests ausführen"
- "Die CI läuft. Wie erweitere ich die Pipeline, damit er nach einem erfolgreichen Merge je ein Docker-Image für Frontend und Backend veröffentlicht, damit meine VM das automatisch ziehen kann?"
- "GitHub überspringt den Job zum Veröffentlichen der Images. Woran erkenne ich, wann das ausgeführt wird"
- "Wie binde ich die Images in Arcane ein? Gib mir bitte eine kleine Schritt für Schritt Anleitung und erkölre es relativ ausführlich. Ich habe davon noch nicht viel Ahnung."
- "Arcane zeigt beim Frontend noch ein lokales Image an. Wie prüfe ich, ob das Projekt das main-Image aus der Registry verwendet? Ich kann das doch manuell mit Redeploy forcen oder?"
- "Wie passe ich meine compose.prod.yaml an, damit Arcane die fertigen Frontend- und Backend-Images aus der GitHub Container Registry lädt und die Datenbank ihr bestehendes Volume weiterverwendet?"

## Details

Hier werden ein paar Beispiele vom KI-Einsatz näher erklärt.

#### 1. Design und Styling

> Um schneller bessere ```.css``` Styles zu schreiben und komplexere Styles anzupassen wurde im beschränkten Rahmen **KI**
> eingesetzt. Beispiele für verwendete Prompts stehen im Abschnitt [Design und Styling](#design-und-styling). Fokus lag hierbei auf
> der Entwicklung einheitlicher und aufeinander abgestimmter Designs, ohne, dass lange Recherchen und langes
> *"rumprobieren"* nötig war, besonders bei größeren und voneinander anbhängigen Styles. **KI** wurde hier primär als
> Analyse- und Recherche-Tool benutzt.

#### 2. Debugging von schweren Fehlern / Inkompatibilitäten

> Das Projekt hat viele verschiedene Abhängigkeiten und eine Vielzahl and Dateien und Modulen. Zusätzlich besteht der
> Anspruch, dass die Entwicklung und Ausführung auf ```Linux``` sowie ```Windows``` funktioniert. Hierbei gibt es ein
> hohes Potential für Fehler, besonders durch verschiedene Konfigurationen, Versionen von Abhängigkeiten aber auch
> anderen komplexeren Zusammenhängen. Damit die Zeit effizient für die Entwicklung aufgebracht werden kann, wurde **KI**
> zur schnellen Untersuchung und, wenn möglich, zum Beheben dieser Fehler eingesetzt. Beispiele für verwendete Prompts stehen im Abschnitt
> [Debugging von schweren Fehlern](#debugging-von-schweren-fehlern).

#### 3. Übernahme von Routineaufgaben

>Im Projekt gab es einige Aufgaben, bei denen der Aufbau bereits feststand und sich viele Arbeitsschritte wiederholten. Ein Beispiel dafür war das Erstellen der seed.sql, mit der die Datenbank für die lokale Entwicklung mit Beispieldaten befüllt wird. Auf Grundlage des Datenbankschemas hat die KI beispielsweise passende INSERT-Anweisungen für Benutzer, Gruppen, Threads etc. erstellt. Dabei mussten die Einträge zueinander passen, damit beispielsweise jeder Kommentar auf einen vorhandenen Thread und jeden Beitrag ein gültiger Autor verweist. So ließ sich der Aufwand für das manuelle Anlegen der Testdaten reduzieren und mehr Zeit für die Entwicklung und das Testen des Forums nutzen.

#### 4. Einarbeitung in Docker und CI/CD

>Docker und CI/CD waren Themen, in die während des Projekts eine Einarbeitung erforderlich war. Die KI diente dabei als Unterstützung, um die einzelnen Schritte direkt am Forum nachzuvollziehen. Beim Erstellen der Compose-Dateien ließ sich beispielsweise anhand der eigenen Konfiguration verstehen, wie das Backend die Datenbank erreicht und wie die Portfreigabe das Frontend im Browser zugänglich macht. Auch der Aufbau der Pipeline erfolgte schrittweise. Zunächst wurden der Frontend-Build und die Backend-Tests in GitHub Actions eingebunden. Anschließend kamen die Veröffentlichung der Docker-Images und die Bereitstellung über Arcane hinzu. Gezielte Rückfragen zur Konfiguration und zu auftretenden Fehlern verkürzten die Einarbeitung. Gleichzeitig wurde durch die praktische Umsetzung nachvollziehbar, welchen Weg eine Änderung vom Pull Request bis zur laufenden Anwendung auf dem Server nimmt.
Beispiele für verwendete Prompts stehen im Abschnitt
> [Entwicklung CI/CD Pipeline](#Entwicklung-CI/CD-Piperline).

## Reflexion

> Bei früheren Projekten mit React hatten wir die Entwicklung zu großen Teilen der KI überlassen. Der persönliche Lernerfolg blieb dabei leider weitestgehend aus. Beim Forum haben wir uns daher entschieden Frontend und Backend größtenteils eigenständig zu  entwickelt. Dabei haben wir am meisten gelernt. Am Beispiel der Anmeldung konnten wir nachvollziehen, wie eine Anfrage von React über FastAPI bis zur Abfrage des Benutzerkontos in PostgreSQL verarbeitet wird.
Zeit gespart hat uns die KI vor allem beim Erstellen der Beispieldaten für die seed.sql. Auch umfangreiche SQL-Abfragen haben wir gemeinsam mit der KI entwickelt. Für die Benutzerstatistiken haben wir festgelegt, welche Kennzahlen im Profil erscheinen sollen. Die KI hat uns dabei unterstützt, diese aus mehreren Tabellen in einer Abfrage zusammenzuführen. Beim Debugging halfen die Vorschläge meistens, die Fehlerursache stark einzugrenzen.
Bei der Einarbeitung in Docker und die CI/CD-Pipeline hat uns die KI viel Rechercheaufwand abgenommen. Wir konnten Fragen direkt zu unseren Compose-Dateien und zum Actions Workflow stellen und Änderungen am eigenen Projekt ausprobieren. Gerade dadurch war der Lernerfolg hoch. Wir haben selbst nachvollzogen, wie die Container miteinander kommunizieren und wie eine Codeänderung die automatisierten Prüfungen durchläuft und schließlich als neue Version auf dem Server ankommt.
Rückblickend lässt sich festhalten, dass der Einsatz von KI im Projekt für unseren persönlichen Lernerfolg sehr gut gewählt war. Durch die eigenständige Entwicklung der Kernfunktionen haben wir das Zusammenspiel von Frontend, Backend und Datenbank verstanden. Auf dieser Grundlage können wir KI in zukünftigen Projekten stärker einsetzen, weil wir ihre Vorschläge besser einordnen und anpassen können.