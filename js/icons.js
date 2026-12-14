/* Drawn marks, not emoji. One weight, one grid, no fills — they sit at the
   same optical colour as the hairline rules and the small caps around them. */

const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;

export const I = {
  /* an open codex */
  learn: svg(`<path d="M12 6.4c-1.9-1.2-4-1.9-6.3-1.9H3v12.9h2.7c2.3 0 4.4.6 6.3 1.9 1.9-1.3 4-1.9 6.3-1.9H21V4.5h-2.7c-2.3 0-4.4.7-6.3 1.9z"/><path d="M12 6.4v12.9"/>`),

  /* the cycle of return */
  review: svg(`<path d="M4.4 12a7.6 7.6 0 0 1 12.9-5.5"/><path d="M19.6 12a7.6 7.6 0 0 1-12.9 5.5"/><path d="M17.5 2.9v3.8h-3.8"/><path d="M6.5 21.1v-3.8h3.8"/>`),

  /* a scroll hung from its roller */
  read: svg(`<rect x="4.1" y="3.9" width="15.8" height="3.1" rx="1.55"/><path d="M6.2 7v13.1h11.6V7"/><path d="M9 11h6M9 14.1h6M9 17.2h3.8"/>`),

  /* a bound volume with its ribbon */
  ref: svg(`<path d="M5.2 4.1h13.6v15.8H5.2z"/><path d="M8.4 4.1v15.8"/><path d="M12.6 4.1v7.4l2.6-1.9 2.6 1.9V4.1"/>`),

  /* settings: three rules, three stops */
  sliders: svg(`<path d="M3.6 7.2h9.2M17 7.2h3.4M3.6 12h3.4M11.2 12h9.2M3.6 16.8h11M18.6 16.8h1.8"/><circle cx="15" cy="7.2" r="1.8"/><circle cx="9.2" cy="12" r="1.8"/><circle cx="16.6" cy="16.8" r="1.8"/>`),

  /* voice: a speaker with one arc — sound, not volume control */
  speak: svg(`<path d="M4.4 9.4h3.1l4.3-3.6v12.4l-4.3-3.6H4.4z"/><path d="M15.6 9.1a4.1 4.1 0 0 1 0 5.8"/><path d="M18.3 6.4a7.9 7.9 0 0 1 0 11.2"/>`),
  play:  svg(`<path d="M8.4 5.6 18.2 12l-9.8 6.4z"/>`),
  mic:   svg(`<rect x="9.2" y="3.2" width="5.6" height="10.4" rx="2.8"/><path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0"/><path d="M12 17.6v3.2"/>`),

  back:  svg(`<path d="M14.6 5.4 8 12l6.6 6.6"/>`),
  close: svg(`<path d="m6.6 6.6 10.8 10.8M17.4 6.6 6.6 17.4"/>`),
  check: svg(`<path d="m4.4 12.6 5.1 5.1L19.6 6.6"/>`),

  /* nothing due: the lamp is out */
  moon:  svg(`<path d="M19.4 14.8A8.4 8.4 0 0 1 9.2 4.6a8.4 8.4 0 1 0 10.2 10.2z"/>`),

  /* the course itself: a pediment */
  temple: svg(`<path d="M3.4 9.2 12 4.4l8.6 4.8"/><path d="M5.6 9.2v8.4M10 9.2v8.4M14 9.2v8.4M18.4 9.2v8.4"/><path d="M3.8 19.6h16.4"/>`),
};
