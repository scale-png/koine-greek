/* ===========================================================================
   Voice.

   The device's own Greek voice, spoken locally — no network, no account, no
   cost. On Apple devices that is Melina (el-GR), which ships offline.

   What this voice is, stated plainly because it matters pedagogically: it is
   a MODERN Greek voice. Modern Greek is the living descendant of Koine, so it
   is close to the restored pronunciation this course teaches as the second
   option — but it is not Erasmian. In Erasmian, beta is b and eta is a long
   e; this voice says v and i. The app says so wherever it offers audio, and
   Settings says it at length. Better a labelled approximation than a
   confident lie.

   Polytonic text is fed in as it stands. Stripping the diacritics was tested
   and made the voice slower and flatter: the accents carry the stress.
   =========================================================================== */

let VOICE = null;
let warmed = false;

function choose(){
  const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
  if (!vs.length) return null;
  return vs.find(v => v.lang === 'el-GR' && v.localService)
      || vs.find(v => v.lang === 'el-GR')
      || vs.find(v => /^el([-_]|$)/i.test(v.lang))
      || null;
}

/* The voice list arrives asynchronously on first load in most browsers. */
export function initVoices(){
  if (!window.speechSynthesis) return Promise.resolve(null);
  VOICE = choose();
  if (VOICE) return Promise.resolve(VOICE);
  return new Promise(res => {
    const done = () => { VOICE = choose(); res(VOICE); };
    speechSynthesis.addEventListener?.('voiceschanged', done, {once:true});
    setTimeout(done, 1200);
  });
}

export const canSpeak = () => !!(window.speechSynthesis && (VOICE || choose()));
export const voiceName = () => (VOICE || choose())?.name || null;

export function stopSpeaking(){
  try { window.speechSynthesis?.cancel(); } catch {}
}

/* Speak `text`. onWord(charIndex, charLength) fires per word where the
   platform supports boundary events, which is what drives the reader's
   follow-along highlight. Returns a promise resolving to the duration in ms,
   which the practice panel uses as the model's length. */
export function speak(text, {rate = 0.85, onWord, onEnd} = {}){
  return new Promise(resolve => {
    if (!window.speechSynthesis){ onEnd?.(); return resolve(0); }
    const v = VOICE || choose();
    stopSpeaking();

    const u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v;
    u.lang = v?.lang || 'el-GR';
    u.rate = rate;

    const t0 = performance.now();
    let settled = false;
    const finish = () => {
      if (settled) return; settled = true;
      onEnd?.();
      resolve(Math.round(performance.now() - t0));
    };

    if (onWord) u.onboundary = e => { if (e.name !== 'sentence') onWord(e.charIndex, e.charLength || 0); };
    u.onend = finish;
    u.onerror = finish;

    /* Safari drops an utterance queued too soon after cancel(). */
    setTimeout(() => {
      try { speechSynthesis.speak(u); } catch { finish(); }
    }, warmed ? 0 : 40);
    warmed = true;

    /* A hard ceiling: if the engine never reports back, do not hang the UI. */
    setTimeout(finish, Math.max(4000, text.length * 220));
  });
}

/* The reader speaks a verse as one utterance and highlights each word as the
   engine reaches it. Boundary charIndex is an offset into the string we gave
   it, so the caller hands us the same word array it rendered. */
export function speakWords(words, {rate, onIndex, onEnd} = {}){
  const text = words.join(' ');
  const starts = [];
  let at = 0;
  for (const w of words){ starts.push(at); at += w.length + 1; }

  const indexFor = ci => {
    let lo = 0;
    for (let i = 0; i < starts.length; i++) if (starts[i] <= ci) lo = i; else break;
    return lo;
  };

  return speak(text, {
    rate,
    onWord: ci => onIndex?.(indexFor(ci)),
    onEnd: () => { onIndex?.(-1); onEnd?.(); },
  });
}
