// Drill item generation. Every item is one of:
//   {t:'mc',     q, opts:[{html,ok}], why}          — multiple choice, auto-graded
//   {t:'reveal', front, sub, back, cardId}          — recall then self-grade (0/1/2)
import {VOCAB, VOCAB_BY_ID} from '../data/vocab.js';
import {PARADIGMS, flattenParadigm} from '../data/paradigms.js';
import {LETTERS, DIPHTHONGS} from '../data/alphabet.js';
import {esc} from './md.js';
import {shuffle, pick} from './ui.js';
import {S} from './store.js';

const gk = s => `<span class="gk">${esc(s)}</span>`;

/* ---------- vocabulary ---------- */
export function vocabRecognition(v, poolIn){
  const pool = (poolIn && poolIn.length >= 4 ? poolIn : VOCAB).filter(x => x.id !== v.id && x.pos === v.pos);
  const wrong = shuffle(pool.length >= 3 ? pool : VOCAB.filter(x=>x.id!==v.id)).slice(0,3);
  const opts = shuffle([{html: esc(v.gloss), ok:true}, ...wrong.map(w=>({html: esc(w.gloss), ok:false}))]);
  return {t:'mc', q:`<div class="big">${esc(v.lex)}</div>`, qGreek:true, opts,
          why: v.note ? v.note : `${v.gk} — ${v.gloss}`};
}

export function vocabProduction(v){
  return {t:'reveal', cardId:'vocab:'+v.id,
    front: esc(v.gloss), frontEn:true,
    sub: v.pos === 'noun' ? 'noun · give the full lexical form' : v.pos,
    back: `<div class="big">${esc(v.gk)}</div>` +
          (v.note ? `<div class="meta">${esc(v.note)}</div>` : '') +
          (v.der?.length ? `<div class="meta">English: ${esc(v.der.join(', '))}</div>` : '') +
          (v.freq ? `<div class="meta">${v.freq} occurrences in the NT</div>` : '')};
}

/* ---------- parsing ---------- */
export function parseItem(paradigmIds){
  const ids = paradigmIds.filter(id => PARADIGMS[id]);
  const p = PARADIGMS[pick(ids)];
  const cells = flattenParadigm(p).filter(c => c.form && c.form !== '—');
  const target = pick(cells);
  // distractors: other cells of the same paradigm with a different answer
  const others = shuffle(cells.filter(c => c.answer !== target.answer)).slice(0,3);
  const opts = shuffle([{html: esc(target.answer), ok:true},
                        ...others.map(o=>({html: esc(o.answer), ok:false}))]);
  return {t:'mc', q:`<div class="big">${esc(target.form)}</div><div class="meta">${esc(p.title)}</div>`,
          opts, why:`${p.title} — ${target.form} is ${target.answer}.`};
}

/* ---------- produce a form ---------- */
export function formItem(paradigmId){
  const p = PARADIGMS[paradigmId];
  const cells = flattenParadigm(p).filter(c => c.form && c.form !== '—');
  const c = pick(cells);
  return {t:'reveal', cardId:`form:${paradigmId}:${c.rowKey}|${c.colKey}|${c.group}`,
    front: esc(c.answer), frontEn:true, sub: p.title,
    back: `<div class="big">${esc(c.form)}</div>`};
}

/* ---------- translation ---------- */
export function translateItem(it){
  return {t:'reveal', cardId:'tr:'+it.gk,
    front: esc(it.gk), sub: it.hint ? it.hint : 'read it aloud, then check',
    back: `<div class="big en">${esc(it.en)}</div>` + (it.hint?`<div class="meta">${esc(it.hint)}</div>`:'')};
}

/* ---------- alphabet ---------- */
export function alphabetItem(mode){
  const pron = S.settings.pron;
  if (mode === 'diphthong'){
    const d = pick(DIPHTHONGS);
    const others = shuffle(DIPHTHONGS.filter(x=>x.d!==d.d)).slice(0,3);
    return {t:'mc', q:`<div class="big">${esc(d.d)}</div><div class="meta">as in ${esc(d.ex)}</div>`,
      opts: shuffle([{html:esc(pron==='er'?d.er:d.koi), ok:true},
        ...others.map(o=>({html:esc(pron==='er'?o.er:o.koi), ok:false}))]),
      why:`${d.d} — ${pron==='er'?d.er:d.koi}. Example: ${d.ex}, "${d.g}".`};
  }
  if (mode === 'breathing'){
    const items = [
      {q:'ἅγιος', a:'rough — hagios, with an h'},
      {q:'ἀγάπη', a:'smooth — agapē, no h'},
      {q:'ὑπέρ',  a:'rough — hyper. Initial υ is always rough.'},
      {q:'ἐν',    a:'smooth — en'},
      {q:'ῥῆμα',  a:'rough — rhēma. Initial ρ is always rough.'},
      {q:'οὐρανός', a:'smooth — ouranos; the mark sits on the second vowel of the diphthong'},
      {q:'εἷς',   a:'rough — heis, "one"'},
      {q:'εἰς',   a:'smooth — eis, "into"'},
    ];
    const it = pick(items);
    const others = shuffle(items.filter(x=>x.a!==it.a)).slice(0,3);
    return {t:'mc', q:`<div class="big">${esc(it.q)}</div><div class="meta">which breathing, and what does it do?</div>`,
      opts: shuffle([{html:esc(it.a), ok:true}, ...others.map(o=>({html:esc(o.a), ok:false}))]),
      why:`${it.q} — ${it.a}`};
  }
  const L = pick(LETTERS);
  const others = shuffle(LETTERS.filter(x=>x.name!==L.name)).slice(0,3);
  if (mode === 'sound'){
    return {t:'mc', q:`<div class="big">${esc(L.l)}</div><div class="meta">${esc(L.name)}</div>`,
      opts: shuffle([{html:esc(pron==='er'?L.er:L.koi), ok:true},
        ...others.map(o=>({html:esc(pron==='er'?o.er:o.koi), ok:false}))]),
      why:`${L.name} (${L.tr}) — ${pron==='er'?L.er:L.koi}${L.note?'. '+L.note:''}`};
  }
  return {t:'mc', q:`<div class="big">${esc(L.u)} ${esc(L.l)}</div>`,
    opts: shuffle([{html:esc(L.name), ok:true}, ...others.map(o=>({html:esc(o.name), ok:false}))]),
    why:`${L.u} ${L.l} is ${L.name}, transliterated ${L.tr}.`};
}

/* ---------- comprehension check ---------- */
export function checkItem(c){
  return {t:'mc', q:`<div class="big en" style="font-size:19px">${esc(c.q)}</div>`,
    opts: c.opts.map((o,i)=>({html: esc(o), ok: i === c.a})), noShuffle:true, why:c.why};
}

/* ---------- build a lesson's drill queue ---------- */
export function buildLessonQueue(lesson){
  const q = [];
  const pool = (lesson.vocab||[]).map(id=>VOCAB_BY_ID[id]).filter(Boolean);
  for (const d of (lesson.drills||[])){
    switch(d.kind){
      case 'vocab':
        for (const v of pool){ q.push(vocabRecognition(v, pool)); }
        for (const v of pool){ q.push(vocabProduction(v)); }
        break;
      case 'parse':
        for (let i=0;i<Math.min(8, 4 + d.paradigms.length);i++) q.push(parseItem(d.paradigms));
        break;
      case 'form':
        for (let i=0;i<5;i++) q.push(formItem(d.paradigm));
        break;
      case 'translate':
        for (const it of d.items) q.push(translateItem(it));
        break;
      case 'alphabet':
        for (let i=0;i<6;i++) q.push(alphabetItem(d.mode));
        break;
    }
  }
  for (const c of (lesson.check||[])) q.push(checkItem(c));
  return q;
}

/* ---------- build an item from a due SRS card ---------- */
export function itemForCard(card){
  const [kind, ...rest] = card.id.split(':');
  const ref = rest.join(':');
  if (kind === 'vocab'){
    const v = VOCAB_BY_ID[ref];
    return v ? vocabProduction(v) : null;
  }
  if (kind === 'form'){
    const [pid, slot] = [ref.split(':')[0], ref.split(':').slice(1).join(':')];
    const p = PARADIGMS[pid]; if (!p) return null;
    const [rowKey, colKey, group] = slot.split('|');
    const c = flattenParadigm(p).find(x => x.rowKey===rowKey && x.colKey===colKey && (x.group||'')===(group||''));
    if (!c) return null;
    return {t:'reveal', cardId:card.id, front:esc(c.answer), frontEn:true, sub:p.title,
            back:`<div class="big">${esc(c.form)}</div>`};
  }
  if (kind === 'tr'){
    return {t:'reveal', cardId:card.id, front:esc(ref), sub:'translate, then check',
            back:`<div class="big en">${esc(card.en || '—')}</div>`};
  }
  return null;
}
