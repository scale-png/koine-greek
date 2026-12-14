import {S} from './store.js';
import {dueCount} from './srs.js';
import * as V from './screens.js';
import {I} from './icons.js';
import {initVoices, speak, stopSpeaking} from './speech.js';
import {openPron, closePron} from './pron.js';

const app  = document.getElementById('app');
const bar  = document.getElementById('topbar');
const tabs = document.getElementById('tabs');

const ROUTES = [
  [/^#\/learn$/,            () => V.learnScreen()],
  [/^#\/lesson\/(.+)$/,     m  => V.lessonScreen(m[1])],
  [/^#\/drill\/(.+)$/,      m  => V.drillScreen(m[1])],
  [/^#\/review$/,           () => V.reviewScreen()],
  [/^#\/read$/,             () => V.readListScreen()],
  [/^#\/read\/(.+)$/,       m  => V.readScreen(m[1])],
  [/^#\/ref$/,              () => V.refScreen()],
  [/^#\/ref\/vocab$/,       () => V.vocabRefScreen()],
  [/^#\/ref\/paradigms$/,   () => V.paradigmRefScreen()],
  [/^#\/ref\/alphabet$/,    () => V.alphabetRefScreen()],
  [/^#\/settings$/,         () => V.settingsScreen()],
];

const TABS = [
  {h:'#/learn',  ic:I.learn,  l:'Learn'},
  {h:'#/review', ic:I.review, l:'Review'},
  {h:'#/read',   ic:I.read,   l:'Read'},
  {h:'#/ref',    ic:I.ref,    l:'Reference'},
];

let current = null;

function resolve(hash){
  for (const [re, fn] of ROUTES){ const m = hash.match(re); if (m) return fn(m); }
  return null;
}

function paint(){
  const hash = location.hash || '#/learn';
  const view = resolve(hash) || V.learnScreen();
  current = view;

  bar.innerHTML = `<div class="topbar-in">
    ${view.back ? `<button class="iconbtn" data-go="${view.back}" aria-label="Back">${I.back}</button>` : `<div style="width:2px"></div>`}
    <h1>${view.title}${view.sub?`<div class="sub">${view.sub}</div>`:''}</h1>
    ${hash.startsWith('#/settings') ? '' : `<button class="iconbtn" data-go="#/settings" aria-label="Settings">${I.sliders}</button>`}
  </div>`;

  app.innerHTML = view.html;
  app.scrollTop = 0; window.scrollTo(0,0);
  /* leaving a screen stops its audio and releases the microphone */
  stopSpeaking(); closePron();
  document.querySelectorAll('.popw').forEach(p=>p.remove());

  const due = dueCount();
  tabs.innerHTML = TABS.map(t=>{
    const on = hash === t.h || (t.h !== '#/learn' && hash.startsWith(t.h));
    const badge = t.h === '#/review' && due ? `<span class="badge">${due>99?'99+':due}</span>` : '';
    return `<button class="tab ${on?'on':''}" data-go="${t.h}"><span class="ic">${t.ic}</span>${t.l}${badge}</button>`;
  }).join('');

  wireGlobal(app); wireGlobal(bar); wireGlobal(tabs);
  view.mount?.(app, paint);
}

function wireGlobal(root){
  root.querySelectorAll('[data-go]').forEach(b=>{
    if (b.dataset.wired) return; b.dataset.wired = '1';
    b.addEventListener('click', e=>{
      e.preventDefault();
      const h = b.dataset.go;
      if (location.hash === h) paint(); else location.hash = h;
    });
  });
  /* Any element carrying data-say speaks its Greek; data-sayit opens the
     record-and-compare panel. Wired once here so no screen has to know how
     either works. */
  root.querySelectorAll('[data-say]').forEach(b=>{
    if (b.dataset.wired) return; b.dataset.wired = '1';
    b.addEventListener('click', e=>{
      e.preventDefault(); e.stopPropagation();
      if (!S.settings.audio) return;
      b.classList.add('speaking');
      speak(b.dataset.say, {rate:S.settings.rate ?? 0.8, onEnd:()=>b.classList.remove('speaking')});
    });
  });
  root.querySelectorAll('[data-sayit]').forEach(b=>{
    if (b.dataset.wired) return; b.dataset.wired = '1';
    b.addEventListener('click', e=>{
      e.preventDefault(); e.stopPropagation();
      openPron(b.dataset.sayit, b.dataset.sayitSub || '');
    });
  });
  root.querySelectorAll('[data-done]').forEach(b=>{
    if (b.dataset.wired) return; b.dataset.wired = '1';
    b.addEventListener('click', ()=>{ S.completeLesson(b.dataset.done, 0); paint(); });
  });
}

addEventListener('hashchange', paint);

document.documentElement.dataset.theme = S.settings.theme;
if (!location.hash) location.hash = '#/learn';
paint();

/* The voice list arrives late in most browsers; repaint once it lands so the
   speak buttons appear rather than being silently inert. */
initVoices().then(v => { if (v) paint(); });

// Offline support. Skipped on localhost so that development reloads are not
// served from a stale cache.
const IS_DEV = ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
if ('serviceWorker' in navigator && !IS_DEV){
  addEventListener('load', ()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
} else if (IS_DEV && 'serviceWorker' in navigator){
  navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister()));
  if (self.caches) caches.keys().then(ks=>ks.forEach(k=>caches.delete(k)));
}
