# Testabdeckung - MII Kerndatensatz Complete v2027.0.0-rc.1

## Testabdeckung

Die MII-Testdaten bestehen aus zwei Schichten mit unterschiedlichen Zielen (siehe [mii-testdata](https://github.com/medizininformatik-initiative/mii-testdata)): **klinisch plausible Patienten-Bundles**, die das Zusammenspiel der Module testen, und **technische Modul-Instanzen**, deren Zweck die messbare Abdeckung der Profile ist. Die Vollständigkeitsmetrik der technischen Schicht ist die **Must-Support-Coverage**: der Anteil der MS-Elemente eines Moduls, die von mindestens einer Testdaten-Instanz befüllt werden.

### MS-Coverage gegen die Profile dieser BOM

Gemessen werden die Testdaten-Instanzen gegen die **in dieser BOM gepinnten Profilversionen**. Mit dem Umzug der Testdaten auf die 2027er Ballot-Linie sind die früheren Hauptursachen niedriger Zahlen entfallen: Die Canonical-Umbenennungen sind nachgezogen, und alle Module — auch die neuen (Kardiologie, Lungenfunktion, Soziodemographie, Symptome) — haben eigene Instanzen.

Was in den verbleibenden Lücken steckt, ist auf der [Testabdeckung-Seite der Testdaten](https://medizininformatik-initiative.github.io/mii-testdata/testabdeckung.html) nach vier Kategorien aufgeschlüsselt: Upstream-Widersprüche (Profile, bei denen ein MS-Element strukturell unerfüllbar ist), fachlich bewusst ausgelassene Elemente, nicht verifizierbare Terminologie und Messgrenzen der Heuristik.

**Zum Vergleich mit der Zahl im Testdaten-Repo:** Dort steht eine höhere Gesamt-Coverage, weil sie nur Profile zählt, für die überhaupt Instanzen existieren. Diese Tabelle rechnet strenger — **alle** Profile der BOM gehen in den Nenner ein, auch solche ohne jede Instanz (Spalte „mit Instanz"). Beide Zahlen sind korrekt, sie beantworten verschiedene Fragen: **Wie gut sind die vorhandenen Testdaten?** gegen **Wie viel des KDS ist überhaupt abgedeckt?**

Nicht in den Nenner gehen **unerreichbare Must-Support-Slices**: Schränkt ein Profil eine `[x]`-Choice auf einen Typ ein, bleiben die geerbten Slices der anderen Typen samt MS-Flag im Snapshot stehen, obwohl keine konforme Instanz sie befüllen kann (betrifft vor allem die Mikrobiologie). Details in den [Ballot-Findings](https://github.com/medizininformatik-initiative/mii-testdata/blob/main/docs/ballot-findings-2027.md).

Abstrakte Profile werden nicht gezählt, weil Instanzen sie nicht direkt claimen können — deshalb steht **Symptome** mit 0 Profilen in der Tabelle: das Modul publiziert ausschließlich abstrakte Profile (`MII_PR_Symptom_Observation`, `MII_PR_Symptom_Condition`), die zur Ableitung gedacht sind.

Die absoluten MS-Zahlen je Modul gehören zur Interpretation dazu: Die Module setzen Must-Support sehr unterschiedlich großzügig, eine Prozentzahl allein vergleicht deshalb keine Module miteinander.

| | | | | | | |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| base | 2027.0.0 | 10 | 10 | 582 | 428 | 73.5 % |
| bildgebung | 2027.0.0 | 12 | 12 | 389 | 355 | 91.3 % |
| biobank | 2027.0.0-ballot | 11 | 11 | 313 | 288 | 92.0 % |
| consent | 2027.0.0-ballot | 3 | 3 | 78 | 62 | 79.5 % |
| dokument | 2027.0.1 | 1 | 1 | 70 | 58 | 82.9 % |
| icu | 2027.0.0-ballot.3 | 93 | 93 | 3005 | 2348 | 78.1 % |
| kardiologie | 2027.0.0 | 19 | 13 | 465 | 325 | 69.9 % |
| laborbefund | 2027.0.1 | 3 | 3 | 154 | 122 | 79.2 % |
| lungenfunktion | 2027.0.0 | 47 | 0 | 1616 | 0 | 0.0 % |
| medikation | 2027.0.0 | 5 | 5 | 449 | 433 | 96.4 % |
| meta | 2027.0.0 | 1 | 0 | 0 | 0 | – |
| mikrobiologie | 2027.0.0 | 21 | 21 | 1303 | 1004 | 77.1 % |
| molgen | 2027.0.2 | 16 | 16 | 248 | 184 | 74.2 % |
| mtb | 2027.0.0-ballot.1 | 50 | 50 | 1522 | 1187 | 78.0 % |
| onkologie | 2027.0.0 | 76 | 76 | 2068 | 1855 | 89.7 % |
| patho | 2027.0.0 | 15 | 14 | 492 | 407 | 82.7 % |
| pros | 2027.0.0 | 23 | 21 | 422 | 329 | 78.0 % |
| seltene | 2027.0.0-ballot | 23 | 23 | 618 | 563 | 91.1 % |
| soziodemographie | 2027.0.0 | 14 | 13 | 171 | 142 | 83.0 % |
| studie | 2027.0.0 | 7 | 7 | 78 | 73 | 93.6 % |
| symptom | 2027.0.0 | 2 | 0 | 21 | 0 | 0.0 % |
| **Gesamt** |   | **452** | **392** | **14064** | **10163** | **72.3 %** |

#### Details je Profil

Stand: 2026-12-29 · Testdaten: [mii-testdata v2027.0.0-ballot.rc2](https://github.com/medizininformatik-initiative/mii-testdata/releases/tag/v2027.0.0-ballot.rc2) (1338 Instanzen) · gemessen gegen die BOM-Pins · generiert mit `scripts/testdata-coverage.py` 

Die Detail-Auswertung (unbedeckte Element-IDs je Profil) liefert [`scripts/ms-coverage.py`](https://github.com/medizininformatik-initiative/mii-testdata/blob/main/scripts/ms-coverage.py) im mii-testdata-Repo; die Schichten-Definition steht in [PR #45](https://github.com/medizininformatik-initiative/mii-testdata/pull/45).

