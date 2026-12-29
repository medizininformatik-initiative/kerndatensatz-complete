Diese Seite beschreibt den **aktuellen Stand der 2027er Linie** dieser BOM: welche Modulversionen gepinnt sind, wie die Module voneinander abhängen und welche externen Pakete dazugehören. Den stabilen Vorgängerstand zeigt [Version 2026](version-2026.html); was sich zwischen beiden ändert, steht unter [Versionierung](versionierung.html) und [Migration von v2026](migration.html).

> **Release-Kandidat 2027.0.0-rc.1 (2026-12-29)**
>
> **16 der 21 Module** sind auf ihre finale 2027er Version gepinnt: Base, Meta, Medikation, Mikrobiologie, Pathologie, Studie, Bildgebung, Onkologie, PROs, Kardiologie, Lungenfunktion, Symptome und Soziodemographie auf `2027.0.0`, Laborbefund und Dokument auf `2027.0.1`, Molekulargenetik auf `2027.0.2`. Gepinnt ist jeweils die höchste finale Version.
>
> **Fünf Module** haben noch keine finale 2027er Version und bleiben auf der Ballot-Linie: Biobank, Consent, ICU, MTB und Seltene Erkrankungen. Sie deklarieren Base und Meta (teils auch Medikation, Laborbefund, Molekulargenetik, Pathologie, Studie) noch als `2027.0.0-ballot`; an diesen Kanten ist die BOM **nicht kohärent**, bis die Module nachziehen — im [Abhängigkeitsgraphen](#abhängigkeitsgraph) rot gestrichelt.
>
> **ICU `2027.0.0`** ist eine Fehlpublikation (256 statt 267 Ressourcen, fünf Score-Profile fehlen) und wird ausdrücklich nicht aufgelöst; gepinnt bleibt `2027.0.0-ballot.3`.


## Gesamtübersicht

Alle Module dieser BOM auf einen Blick — die gepinnte Version, das Package auf Simplifier und der aktuelle IG-Build. Details (GitHub-Repos, QA-Fehlerzahlen, Releases) stehen in den [Modultabellen](#module) weiter unten.

| Modul | Package | Version | IG (aktueller Build) |
|-------|---------|----------------|----------------------|
| Base | [`…kerndatensatz.base`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.base) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-basis/) |
| Meta | [`…kerndatensatz.meta`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.meta) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-meta/) |
| Medikation | [`…kerndatensatz.medikation`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.medikation) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-medikation/) |
| Laborbefund | [`…kerndatensatz.laborbefund`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.laborbefund) | 2027.0.1 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-labor/) |
| Biobank | [`…kerndatensatz.biobank`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.biobank) | 2027.0.0-ballot | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-biobank/branches/release/v2027.0.0-ballot/) |
| ICU | [`…kerndatensatz.icu`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.icu) | 2027.0.0-ballot.3 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-intensivmedizin/) |
| Mikrobiologie | [`…kerndatensatz.mikrobiologie`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.mikrobiologie) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-mikrobiologie/) |
| Molekulargenetik | [`…kerndatensatz.molgen`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.molgen) | 2027.0.2 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-GenetischeTests/) |
| Pathologie | [`…kerndatensatz.patho`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.patho) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-PathologieBefund/branches/dev/v2027/) |
| Studie | [`…kerndatensatz.studie`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.studie) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-studie/) |
| Bildgebung | [`…kerndatensatz.bildgebung`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.bildgebung) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-bildgebung/) |
| Dokument | [`…kerndatensatz.dokument`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.dokument) | 2027.0.1 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-dokument/) |
| Onkologie | [`…kerndatensatz.onkologie`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.onkologie) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-onkologie/) |
| Seltene Erkrankungen | [`…kerndatensatz.seltene`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.seltene) | 2027.0.0-ballot | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-seltene-erkrankungen/) |
| Molekulares Tumorboard | [`…kerndatensatz.mtb`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.mtb) | 2027.0.0-ballot.1 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-molekulares-tumorboard/) |
| PROs | [`…kerndatensatz.pros`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.pros) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-proms/) |
| Consent | [`…kerndatensatz.consent`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.consent) | 2027.0.0-ballot | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-consent/) |
| Kardiologie | [`…kerndatensatz.kardiologie`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.kardiologie) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-kardiologie/branches/release/v2027.0.0-ballot/) |
| Lungenfunktion | [`…kerndatensatz.lungenfunktion`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.lungenfunktion) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-lungenfunktion/) |
| Symptome | [`…kerndatensatz.symptom`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.symptom) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatzmodul-symptome/) |
| Soziodemographie | [`…kerndatensatz.soziodemographie`](https://simplifier.net/packages/de.medizininformatikinitiative.kerndatensatz.soziodemographie) | 2027.0.0 | [IG](https://medizininformatik-initiative.github.io/kerndatensatz-soziodemographie/) |

## Abhängigkeitsgraph

<img src="dep-graph-2027.png" alt="MII KDS 2027.0.0-rc.1 Abhängigkeitsgraph" width="100%"/>

<small>Automatisch generiert aus <code>dep-graph-2027.dot</code> via Graphviz. Knoten: grün = finale Version, gelb = Ballot/RC/Alpha, grau = in Entwicklung. Kanten: rot gestrichelt = das Modul deklariert eine andere Version des Ziels, als diese BOM pinnt (beschriftet mit der deklarierten Version).</small>

## Module

> Die Einteilung in Basis- und Erweiterungsmodule folgt der bisherigen Konvention des Kerndatensatzes. Diese Kategorisierung spiegelt jedoch nicht den aktuellen Reifegrad, die Verbreitung oder den Innovationscharakter der einzelnen Module wider. Wir arbeiten derzeit an einer differenzierteren Klassifikation, die den dynamischen Entwicklungen im MII-Ökosystem besser gerecht wird.

### Basismodule

| Modul | Package | Version | GitHub | IG (aktueller Build) | Release |
|-------|---------|---------|--------|----------------------|---------|
| Base (Person, Fall, Diagnose, Prozedur, Consent) | `de.medizininformatikinitiative.kerndatensatz.base` | 2027.0.0 | [kerndatensatz-basis](https://github.com/medizininformatik-initiative/kerndatensatz-basis) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatz-basis/) · 3 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatz-basis/releases/tag/v2027.0.0-rc.1) (2026-12-15) |
| Meta | `de.medizininformatikinitiative.kerndatensatz.meta` | 2027.0.0 | [kerndatensatz-meta](https://github.com/medizininformatik-initiative/kerndatensatz-meta) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatz-meta/) · 0 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatz-meta/releases/tag/v2027.0.0-rc.1) (2026-12-14) |
| Medikation | `de.medizininformatikinitiative.kerndatensatz.medikation` | 2027.0.0 | [kerndatensatzmodul-medikation](https://github.com/medizininformatik-initiative/kerndatensatzmodul-medikation) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-medikation/) · kein QA-Report zur gepinnten Version | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-medikation/releases/tag/v2027.0.0-rc.1) (2026-12-16) |
| Laborbefund | `de.medizininformatikinitiative.kerndatensatz.laborbefund` | 2027.0.1 | [kerndatensatzmodul-labor](https://github.com/medizininformatik-initiative/kerndatensatzmodul-labor) | [2027.0.1](https://medizininformatik-initiative.github.io/kerndatensatzmodul-labor/) · 0 Fehler | [v2027.0.1](https://github.com/medizininformatik-initiative/kerndatensatzmodul-labor/releases/tag/v2027.0.1) (2026-12-18) |

### Erweiterungsmodule

| Modul | Package | Version | GitHub | IG (aktueller Build) | Release |
|-------|---------|---------|--------|----------------------|---------|
| Biobank | `de.medizininformatikinitiative.kerndatensatz.biobank` | 2027.0.0-ballot | [kerndatensatzmodul-biobank](https://github.com/medizininformatik-initiative/kerndatensatzmodul-biobank) | [2027.0.0-ballot](https://medizininformatik-initiative.github.io/kerndatensatzmodul-biobank/branches/release/v2027.0.0-ballot/) · 66 Fehler | [v2027.0.0-ballot](https://github.com/medizininformatik-initiative/kerndatensatzmodul-biobank/releases/tag/v2027.0.0-ballot) (2026-09-16) |
| ICU | `de.medizininformatikinitiative.kerndatensatz.icu` | 2027.0.0-ballot.3 | [kerndatensatzmodul-intensivmedizin](https://github.com/medizininformatik-initiative/kerndatensatzmodul-intensivmedizin) | [2027.0.0-ballot.3](https://medizininformatik-initiative.github.io/kerndatensatzmodul-intensivmedizin/) · 698 Fehler | [v2026.0.2](https://github.com/medizininformatik-initiative/kerndatensatzmodul-intensivmedizin/releases/tag/v2026.0.2) (2026-03-18) |
| Mikrobiologie | `de.medizininformatikinitiative.kerndatensatz.mikrobiologie` | 2027.0.0 | [kerndatensatzmodul-mikrobiologie](https://github.com/medizininformatik-initiative/kerndatensatzmodul-mikrobiologie) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-mikrobiologie/) · 0 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-mikrobiologie/releases/tag/v2027.0.0-rc.1) (2026-12-19) |
| Molekulargenetik | `de.medizininformatikinitiative.kerndatensatz.molgen` | 2027.0.2 | [kerndatensatzmodul-GenetischeTests](https://github.com/medizininformatik-initiative/kerndatensatzmodul-GenetischeTests) | [2027.0.2](https://medizininformatik-initiative.github.io/kerndatensatzmodul-GenetischeTests/) · 2 Fehler | [v2027.0.2](https://github.com/medizininformatik-initiative/kerndatensatzmodul-GenetischeTests/releases/tag/v2027.0.2) (2026-12-28) |
| Pathologie | `de.medizininformatikinitiative.kerndatensatz.patho` | 2027.0.0 | [kerndatensatzmodul-PathologieBefund](https://github.com/medizininformatik-initiative/kerndatensatzmodul-PathologieBefund) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-PathologieBefund/branches/dev/v2027/) · 1 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-PathologieBefund/releases/tag/v2027.0.0-rc.1) (2026-12-28) |
| Studie | `de.medizininformatikinitiative.kerndatensatz.studie` | 2027.0.0 | [kerndatensatzmodul-studie](https://github.com/medizininformatik-initiative/kerndatensatzmodul-studie) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-studie/) · 0 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-studie/releases/tag/v2027.0.0-rc.1) (2026-12-16) |
| Bildgebung | `de.medizininformatikinitiative.kerndatensatz.bildgebung` | 2027.0.0 | [kerndatensatz-bildgebung](https://github.com/medizininformatik-initiative/kerndatensatz-bildgebung) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatz-bildgebung/) · 2 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatz-bildgebung/releases/tag/v2027.0.0-rc.1) (2026-12-17) |
| Dokument | `de.medizininformatikinitiative.kerndatensatz.dokument` | 2027.0.1 | [kerndatensatz-dokument](https://github.com/medizininformatik-initiative/kerndatensatz-dokument) | [2027.0.1](https://medizininformatik-initiative.github.io/kerndatensatz-dokument/) · kein QA-Report zur gepinnten Version | [v2027.0.1](https://github.com/medizininformatik-initiative/kerndatensatz-dokument/releases/tag/v2027.0.1) (2026-12-18) |
| Onkologie | `de.medizininformatikinitiative.kerndatensatz.onkologie` | 2027.0.0 | [kerndatensatzmodul-onkologie](https://github.com/medizininformatik-initiative/kerndatensatzmodul-onkologie) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-onkologie/) · 0 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-onkologie/releases/tag/v2027.0.0) (2026-12-29) |
| Seltene Erkrankungen | `de.medizininformatikinitiative.kerndatensatz.seltene` | 2027.0.0-ballot | [kerndatensatzmodul-seltene-erkrankungen](https://github.com/medizininformatik-initiative/kerndatensatzmodul-seltene-erkrankungen) | [2027.0.0-ballot](https://medizininformatik-initiative.github.io/kerndatensatzmodul-seltene-erkrankungen/) · 353 Fehler | [v2026.0.1](https://github.com/medizininformatik-initiative/kerndatensatzmodul-seltene-erkrankungen/releases/tag/v2026.0.1) (2026-03-30) |
| Molekulares Tumorboard | `de.medizininformatikinitiative.kerndatensatz.mtb` | 2027.0.0-ballot.1 | [kerndatensatzmodul-molekulares-tumorboard](https://github.com/medizininformatik-initiative/kerndatensatzmodul-molekulares-tumorboard) | [2027.0.0-ballot.1](https://medizininformatik-initiative.github.io/kerndatensatzmodul-molekulares-tumorboard/) · 55 Fehler | [v2027.0.0-ballot.1](https://github.com/medizininformatik-initiative/kerndatensatzmodul-molekulares-tumorboard/releases/tag/v2027.0.0-ballot.1) (2026-09-15) |
| PROs | `de.medizininformatikinitiative.kerndatensatz.pros` | 2027.0.0 | [kerndatensatzmodul-proms](https://github.com/medizininformatik-initiative/kerndatensatzmodul-proms) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-proms/) · 0 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-proms/releases/tag/v2027.0.0-rc.1) (2026-12-28) |
| Consent | `de.medizininformatikinitiative.kerndatensatz.consent` | 2027.0.0-ballot | [kerndatensatzmodul-consent](https://github.com/medizininformatik-initiative/kerndatensatzmodul-consent) | [2027.0.0-ballot](https://medizininformatik-initiative.github.io/kerndatensatzmodul-consent/) · 0 Fehler | [v2027.0.0-ballot](https://github.com/medizininformatik-initiative/kerndatensatzmodul-consent/releases/tag/v2027.0.0-ballot) (2026-09-14) |
| Kardiologie | `de.medizininformatikinitiative.kerndatensatz.kardiologie` | 2027.0.0 | [kerndatensatz-kardiologie](https://github.com/medizininformatik-initiative/kerndatensatz-kardiologie) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatz-kardiologie/branches/release/v2027.0.0-ballot/) · kein QA-Report zur gepinnten Version | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatz-kardiologie/releases/tag/v2027.0.0-rc.1) (2026-12-28) |
| Lungenfunktion | `de.medizininformatikinitiative.kerndatensatz.lungenfunktion` | 2027.0.0 | [kerndatensatz-lungenfunktion](https://github.com/medizininformatik-initiative/kerndatensatz-lungenfunktion) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatz-lungenfunktion/) · 3 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatz-lungenfunktion/releases/tag/v2027.0.0-rc.1) (2026-12-18) |
| Symptome | `de.medizininformatikinitiative.kerndatensatz.symptom` | 2027.0.0 | [kerndatensatzmodul-symptome](https://github.com/medizininformatik-initiative/kerndatensatzmodul-symptome) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatzmodul-symptome/) · kein QA-Report zur gepinnten Version | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatzmodul-symptome/releases/tag/v2027.0.0-rc.1) (2026-12-18) |
| Soziodemographie | `de.medizininformatikinitiative.kerndatensatz.soziodemographie` | 2027.0.0 | [kerndatensatz-soziodemographie](https://github.com/medizininformatik-initiative/kerndatensatz-soziodemographie) | [2027.0.0](https://medizininformatik-initiative.github.io/kerndatensatz-soziodemographie/) · 0 Fehler | [v2027.0.0](https://github.com/medizininformatik-initiative/kerndatensatz-soziodemographie/releases/tag/v2027.0.0-rc.1) (2026-12-16) |

### Angekündigt, noch nicht publiziert

_Derzeit keine — Soziodemographie ist seit dem 16.09.2026 publiziert und in der
Haupttabelle geführt._




### Externe Abhängigkeiten

Die BOM pinnt nicht nur die MII-Module, sondern auch die externen Pakete, gegen die sie gebaut sind. Gepinnt wird jeweils **die höchste Version, die ein MII-Modul transitiv tatsächlich anfordert** — nicht die neueste verfügbare. Eine Version, gegen die kein Modul gebaut wurde, gehört nicht in eine BOM.

Pakete ohne Pin werden weiterhin transitiv aufgelöst; ihre Version ergibt sich aus dem anfordernden Modul.

#### In der BOM gepinnt

| Paket | Version | Angefordert von | Anmerkung |
|-------|---------|-----------------|-----------|
| Deutsche Basisprofile R4 (`de.basisprofil.r4`) | 1.6.0 | 14 Module (Base, Biobank, Bildgebung, Dokument, ICU, Kardiologie, Lungenfunktion, Medikation, MolGen, MTB, Onkologie, PROs, Seltene, Symptome) | einheitlich 1.6.0 |
| HL7 Terminology (`hl7.terminology.r4`) | 7.5.0 | alle 16 finalen Module | die Ballot-Module fordern noch 7.3.0 (Consent, ICU, MTB) bzw. 7.1.0 (Biobank, Seltene) |
| HL7 Extensions R4 (`hl7.fhir.uv.extensions.r4`) | 5.4.1 | alle 16 finalen Module | die Ballot-Module fordern noch 5.3.0 (Biobank, Consent, ICU, MTB) bzw. 5.2.0 (Seltene) |
| HL7 Clinical Genomics (`hl7.fhir.uv.genomics-reporting`) | 3.0.0 | Molekulargenetik, MTB, Onkologie | einheitlich |
| HL7 Europe Base (`hl7.fhir.eu.base`) | 2.0.0 | EU Laboratory (transitiv über Base und Biobank) | kein Modul fordert es mehr direkt an (Symptome `2027.0.0` hat die Dependency entfernt) |
| HL7 Europe Laboratory (`hl7.fhir.eu.laboratory`) | 2.0.0 | Base, Biobank | einheitlich |
| HL7 Europe Extensions R4 (`hl7.fhir.eu.extensions.r4`) | 1.3.0 | EU Base, EU Laboratory, Pathologie (direkt) | einheitlich |
| MIABIS (`eu.miabis.r4`) | 1.3.0 | Biobank | Umzug auf die neuen MIABIS-Pfade in `2027.0.0-ballot` vollzogen |
| ISiK (`de.gematik.isik`) | 6.0.0 | ICU, Dokument, Kardiologie, Pathologie, PROs | einheitlich |

#### Nur transitiv aufgelöst

| Paket | Version | Angefordert von |
|-------|---------|-----------------|
| Einwilligungsmanagement (`de.einwilligungsmanagement`) | 2.0.4 | Consent |
| Deutsche Medikation (`de.fhir.medication`) | 1.0.7 | Medikation |
| IHE-D Terminologie (`de.ihe-d.terminology`) | 3.0.1 | Medikation, Dokument |
| gematik Terminologie (`de.gematik.terminology`) | 1.0.6 – 1.0.9 | ISiK (transitiv) |
| DVMD KDL (`dvmd.kdl.r4`) | 2026.0.0 | Dokument, ICU |
| DICOM (`fhir.dicom`) | 2025.3.20250714 | Bildgebung |
| IHE FormatCode (`ihe.formatcode.fhir`) | 1.6.0 | Dokument |
| HL7 International Patient Summary (`hl7.fhir.uv.ips`) | 2.0.0 (Medikation), 2.0.1 (Base, Laborbefund) | Base, Laborbefund, Medikation |
| HL7 Structured Data Capture (`hl7.fhir.uv.sdc`) | 4.0.0 | PROs, ISiK |
| HL7 CRMI (`hl7.fhir.uv.crmi`) | 3.0.0-ballot (13 finale Module), 2.0.0 (die fünf Ballot-Module) | alle Module außer Pathologie, Kardiologie und Soziodemographie |
| HL7 Cross-Version R5 (`hl7.fhir.uv.xver-r5.r4`) | 0.1.0 | Base, Dokument, ICU, Medikation, Mikrobiologie, MTB, Onkologie, Pathologie, PROs, Studie |
| HL7 Symptoms (`hl7.fhir.uv.symptoms`) | 1.0.0 | Symptome |
| KBV Allergie-Terminologie (`kbv.all.terminology.allergyintolerance`) | 1.0.0 | Base |
| BfArM ICD-O-3 (`bfarm.terminologien.icdo3`) | 2019.0.0 | Base |

#### Graph der externen Abhängigkeiten

<img src="dep-graph-2027-extern.png" alt="Externe Abhängigkeiten der MII KDS Module" width="100%"/>

<small>Automatisch generiert aus <code>dep-graph-2027-extern.dot</code> via Graphviz. Durchgezogene Kästen = in der BOM gepinnt, gestrichelt = nur transitiv aufgelöst. Rote Kantenbeschriftung = das Modul fordert eine andere Version an als die BOM pinnt.</small>
