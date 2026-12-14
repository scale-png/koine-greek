// Minimal inline markup + automatic Greek detection.
// **bold**, *italic*, and any run of Greek characters gets wrapped in <span class="gk">.

const GREEK = /([Ͱ-Ͽἀ-῿][Ͱ-Ͽἀ-῿̀-ͯ·’'’·\s,.;:!\-–]*[Ͱ-Ͽἀ-῿’'’)]|[Ͱ-Ͽἀ-῿])/g;

export function esc(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* For values that go inside a quoted HTML attribute: esc() leaves quotes
   alone, which is fine in text but breaks an attribute the moment a gloss
   contains one ("vita", say). */
export function attr(s){
  return esc(s).replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

export function inline(s){
  let out = esc(s);
  out = out.replace(GREEK, m => {
    // keep trailing punctuation/space outside the span so wrapping stays natural
    const m2 = m.match(/^(.*?)([\s,.;:!\-–]*)$/s);
    return `<span class="gk">${m2[1]}</span>${m2[2]}`;
  });
  out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\n/g, '<br>');
  return out;
}

export function greekOnly(s){ return `<span class="gk">${esc(s)}</span>`; }
