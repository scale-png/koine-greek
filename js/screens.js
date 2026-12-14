import {UNITS, LESSONS, LESSON_BY_ID, nextLesson, lessonIndex, LESSON_ORDER} from '../data/curriculum.js';
import {VOCAB, VOCAB_BY_ID} from '../data/vocab.js';
import {PARADIGM_LIST, PARADIGMS} from '../data/paradigms.js';
import {PASSAGES, PASSAGE_BY_ID} from '../data/reader.js';
import {LETTERS, DIPHTHONGS} from '../data/alphabet.js';
import {S} from './store.js';
import {dueCards, dueCount, ensureCards, grade, newCard, cardStats} from './srs.js';
import {inline, esc, attr} from './md.js';
import {speak, speakWords, stopSpeaking, canSpeak, voiceName} from './speech.js';
import {openPron} from './pron.js';
import {renderSections, renderParadigm, bindPronToggle, bar, corpusPill, shuffle} from './ui.js';
import {buildLessonQueue, itemForCard} from './drills.js';
import {I} from './icons.js';

export const go = (h) => { location.hash = h; };

/* Audio affordances appear only when there is a voice and audio is on, so a
   device without a Greek voice shows no dead buttons. */
export const audioOn = () => canSpeak() && S.settings.audio !== false;
export const sayBtn = (text, cls = 'say') =>
  audioOn() ? `<button class="${cls}" data-say="${attr(text)}" aria-label="Hear it">${I.speak}</button>` : '';
export const pronBtn = (text, sub = '') =>
  audioOn() ? `<button class="say" data-sayit="${attr(text)}" data-sayit-sub="${attr(sub)}" aria-label="Say it yourself">${I.mic}</button>` : '';

/* ============================ LEARN ============================ */
export function learnScreen(){
  const done = S.doneCount(), total = LESSONS.length;
  const nextId = LESSON_ORDER.find(id => !S.isDone(id)) || LESSON_ORDER[LESSON_ORDER.length-1];
  const nextL = LESSON_BY_ID[nextId];
  const due = dueCount();

  let html = `<div class="wrap">
    <div class="card nb">
      <div class="xs" style="color:var(--accent)">Your course</div>
      <div style="font-size:31px;font-weight:500;margin-top:1px;line-height:1.1">${done} of ${total} lessons</div>
      <div class="small muted" style="font-style:italic">${S.stats.streak>0?`${S.stats.streak}-day streak · `:''}${S.todayCount()} reviews today</div>
      <div style="margin-top:17px">${bar(done/total*100)}</div>
    </div>

    <button class="card tight" style="width:100%;text-align:left;display:block" data-go="#/lesson/${nextId}">
      <div class="xs" style="color:var(--accent)">${done? 'Continue' : 'Start here'}</div>
      <div style="font-size:16px;font-weight:600;margin-top:3px">${esc(nextL.title)}</div>
      <div class="small dim">Unit ${nextL.unitN} · ${esc(nextL.unitTitle)} · ~${nextL.min} min</div>
    </button>

    ${due ? `<button class="card tight" style="width:100%;text-align:left;display:block;border-color:var(--accent-dim)" data-go="#/review">
      <div class="spread"><div>
        <div class="xs" style="color:var(--accent)">Review due</div>
        <div style="font-size:16px;font-weight:600;margin-top:3px">${due} card${due===1?'':'s'} waiting</div>
        <div class="small dim">Spaced repetition keeps what you have learned</div>
      </div><div class="mk" style="color:var(--accent);flex:none;width:23px">${I.review}</div></div>
    </button>` : ''}
  `;

  for (const u of UNITS){
    const uDone = u.lessons.filter(l=>S.isDone(l.id)).length;
    html += `<div class="unit">
      <div class="unit-n">Unit ${u.n} · ${uDone}/${u.lessons.length}</div>
      <h2>${esc(u.title)}</h2>
      <p class="blurb">${inline(u.blurb)}</p>`;
    for (const l of u.lessons){
      const isDone = S.isDone(l.id), isNow = l.id === nextId;
      html += `<button class="lesson ${isDone?'done':''} ${isNow?'now':''}" data-go="#/lesson/${l.id}">
        <div class="mark">${isDone?'✓':(lessonIndex(l.id)+1)}</div>
        <div class="t"><b>${esc(l.title)}</b><span>~${l.min} min${l.reading?' · reading':''}</span></div>
        <div class="go">›</div>
      </button>`;
    }
    html += `</div>`;
  }
  html += `</div>`;
  return {title:'Koine Greek', sub:'from zero', html};
}

/* ============================ LESSON ============================ */
export function lessonScreen(id){
  const l = LESSON_BY_ID[id];
  if (!l) return notFound();
  const render = () => `<div class="wrap lesson-body">
      <div class="xs">Unit ${l.unitN} · ${esc(l.unitTitle)}</div>
      <h3 style="margin-top:6px;font-size:24px">${esc(l.title)}</h3>
      ${renderSections(l.sections)}
      ${l.vocab?.length ? vocabBlock(l.vocab) : ''}
      ${l.reading ? readingPrompt(l.reading) : ''}
      <div class="lesson-foot">
        <button class="btn" data-go="#/drill/${l.id}">Practise this lesson →</button>
        ${S.isDone(l.id) ? `<div class="center small dim" style="margin-top:8px">Completed</div>`
          : `<button class="btn ghost" style="margin-top:8px" data-done="${l.id}">Mark as read without drilling</button>`}
      </div>
    </div>`;
  return {title:l.title, sub:`Unit ${l.unitN}`, back:'#/learn', html:render(),
    mount(root, rerender){ bindPronToggle(root, rerender); }};
}

/* The citation form is lexicon convention, not something anyone guesses.
   It is explained in u0l5, but the vocabulary lists arrive before that
   lesson does, so the key travels with them — shut by default, because
   it is noise once you know it. */
const ENTRY_KEY = `<details class="lexkey">
  <summary>How to read these entries</summary>
  <div class="lexkey-b">
    <p><span class="gk">θεός</span>, <span class="gk">-οῦ</span>, <span class="gk">ὁ</span> is three pieces of information, not one word.</p>
    <p><b><span class="gk">θεός</span></b> — the form you look a word up under: nominative singular.</p>
    <p><b><span class="gk">-οῦ</span></b> — how the genitive singular ends (<span class="gk">θεοῦ</span>). The genitive is printed because it exposes the stem, and the stem is what every other ending attaches to. <span class="gk">σάρξ</span> alone would never tell you its stem is <span class="gk">σαρκ-</span>; <span class="gk">σάρξ, σαρκός</span> does.</p>
    <p><b><span class="gk">ὁ</span></b> — the article, which is how Greek states gender: <span class="gk">ὁ</span> masculine, <span class="gk">ἡ</span> feminine, <span class="gk">τό</span> neuter. Gender is a property of the word, not of its meaning, so it has to be learned with it.</p>
    <p>Those three together are enough to inflect the noun. Learning only "<span class="gk">θεός</span> = God" leaves you unable to recognise it in any other case.</p>
    <p class="dim">The rest of each entry is optional help: English words descended from it, and roughly how often it turns up in the New Testament, which is a fair guide to how much it is worth knowing cold.</p>
  </div>
</details>`;

function vocabBlock(ids){
  const vs = ids.map(i=>VOCAB_BY_ID[i]).filter(Boolean);
  return `<h3>New vocabulary (${vs.length})</h3>
    ${ENTRY_KEY}
    <div class="ex">${vs.map(v=>`<div class="ex-item">
      <div class="g">${esc(v.gk)}${corpusPill(v.corpus)}</div>
      <div class="e">${esc(v.gloss)}</div>
      ${v.note?`<div class="n">${inline(v.note)}</div>`:''}
      ${v.der?.length?`<div class="n">English relatives: ${esc(v.der.join(', '))}</div>`:''}
      ${v.freq?`<div class="n dim">${v.freq}× in the NT</div>`:''}
    </div>`).join('')}</div>`;
}

function readingPrompt(pid){
  const p = PASSAGE_BY_ID[pid];
  return `<h3>Reading</h3>
    <button class="card tight" style="width:100%;text-align:left;display:block;border-color:var(--accent-dim)" data-go="#/read/${pid}">
      <div class="xs" style="color:var(--accent)">${esc(p.ref)}</div>
      <div style="font-size:16px;font-weight:600;margin-top:3px">${esc(p.title)}</div>
      <div class="small dim">${inline(p.blurb)}</div>
    </button>`;
}

/* ============================ DRILL / REVIEW ============================ */
export function drillScreen(id){
  const l = LESSON_BY_ID[id];
  if (!l) return notFound();
  const queue = buildLessonQueue(l);
  ensureCards('vocab', l.vocab||[]);
  return sessionScreen({
    title:'Practice', sub:esc(l.title), back:'#/lesson/'+id, queue,
    onFinish(correct, total){
      S.completeLesson(id, total ? Math.round(correct/total*100) : 100);
      const nxt = nextLesson(id);
      return `<div class="empty">
        <div class="em">${I.check}</div>
        <div style="font-size:21px;font-weight:650;color:var(--ink)">${correct} / ${total}</div>
        <p class="muted" style="max-width:320px;margin:8px auto 20px">Lesson complete. These words and forms are now in your review queue and will come back over the next few days.</p>
        <button class="btn" data-go="${nxt?`#/lesson/${nxt}`:'#/learn'}">${nxt?'Next lesson →':'Back to the course'}</button>
        <button class="btn ghost" style="margin-top:10px" data-go="#/learn">Course overview</button>
      </div>`;
    }});
}

export function reviewScreen(){
  const cards = dueCards().slice(0, 40);
  const queue = cards.map(c => { const it = itemForCard(c); return it ? {...it, cardId:c.id} : null; }).filter(Boolean);
  if (!queue.length){
    const st = cardStats();
    return {title:'Review', sub:'spaced repetition', html:`<div class="wrap"><div class="empty">
      <div class="em">${I.moon}</div>
      <div style="font-size:19px;font-weight:600;color:var(--ink)">Nothing due</div>
      <p class="muted" style="max-width:330px;margin:8px auto 18px">You are up to date. ${st.tomorrow} card${st.tomorrow===1?'':'s'} come back tomorrow.</p>
      <button class="btn" data-go="#/learn">Carry on with the course</button>
    </div></div>`};
  }
  return sessionScreen({title:'Review', sub:`${queue.length} due`, back:'#/learn', queue,
    onFinish:(c,t)=>`<div class="empty"><div class="em">${I.check}</div>
      <div style="font-size:21px;font-weight:650;color:var(--ink)">${c} / ${t}</div>
      <p class="muted" style="max-width:320px;margin:8px auto 20px">Review done. ${dueCount()} still due.</p>
      <button class="btn" data-go="#/learn">Done</button>
      ${dueCount()?`<button class="btn ghost" style="margin-top:10px" data-go="#/review" data-reload="1">Keep going</button>`:''}
    </div>`});
}

/* generic question-session engine */
function sessionScreen({title, sub, back, queue, onFinish}){
  let i = 0, correct = 0, answered = false;
  const results = new Array(queue.length).fill(null);

  const counter = () => `<div class="counter">${queue.map((_,k)=>
    `<i class="${results[k]==='ok'?'ok':results[k]==='no'?'no':k===i?'on':''}"></i>`).join('')}</div>`;

  function body(){
    if (i >= queue.length) return onFinish(correct, queue.length);
    const it = queue[i];
    if (it.t === 'mc'){
      return `${counter()}
        <div class="prompt"><div class="${it.qGreek?'':''}">${it.q}</div></div>
        <div data-opts>${it.opts.map((o,k)=>`<button class="opt" data-opt="${k}">${o.html}</button>`).join('')}</div>
        <div data-after></div>`;
    }
    return `${counter()}
      <div class="prompt">
        <div class="big ${it.frontEn?'en':''}">${it.front}</div>
        ${it.sub?`<div class="meta">${esc(it.sub)}</div>`:''}
      </div>
      <div data-back class="hidden"><div class="prompt">${it.back}</div></div>
      <button class="btn sub" data-show>Show answer</button>
      <div data-grade class="hidden">
        <div class="grade">
          <button class="g0" data-g="0"><b>✕</b>Again</button>
          <button class="g1" data-g="1"><b>~</b>Hard</button>
          <button class="g2" data-g="2"><b>✓</b>Good</button>
        </div>
      </div>`;
  }

  return {title, sub, back, html:`<div class="wrap drill" data-session>${body()}</div>`,
    mount(root, rerender){
      const host = root.querySelector('[data-session]');
      // answered is cleared on every redraw: a stray tap on the outgoing
      // question (the old buttons stay on screen for the 120ms hand-off)
      // must not leave the next question unanswerable.
      /* Whatever the question happens to be, if a prompt block holds Greek it
         gets a voice. Done by reading the rendered text rather than threading
         a say-string through every generator in drills.js. */
      const GREEK_RE = /[Ͱ-Ͽἀ-῿]/;
      function addPromptAudio(){
        if (!audioOn()) return;
        host.querySelectorAll('.prompt').forEach(p=>{
          if (p.querySelector('.prompt-acts')) return;
          const el = p.querySelector('.big') || p;
          const text = (el.textContent || '').trim();
          if (!GREEK_RE.test(text)) return;
          const acts = document.createElement('div');
          acts.className = 'prompt-acts';
          acts.innerHTML = `<button class="chip" data-hear>${I.speak}Hear it</button>
            <button class="chip" data-mine>${I.mic}Say it</button>`;
          p.appendChild(acts);
          acts.querySelector('[data-hear]').addEventListener('click', ()=>speak(text, {rate:S.settings.rate ?? 0.8}));
          acts.querySelector('[data-mine]').addEventListener('click', ()=>openPron(text));
        });
      }

      const redraw = () => { answered = false; host.innerHTML = body(); wire(); addPromptAudio(); };

      function advance(ok){
        results[i] = ok ? 'ok' : 'no';
        if (ok) correct++;
        S.logReview(ok);
        i++;
        setTimeout(redraw, 120);
      }

      function wire(){
        if (i >= queue.length){
          // The finish panel is drawn into the live session, after the router
          // has already wired the page, so its buttons need wiring here.
          host.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click', ()=>{
            const h = b.dataset.go;
            if (location.hash === h) rerender(); else location.hash = h;
          }));
          return;
        }
        const it = queue[i];

        host.querySelectorAll('[data-opt]').forEach(b=>b.addEventListener('click', ()=>{
          if (answered) return; answered = true;
          const k = +b.dataset.opt, ok = it.opts[k].ok;
          host.querySelectorAll('[data-opt]').forEach((x,xi)=>{
            if (it.opts[xi].ok) x.classList.add('ok');
            else if (xi===k) x.classList.add('no');
          });
          const after = host.querySelector('[data-after]');
          after.innerHTML = `${it.why?`<div class="why">${inline(it.why)}</div>`:''}
            <button class="btn" data-next>Continue</button>`;
          after.querySelector('[data-next]').addEventListener('click', ()=>{ answered=false; advance(ok); });
          after.querySelector('[data-next]').focus();
        }));

        const showBtn = host.querySelector('[data-show]');
        if (showBtn) showBtn.addEventListener('click', ()=>{
          host.querySelector('[data-back]').classList.remove('hidden');
          host.querySelector('[data-grade]').classList.remove('hidden');
          showBtn.classList.add('hidden');
          addPromptAudio();   // the answer may be the Greek side
        });

        host.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click', ()=>{
          const g = +b.dataset.g;
          if (it.cardId){
            let c = S.card(it.cardId);
            if (!c){ c = newCard(it.cardId, it.cardId.split(':')[0], it.cardId.split(':').slice(1).join(':')); }
            if (it.cardId.startsWith('tr:') && !c.en) c.en = it.back.replace(/<[^>]+>/g,'').trim();
            S.putCard(it.cardId, grade(c, g));
          }
          advance(g > 0);
        }));
      }
      wire(); addPromptAudio();
    }};
}

/* ============================ READER ============================ */
export function readListScreen(){
  return {title:'Read', sub:'texts with parsing', html:`<div class="wrap">
    <p class="muted small" style="margin:14px 0">Tap any word to see its lexical form, parsing and gloss. Read each verse aloud before you look at the English.</p>
    ${PASSAGES.map(p=>`<button class="card tight" style="width:100%;text-align:left;display:block" data-go="#/read/${p.id}">
      <div class="xs" style="color:var(--accent)">${esc(p.ref)}${corpusPill(p.corpus)}</div>
      <div style="font-size:16px;font-weight:600;margin-top:3px">${esc(p.title)}</div>
      <div class="small dim">${inline(p.blurb)}</div>
      <div class="small dim" style="margin-top:6px">Unit ${p.unit} · ${p.verses.length} ${p.verses.length===1?'passage':'verses'}</div>
    </button>`).join('')}
  </div>`};
}

export function readScreen(id){
  const p = PASSAGE_BY_ID[id];
  if (!p) return notFound();
  let showEn = false;
  const render = () => `<div class="wrap" style="padding-bottom:30px">
      <div class="xs" style="margin-top:12px">${esc(p.ref)}${corpusPill(p.corpus)}</div>
      <h3 style="font-size:21px;margin:4px 0 6px">${esc(p.title)}</h3>
      <p class="small muted">${inline(p.blurb)}</p>
      <div class="seg"><button data-en="0" class="${showEn?'':'on'}">Greek only</button><button data-en="1" class="${showEn?'on':''}">With English</button></div>
      ${p.verses.map((v,vi)=>`<div class="rd-verse">
        <div class="rd-head">
          <div class="rd-n">${esc(v.label || `${p.ref.split(':')[0].trim()}:${v.n}`)}</div>
          ${audioOn()?`<button class="say" data-verse="${vi}" aria-label="Hear this verse">${I.speak}</button>`:''}
        </div>
        <div class="rd-gk">${v.words.map((w,wi)=>
          `<span class="rd-w ${S.wordSeen(p.id, vi*100+wi)?'seen':''}" data-w="${vi}.${wi}">${esc(w.w)}</span>`).join(' ')}</div>
        ${showEn?`<div class="rd-en">${esc(v.en)}</div>`:''}
      </div>`).join('')}
      ${p.notes?.length?`<h3>Notes</h3><div class="stack">${p.notes.map(n=>`<p class="small muted">${inline(n)}</p>`).join('')}</div>`:''}
      <div style="margin-top:20px"><button class="btn ghost" data-go="#/read">All texts</button></div>
    </div>`;

  return {title:p.title, sub:p.ref, back:'#/read', html:render(),
    mount(root, rerender){
      root.querySelectorAll('[data-en]').forEach(b=>b.addEventListener('click',()=>{ showEn = b.dataset.en==='1'; rerender(); }));

      /* Speak a verse and light each word as the voice reaches it. */
      let speakingVerse = null;
      root.querySelectorAll('[data-verse]').forEach(btn=>btn.addEventListener('click', ()=>{
        const vi = +btn.dataset.verse;
        const spans = [...root.querySelectorAll(`[data-w^="${vi}."]`)];
        const clear = ()=>{ spans.forEach(s=>s.classList.remove('now')); btn.classList.remove('speaking'); };
        if (speakingVerse === vi){ stopSpeaking(); clear(); speakingVerse = null; return; }
        root.querySelectorAll('.rd-w.now').forEach(s=>s.classList.remove('now'));
        root.querySelectorAll('.say.speaking').forEach(s=>s.classList.remove('speaking'));
        speakingVerse = vi; btn.classList.add('speaking');
        speakWords(p.verses[vi].words.map(w=>w.w), {
          rate: S.settings.rate ?? 0.8,
          onIndex: i => { spans.forEach(s=>s.classList.remove('now')); if (i>=0) spans[i]?.classList.add('now'); },
          onEnd: () => { clear(); speakingVerse = null; },
        });
      }));

      let pop = null;
      root.querySelectorAll('[data-w]').forEach(span=>span.addEventListener('click', ()=>{
        const [vi,wi] = span.dataset.w.split('.').map(Number);
        const w = p.verses[vi].words[wi];
        S.markWord(p.id, vi*100+wi);
        root.querySelectorAll('.rd-w.sel').forEach(x=>x.classList.remove('sel'));
        span.classList.add('sel','seen');
        pop?.remove();
        pop = document.createElement('div');
        pop.className = 'popw';
        pop.innerHTML = `<div class="spread"><div>
            <div class="w">${esc(w.w)}</div>
            <div class="lx">${esc(w.l)}</div>
            <div class="ps">${esc(w.p)}</div>
            <div class="gl">${esc(w.g)}</div>
          </div><button class="iconbtn" data-x aria-label="Close">${I.close}</button></div>
          ${audioOn()?`<div class="pop-acts">
            <button class="chip" data-hear>${I.speak}Hear it</button>
            <button class="chip" data-mine>${I.mic}Say it</button>
          </div>`:''}`;
        document.body.appendChild(pop);
        pop.querySelector('[data-x]').addEventListener('click', ()=>{ pop.remove(); pop=null; span.classList.remove('sel'); });
        pop.querySelector('[data-hear]')?.addEventListener('click', ()=>speak(w.w, {rate:S.settings.rate ?? 0.8}));
        pop.querySelector('[data-mine]')?.addEventListener('click', ()=>{ pop?.remove(); pop=null; openPron(w.w, `${w.l} · ${w.g}`); });
      }));
    }};
}

/* ============================ REFERENCE ============================ */
export function refScreen(){
  const st = cardStats();
  return {title:'Reference', sub:'look anything up', html:`<div class="wrap">
    <button class="card tight" style="width:100%;text-align:left;display:block" data-go="#/ref/vocab">
      <div style="font-size:16px;font-weight:600">Vocabulary</div>
      <div class="small dim">${VOCAB.length} words, searchable, by frequency</div></button>
    <button class="card tight" style="width:100%;text-align:left;display:block" data-go="#/ref/paradigms">
      <div style="font-size:16px;font-weight:600">Paradigms</div>
      <div class="small dim">${PARADIGM_LIST.length} tables — nouns, verbs, participles, pronouns</div></button>
    <button class="card tight" style="width:100%;text-align:left;display:block" data-go="#/ref/alphabet">
      <div style="font-size:16px;font-weight:600">Alphabet and sounds</div>
      <div class="small dim">Letters, diphthongs, breathings, all three pronunciations</div></button>
    <hr class="sep">
    <div class="xs">Your memory</div>
    <div class="stat">
      <div class="s"><b>${st.total}</b><span>cards</span></div>
      <div class="s"><b>${st.due}</b><span>due now</span></div>
      <div class="s"><b>${st.mature}</b><span>mature</span></div>
      <div class="s"><b>${S.stats.reviews?Math.round(S.stats.correct/S.stats.reviews*100):0}%</b><span>accuracy</span></div>
    </div>
    <button class="card tight" style="width:100%;text-align:left;display:block" data-go="#/settings">
      <div style="font-size:16px;font-weight:600">Settings</div>
      <div class="small dim">Theme, pronunciation, your data</div></button>
  </div>`};
}

export function vocabRefScreen(){
  let q = '', sort = 'freq', filter = 'all';
  const render = () => {
    let list = VOCAB.slice();
    if (filter !== 'all') list = list.filter(v=>v.corpus===filter);
    if (q){
      const t = q.toLowerCase();
      list = list.filter(v => v.lex.includes(q) || v.gk.includes(q) ||
        v.gloss.toLowerCase().includes(t) || (v.der||[]).some(d=>d.toLowerCase().includes(t)));
    }
    list.sort(sort==='freq' ? (a,b)=>b.freq-a.freq
            : sort==='unit' ? (a,b)=>a.unit-b.unit || b.freq-a.freq
            : (a,b)=>a.lex.localeCompare(b.lex,'el'));
    return `<div class="wrap">
      <input class="srch" placeholder="Search Greek or English…" value="${esc(q)}" data-q>
      ${ENTRY_KEY}
      <div class="seg">
        <button data-sort="freq" class="${sort==='freq'?'on':''}">Frequency</button>
        <button data-sort="unit" class="${sort==='unit'?'on':''}">Unit</button>
        <button data-sort="abc" class="${sort==='abc'?'on':''}">A–Ω</button>
      </div>
      <div class="seg">
        <button data-f="all" class="${filter==='all'?'on':''}">All</button>
        <button data-f="gnt" class="${filter==='gnt'?'on':''}">NT</button>
        <button data-f="lxx" class="${filter==='lxx'?'on':''}">LXX</button>
        <button data-f="patr" class="${filter==='patr'?'on':''}">Fathers</button>
      </div>
      <div class="small dim" style="margin:6px 0 2px">${list.length} words</div>
      ${list.map(v=>{
        const card = S.card('vocab:'+v.id);
        return `<div class="vrow">
          <div class="vg"><span class="gk">${esc(v.gk)}</span>${corpusPill(v.corpus)}
            <div class="vgl">${esc(v.gloss)}</div>
            ${v.der?.length?`<div class="vgl dim" style="font-size:12px">${esc(v.der.join(', '))}</div>`:''}
          </div>
          <div class="vf">${v.freq?v.freq+'×':''}${card?`<br>${card.interval}d`:''}<br>U${v.unit}</div>
          ${sayBtn(v.lex || v.gk)}
        </div>`;}).join('') || `<div class="empty"><div class="em">∅</div>Nothing matches.</div>`}
    </div>`;
  };
  return {title:'Vocabulary', sub:`${VOCAB.length} words`, back:'#/ref', html:render(),
    mount(root, rerender){
      const inp = root.querySelector('[data-q]');
      inp.addEventListener('input', ()=>{ q = inp.value; const pos = inp.selectionStart; rerender();
        const n = document.querySelector('[data-q]'); if (n){ n.focus(); n.setSelectionRange(pos,pos); } });
      root.querySelectorAll('[data-sort]').forEach(b=>b.addEventListener('click',()=>{ sort=b.dataset.sort; rerender(); }));
      root.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{ filter=b.dataset.f; rerender(); }));
    }};
}

export function paradigmRefScreen(){
  const groups = {noun:'Nouns', adj:'Adjectives', art:'The article', pron:'Pronouns', verb:'Verbs', ptc:'Participles'};
  let html = `<div class="wrap">`;
  for (const [k,label] of Object.entries(groups)){
    const ps = PARADIGM_LIST.filter(p=>p.kind===k);
    if (!ps.length) continue;
    html += `<div class="unit"><div class="unit-n">${esc(label)}</div></div>` + ps.map(p=>renderParadigm(p.id)).join('');
  }
  html += `</div>`;
  return {title:'Paradigms', sub:`${PARADIGM_LIST.length} tables`, back:'#/ref', html};
}

export function alphabetRefScreen(){
  const render = () => `<div class="wrap lesson-body">
    ${renderSections([{t:'wgt',name:'alphabet-table'},{t:'h',x:'Diphthongs'},{t:'wgt',name:'diphthong-table'}])}
    <h3>Breathings</h3>
    <p>Every word beginning with a vowel carries a breathing. The smooth breathing (ἀ) means nothing; the rough breathing (ἁ) adds an h. Initial υ and initial ρ are always rough.</p>
    ${S.settings.pron==='byz' ? `<p class="small muted">In the Byzantine pronunciation the h went silent centuries ago, so ἁ and ἀ sound alike and you read the mark without sounding it. Keep writing it: it still distinguishes words on the page, and it is what the other two schemes voice.</p>` : ''}
    <h3>Punctuation</h3>
    <p>A Greek <strong>;</strong> is a question mark. The raised dot <strong>·</strong> does the work of our semicolon or colon.</p>
  </div>`;
  return {title:'Alphabet', sub:'letters and sounds', back:'#/ref', html:render(),
    mount(root, rerender){ bindPronToggle(root, rerender); }};
}

/* ============================ SETTINGS ============================ */
export function settingsScreen(){
  const th = S.settings.theme, pr = S.settings.pron;
  const render = () => `<div class="wrap">
    <div class="xs" style="margin-top:14px">Appearance</div>
    <div class="seg"><button data-th="light" class="${th==='light'?'on':''}">Paper</button>
      <button data-th="dark" class="${th==='dark'?'on':''}">Lamp</button></div>
    <div class="xs" style="margin-top:18px">Pronunciation</div>
    <div class="seg seg-3"><button data-pr="er" class="${pr==='er'?'on':''}">Erasmian</button>
      <button data-pr="koi" class="${pr==='koi'?'on':''}">Restored</button>
      <button data-pr="byz" class="${pr==='byz'?'on':''}">Byzantine</button></div>
    <p class="small muted"><b>Erasmian</b> gives every written letter its own sound, which helps while you are learning to spell. It is the classroom standard in most Western seminaries, and no one has ever spoken it.</p>
    <p class="small muted"><b>Restored</b> is a reconstruction of first-century speech, argued from misspellings in papyri and transliterations into Latin and Coptic.</p>
    <p class="small muted"><b>Byzantine</b>, also called ecclesiastical, is how Greek is read and chanted in the Orthodox Church, and is the same as the Greek a Greek speaker uses today. If you are heading for an Orthodox chapel or a Greek parish, this is the one you will hear — and the one your device&rsquo;s voice already speaks.</p>

    <hr class="sep">
    <div class="xs">Voice</div>
    ${canSpeak() ? `
      <div class="seg"><button data-au="1" class="${S.settings.audio!==false?'on':''}">On</button>
        <button data-au="0" class="${S.settings.audio===false?'on':''}">Off</button></div>
      <div class="xs" style="margin-top:14px">Speed</div>
      <div class="seg">${[['0.65','Slow'],['0.8','Steady'],['1','Natural']].map(([v,l])=>
        `<button data-rate="${v}" class="${String(S.settings.rate ?? 0.8)===v?'on':''}">${l}</button>`).join('')}</div>
      <p class="small muted">Your device reads the Greek with <b>${esc(voiceName()||'its Greek voice')}</b>, offline. Tap the speaker beside any Greek to hear it; in a text, each word lights up as it is read.</p>
      ${pr==='byz'
        ? `<p class="small muted">You have Byzantine selected, which is what this voice speaks. A modern Greek voice <i>is</i> the ecclesiastical pronunciation — the same <span class="gk">β</span> as <i>v</i>, the same <span class="gk">η ι υ ει οι</span> all landing on <i>ee</i>. For once the device and the scheme agree, so trust what you hear.</p>`
        : `<p class="small muted">One thing to know: this is a <b>modern</b> Greek voice, the only kind a phone ships, and it reads everything in the Byzantine pronunciation. That does not match the scheme you have selected. It says <span class="gk">β</span> as <i>v</i> and <span class="gk">η</span> as <i>ee</i>, where Erasmian says <i>b</i> and a long <i>e</i>. Use it for rhythm, stress and word shape; trust the alphabet table for the consonants.</p>`}
      <p class="small muted">“Say it” records you and plays the two back in turn, with your waveform and both durations. It deliberately gives no score: nothing on a phone can grade a phoneme offline, and a made-up number would teach you the wrong thing. Recordings stay on the device and are dropped when you close the panel.</p>
    ` : `<p class="small muted">This device has no Greek voice installed, so audio is off. On iPhone and iPad, add one under Settings → Accessibility → Spoken Content → Voices → Greek, then reopen this app.</p>`}

    <hr class="sep">
    <div class="xs">Your data</div>
    <p class="small muted">Everything is stored on this device only. Nothing is uploaded anywhere.</p>
    <button class="btn sub" data-export>Copy my progress</button>
    <button class="btn ghost" style="margin-top:10px" data-import>Restore from a paste</button>
    <button class="btn ghost" style="margin-top:10px;color:var(--bad);border-color:var(--bad)" data-reset>Erase all progress</button>
    <div data-msg class="small center dim" style="margin-top:12px"></div>
    <hr class="sep">
    <p class="small dim center">Koine Greek · an offline course.<br>Texts: SBLGNT, Rahlfs LXX, Lightfoot’s Apostolic Fathers.</p>
  </div>`;
  return {title:'Settings', sub:'', back:'#/ref', html:render(),
    mount(root, rerender){
      const msg = root.querySelector('[data-msg]');
      root.querySelectorAll('[data-th]').forEach(b=>b.addEventListener('click',()=>{
        S.setSetting('theme', b.dataset.th);
        document.documentElement.dataset.theme = b.dataset.th; rerender(); }));
      root.querySelectorAll('[data-pr]').forEach(b=>b.addEventListener('click',()=>{
        S.setSetting('pronPicked', true);
        S.setSetting('pron', b.dataset.pr); rerender(); }));
      root.querySelectorAll('[data-au]').forEach(b=>b.addEventListener('click',()=>{ S.setSetting('audio', b.dataset.au==='1'); rerender(); }));
      root.querySelectorAll('[data-rate]').forEach(b=>b.addEventListener('click',()=>{
        S.setSetting('rate', parseFloat(b.dataset.rate)); rerender();
        speak('\u1f10\u03bd \u1f00\u03c1\u03c7\u1fc7 \u1f26\u03bd \u1f41 \u03bb\u03cc\u03b3\u03bf\u03c2', {rate: parseFloat(b.dataset.rate)});
      }));
      root.querySelector('[data-export]').addEventListener('click', async ()=>{
        try{ await navigator.clipboard.writeText(S.export()); msg.textContent='Copied.'; }
        catch(e){ msg.textContent='Could not reach the clipboard.'; }
      });
      root.querySelector('[data-import]').addEventListener('click', ()=>{
        const t = prompt('Paste your exported progress:');
        if (!t) return;
        try{ S.import(t); msg.textContent='Restored.'; setTimeout(()=>location.reload(), 500); }
        catch(e){ msg.textContent='That did not parse.'; }
      });
      root.querySelector('[data-reset]').addEventListener('click', ()=>{
        if (confirm('Erase every lesson, card and streak on this device?')){ S.reset(); location.hash='#/learn'; location.reload(); }
      });
    }};
}

function notFound(){ return {title:'Not found', html:`<div class="wrap"><div class="empty"><div class="em">?</div>
  That page does not exist.<br><br><button class="btn" data-go="#/learn">Go to the course</button></div></div>`}; }
