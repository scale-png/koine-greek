import {inline, esc, attr} from './md.js';
import {canSpeak} from './speech.js';
import {I} from './icons.js';
import {PARADIGMS} from '../data/paradigms.js';
import {LETTERS, DIPHTHONGS, IMPROPER, SCHEME_NOTE} from '../data/alphabet.js';
import {S} from './store.js';

export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

/* ---------- paradigm table ---------- */
export function renderParadigm(id){
  const p = PARADIGMS[id];
  if (!p) return `<div class="card small dim">missing paradigm: ${esc(id)}</div>`;
  let gs = '';
  for (const g of p.groups){
    const head = ['<th></th>', ...g.cols.map(([k,l]) => `<th>${k==='x' ? '' : esc(l)}</th>`)].join('');
    const body = g.rows.map(([rk,rl]) => {
      const tds = g.cols.map(([ck]) => `<td>${esc(g.cells[`${rk}|${ck}`] || '—')}</td>`).join('');
      return `<tr><td>${esc(rl)}</td>${tds}</tr>`;
    }).join('');
    gs += (g.label ? `<div class="glabel">${esc(g.label)}</div>` : '') +
      `<div class="tblwrap" style="margin:0"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  return `<div class="par">
    <div class="par-h"><b>${inline(p.title)}</b></div>
    <div class="par-g">${gs}</div>
    ${p.note ? `<div class="par-note">${inline(p.note)}</div>` : ''}
  </div>`;
}

/* ---------- widgets ---------- */

/* Three schemes now, so the sound is looked up rather than branched on.
   Anything stored before the Byzantine column existed falls back to its own
   value, and an unknown scheme falls back to Erasmian rather than printing
   "undefined". */
export const SCHEMES = [
  {k:'er',  short:'Erasmian',  long:'Erasmian'},
  {k:'koi', short:'Restored',  long:'Restored Koine'},
  {k:'byz', short:'Byzantine', long:'Byzantine (church)'},
];
export const sound = (row, pron) => row[pron] || row.er;

function schemeSeg(short){
  const pron = S.settings.pron;
  return `<div class="seg seg-3" data-pron-seg>${SCHEMES.map(x=>
    `<button data-pron="${x.k}" class="${pron===x.k?'on':''}">${esc(short?x.short:x.long)}</button>`
  ).join('')}</div>`;
}

function alphabetTable(){
  const pron = S.settings.pron;
  return `${schemeSeg(true)}
    <div class="alpha">${LETTERS.map(L=>`
      <div class="alpha-c">
        <div class="l">${esc(L.u)} ${esc(L.l)}${canSpeak() && S.settings.audio !== false
          ? `<button class="say" data-say="${attr(L.l)}" aria-label="Hear ${attr(L.name)}">${I.speak}</button>` : ''}</div>
        <div class="nm">${esc(L.name)} <span class="dim">(${esc(L.tr)})</span></div>
        <div class="s">${esc(sound(L, pron))}</div>
        ${L.note?`<div class="s" style="margin-top:5px">${inline(L.note)}</div>`:''}
      </div>`).join('')}</div>`;
}

function diphthongTable(){
  const pron = S.settings.pron;
  return `<div class="tblwrap"><table><thead><tr><th>Diphthong</th><th>Sound</th><th>Example</th></tr></thead>
    <tbody>${DIPHTHONGS.map(d=>`<tr>
      <td class="gk" style="font-size:18px">${esc(d.d)}</td>
      <td>${esc(sound(d, pron))}</td>
      <td><span class="gk" style="font-size:17px">${esc(d.ex)}</span> <span class="dim small">${esc(d.g)}</span></td>
    </tr>`).join('')}</tbody></table></div>
    <div class="cap">Improper diphthongs (iota subscript)</div>
    <div class="tblwrap"><table><tbody>${IMPROPER.map(d=>`<tr>
      <td class="gk" style="font-size:19px">${esc(d.d)}</td>
      <td><span class="gk" style="font-size:17px">${esc(d.ex)}</span></td>
      <td class="muted small">${esc(d.g)}</td></tr>`).join('')}</tbody></table></div>
    ${SCHEME_NOTE[pron] ? `<p class="small muted">${inline(SCHEME_NOTE[pron])}</p>` : ''}`;
}

const WIDGETS = {'alphabet-table':alphabetTable, 'diphthong-table':diphthongTable};

/* ---------- lesson sections ---------- */
export function renderSections(sections){
  return sections.map(s=>{
    switch(s.t){
      case 'h':   return `<h3>${inline(s.x)}</h3>`;
      case 'p':   return `<p>${inline(s.x)}</p>`;
      case 'ul':  return `<ul>${s.items.map(i=>`<li>${inline(i)}</li>`).join('')}</ul>`;
      case 'ol':  return `<ol>${s.items.map(i=>`<li>${inline(i)}</li>`).join('')}</ol>`;
      case 'box': return `<div class="box ${esc(s.k)}"><div class="bt">${esc(({key:'Key point',warn:'Watch out',tip:'Study tip',hist:'Background'})[s.k]||s.k)}${s.title?' · '+esc(s.title):''}</div><p>${inline(s.x)}</p></div>`;
      case 'ex':  return `<div class="ex">${s.items.map(i=>`<div class="ex-item">
                    <div class="g">${esc(i.gk)}${canSpeak() && S.settings.audio !== false
                      ? `<button class="say" data-say="${attr(i.gk)}" aria-label="Hear it">${I.speak}</button>` : ''}</div>
                    <div class="e">${inline(i.en)}</div>
                    ${i.note?`<div class="n">${inline(i.note)}</div>`:''}</div>`).join('')}</div>`;
      case 'par': return renderParadigm(s.id);
      case 'tbl': return `<div class="tblwrap"><table><thead><tr>${s.head.map(h=>`<th>${inline(h)}</th>`).join('')}</tr></thead>
                    <tbody>${s.rows.map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
                    ${s.caption?`<div class="cap">${inline(s.caption)}</div>`:''}`;
      case 'wgt': return WIDGETS[s.name] ? WIDGETS[s.name]() : '';
      default:    return '';
    }
  }).join('');
}

/* delegated handler for the pronunciation toggle inside lessons */
export function bindPronToggle(root, rerender){
  root.querySelectorAll('[data-pron-seg] button').forEach(b=>{
    b.addEventListener('click', ()=>{
      S.setSetting('pronPicked', true);
      S.setSetting('pron', b.dataset.pron); rerender(); });
  });
}

/* ---------- shared bits ---------- */
export const ring = (pct) => `<div class="ring" style="--p:${Math.round(pct)}"><span>${Math.round(pct)}%</span></div>`;
export const bar  = (pct) => `<div class="bar"><i style="width:${Math.max(0,Math.min(100,pct))}%"></i></div>`;

export function corpusPill(c){
  if (c === 'lxx')  return '<span class="pill lxx">LXX</span>';
  if (c === 'patr') return '<span class="pill patr">Fathers</span>';
  if (c === 'lit')  return '<span class="pill lit">Liturgy</span>';
  return '';
}

export function shuffle(a){
  const r = a.slice();
  for (let i = r.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]]; }
  return r;
}
export const pick = a => a[Math.floor(Math.random()*a.length)];
