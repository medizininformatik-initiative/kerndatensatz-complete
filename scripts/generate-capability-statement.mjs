#!/usr/bin/env node
/**
 * Erzeugt das aggregierte CapabilityStatement der BOM aus den CapabilityStatements
 * der gepinnten Module.
 *
 * Regeln:
 *  - Erwartungen (SHALL, SHOULD, MAY) kommen aus den Modulen. Nennen mehrere Module
 *    dasselbe, gilt die strengste Angabe. Der Generator erfindet keine Erwartung.
 *  - Ein Suchparameter kommt nur hinein, wenn seine Definition in den gepinnten
 *    Paketen liegt und zu Name und Ressourcentyp passt. Alles andere steht im Bericht.
 *  - Nennen Module für denselben Parameter verschiedene, nicht gleichwertige
 *    Definitionen, kommt keiner hinein; der Widerspruch steht im Bericht.
 *  - Informative Statements (Meta listet nur, was es definiert) stellen keine
 *    Anforderungen und dienen nur zum Auflösen der Definitionen.
 *
 * Aufruf: node scripts/generate-capability-statement.mjs [--check] [--strict] [--quiet]
 *   --check   schreibt nichts; Exit 1, wenn die eingecheckten Dateien veraltet sind
 *   --strict  Exit 1, wenn der Bericht Fehler enthält
 */

import { readFileSync, readdirSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { homedir } from 'os';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = process.env.FHIR_PACKAGE_CACHE || join(homedir(), '.fhir', 'packages');
const OUT_JSON = 'input/resources/CapabilityStatement-mii-cps-kerndatensatz-complete.json';
const OUT_REPORT = 'status/capability-statement.md';
const KDS = 'de.medizininformatikinitiative.kerndatensatz.';
const EXP_URL = 'http://hl7.org/fhir/StructureDefinition/capabilitystatement-expectation';
const RANK = { SHALL: 3, SHOULD: 2, MAY: 1 };
// Parameter, die die FHIR-Spezifikation selbst festlegt und für die es in R4 keine
// SearchParameter-Ressource gibt.
const RESULT_PARAMS = new Set(['_count', '_summary', '_sort', '_include', '_revinclude',
  '_elements', '_total', '_contained', '_containedType', '_format', '_pretty']);

// Konformitätsressourcen eines Moduls sind keine Daten, die ein KDS-Server anbietet.
const NO_SERVER_TYPES = new Set(['SearchParameter', 'StructureDefinition', 'ValueSet', 'CodeSystem',
  'NamingSystem', 'ConceptMap', 'OperationDefinition', 'CapabilityStatement', 'ImplementationGuide']);

const args = new Set(process.argv.slice(2));
const log = (...a) => { if (!args.has('--quiet')) console.log(...a); };

const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const canonical = pkg.canonical ||
  readFileSync(join(ROOT, 'sushi-config.yaml'), 'utf8').match(/^canonical:\s*(.+)$/m)?.[1]?.trim();
const pins = Object.entries(pkg.dependencies);
const short = id => id.startsWith(KDS) ? id.slice(KDS.length) : id;

// ── Bericht ──────────────────────────────────────────────────────────────────
const report = { fehler: [], widerspruch: [], hinweis: [] };
const sections = new Map(); // Überschrift -> { art, zeilen[] }
function note(art, titel, zeile) {
  if (!sections.has(titel)) sections.set(titel, { art, zeilen: [] });
  sections.get(titel).zeilen.push(zeile);
  report[art].push(zeile);
}

// ── Pakete lesen ─────────────────────────────────────────────────────────────
const readJson = p => JSON.parse(readFileSync(p, 'utf8'));
function pkgDir(id, version) {
  const d = join(CACHE, `${id}#${version}`, 'package');
  return existsSync(d) ? d : null;
}
function filesOfType(dir, type) {
  const idx = join(dir, '.index.json');
  if (existsSync(idx)) {
    try {
      return readJson(idx).files.filter(f => f.resourceType === type).map(f => f.filename);
    } catch { /* kaputter Index: Verzeichnis lesen */ }
  }
  return readdirSync(dir).filter(f => f.startsWith(type + '-') && f.endsWith('.json') && !f.startsWith('._'));
}

const spByUrl = new Map();      // url -> { code, type, base, expression, quelle }
const profileByUrl = new Map(); // url -> { version, type, quelle }
// Pflicht sind die Module und der R4-Kern; die übrigen externen Pakete werden
// durchsucht, wenn sie im Cache liegen (sie definieren kaum Suchparameter).
const missingPkgs = [];
for (const [id, version] of pins) {
  const dir = pkgDir(id, version);
  if (!dir) {
    if (id.startsWith(KDS) || id === 'hl7.fhir.r4.core') missingPkgs.push(`${id}#${version}`);
    else note('hinweis', 'Externe Pakete, die nicht im Cache lagen (nicht durchsucht)', `\`${id}\` ${version}`);
    continue;
  }
  for (const f of filesOfType(dir, 'SearchParameter')) {
    const sp = readJson(join(dir, f));
    if (!sp.url) continue;
    const prev = spByUrl.get(sp.url);
    // Dieselbe URL aus zwei Paketen: die finale Fassung gewinnt, wie beim Paketbau.
    if (prev && !(prev.version.includes('-') && !version.includes('-'))) continue;
    spByUrl.set(sp.url, { code: sp.code, type: sp.type, base: sp.base || [],
      status: sp.status, expression: sp.expression, quelle: short(id), version });
  }
  for (const f of filesOfType(dir, 'StructureDefinition')) {
    const sd = readJson(join(dir, f));
    if (!sd.url || sd.kind !== 'resource') continue;
    const prev = profileByUrl.get(sd.url);
    if (prev && !(prev.pkgVersion.includes('-') && !version.includes('-'))) continue;
    profileByUrl.set(sd.url, { version: sd.version, type: sd.type, quelle: short(id), pkgVersion: version,
      profil: sd.derivation === 'constraint' && !sd.abstract });
  }
}
if (missingPkgs.length) {
  console.error(`Nicht im Paket-Cache (${CACHE}): ${missingPkgs.join(', ')}`);
  console.error('Ohne diese Pakete lassen sich Definitionen nicht auflösen. Abbruch.');
  process.exit(2);
}

// ── Modul-Statements einsammeln ──────────────────────────────────────────────
const expOf = o => {
  const v = o?.extension?.find(e => e.url === EXP_URL)?.valueCode;
  return RANK[v] ? v : null;
};
const stricter = (a, b) => (RANK[b] || 0) > (RANK[a] || 0) ? b : a;
const norm = e => (e || '').replace(/\s+/g, '');

const resources = new Map(); // type -> Sammelstruktur
const resOf = type => {
  if (!resources.has(type)) {
    resources.set(type, { exp: null, module: new Set(), profiles: new Map(), interactions: new Map(),
      params: new Map(), includes: new Map(), revIncludes: new Map(), operations: new Map() });
  }
  return resources.get(type);
};
const bump = (map, key, exp, modul, extra = {}) => {
  const e = map.get(key) || { exp: null, module: new Set(), ...extra };
  e.exp = stricter(e.exp, exp);
  e.module.add(modul);
  map.set(key, e);
  return e;
};
const restInteractions = new Map();
const restOperations = new Map();
const quellen = [];

for (const [id, version] of pins.filter(([id]) => id.startsWith(KDS))) {
  const modul = short(id);
  const dir = pkgDir(id, version);
  const statements = filesOfType(dir, 'CapabilityStatement').map(f => readJson(join(dir, f)));
  const used = statements.filter(cs => (cs.rest || []).some(r => r.mode === 'server' && r.resource?.length));
  if (!used.length) {
    note('hinweis', 'Module ohne Anforderungen',
      `\`${modul}\` ${version}: ${statements.length ? 'CapabilityStatement ohne Ressourcen' : 'kein CapabilityStatement'}; ` +
      'nur die Profile übernommen, ohne Erwartung, Interaktionen und Suchparameter');
    // Das Modul sagt nichts über Serverfähigkeiten. Seine Profile stehen trotzdem im
    // Statement, damit sie nicht fehlen; eine Erwartung erfindet der Generator nicht.
    for (const [url, sd] of profileByUrl) {
      if (sd.quelle !== modul || !sd.profil || NO_SERVER_TYPES.has(sd.type)) continue;
      const res = resOf(sd.type);
      res.module.add(modul);
      bump(res.profiles, url, null, modul).versionen = new Set();
    }
    continue;
  }
  for (const cs of used) {
    const all = cs.rest.filter(r => r.mode === 'server').flatMap(r => r.resource || []);
    const withExp = all.filter(r => expOf(r)).length;
    const informativ = withExp === 0 && /informative|not define normative/i.test(cs.description || '');
    quellen.push({ modul, version, id: cs.id, typen: all.length, informativ });
    if (informativ) {
      note('hinweis', 'Informative Statements (keine Anforderungen übernommen)',
        `\`${modul}\` ${version}: \`${cs.id}\` nennt sich selbst informativ`);
      continue;
    }
    if (withExp === 0) {
      note('fehler', 'Statements ohne Erwartung',
        `\`${modul}\` ${version}: \`${cs.id}\` nennt für ${all.length} Ressourcentypen weder SHALL noch SHOULD noch MAY; übernommen ohne Erwartung`);
    }
    for (const rest of cs.rest.filter(r => r.mode === 'server')) {
      for (const i of rest.interaction || []) bump(restInteractions, i.code, expOf(i), modul);
      for (const o of rest.operation || []) bump(restOperations, o.name, expOf(o), modul, { definition: o.definition });
      for (const r of rest.resource || []) {
        const res = resOf(r.type);
        res.exp = stricter(res.exp, expOf(r));
        res.module.add(modul);
        (r.supportedProfile || []).forEach((p, i) =>
          bump(res.profiles, p.split('|')[0], expOf(r._supportedProfile?.[i]), modul)
            .versionen = new Set([...(res.profiles.get(p.split('|')[0]).versionen || []), p.split('|')[1] || '']));
        for (const i of r.interaction || []) bump(res.interactions, i.code, expOf(i), modul);
        (r.searchInclude || []).forEach((s, i) => bump(res.includes, s, expOf(r._searchInclude?.[i]), modul));
        (r.searchRevInclude || []).forEach((s, i) => bump(res.revIncludes, s, expOf(r._searchRevInclude?.[i]), modul));
        for (const o of r.operation || []) bump(res.operations, o.name, expOf(o), modul, { definition: o.definition });
        for (const sp of r.searchParam || []) {
          const list = res.params.get(sp.name) || [];
          list.push({ modul, exp: expOf(sp), definition: sp.definition?.split('|')[0], type: sp.type });
          res.params.set(sp.name, list);
        }
      }
    }
  }
}

// ── Suchparameter prüfen und auflösen ────────────────────────────────────────
const stat = { übernommen: 0, ohneDefinition: 0, widerspruch: 0, geprüft: 0 };
function resolveParam(type, name, nennungen) {
  stat.geprüft++;
  const wo = `\`${type}?${name}\``;
  const typen = [...new Set(nennungen.map(n => n.type).filter(Boolean))];
  if (typen.length > 1) {
    note('widerspruch', 'Widersprüche im Typ',
      `${wo}: ${typen.map(t => `\`${t}\` (${nennungen.filter(n => n.type === t).map(n => n.modul).join(', ')})`).join(' ↔ ')}`);
  }
  const gültig = [];
  for (const n of nennungen) {
    if (!n.definition) {
      if (RESULT_PARAMS.has(name)) { gültig.push({ ...n, definition: null }); continue; }
      note('fehler', 'Suchparameter ohne Definition', `${wo} (${n.modul}): keine \`definition\` angegeben`);
      continue;
    }
    const sp = spByUrl.get(n.definition);
    if (!sp) {
      note('fehler', 'Suchparameter mit nicht auflösbarer Definition',
        `${wo} (${n.modul}): \`${n.definition}\` liegt in keinem gepinnten Paket`);
      continue;
    }
    if (sp.status === 'retired') {
      note('fehler', 'Suchparameter mit zurückgezogener Definition',
        `${wo} (${n.modul}): \`${n.definition}\` ist \`retired\``);
      continue;
    }
    const mängel = [];
    if (sp.code !== name) mängel.push(`Definition hat den Code \`${sp.code}\``);
    if (!sp.base.includes(type) && !sp.base.includes('Resource') && !sp.base.includes('DomainResource')) {
      mängel.push(`Definition gilt für ${sp.base.join(', ')}`);
    }
    if (n.type && sp.type !== n.type) mängel.push(`Statement sagt Typ \`${n.type}\`, Definition \`${sp.type}\``);
    if (mängel.length) {
      note('fehler', 'Suchparameter, deren Definition nicht passt',
        `${wo} (${n.modul}): \`${n.definition}\` – ${mängel.join('; ')}`);
      continue;
    }
    gültig.push({ ...n, sp });
  }
  if (!gültig.length) { stat.ohneDefinition++; return null; }

  const defs = [...new Set(gültig.map(g => g.definition))];
  let definition = defs[0];
  if (defs.length > 1) {
    const gleichwertig = new Set(gültig.map(g => `${g.sp?.type}|${norm(g.sp?.expression)}`)).size === 1;
    const liste = defs.map(d => `\`${d}\` (${gültig.filter(g => g.definition === d).map(g => g.modul).join(', ')})`).join(' ↔ ');
    if (!gleichwertig) {
      stat.widerspruch++;
      note('widerspruch', 'Widersprüche in der Definition (nicht übernommen)', `${wo}: ${liste}`);
      return null;
    }
    // Gleichwertige Doppeldefinition: die Definition, die die meisten Module nennen;
    // bei Gleichstand die alphabetisch erste, damit das Ergebnis stabil bleibt.
    const count = d => gültig.filter(g => g.definition === d).length;
    definition = [...defs].sort((a, b) => count(b) - count(a) || a.localeCompare(b))[0];
    note('hinweis', 'Gleichwertige Doppeldefinitionen (eine übernommen)', `${wo}: ${liste} → \`${definition}\``);
  }
  const exp = gültig.reduce((e, g) => stricter(e, g.exp), null);
  stat.übernommen++;
  return { name, definition, type: gültig.find(g => g.definition === definition).sp?.type || gültig[0].type,
    exp, module: [...new Set(gültig.map(g => g.modul))] };
}

// ── Statement bauen ──────────────────────────────────────────────────────────
const expExt = exp => exp ? { extension: [{ url: EXP_URL, valueCode: exp }] } : {};
const sorted = map => [...map.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
const withShadow = (target, key, entries) => {
  if (!entries.length) return;
  target[key] = entries.map(([k]) => k);
  if (entries.some(([, v]) => v.exp)) target['_' + key] = entries.map(([, v]) => v.exp ? expExt(v.exp) : null);
};
const INTERACTION_ORDER = ['read', 'vread', 'search-type', 'history-instance', 'history-type', 'create', 'update', 'patch', 'delete'];

const restResources = [];
for (const [type, res] of sorted(resources)) {
  const out = { ...expExt(res.exp), type, profile: `http://hl7.org/fhir/StructureDefinition/${type}` };

  const profiles = [];
  for (const [url, p] of sorted(res.profiles)) {
    const sd = profileByUrl.get(url);
    const wer = [...p.module].join(', ');
    if (!sd) {
      note('fehler', 'Profile, die es in den gepinnten Paketen nicht gibt', `\`${type}\` (${wer}): \`${url}\``);
      continue;
    }
    if (sd.type !== type) {
      note('fehler', 'Profile am falschen Ressourcentyp', `\`${type}\` (${wer}): \`${url}\` ist ein ${sd.type}-Profil`);
      continue;
    }
    const fremd = [...p.versionen].filter(v => v && v !== sd.version);
    if (fremd.length) {
      note('hinweis', 'Profilversionen, die vom Pin abweichen',
        `\`${url}\`: ${wer} nennt ${fremd.join(', ')}, gepinnt ist ${sd.version}`);
    }
    profiles.push([sd.version ? `${url}|${sd.version}` : url, p]);
  }
  withShadow(out, 'supportedProfile', profiles);

  const inter = [...res.interactions.entries()].sort(([a], [b]) =>
    (INTERACTION_ORDER.indexOf(a) + 99) % 99 - (INTERACTION_ORDER.indexOf(b) + 99) % 99 || a.localeCompare(b));
  if (inter.length) out.interaction = inter.map(([code, v]) => ({ ...expExt(v.exp), code }));

  const params = sorted(res.params).map(([name, n]) => resolveParam(type, name, n)).filter(Boolean);
  if (params.length) {
    out.searchParam = params.map(p => ({ ...expExt(p.exp), name: p.name,
      ...(p.definition ? { definition: p.definition } : {}), type: p.type }));
  }
  withShadow(out, 'searchInclude', sorted(res.includes));
  withShadow(out, 'searchRevInclude', sorted(res.revIncludes));
  const ops = sorted(res.operations);
  if (ops.length) out.operation = ops.map(([name, v]) => ({ ...expExt(v.exp), name, definition: v.definition }));
  restResources.push(out);
}

const rest = { mode: 'server', resource: restResources };
if (restInteractions.size) rest.interaction = sorted(restInteractions).map(([code, v]) => ({ ...expExt(v.exp), code }));
if (restOperations.size) rest.operation = sorted(restOperations).map(([name, v]) => ({ ...expExt(v.exp), name, definition: v.definition }));

const moduleList = quellen.filter(q => !q.informativ).map(q => `${q.modul} ${q.version}`);
const body = {
  resourceType: 'CapabilityStatement',
  id: 'mii-cps-kerndatensatz-complete',
  extension: [{
    url: 'https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-ex-meta-license-codeable',
    valueCodeableConcept: { coding: [{ system: 'http://hl7.org/fhir/spdx-license', code: 'CC-BY-4.0',
      display: 'Creative Commons Attribution 4.0 International' }] }
  }],
  url: `${canonical}/CapabilityStatement/mii-cps-kerndatensatz-complete`,
  version: pkg.version,
  name: 'MII_CPS_Kerndatensatz_Complete',
  title: 'MII CPS Kerndatensatz Complete CapabilityStatement',
  status: 'active',
  experimental: false,
  publisher: 'Medizininformatik Initiative',
  contact: [{ telecom: [{ system: 'url', value: 'https://www.medizininformatik-initiative.de' }] }],
  description: 'Aggregiertes CapabilityStatement des MII Kerndatensatzes, erzeugt aus den CapabilityStatements ' +
    `der in dieser BOM gepinnten Module (${moduleList.join(', ')}). Die Erwartungen SHALL, SHOULD und MAY stammen ` +
    'aus den Modulen; nennen mehrere Module dasselbe, gilt die strengste Angabe. Suchparameter ohne auflösbare ' +
    'Definition und widersprüchliche Angaben sind nicht enthalten.',
  jurisdiction: [{ coding: [{ system: 'urn:iso:std:iso:3166', code: 'DE', display: 'Germany' }] }],
  kind: 'requirements',
  fhirVersion: '4.0.1',
  format: ['xml', 'json'],
  rest: [rest]
};
// Das Datum ändert sich nur, wenn sich der Inhalt ändert: sonst wäre jeder Lauf ein Diff.
const prev = existsSync(join(ROOT, OUT_JSON)) ? readJson(join(ROOT, OUT_JSON)) : null;
const sameAsPrev = prev && JSON.stringify({ ...prev, date: undefined }) === JSON.stringify({ ...body, date: undefined });
const capabilityStatement = {};
for (const [k, v] of Object.entries(body)) {
  capabilityStatement[k] = v;
  if (k === 'experimental') capabilityStatement.date = sameAsPrev ? prev.date : new Date().toISOString().slice(0, 10);
}

// ── Bericht schreiben ────────────────────────────────────────────────────────
const count = exp => restResources.reduce((s, r) => s + (r.searchParam || []).filter(p => (expOf(p) || '–') === exp).length, 0);
const profCount = restResources.reduce((s, r) => s + (r.supportedProfile || []).length, 0);
const ART = { fehler: 'Fehler', widerspruch: 'Widerspruch', hinweis: 'Hinweis' };
const md = [
  '# Aggregiertes CapabilityStatement: Bericht', '',
  '<!-- Generiert von scripts/generate-capability-statement.mjs; nicht von Hand editieren. -->', '',
  `BOM \`${pkg.name}\` ${pkg.version}. Quelle sind die CapabilityStatements der gepinnten Module.`, '',
  '| Kennzahl | Wert |', '|---|---|',
  `| Ressourcentypen | ${restResources.length} |`,
  `| Profile | ${profCount} |`,
  `| Suchparameter übernommen | ${stat.übernommen} von ${stat.geprüft} (SHALL ${count('SHALL')}, SHOULD ${count('SHOULD')}, MAY ${count('MAY')}, ohne Erwartung ${count('–')}) |`,
  `| Suchparameter ohne brauchbare Definition | ${stat.ohneDefinition} |`,
  `| Suchparameter mit Widerspruch | ${stat.widerspruch} |`,
  `| Fehler / Widersprüche / Hinweise | ${report.fehler.length} / ${report.widerspruch.length} / ${report.hinweis.length} |`, '',
  '## Quellen', '', '| Modul | Version | Statement | Ressourcentypen | übernommen |', '|---|---|---|---|---|',
  ...quellen.map(q => `| ${q.modul} | ${q.version} | \`${q.id}\` | ${q.typen} | ${q.informativ ? 'nein (informativ)' : 'ja'} |`), ''
];
for (const art of ['widerspruch', 'fehler', 'hinweis']) {
  for (const [titel, s] of sections) {
    if (s.art !== art) continue;
    md.push(`## ${ART[art]}: ${titel} (${s.zeilen.length})`, '', ...[...s.zeilen].sort().map(z => `- ${z}`), '');
  }
}

const jsonText = JSON.stringify(capabilityStatement, null, 2) + '\n';
const mdText = md.join('\n');
log(`BOM ${pkg.version}: ${restResources.length} Ressourcentypen, ${profCount} Profile, ` +
  `${stat.übernommen}/${stat.geprüft} Suchparameter übernommen`);
log(`Bericht: ${report.fehler.length} Fehler, ${report.widerspruch.length} Widersprüche, ${report.hinweis.length} Hinweise`);

if (args.has('--check')) {
  const stale = [[OUT_JSON, jsonText], [OUT_REPORT, mdText]].filter(([f, t]) =>
    !existsSync(join(ROOT, f)) || readFileSync(join(ROOT, f), 'utf8') !== t).map(([f]) => f);
  if (stale.length) { console.error(`Veraltet: ${stale.join(', ')}`); process.exit(1); }
  log('Eingecheckte Dateien sind aktuell.');
} else {
  writeFileSync(join(ROOT, OUT_JSON), jsonText);
  writeFileSync(join(ROOT, OUT_REPORT), mdText);
  log(`Geschrieben: ${OUT_JSON}, ${OUT_REPORT}`);
}
if (args.has('--strict') && report.fehler.length + report.widerspruch.length > 0) process.exit(1);
