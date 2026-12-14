/* ===========================================================================
   Say it — record and compare.

   You hear the model, you record yourself, you hear them back to back, and
   you see your own waveform and both durations. That is the whole mechanism,
   and it is deliberately the whole mechanism: a browser cannot do
   phoneme-level scoring offline, so this panel does not pretend to. There is
   no percentage. The comparison it shows is real and the judgement is yours,
   which is also how a teacher would run it.

   The model has no waveform because speech synthesis cannot be captured to a
   buffer in the browser — only its duration is measurable, so only its
   duration is shown.
   =========================================================================== */

import {speak, canSpeak, voiceName} from './speech.js';
import {S} from './store.js';
import {esc} from './md.js';
import {I} from './icons.js';

let sheet = null;      // the open panel
let stream = null;     // live mic stream
let rec = null;        // MediaRecorder
let clipUrl = null;    // object URL of the last take
let clipPeaks = null;  // Float32Array of peaks for drawing
let clipMs = 0;
let modelMs = 0;

const fmt = ms => (ms/1000).toFixed(2) + 's';

export function closePron(){
  if (!sheet) return;
  try { rec && rec.state === 'recording' && rec.stop(); } catch {}
  stream?.getTracks().forEach(t => t.stop());
  if (clipUrl) URL.revokeObjectURL(clipUrl);
  sheet.remove();
  sheet = null; stream = null; rec = null;
  clipUrl = null; clipPeaks = null; clipMs = 0; modelMs = 0;
}

export function openPron(text, sub = ''){
  closePron();

  sheet = document.createElement('div');
  sheet.className = 'popw pron';
  sheet.innerHTML = `
    <div class="spread" style="align-items:flex-start">
      <div style="min-width:0">
        <div class="w">${esc(text)}</div>
        ${sub ? `<div class="ps">${esc(sub)}</div>` : ''}
      </div>
      <button class="iconbtn" data-x aria-label="Close">${I.close}</button>
    </div>

    <div class="pron-row">
      <button class="pron-play" data-model ${canSpeak()?'':'disabled'}>${I.play}</button>
      <div class="pron-mid">
        <div class="pron-lab">Model</div>
        <div class="pron-trace" data-model-trace></div>
      </div>
      <div class="pron-ms" data-model-ms>${canSpeak()?'—':'no voice'}</div>
    </div>

    <div class="pron-row">
      <button class="pron-play" data-mine disabled>${I.play}</button>
      <div class="pron-mid">
        <div class="pron-lab">You</div>
        <canvas class="pron-wave" data-wave height="34"></canvas>
      </div>
      <div class="pron-ms" data-mine-ms>—</div>
    </div>

    <div class="pron-note" data-note></div>

    <div class="btn-row">
      <button class="btn" data-rec>Record</button>
      <button class="btn ghost" data-ab disabled>Both</button>
    </div>
    ${canSpeak() ? `<div class="pron-foot">${esc(voiceName()||'device voice')} · modern Greek, close to restored Koine, not Erasmian</div>` : ''}
  `;
  document.body.appendChild(sheet);

  const $ = s => sheet.querySelector(s);
  const note = msg => { $('[data-note]').textContent = msg || ''; };

  $('[data-x]').addEventListener('click', closePron);

  /* ---- the model ---- */
  async function playModel(){
    if (!canSpeak()) return;
    const trace = $('[data-model-trace]');
    trace.classList.add('live');
    const ms = await speak(text, {rate: S.settings.rate ?? 0.8});
    trace.classList.remove('live');
    if (ms){ modelMs = ms; $('[data-model-ms]').textContent = fmt(ms); compare(); }
  }
  $('[data-model]').addEventListener('click', playModel);

  /* ---- your take ---- */
  const wave = $('[data-wave]');

  function drawWave(){
    const dpr = devicePixelRatio || 1;
    const w = wave.clientWidth || 180, h = 34;
    wave.width = w * dpr; wave.height = h * dpr;
    const g = wave.getContext('2d');
    g.scale(dpr, dpr);
    g.clearRect(0, 0, w, h);
    if (!clipPeaks) return;
    const css = getComputedStyle(document.documentElement);
    g.fillStyle = css.getPropertyValue('--ink-3').trim() || '#888';
    const n = clipPeaks.length, bw = Math.max(1, w / n);
    for (let i = 0; i < n; i++){
      const v = Math.max(0.03, clipPeaks[i]);
      const bh = v * (h - 4);
      g.fillRect(i * bw, (h - bh) / 2, Math.max(1, bw - 1), bh);
    }
  }

  async function peaksFrom(blob, buckets = 56){
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
      const ch = buf.getChannelData(0);
      const out = new Float32Array(buckets);
      const step = Math.floor(ch.length / buckets) || 1;
      let max = 0.0001;
      for (let b = 0; b < buckets; b++){
        let peak = 0;
        for (let i = b * step, e = Math.min(ch.length, i + step); i < e; i++){
          const a = Math.abs(ch[i]); if (a > peak) peak = a;
        }
        out[b] = peak; if (peak > max) max = peak;
      }
      for (let b = 0; b < buckets; b++) out[b] /= max;
      ctx.close?.();
      return {peaks: out, ms: Math.round(buf.duration * 1000)};
    } catch {
      return {peaks: null, ms: 0};
    }
  }

  async function startRec(){
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder){
      note('This browser cannot record audio.'); return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
    } catch {
      note('No microphone access. Allow it in your browser settings, then try again.');
      return;
    }
    const chunks = [];
    try { rec = new MediaRecorder(stream); }
    catch { note('This browser cannot record audio.'); return; }

    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = async () => {
      stream?.getTracks().forEach(t => t.stop()); stream = null;
      const blob = new Blob(chunks, {type: rec.mimeType || 'audio/webm'});
      if (clipUrl) URL.revokeObjectURL(clipUrl);
      clipUrl = URL.createObjectURL(blob);
      const {peaks, ms} = await peaksFrom(blob);
      clipPeaks = peaks; clipMs = ms;
      $('[data-mine-ms]').textContent = ms ? fmt(ms) : '—';
      $('[data-mine]').disabled = false;
      $('[data-ab]').disabled = !canSpeak();
      drawWave(); compare();
      $('[data-rec]').textContent = 'Again';
      $('[data-rec]').classList.remove('on');
    };

    rec.start();
    note('Listening… tap stop when you are done.');
    $('[data-rec]').textContent = 'Stop';
    $('[data-rec]').classList.add('on');
  }

  $('[data-rec]').addEventListener('click', () => {
    if (rec && rec.state === 'recording'){ note(''); rec.stop(); }
    else startRec();
  });

  function playMine(){
    if (!clipUrl) return Promise.resolve();
    return new Promise(res => {
      const a = new Audio(clipUrl);
      a.onended = res; a.onerror = res;
      a.play().catch(res);
    });
  }
  $('[data-mine]').addEventListener('click', playMine);

  $('[data-ab]').addEventListener('click', async () => {
    await playModel();
    await new Promise(r => setTimeout(r, 420));
    await playMine();
  });

  /* The only "feedback" offered: a fact about length, and only once both
     numbers exist. No score, because nothing here can honestly produce one. */
  function compare(){
    if (!modelMs || !clipMs) return;
    const d = clipMs - modelMs;
    const pct = Math.abs(d) / modelMs;
    if (pct < 0.18) note('Close in length. Listen for the vowels and the stressed syllable.');
    else if (d > 0)  note(`You took ${fmt(Math.abs(d))} longer. Greek vowels are shorter than English ones.`);
    else             note(`You were ${fmt(Math.abs(d))} shorter. Give the long vowels their full value.`);
  }

  requestAnimationFrame(drawWave);
  addEventListener('resize', drawWave, {once:true});
  if (canSpeak()) playModel();
  return sheet;
}
