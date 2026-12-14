// The Greek alphabet in three pronunciations.
//
//   er  — Erasmian. The classroom standard in Western universities and most
//         Protestant and Catholic seminaries. Keeps every vowel distinct, which
//         makes spelling audible; nobody has ever actually spoken it.
//   koi — Restored Koine. A reconstruction of how the first century probably
//         sounded, from spelling mistakes in papyri, transliterations into
//         Latin and Coptic, and grammarians' complaints.
//   byz — Byzantine, also called ecclesiastical. How Greek has been read and
//         chanted in the Orthodox Church since late antiquity, and identical
//         to the modern Greek of a Greek speaker today. This is the one you
//         will hear in an Orthodox chapel and the one every device voice
//         speaks.
//
// Byzantine's defining move is the great vowel merge: η ι υ ει οι υι all land
// on a single /i/. It is also the only one of the three in which the breathing
// marks and the iota subscript are written but silent.
export const LETTERS = [
{u:'Α',l:'α',name:'alpha',  tr:'a',  er:'a as in father (long) / cup (short)', koi:'a as in father',        byz:'a as in father',          note:'Always a vowel.'},
{u:'Β',l:'β',name:'beta',   tr:'b',  er:'b as in bat',                          koi:'v as in vat',           byz:'v as in vat',             note:'Modern Greek still says "vita".'},
{u:'Γ',l:'γ',name:'gamma',  tr:'g',  er:'g as in got',                          koi:'soft gh / y before ε, ι',byz:'soft gh / y before ε, ι', note:'Before another γ, κ, χ or ξ it is pronounced "ng": ἄγγελος = angelos.'},
{u:'Δ',l:'δ',name:'delta',  tr:'d',  er:'d as in dog',                          koi:'th as in this',         byz:'th as in this',           note:''},
{u:'Ε',l:'ε',name:'epsilon',tr:'e',  er:'e as in met (always short)',           koi:'e as in met',           byz:'e as in met',             note:'"E-psilon" = plain e, as opposed to the diphthong αι which came to sound the same.'},
{u:'Ζ',l:'ζ',name:'zeta',   tr:'z',  er:'dz as in adze',                        koi:'z as in zoo',           byz:'z as in zoo',             note:'Counts as a double consonant for accent and syllable purposes.'},
{u:'Η',l:'η',name:'eta',    tr:'ē',  er:'ey as in obey (long e)',               koi:'ee as in feet',         byz:'ee as in feet',           note:'Always long. Written as a long e with a macron in transliteration.'},
{u:'Θ',l:'θ',name:'theta',  tr:'th', er:'th as in thing',                       koi:'th as in thing',        byz:'th as in thing',          note:''},
{u:'Ι',l:'ι',name:'iota',   tr:'i',  er:'i as in machine (long) / pit (short)', koi:'ee as in feet',         byz:'ee as in feet',           note:'Can hide under a long vowel as the iota subscript: ᾳ ῃ ῳ.'},
{u:'Κ',l:'κ',name:'kappa',  tr:'k',  er:'k as in kitchen',                      koi:'k as in kitchen',       byz:'k as in kitchen',         note:''},
{u:'Λ',l:'λ',name:'lambda', tr:'l',  er:'l as in law',                          koi:'l as in law',           byz:'l as in law',             note:''},
{u:'Μ',l:'μ',name:'mu',     tr:'m',  er:'m as in mother',                       koi:'m as in mother',        byz:'m as in mother',          note:''},
{u:'Ν',l:'ν',name:'nu',     tr:'n',  er:'n as in new',                          koi:'n as in new',           byz:'n as in new',             note:'Easily confused with English v. It is an n.'},
{u:'Ξ',l:'ξ',name:'xi',     tr:'x',  er:'x as in axe',                          koi:'x as in axe',           byz:'x as in axe',             note:'A double consonant: κ + σ.'},
{u:'Ο',l:'ο',name:'omicron',tr:'o',  er:'o as in not (always short)',           koi:'o as in not',           byz:'o as in not',             note:'"O-micron" = little o.'},
{u:'Π',l:'π',name:'pi',     tr:'p',  er:'p as in peach',                        koi:'p as in peach',         byz:'p as in peach',           note:''},
{u:'Ρ',l:'ρ',name:'rho',    tr:'r',  er:'r, trilled',                           koi:'r, trilled',            byz:'r, lightly tapped',       note:'Word-initial rho always takes a rough breathing: ῥῆμα.'},
{u:'Σ',l:'σ ς',name:'sigma',tr:'s',  er:'s as in sit',                          koi:'s as in sit',           byz:'s as in sit; z before β γ δ μ ν', note:'ς is used only as the last letter of a word: Χριστός, but σῶμα.'},
{u:'Τ',l:'τ',name:'tau',    tr:'t',  er:'t as in talk',                         koi:'t as in talk',          byz:'t as in talk',            note:''},
{u:'Υ',l:'υ',name:'upsilon',tr:'y/u',er:'u as in French tu (German ü)',         koi:'ee as in feet',         byz:'ee as in feet',           note:'Transliterated y on its own, u inside a diphthong (αυ, ευ, ου).'},
{u:'Φ',l:'φ',name:'phi',    tr:'ph', er:'ph as in phone',                       koi:'f as in phone',         byz:'f as in phone',           note:''},
{u:'Χ',l:'χ',name:'chi',    tr:'ch', er:'ch as in Scottish loch',               koi:'ch as in loch',         byz:'ch as in loch; softer before ε, ι', note:'Never "ch" as in church.'},
{u:'Ψ',l:'ψ',name:'psi',    tr:'ps', er:'ps as in lips',                        koi:'ps as in lips',         byz:'ps as in lips',           note:'A double consonant: π + σ.'},
{u:'Ω',l:'ω',name:'omega',  tr:'ō',  er:'o as in tone (long o)',                koi:'o as in not',           byz:'o as in not — same as omicron', note:'"O-mega" = big o. Always long.'},
];

export const DIPHTHONGS = [
{d:'αι', er:'ai as in aisle',      koi:'e as in met',    byz:'e as in met',    ex:'καί',      g:'and'},
{d:'ει', er:'ei as in eight',      koi:'ee as in feet',  byz:'ee as in feet',  ex:'εἰμί',     g:'I am'},
{d:'οι', er:'oi as in oil',        koi:'ee as in feet',  byz:'ee as in feet',  ex:'οἶκος',    g:'house'},
{d:'υι', er:'ui as in suite',      koi:'ee as in feet',  byz:'ee as in feet',  ex:'υἱός',     g:'son'},
{d:'αυ', er:'au as in sauerkraut', koi:'av / af',        byz:'av, but af before θ κ ξ π σ τ φ χ ψ', ex:'αὐτός', g:'he, himself'},
{d:'ευ', er:'eu as in feud',       koi:'ev / ef',        byz:'ev, but ef before θ κ ξ π σ τ φ χ ψ', ex:'εὐαγγέλιον',g:'gospel'},
{d:'ου', er:'oo as in food',       koi:'oo as in food',  byz:'oo as in food',  ex:'οὐρανός',  g:'heaven'},
{d:'ηυ', er:'eu, long',            koi:'iv / if',        byz:'iv / if',        ex:'ηὕρισκεν', g:'he was finding'},
];

export const IMPROPER = [
{d:'ᾳ', ex:'καρδίᾳ', g:'in the heart (dative)'},
{d:'ῃ', ex:'ἀρχῇ',   g:'in the beginning (dative)'},
{d:'ῳ', ex:'λόγῳ',   g:'by the word (dative)'},
];

/* Notes that belong to one scheme only, shown under the tables. */
export const SCHEME_NOTE = {
  er:'Erasmian keeps every written vowel audibly distinct, so a word you hear you can usually spell. That is its whole purpose, and its honest limit: it is a teaching code, not a sound anyone made. Most English-language textbooks and classrooms assume it.',
  koi:'This is a reconstruction of first-century speech, argued from misspellings in papyri, transliterations into Latin and Coptic, and grammarians complaining about how people talked. Where it is uncertain it leans toward the change already in progress.',
  byz:'The breathing marks are silent: ἁ and ἀ sound alike, and ῥῆμα simply begins with an r. The iota subscript is silent too — ἀρχῇ is "ar-KHEE". The accent is a stress accent, and it falls exactly where it is written, which is why this scheme is the one that makes chant scan.'
};
