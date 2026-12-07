// Validates every motion file in js/motions/ — run:  node tools/check-motions.js
//
// Motion schema (see js/motions/homework.js for a full example):
//   id, tier (1-3), icon, color, title, motion, motionId, context, contextId, keywords[]
//   rivals.pro / rivals.con: { name, school, g ('m'|'f'), look }
//   hooks[]: { t, ok (0|1|2), why }   — at least one ok:2 and one ok:0
//   fact, vague, offTopic             — decoy theses / decoy point
//   docs[3]: { id, kind ('news'|'report'|'forum'), icon, src, title, meta,
//              s[]: { id, side ('pro'|'con'|'none'), weak?, t, why } }
//   pro / con: { thesis, reit, reitNew, hype,
//                args[3]: { id, point, ev (id of a strong sentence for this side), exp, badExp,
//                           strike, hedge, reb (rebuttal from the OTHER side), trap, trapWhy },
//                fallacies[2]: { t, type (key of FALLACIES) } }
//   vocab: { word: { d, id, ex } }
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, window: {}, document: { addEventListener() {} }, localStorage: { getItem: () => null, setItem() {} } };
vm.createContext(ctx);
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8') + '\n;this.MOTIONS=MOTIONS;this.FALLACIES=typeof FALLACIES!=="undefined"?FALLACIES:this.FALLACIES;this.checkWriting=typeof checkWriting!=="undefined"?checkWriting:this.checkWriting;', ctx, { filename: f });
load('js/core.js'); load('js/data.js');
fs.readdirSync(path.join(root, 'js/motions')).filter((f) => f.endsWith('.js')).forEach((f) => load('js/motions/' + f));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let errors = 0, warns = 0;
const err = (id, msg) => { errors++; console.log(`✗ ${id}: ${msg}`); };
const warn = (id, msg) => { warns++; console.log(`! ${id}: ${msg}`); };
const need = (id, o, keys, where) => keys.forEach((k) => { if (o == null || o[k] == null || o[k] === '') err(id, `missing ${where}.${k}`); });
const ids = new Set();
ctx.MOTIONS.forEach((m) => {
  const id = m.id || '(no id)';
  if (ids.has(id)) err(id, 'duplicate id'); ids.add(id);
  if (!html.includes(`js/motions/${id}.js`)) err(id, `index.html has no <script src="js/motions/${id}.js">`);
  need(id, m, ['tier', 'icon', 'color', 'title', 'motion', 'motionId', 'context', 'contextId', 'keywords', 'rivals', 'hooks', 'fact', 'vague', 'offTopic', 'docs', 'pro', 'con'], 'motion');
  ['pro', 'con'].forEach((s) => need(id, m.rivals && m.rivals[s], ['name', 'school', 'g', 'look'], 'rivals.' + s));
  if (!m.hooks.some((h) => h.ok === 2) || !m.hooks.some((h) => h.ok === 0)) err(id, 'hooks need at least one ok:2 and one ok:0');
  m.hooks.forEach((h, i) => need(id, h, ['t', 'why'], `hooks[${i}]`));
  const sent = {};
  if (m.docs.length !== 3) warn(id, 'expected 3 docs');
  if (!m.docs.some((d) => d.kind === 'forum')) err(id, 'needs a forum doc (used by the source-reliability question)');
  m.docs.forEach((d) => {
    need(id, d, ['id', 'kind', 'icon', 'src', 'title', 'meta', 's'], 'doc');
    d.s.forEach((x) => {
      need(id, x, ['id', 'side', 't', 'why'], `doc ${d.id} sentence`);
      if (sent[x.id]) err(id, `duplicate sentence id ${x.id}`); sent[x.id] = x;
      if (!['pro', 'con', 'none'].includes(x.side)) err(id, `sentence ${x.id} has bad side "${x.side}"`);
      if (d.kind === 'forum' && !x.weak) err(id, `forum sentence ${x.id} should be weak:true`);
      if (d.kind === 'forum' && !/^@\S+: /.test(x.t)) err(id, `forum sentence ${x.id} must start with "@user: "`);
    });
  });
  if (!m.docs.some((d) => d.s.some((x) => x.side === 'none' && !x.weak))) err(id, 'needs a non-forum side:"none" sentence (irrelevant decoy)');
  ['pro', 'con'].forEach((s) => {
    const S = m[s];
    need(id, S, ['thesis', 'reit', 'reitNew', 'hype', 'args', 'fallacies'], s);
    if (!/^(In conclusion|To sum up),/.test(S.reit)) warn(id, `${s}.reit should start with "In conclusion," or "To sum up,"`);
    if (S.args.length !== 3) err(id, `${s} needs exactly 3 args`);
    S.args.forEach((a, i) => {
      need(id, a, ['id', 'point', 'ev', 'exp', 'badExp', 'strike', 'hedge', 'reb', 'trap', 'trapWhy'], `${s}.args[${i}]`);
      const e = sent[a.ev];
      if (!e) err(id, `${s}.args[${i}].ev "${a.ev}" is not a sentence id`);
      else if (e.side !== s || e.weak) err(id, `${s}.args[${i}].ev "${a.ev}" must be a strong ${s} sentence`);
    });
    if (new Set(S.args.map((a) => a.ev)).size !== 3) err(id, `${s} args must use 3 different evidence sentences`);
    if (S.fallacies.length < 2) err(id, `${s} needs 2 fallacies`);
    S.fallacies.forEach((f, i) => { if (!ctx.FALLACIES[f.type]) err(id, `${s}.fallacies[${i}] unknown type "${f.type}"`); });
    // the model sentences should pass the writing checker the students use
    const ct = ctx.checkWriting(S.thesis, 'thesis', m), cr = ctx.checkWriting(S.reit, 'reit', m, S.thesis);
    ct.checks.filter((c) => !c.ok).forEach((c) => warn(id, `${s}.thesis fails check: ${c.label}`));
    cr.checks.filter((c) => !c.ok).forEach((c) => warn(id, `${s}.reit fails check: ${c.label}`));
  });
  if (!m.docs.some((d) => d.s.some((x) => x.weak && x.side === 'pro')) || !m.docs.some((d) => d.s.some((x) => x.weak && x.side === 'con'))) warn(id, 'add a weak sentence for each side (used as a decoy)');
});
console.log(`\n${ctx.MOTIONS.length} motions checked: ${errors} error(s), ${warns} warning(s).`);
process.exit(errors ? 1 : 0);
