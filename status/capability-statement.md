# Aggregiertes CapabilityStatement: Bericht

<!-- Generiert von scripts/generate-capability-statement.mjs; nicht von Hand editieren. -->

BOM `de.medizininformatikinitiative.kerndatensatz.complete` 2027.0.0-rc.1. Quelle sind die CapabilityStatements der gepinnten Module.

| Kennzahl | Wert |
|---|---|
| Ressourcentypen | 46 |
| Profile | 398 |
| Suchparameter übernommen | 737 von 811 (SHALL 704, SHOULD 27, MAY 0, ohne Erwartung 6) |
| Suchparameter ohne brauchbare Definition | 74 |
| Suchparameter mit Widerspruch | 0 |
| Fehler / Widersprüche / Hinweise | 108 / 1 / 28 |

## Quellen

| Modul | Version | Statement | Ressourcentypen | übernommen |
|---|---|---|---|---|
| base | 2027.0.0 | `mii-cps-diagnose-capabilitystatement` | 1 | ja |
| base | 2027.0.0 | `mii-cps-fall-capabilitystatement` | 1 | ja |
| base | 2027.0.0 | `mii-cps-person-capabilitystatement` | 4 | ja |
| base | 2027.0.0 | `mii-cps-prozedur-capabilitystatement` | 1 | ja |
| meta | 2027.0.0 | `mii-cps-meta-server-capabilities` | 30 | nein (informativ) |
| medikation | 2027.0.0 | `mii-cps-medikation-capabilitystatement` | 5 | ja |
| laborbefund | 2027.0.1 | `mii-cps-labor-capabilitystatement` | 3 | ja |
| biobank | 2027.0.0-ballot | `mii-cps-biobank-capabilitystatement` | 4 | ja |
| mikrobiologie | 2027.0.0 | `mii-cps-mikrobio-metadata` | 3 | ja |
| molgen | 2027.0.2 | `mii-cps-molgen-capabilitystatement` | 7 | ja |
| patho | 2027.0.0 | `mii-cps-patho-capability-statement` | 6 | ja |
| studie | 2027.0.0 | `MII-CPS-Metadata-Studie` | 7 | ja |
| bildgebung | 2027.0.0 | `metadata` | 10 | ja |
| dokument | 2027.0.1 | `mii-cps-dokument-capabilitystatement` | 1 | ja |
| onkologie | 2027.0.0 | `mii-cps-onko-capabilitystatement` | 9 | ja |
| seltene | 2027.0.0-ballot | `mii-cps-seltene-capabilitystatement` | 9 | ja |
| mtb | 2027.0.0-ballot.1 | `mii-cps-mtb-capabilitystatement` | 13 | ja |
| pros | 2027.0.0 | `mii-cps-pro-capabilitystatement` | 6 | ja |
| lungenfunktion | 2027.0.0 | `mii-cps-lungenfunktion-capabilitystatement` | 6 | ja |
| symptom | 2027.0.0 | `mii-cps-symptom-capabilitystatement` | 2 | ja |
| consent | 2027.0.0-ballot | `mii-cap-consent-server` | 3 | ja |

## Widerspruch: Widersprüche im Typ (1)

- `Procedure?device`: `reference` (molgen) ↔ `token` (mtb)

## Fehler: Statements ohne Erwartung (1)

- `consent` 2027.0.0-ballot: `mii-cap-consent-server` nennt für 3 Ressourcentypen weder SHALL noch SHOULD noch MAY; übernommen ohne Erwartung

## Fehler: Suchparameter mit nicht auflösbarer Definition (75)

- `AdverseEvent?encounter` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-encounter` liegt in keinem gepinnten Paket
- `AdverseEvent?suspectEntity` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-instance` liegt in keinem gepinnten Paket
- `CarePlan?activity-status-reason` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-careplan-activity-status-reason` liegt in keinem gepinnten Paket
- `CarePlan?activity-status-reason` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-careplan-activity-status-reason` liegt in keinem gepinnten Paket
- `CarePlan?activity-status` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-careplan-activity-status` liegt in keinem gepinnten Paket
- `CarePlan?activity-status` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-careplan-activity-status` liegt in keinem gepinnten Paket
- `CarePlan?outcome-reference` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-mtb-careplan-activity-outcomereference` liegt in keinem gepinnten Paket
- `CarePlan?supportingInfo` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-careplan-supporting-info` liegt in keinem gepinnten Paket
- `CarePlan?supportingInfo` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-careplan-supporting-info` liegt in keinem gepinnten Paket
- `Claim?claim-related-relationship` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-claim-related-relationship` liegt in keinem gepinnten Paket
- `Claim?claim-related` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-claim-related-claim` liegt in keinem gepinnten Paket
- `Claim?claim-type` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-claim-type` liegt in keinem gepinnten Paket
- `ClaimResponse?claimresponse-ablehnungsgrund` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-claim-response-ablehnungsgrund` liegt in keinem gepinnten Paket
- `ClaimResponse?claimresponse-entscheidung` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-claim-response-entscheidung` liegt in keinem gepinnten Paket
- `ClinicalImpression?period-end` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-clinicalimpression-effectiveperiod-end` liegt in keinem gepinnten Paket
- `ClinicalImpression?period-start` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-clinicalimpression-effectiveperiod-start` liegt in keinem gepinnten Paket
- `Composition?relates-to-code` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-composition-relates-to-code` liegt in keinem gepinnten Paket
- `Condition?assessment` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-condition-stage-assessment` liegt in keinem gepinnten Paket
- `Condition?leitlinie` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-condition-leitlinie-therapielinie` liegt in keinem gepinnten Paket
- `Condition?therapielinie` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-condition-leitlinie-zulassungsstatus` liegt in keinem gepinnten Paket
- `DiagnosticReport?imaging-study` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-diagnosticreport-imaging-study` liegt in keinem gepinnten Paket
- `FamilyMemberHistory?reason-code` (seltene): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-familymemberhistory-Reasoncode` liegt in keinem gepinnten Paket
- `List?flag` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-flag` liegt in keinem gepinnten Paket
- `List?mode` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-mode` liegt in keinem gepinnten Paket
- `Media?part-of` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-media-part-of` liegt in keinem gepinnten Paket
- `MedicationRequest?evidenzgraduierung` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-extension-evidenzgraduierung` liegt in keinem gepinnten Paket
- `MedicationRequest?prioritaet` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-extension-prioritaet` liegt in keinem gepinnten Paket
- `MedicationRequest?publikation` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-extension-publikation` liegt in keinem gepinnten Paket
- `MedicationRequest?supporting-info` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-medicationrequest-supporting-info` liegt in keinem gepinnten Paket
- `MedicationStatement?based-on` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-medicationstatement-based-on` liegt in keinem gepinnten Paket
- `MedicationStatement?based-on` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-medicationstatement-based-on` liegt in keinem gepinnten Paket
- `MedicationStatement?dosisdichte` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-mtb/SearchParameter/mii-sp-meta-mtb-medicationstatement-dosage` liegt in keinem gepinnten Paket
- `MedicationStatement?note` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-medicationstatement-note` liegt in keinem gepinnten Paket
- `MedicationStatement?note` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-medicationstatement-note` liegt in keinem gepinnten Paket
- `Observation?body-site` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-observation-body-site` liegt in keinem gepinnten Paket
- `Observation?component-value-range-high` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-observation-valuerange-high` liegt in keinem gepinnten Paket
- `Observation?component-value-range-low` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-observation-valuerange-low` liegt in keinem gepinnten Paket
- `Observation?hrd-component-loh` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-hrd-score-loh` liegt in keinem gepinnten Paket
- `Observation?hrd-component-lst` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-hrd-score-lst` liegt in keinem gepinnten Paket
- `Observation?hrd-component-tai` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-hrd-score-tai` liegt in keinem gepinnten Paket
- `Observation?note` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-observation-note` liegt in keinem gepinnten Paket
- `Organization?beschreibung` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-organization-beschreibung` liegt in keinem gepinnten Paket
- `Organization?collection-design` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-organization-collection-design` liegt in keinem gepinnten Paket
- `Organization?collection-setting` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-organization-collection-setting` liegt in keinem gepinnten Paket
- `Organization?contact-rolle` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-organization-contact-rolle` liegt in keinem gepinnten Paket
- `Procedure?caused-by` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-procedure-extension-causedby` liegt in keinem gepinnten Paket
- `Procedure?device-function` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-genomicstudyanalysis-device-function` liegt in keinem gepinnten Paket
- `Procedure?device` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-genomicstudyanalysis-device-device` liegt in keinem gepinnten Paket
- `Procedure?focus` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-genomicstudyanalysis-focus` liegt in keinem gepinnten Paket
- `Procedure?genome-build` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-genomicstudyanalysis-genome-build` liegt in keinem gepinnten Paket
- `Procedure?method-type` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-genomicstudyanalysis-method-type` liegt in keinem gepinnten Paket
- `Procedure?note` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-procedure-note` liegt in keinem gepinnten Paket
- `Procedure?specimen` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-genomicstudyanalysis-specimen` liegt in keinem gepinnten Paket
- `Procedure?status-reason` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-procedure-status-reason` liegt in keinem gepinnten Paket
- `RequestGroup?action-resource` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-action-resource` liegt in keinem gepinnten Paket
- `RequestGroup?evidenzgraduierung` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-extension-evidenzgraduierung` liegt in keinem gepinnten Paket
- `RequestGroup?prioritaet` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-extension-prioritaet` liegt in keinem gepinnten Paket
- `RequestGroup?publikation` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-extension-publikation` liegt in keinem gepinnten Paket
- `ServiceRequest?evidenzgraduierung` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-extension-evidenzgraduierung` liegt in keinem gepinnten Paket
- `ServiceRequest?prioritaet` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-extension-prioritaet` liegt in keinem gepinnten Paket
- `ServiceRequest?publikation` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/SearchParameter/mii-sp-meta-mtb-request-group-extension-publikation` liegt in keinem gepinnten Paket
- `ServiceRequest?reason-code` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-servicerequest-reason-code` liegt in keinem gepinnten Paket
- `ServiceRequest?supporting-info` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-servicerequest-supporting-info` liegt in keinem gepinnten Paket
- `Specimen?anzahl-aliqouts` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-anzahl-aliquots` liegt in keinem gepinnten Paket
- `Specimen?anzahl-passagen` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-anzahl-passagen` liegt in keinem gepinnten Paket
- `Specimen?container-capacity` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-container-capacity` liegt in keinem gepinnten Paket
- `Specimen?container-specimen-quantity` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-container-specimen-quantity` liegt in keinem gepinnten Paket
- `Specimen?einstellung-blutversorgung` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-einstellung-blutversorgung` liegt in keinem gepinnten Paket
- `Specimen?fasting-status` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-fasting-status` liegt in keinem gepinnten Paket
- `Specimen?gehoert-zu` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-gehoert-zu` liegt in keinem gepinnten Paket
- `Specimen?kulturprotokoll` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-kulturprotokoll` liegt in keinem gepinnten Paket
- `Specimen?modifikationen` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-modifikationen` liegt in keinem gepinnten Paket
- `Specimen?note` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-note` liegt in keinem gepinnten Paket
- `Specimen?probenebene` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-probenebene` liegt in keinem gepinnten Paket
- `Specimen?processing-temp` (biobank): `https://www.medizininformatik-initiative.de/fhir/ext/modul-meta/SearchParameter/mii-sp-meta-specimen-processing-temp` liegt in keinem gepinnten Paket

## Fehler: Profile, die es in den gepinnten Paketen nicht gibt (3)

- `CarePlan` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-mtb/StructureDefinition/mii-pr-tumorkonferenz`
- `MedicationStatement` (mtb): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/StructureDefinition/mii-pr-mtb-systemtherapie-medication-statement`
- `Observation` (seltene): `https://www.medizininformatik-initiative.de/fhir/ext/modul-seltene/StructureDefinition/mii-pr-seltene-waist-to-hip-ratio`

## Fehler: Profile am falschen Ressourcentyp (5)

- `CarePlan` (onkologie): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/StructureDefinition/mii-pr-onko-therapieempfehlung-kombinationstherapie` ist ein RequestGroup-Profil
- `CarePlan` (onkologie): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/StructureDefinition/mii-pr-onko-therapieempfehlung-medikation` ist ein MedicationRequest-Profil
- `CarePlan` (onkologie): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/StructureDefinition/mii-pr-onko-therapieempfehlung-operation` ist ein ServiceRequest-Profil
- `MedicationRequest` (seltene): `https://www.medizininformatik-initiative.de/fhir/ext/modul-seltene/StructureDefinition/mii-pr-seltene-therapieempfehlung-kombination` ist ein RequestGroup-Profil
- `Observation` (onkologie): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/StructureDefinition/mii-pr-onko-mamma-sozialdienst` ist ein Procedure-Profil

## Fehler: Suchparameter, deren Definition nicht passt (21)

- `CarePlan?encounter` (onkologie): `http://hl7.org/fhir/SearchParameter/clinical-encounter` – Definition gilt für Composition, DeviceRequest, DiagnosticReport, DocumentReference, Flag, List, NutritionOrder, Observation, Procedure, RiskAssessment, ServiceRequest, VisionPrescription
- `CarePlan?subject` (seltene): `http://hl7.org/fhir/SearchParameter/clinical-patient` – Definition hat den Code `patient`
- `Condition?encounter` (onkologie): `http://hl7.org/fhir/SearchParameter/clinical-encounter` – Definition gilt für Composition, DeviceRequest, DiagnosticReport, DocumentReference, Flag, List, NutritionOrder, Observation, Procedure, RiskAssessment, ServiceRequest, VisionPrescription
- `Condition?subject` (seltene): `http://hl7.org/fhir/SearchParameter/clinical-patient` – Definition hat den Code `patient`
- `Encounter?category` (base): `http://hl7.org/fhir/SearchParameter/Condition-category` – Definition gilt für Condition
- `ImagingStudy?pulse-repetition-frequency` (bildgebung): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-imaging-study-series-pulse-frequency` – Definition hat den Code `pulse-frequency`
- `ImagingStudy?series-bodysite` (bildgebung): `http://hl7.org/fhir/SearchParameter/ImagingStudy-bodysite` – Definition hat den Code `bodysite`
- `ImagingStudy?x-ray-tube-current` (bildgebung): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-imaging-study-series-xray-tube-current` – Definition hat den Code `xray-tube-current`
- `MedicationStatement?date` (mtb): `http://hl7.org/fhir/SearchParameter/clinical-date` – Definition gilt für AllergyIntolerance, CarePlan, CareTeam, ClinicalImpression, Composition, Consent, DiagnosticReport, Encounter, EpisodeOfCare, FamilyMemberHistory, Flag, Immunization, List, Observation, Procedure, RiskAssessment, SupplyRequest
- `MedicationStatement?date` (onkologie): `http://hl7.org/fhir/SearchParameter/clinical-date` – Definition gilt für AllergyIntolerance, CarePlan, CareTeam, ClinicalImpression, Composition, Consent, DiagnosticReport, Encounter, EpisodeOfCare, FamilyMemberHistory, Flag, Immunization, List, Observation, Procedure, RiskAssessment, SupplyRequest
- `Observation?component-data-absent-reason` (patho): `http://hl7.org/fhir/SearchParameter/Observation-data-absent-reason` – Definition hat den Code `data-absent-reason`
- `Observation?hasMember` (onkologie): `http://hl7.org/fhir/SearchParameter/Observation-has-member` – Definition hat den Code `has-member`
- `Observation?patient` (patho): `http://hl7.org/fhir/SearchParameter/Observation-subject` – Definition hat den Code `subject`
- `Procedure?performed` (mtb): `http://hl7.org/fhir/SearchParameter/clinical-date` – Definition hat den Code `date`
- `Procedure?performed` (onkologie): `http://hl7.org/fhir/SearchParameter/clinical-date` – Definition hat den Code `date`
- `Procedure?strahlentherapie-stellung` (onkologie): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/SearchParameter/mii-sp-onko-ext-strahlentherapie-stellungzurop` – Definition hat den Code `strahlentherapie-stellungzurop`
- `Procedure?subject` (molgen): `http://hl7.org/fhir/SearchParameter/clinical-patient` – Definition hat den Code `patient`
- `Procedure?systemischetherapie-stellung` (onkologie): `https://www.medizininformatik-initiative.de/fhir/ext/modul-onko/SearchParameter/mii-sp-onko-ext-systemischetherapie-stellungzurop` – Definition hat den Code `systemischetherapie-stellungzurop`
- `ResearchStudy?partOf` (studie): `http://hl7.org/fhir/SearchParameter/ResearchStudy-partof` – Definition hat den Code `partof`
- `ServiceRequest?reason-code` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-task-reasoncode` – Definition gilt für Task
- `ServiceRequest?reason-reference` (mtb): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-task-reasonreference` – Definition gilt für Task

## Fehler: Suchparameter mit zurückgezogener Definition (3)

- `Condition?evidence-detail` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-condition-evidence-detail` ist `retired`
- `Condition?verificationStatus` (onkologie): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-condition-verification-status` ist `retired`
- `Specimen?collection-body-site` (patho): `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-specimen-collection-body-site` ist `retired`

## Hinweis: Informative Statements (keine Anforderungen übernommen) (1)

- `meta` 2027.0.0: `mii-cps-meta-server-capabilities` nennt sich selbst informativ

## Hinweis: Module ohne Anforderungen (3)

- `icu` 2027.0.0-ballot.3: CapabilityStatement ohne Ressourcen; nur die Profile übernommen, ohne Erwartung, Interaktionen und Suchparameter
- `kardiologie` 2027.0.0: kein CapabilityStatement; nur die Profile übernommen, ohne Erwartung, Interaktionen und Suchparameter
- `soziodemographie` 2027.0.0: kein CapabilityStatement; nur die Profile übernommen, ohne Erwartung, Interaktionen und Suchparameter

## Hinweis: Profilversionen, die vom Pin abweichen (23)

- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-anforderung-bildgebung`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-behandlungsempfehlung`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-bildgebungsprozedur`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-bildgebungsstudie`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-geraet`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-koerperstruktur`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-kontrastmittelgabe`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologische-befundungsprozedur`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologische-beobachtung`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologische-messung`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-radiologischer-befund`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-bildgebung/StructureDefinition/mii-pr-bildgebung-semistrukt-befundbericht`: bildgebung nennt 2027.0.0-ballot.1, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/Organization`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/Specimen`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/Substance`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-observation-dna-konzentration`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-observation-karyotyp`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-observation-morphologie`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-observation-proliferation`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-observation-qualitaetspruefung`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-observation-wachstumstyp`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/ext/modul-biobank/StructureDefinition/mii-pr-biobank-zellinie-organoid`: biobank nennt 2026.0.0, gepinnt ist 2027.0.0-ballot
- `https://www.medizininformatik-initiative.de/fhir/modul-studie/StructureDefinition/mii-pr-studie-proband`: studie nennt 2026.0.1, gepinnt ist 2027.0.0

## Hinweis: Gleichwertige Doppeldefinitionen (eine übernommen) (1)

- `ServiceRequest?supporting-info`: `https://www.medizininformatik-initiative.de/fhir/modul-studie/SearchParameter/ServiceRequest-supporting-info` (studie) ↔ `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-servicerequest-supportinginfo` (bildgebung, mtb) → `https://www.medizininformatik-initiative.de/fhir/modul-meta/SearchParameter/mii-sp-meta-servicerequest-supportinginfo`
