# MII KDS Profil-Canonicals 2026 auf 2027 - MII Kerndatensatz Complete v2027.0.0-rc.1

## ConceptMap: MII KDS Profil-Canonicals 2026 auf 2027 (Experimentell) 



## Resource Content

```json
{
  "resourceType" : "ConceptMap",
  "id" : "mii-cm-kds-profile-canonicals-2026-2027",
  "url" : "https://www.medizininformatik-initiative.de/fhir/core/complete/ConceptMap/mii-cm-kds-profile-canonicals-2026-2027",
  "version" : "2027.0.0-rc.1",
  "name" : "mii_cm_kds_profile_canonicals_2026_2027",
  "title" : "MII KDS Profil-Canonicals 2026 auf 2027",
  "status" : "draft",
  "experimental" : true,
  "date" : "2027-01-02T11:42:27+00:00",
  "publisher" : "Medizininformatik Initiative",
  "contact" : [{
    "name" : "Medizininformatik Initiative",
    "telecom" : [{
      "system" : "url",
      "value" : "https://www.medizininformatik-initiative.de"
    }]
  }],
  "description" : "Migration der Profil-Canonicals (StructureDefinition.url) von der 2026er KDS-Linie auf die in dieser BOM gepinnte 2027er Ballot-Linie. Automatisch erzeugt aus dem Aehnlichkeits-Matching des MII KDS Version-Differs (Element- bzw. Composition-Fingerprints, Jaccard-Index). Qualitaetsstatus nach MapQual/ISO TS 21564: D12 = automatisiert ohne abgeschlossene menschliche Validierung — Entwurf zur Kuratierung, nicht fuer den produktiven Einsatz. Zeilen mit equivalence=equivalent sind inhaltsgleiche Umbenennungen (Jaccard 1.0); relatedto-Zeilen tragen den Aehnlichkeits-Score im Kommentar.",
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "DE",
      "display" : "Germany"
    }]
  }],
  "purpose" : "Maschinelle Aufloesung alter Canonicals via $translate (system=urn:ietf:rfc:3986, code=<alte URL>).",
  "group" : [{
    "source" : "urn:ietf:rfc:3986",
    "target" : "urn:ietf:rfc:3986",
    "element" : [{
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-arterieller-blutdruck",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-arterieller-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-arterieller-druck",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-atemfrequenz",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-atemwegsdruck-bei-mittlerem-expiratorischem-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemwegsdruck-bei-mittlerem-expiratorischem-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-atemwegsdruck-bei-null-expiratorischem-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemwegsdruck-bei-null-expiratorischem-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-atemzugvolumen-einstellung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemzugvolumen-einstellung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.625 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-atemzugvolumen-waehrend-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemzugvolumen-waehrend-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-beatmungsvolumen-pro-minute-maschineller-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmungsvolumen-pro-minute-maschineller-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-beatmungszeit-hohem-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmungszeit-hohem-druck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-beatmungszeit-niedrigem-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmungszeit-niedrigem-druck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-abnahme-haemofiltration-einzelmesswerte",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-drainage-op",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-drainage-wund",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-gallengang",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-opdrainage",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-blutverlust",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-einfuhr-enterale-fluesse",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-einfuhr-oraler-fluesse",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-einfuhr-oraler-fluessigkeit",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-tagesbilanz-fluessigkeit",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-gesamte-ausfuhr",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-gesamte-einfuhr",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-gesamte-tages-bilanz",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-tagesbilanz-fluessigkeit",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.75 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-blutfluss-cardiovasculaeres-geraet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-blutfluss-cardiovasculaeres-geraet",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-blutfluss-extrakorporaler-gasaustausch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-blutfluss-extrakorporaler-gasaustausch",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-blutflussindex-extrakorporaler-gasaustausch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-blutflussindex-extrakorporaler-gasaustausch",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-dauer-extrakorporaler-gasaustausch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-dauer-extrakorporaler-gasaustausch",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-dauer-haemodialysesitzung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-dauer-haemodialysesitzung",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-devicemetric-eingestellte-gemessene-parameter-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-dm-eingestellte-gemessene-parameter-beatmung",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-devicemetric-eingestellte-gemessene-parameter-extrakorporale-verfahren",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-dm-eingest-gem-parameter-extrakorporale-verfahren",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-druckdifferenz-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-druckdifferenz-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-dynamische-kompliance",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-dynamische-kompliance",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-arterieller-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-blutfluss-cardiovasculaeres-geraet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.444 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-blutfluss-extrakorporaler-gasaustausch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.444 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-blutflussindex-extrakorporaler-gasaustausch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-dauer-extrakorporaler-gasaustausch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-dauer-haemodialysesitzung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-devicemetric-eingestellte-gemessene-parameter-extrakorporale-verfahren",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-extrakorporales-verfahren",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.222 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-haemodialyse-blutfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-ionisiertes-kalzium-nierenersatzverfahren",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-parameter-von-extrakorporalen-verfahren",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-substituatfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-substituatvolumen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-venoeser-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.444 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-eingestellter-inspiratorischer-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-eingestellter-inspiratorischer-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-einstellung-ausatmungszeit-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-einstellung-ausatmungszeit-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-einstellung-einatmungszeit-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-einstellung-einatmungszeit-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-endexpiratorischer-kohlendioxidpartialdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-endexpiratorischer-kohlendioxidpartialdruck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.625 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-exspiratorischer-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-exspiratorischer-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-exspiratorischer-sauerstoffpartialdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-exspiratorischer-sauerstoffpartialdruck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.625 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-gasfluss",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-haemodialyse-blutfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-haemodialyse-blutfluss",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-herzfrequenz",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-horowitz-in-arteriellem-blut",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-horowitz-in-arteriellem-blut",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.625 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-icu-device",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-device",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-inspiratorische-sauerstofffraktion-eingestellt",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorischer-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.571 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-inspiratorische-sauerstofffraktion-gemessen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorischer-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.571 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-inspiratorischer-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorischer-gasfluss",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ionisiertes-kalzium-nierenersatzverfahren",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-ionisiertes-kalzium-nierenersatzverfahren",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-koerpergewicht",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-koerpergroesse",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-kopfumfang",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-maximaler-beatmungsdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-plateau-beatmungsdruck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-mechanische-atemfrequenz-beatmet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-mechanische-atemfrequenz-beatmet",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-mittlerer-beatmungsdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-plateau-beatmungsdruck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-positiv-endexpiratorischer-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-positiv-endexpiratorischer-druck",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-spontane-atemfrequenz-beatmet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontane-atemfrequenz-beatmet",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.625 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-spontane-mechanische-atemfrequenz-beatmet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontane-mechanische-atemfrequenz-beatmet",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-spontanes-atemzugvolumen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemzugvolumen-einstellung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-spontanes-mechanisches-atemzugvolumen-waehrend-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontanes-mechanisches-atemzugvolumen-waehrend-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-substituatfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-substituatfluss",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-substituatvolumen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-substituatvolumen",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-unterstuetzungsdruck-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-unterstuetzungsdruck-beatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.667 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-venoeser-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-ect-venoeser-druck",
        "equivalence" : "equivalent",
        "comment" : "Modul icu, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemwegsdruck-bei-mitl-exspiratorischem-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.273 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemwegsdruck-bei-null-exspiratorischem-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.273 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemzugvolumen-einstellung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-atemzugvolumen-waehrend-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmung",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmungsvolumen-pro-minute-maschineller",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmungszeit-hohem-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-beatmungszeit-niedrigem-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-devicemetric-eingestellte-gemessene-parameter-beatmung",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-druckdifferenz-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-dynamische-kompliance",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-eingestellter-inspiratorischer-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-tagesbilanz-fluessigkeit",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.25 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-einstellung-ausatmungszeit-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-einstellung-einatmungszeit-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-endexspiratorischer-kohlendioxidpartialdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-exspiratorischer-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-exspiratorischer-sauerstoffpartialdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-horowitz-in-arteriellem-blut",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorische-sauerstofffraktion",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorische-sauerstofffraktion-eingestellt",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorische-sauerstofffraktion-gemessen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-inspiratorischer-gasfluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-maximaler-beatmungsdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-mechanische-atemfrequenz-beatmet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-mittlerer-beatmungsdruck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-parameter-von-beatmung",
      "target" : [{
        "equivalence" : "unmatched",
        "comment" : "Modul icu: entfaellt ersatzlos bzw. kein bestaetigter Nachfolger (2026.0.1 -> 2026.0.2)"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-positiv-endexspiratorischer-druck",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-haemofiltration-einzelmesswerte",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontane-atemfrequenz-beatmet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontane-mechanische-atemfrequenz-beatmet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.4 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontanes-atemzugvolumen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-spontanes-mechanisches-atemzugvolumen-waehrend",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-blutverlust",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.273 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-unterstuetzungsdruck-beatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-tagesbilanz-fluessigkeit",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.273 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-zeitverhaeltnis-ein-ausatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-bilanz-ausfuhr-op-drainage",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.364 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-zeitverhaeltnis-ein-ausatmung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-icu/StructureDefinition/mii-pr-icu-vent-zeitverhaeltnis-ein-ausatmung",
        "equivalence" : "relatedto",
        "comment" : "Modul icu, Jaccard 0.714 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-1-viskositaet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-1-viskositaet",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.5 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-befund",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-befund",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.929 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bf",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bf",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.772 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bodyplethysmographie",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bodyplethysmographie",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.905 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bodyplethysmographie-messung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bodyplethysmographie-messung",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.857 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-co2-konzentration",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-co2-konzentration",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.957 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-diffusion",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-diffusion",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-diffusion-messung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-diffusion-messung",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.857 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-diffusionskapazitaet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-diffusionskapazitaet",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.522 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dlco",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dlco",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.385 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dlcoc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-kco",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.429 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dosis",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-co2-konzentration",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.84 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dosis-gabe",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dosis-gabe",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.875 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fev",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fev",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fev-fvc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fev-fvc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fluss",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fluss",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.5 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-frc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fvc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fvc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-fvc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-gewicht",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-bf",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.515 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-hb",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-prozent",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.604 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-ic",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-ic",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-irv-erv",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-rv",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-kco",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-kco",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.429 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-kcoc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-kco",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.429 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-luftfeuchtigkeit",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-luftfeuchtigkeit",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.957 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-lufttemperatur",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-lufttemperatur",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.957 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-mef",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-pef",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-methacholine",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-methacholine",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.929 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-pef",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-pef",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-provokationstest",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-provokationstest",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.818 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-provokationstest-messung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-provokationstest-messung",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.857 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-prozent",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-prozent",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.485 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-r",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-rv",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-r-effektiv",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-r-effektiv",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.273 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-r-spezifisch",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-r-spezifisch",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.273 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-rv",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-rv",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-rvl-tlc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-tlc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-sg-total",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-tlc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-spirometrie",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-spirometrie",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.846 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-spirometrie-messung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-spirometrie-messung",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.857 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-tlc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-tlc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-transferkoeffizient",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-transferkoeffizient",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.5 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-umgebung",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-umgebung",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.857 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-va",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-dlco",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.385 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-vc",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-vc",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.333 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-viskositaet",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-viskositaet",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.5 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-volumen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-volumen",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.5 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-widerstand",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-lungenfunktion/StructureDefinition/mii-pr-lungenfunktion-widerstand",
        "equivalence" : "relatedto",
        "comment" : "Modul lungenfunktion, Jaccard 0.5 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/modul-mikrobio/StructureDefinition/mii-pr-mikrobio-barlett-score",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-mikrobio/StructureDefinition/mii-pr-mikrobio-bartlett-score",
        "equivalence" : "relatedto",
        "comment" : "Modul mikrobiologie, Jaccard 0.625 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/modul-mikrobio/StructureDefinition/mii-pr-mikrobio-mre-klasse",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/modul-mikrobio/StructureDefinition/mii-pr-mikrobio-bartlett-score",
        "equivalence" : "relatedto",
        "comment" : "Modul mikrobiologie, Jaccard 0.562 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-molgen/StructureDefinition/familienanamnese",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-molgen/StructureDefinition/mii-pr-molgen-familienanamnese",
        "equivalence" : "equivalent",
        "comment" : "Modul molgen, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-molgen/StructureDefinition/mii-pr-molgen-familienanamnese",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-molgen/StructureDefinition/familienanamnese",
        "equivalence" : "equivalent",
        "comment" : "Modul molgen, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    },
    {
      "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-soziodemographie/StructureDefinition/mii-pr-sdd-einkommen",
      "target" : [{
        "code" : "https://www.medizininformatik-initiative.de/fhir/ext/modul-soziodemographie/StructureDefinition/mii-pr-sdd-monatliches-einkommen",
        "equivalence" : "equivalent",
        "comment" : "Modul soziodemographie, Jaccard 1.0 — Kuratierung ausstehend"
      }]
    }]
  }]
}

```
