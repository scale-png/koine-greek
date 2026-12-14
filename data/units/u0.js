import {p,h,box,ex,par,tbl,ul,ol,wgt} from '../sec.js';

export default {
id:'u0', n:0, title:'Sounds and Letters',
blurb:'Before grammar, the surface. By the end of this unit you will be able to read any Greek word aloud, even one you have never met.',
lessons:[

/* ===================== 0.1 ===================== */
{id:'u0l1', title:'What you are learning, and the alphabet', min:35,
 sections:[
  h('What Koine actually is'),
  p('Koine (κοινή, "common") is the Greek that spread across the eastern Mediterranean after Alexander and stayed there for roughly eight centuries, from about 300 BC to AD 500. It is not a dialect of one city. It is what happens when Attic Greek becomes the working language of soldiers, tax collectors, merchants and bureaucrats from Alexandria to Antioch — it simplifies, it regularises, it absorbs.'),
  p('Three bodies of text matter for you. The Septuagint (LXX) is the Greek translation of the Hebrew Scriptures made in Alexandria from the third century BC onward; it is the largest Koine text we have, and it is often *translation Greek* — Greek words in Hebrew word order. The New Testament is a small library of twenty-seven documents written between roughly AD 50 and 100, soaked in the vocabulary of the LXX. The Apostolic Fathers and the later Greek Fathers carry the same language forward into a world of civic rhetoric and theological argument.'),
  box('key','Why this matters for how you study','You are not learning three languages. You are learning one language with three accents. The grammar is the same throughout; the vocabulary and the idiom shift. We will flag LXX-specific and patristic words as they come, so you can feel the difference rather than memorise a list.'),
  p('A word on the two things that make Greek hard, and the one thing that makes it easy. Hard: Greek is *inflected*, so a single noun has ten forms and a single verb has several hundred, and the ending tells you the grammar. Hard: word order is free, so you cannot read by position the way you read English. Easy: because the endings carry the grammar, a Greek sentence is almost never ambiguous once you can read the endings. The difficulty is entirely front-loaded.'),

  h('The twenty-four letters'),
  p('Learn to *write* each letter as you learn to recognise it. Copying by hand is not nostalgia; it is the cheapest way to stop confusing ν with v, η with n, and ρ with p. Say the name aloud each time.'),
  wgt('alphabet-table'),
  box('tip','Two pronunciations, one choice','The Erasmian pronunciation is an academic reconstruction designed so every letter sounds different — it is excellent for learning spelling and is what most classrooms use. The restored Koine pronunciation is closer to how first-century speakers actually sounded, where η, ι, ει, οι and υ had all collapsed into "ee". Pick Erasmian while you are learning to spell. You can switch later; the app shows both.'),
  p('The letters that trip up every English reader, in order of how much trouble they cause:'),
  ul([
    '**ν (nu)** is an n, not a v. νόμος is *nomos*.',
    '**η (eta)** is a long e, not an n. ἀρχή is *archē*.',
    '**ρ (rho)** is an r, not a p. ῥῆμα is *rhēma*.',
    '**χ (chi)** is the ch of Scottish *loch*, never the ch of *church*.',
    '**γ (gamma)** before another γ, κ, χ or ξ is pronounced "ng". ἄγγελος is *angelos*, not *aggelos*.',
    '**ς versus σ**: the same letter. ς appears only at the end of a word. Χριστός ends in ς; σῶμα begins with σ.',
  ]),

  h('Writing it out'),
  p('Do this once, on paper, now: write the alphabet in order, lower case, three times, saying each name aloud. Then write these six words and read them: λόγος, θεός, ἄνθρωπος, γραφή, ἀγάπη, Χριστός. You do not know what they mean yet in any deep sense; you are training your eye to see Greek letters as letters rather than as shapes.'),
  box('hist','Where the shapes came from','The Greeks took the Phoenician consonant alphabet around the ninth century BC and did something no one had done: they reassigned the letters they did not need for consonants to vowels. Phoenician ʾaleph, a glottal stop, became alpha. That single decision is why Greek can be read aloud by someone who does not know the language — and why you will be able to read your first verse within a week.'),
 ],
 vocab:['theos','logos','anthropos','agape','graphe','kyrios','christos','iesous'],
 drills:[{kind:'alphabet', mode:'name'},{kind:'alphabet', mode:'sound'},{kind:'vocab'}],
 check:[
  {q:'How is ἄγγελος pronounced?', opts:['ag-gelos','an-gelos','ah-jelos'], a:1, why:'γ before another guttural (γ, κ, χ, ξ) is nasalised to "ng".'},
  {q:'Which form of sigma ends a word?', opts:['σ','ς','Σ'], a:1, why:'ς is the final form; σ is used everywhere else.'},
  {q:'η is…', opts:['an n sound','a long e sound','a short e sound'], a:1, why:'Eta is a long e. It is never an n.'},
 ]},

/* ===================== 0.2 ===================== */
{id:'u0l2', title:'Vowels, diphthongs, and the iota subscript', min:30,
 sections:[
  h('Seven vowels, and why two of them have long names'),
  p('Greek has seven vowel letters: α ε η ι ο υ ω. Two of them are always short (ε, ο), two are always long (η, ω), and three can be either (α, ι, υ). The names of ε and ο tell you this: *e-psilon* means "plain e" and *o-micron* means "little o", as against *ō-mega*, "big o". Length is not decoration. It decides where the accent can fall, and in a handful of forms it is the only difference between two words.'),
  tbl(['Always short','Always long','Either'], [['ε, ο','η, ω','α, ι, υ']], 'Vowel quantity'),
  box('key','Why you should care about length now','You will shortly meet λύω, "I loose". Its subjunctive is also λύω — identical in writing, different in vowel length in the original pronunciation. Greek tolerates this because context resolves it. But the accent rules, which you will use constantly to tell forms apart, are built on vowel length, so get the habit early: when you see η or ω, think "long".'),

  h('Diphthongs'),
  p('A diphthong is two vowels pronounced as one syllable. There are eight that matter, and they all end in ι or υ. Crucially, a diphthong counts as a *single long* vowel for accent purposes.'),
  wgt('diphthong-table'),
  p('The ending vowel is the tell. If the second vowel is ι or υ, you are probably looking at a diphthong and should read the pair as one sound. If it is anything else, you have two separate syllables: θεός is θε-ός, two syllables, because ε followed by ο is not a diphthong.'),

  h('The iota subscript'),
  p('When a long vowel (α, η, ω) was followed by an ι, the ι stopped being pronounced somewhere around the second century BC. Scribes kept writing it, but shrank it and tucked it underneath: ᾳ, ῃ, ῳ. This is the **iota subscript**, and it is the single most important small mark in Greek morphology, because it is very often the entire signal that a noun is in the dative case.'),
  ex([
    {gk:'λόγος', en:'a word (subject)', note:'nominative — the thing doing something'},
    {gk:'λόγῳ', en:'by/in/to a word', note:'dative — and the only difference is the hook under the ω'},
    {gk:'ἀρχή', en:'a beginning', note:'nominative'},
    {gk:'ἐν ἀρχῇ', en:'in the beginning', note:'dative — John 1:1 opens with exactly this'},
  ]),
  box('warn','Do not skim the subscript','Beginners read λόγῳ as λόγο and lose the case. Train your eye now: every time you see ᾳ, ῃ or ῳ, say "dative" to yourself. It will be right the overwhelming majority of the time.'),
  p('When the long vowel is capitalised there is no room underneath, so the iota is written beside it instead, and is then called an **iota adscript**: ᾍδης, Ἅιδης. You will see this in printed editions of the LXX more often than in the NT.'),

  h('Putting it together'),
  p('Read these aloud. Say each syllable separately first, then at speed:'),
  ex([
    {gk:'εὐ-αγ-γέ-λι-ον', en:'gospel', note:'ευ is a diphthong; γγ is "ng"'},
    {gk:'οὐ-ρα-νός', en:'heaven', note:'ου is a diphthong: "oo"'},
    {gk:'υἱ-ός', en:'son', note:'υι is a diphthong — one syllable'},
    {gk:'ἡ-μέ-ρᾳ', en:'on a day', note:'the subscript makes it dative'},
    {gk:'καρ-δί-ᾳ', en:'in the heart', note:'same'},
  ]),
 ],
 vocab:['ouranos','euangelion','uios','hemera','kardia','arche'],
 drills:[{kind:'alphabet', mode:'diphthong'},{kind:'vocab'}],
 check:[
  {q:'How many syllables in θεός?', opts:['one','two','three'], a:1, why:'εο is not a diphthong, so θε-ός is two syllables.'},
  {q:'What does the iota subscript in λόγῳ almost always signal?', opts:['vocative','dative','genitive'], a:1, why:'ᾳ, ῃ, ῳ are the characteristic dative singular endings of the first and second declensions.'},
  {q:'Which of these is NOT a diphthong?', opts:['αι','ευ','εο'], a:2, why:'Diphthongs end in ι or υ. εο is two syllables.'},
 ]},

/* ===================== 0.3 ===================== */
{id:'u0l3', title:'Breathings, punctuation, and elision', min:28,
 sections:[
  h('Every initial vowel carries a breathing'),
  p('There is no letter h in Greek. Instead, a word beginning with a vowel must carry one of two marks over that vowel. The **smooth breathing** (᾿) means nothing at all — it is a placeholder saying "no h here". The **rough breathing** (῾) means an h sound is pronounced before the vowel.'),
  tbl(['Mark','Name','Effect','Example','Transliteration'],
   [['ἀ','smooth','nothing','ἀγάπη','agapē'],
    ['ἁ','rough','prefix an h','ἅγιος','hagios'],
    ['ἐ','smooth','nothing','ἐν','en'],
    ['ἑ','rough','prefix an h','ἑπτά','hepta'],
    ['ὁ','rough','prefix an h','ὁ','ho (the)'],
    ['ὀ','smooth','nothing','ὀνόματος','onomatos']],
   'The two breathings'),
  p('On a diphthong the breathing sits over the *second* vowel: οὐρανός, εὐαγγέλιον, αὐτός. On a capital it sits to the left: Ἰησοῦς, Ἁγία.'),
  box('key','Two rules you can rely on','First: initial υ always takes a rough breathing. ὑπέρ, ὕδωρ, υἱός — there are no exceptions worth knowing. Second: initial ρ always takes a rough breathing, which is why it is transliterated *rh*: ῥῆμα = rhēma, and why English has rhythm, rhetoric, rheumatism.'),
  p('Breathings distinguish real pairs of words, so they are not optional:'),
  ex([
    {gk:'ὅς', en:'who, which', note:'relative pronoun — rough'},
    {gk:'ὡς', en:'as, like', note:'rough, but a different word entirely'},
    {gk:'εἰς', en:'into', note:'smooth'},
    {gk:'εἷς', en:'one', note:'rough — the breathing is the whole difference'},
    {gk:'αὐτή', en:'she, herself', note:'smooth'},
    {gk:'αὕτη', en:'this (woman)', note:'rough'},
  ]),

  h('Punctuation'),
  p('Greek uses four marks, two of which will catch you out.'),
  tbl(['Mark','Name','English equivalent'],
   [['.','full stop','full stop'],
    [',','comma','comma'],
    ['·','ano teleia','semicolon or colon'],
    [';','erotimatiko','**question mark**']],
   'Punctuation'),
  box('warn','The semicolon is a question mark','A Greek ; is a question mark. τί ἐστιν τοῦτο; is "What is this?" — not a statement followed by a semicolon. And the raised dot · does the work of our semicolon or colon. Mis-reading these flattens the force of a lot of dialogue.'),
  p('Note also what Greek manuscripts do *not* have: the earliest ones have no spaces between words, no punctuation, no accents and no distinction between upper and lower case. Everything you are learning to read — the spacing, the dots, the accents — is editorial, added over centuries. Where editors disagree, the meaning can change. We will come back to this in the last unit.'),

  h('Elision and the movable ν'),
  p('Greek dislikes a vowel bumping into a vowel across a word boundary, and has two tidy ways to avoid it.'),
  p('**Elision**: a short final vowel drops before a word beginning with a vowel, and an apostrophe marks the gap. δι’ αὐτοῦ is διά αὐτοῦ; ἀλλ’ οὐ is ἀλλά οὐ; μετ’ ἐμοῦ is μετά ἐμοῦ. If the next word has a rough breathing, a preceding unvoiced consonant is often aspirated too: ἀπό + ὅς gives ἀφ’ οὗ, κατά + ἡμῶν gives καθ’ ἡμῶν. This looks alarming the first time. It is the same preposition.'),
  p('**Movable ν**: certain endings add an ν before a vowel or at a pause — ἐστί becomes ἐστίν, λύουσι becomes λύουσιν, πᾶσι becomes πᾶσιν. The ν adds nothing to the meaning. Editions differ on whether to print it, so expect both.'),
  ex([
    {gk:'οὐ / οὐκ / οὐχ', en:'not', note:'οὐ before a consonant, οὐκ before a smooth vowel, οὐχ before a rough one. One word, three skins.'},
    {gk:'ἐκ / ἐξ', en:'out of', note:'ἐξ before a vowel'},
  ]),
 ],
 vocab:['hagios','en','ek','ou','hos_rel','hos_conj'],
 drills:[{kind:'alphabet', mode:'breathing'},{kind:'vocab'}],
 check:[
  {q:'What does ; mean in a Greek text?', opts:['semicolon','question mark','full stop'], a:1, why:'The Greek question mark is written like our semicolon. Our semicolon is the raised dot ·.'},
  {q:'Initial υ always takes…', opts:['a smooth breathing','a rough breathing','no breathing'], a:1, why:'Initial upsilon and initial rho always take the rough breathing.'},
  {q:'καθ’ ἡμῶν comes from which preposition?', opts:['καί','κατά','καθώς'], a:1, why:'κατά elides its α and the τ aspirates to θ before a rough breathing.'},
 ]},

/* ===================== 0.4 ===================== */
{id:'u0l4', title:'Accents: the three marks and the rules that matter', min:32,
 sections:[
  h('What the accents were, and what they are for you'),
  p('In the classical period the accents marked *pitch*, not stress: the acute (´) a rise, the grave (`) its suppression, the circumflex (῀) a rise and fall on one long syllable. By the Koine period this had become plain stress, which is how it is read today. The marks were invented around 200 BC by Alexandrian scholars precisely because the pitch system was dying and foreigners were learning Greek.'),
  p('You do not need to master accentuation to read. You need exactly two things: the ability to tell certain words apart, and enough rule-sense that an odd accent makes you look twice. Here is the minimum.'),
  box('key','The law of limitation','An accent can stand only on one of the last three syllables. The Greek names for them are worth knowing because every grammar uses them: the **ultima** (last), the **penult** (second to last), the **antepenult** (third to last). If the ultima is long, the accent cannot reach back to the antepenult. That single constraint explains most accent shifts you will see in paradigms.'),
  tbl(['Syllable','Name','ἄν-θρω-πος'],
   [['third from end','antepenult','ἄν'],['second from end','penult','θρω'],['last','ultima','πος']],
   'The three accentable syllables'),
  p('Watch the law work. ἄνθρωπος has a short ultima (-ος), so the accent can sit on the antepenult. Put it in the genitive, ἀνθρώπου, and the ultima becomes long (-ου), so the accent is forced forward onto the penult. Nothing mysterious happened: the accent was pushed.'),
  ex([
    {gk:'ἄνθρωπος → ἀνθρώπου', en:'man → of a man', note:'long ultima drags the accent forward'},
    {gk:'δῶρον → δώρου', en:'gift → of a gift', note:'circumflex becomes acute for the same reason'},
  ]),

  h('The three marks in practice'),
  ul([
    '**Acute** (´) can stand on any of the last three syllables.',
    '**Circumflex** (῀) only on a long vowel or diphthong, and only on the last two syllables.',
    '**Grave** (`) only on the ultima, and only when another word follows without punctuation. It is simply an acute that has been flattened because the sentence keeps going: ἀγαθός alone, but ἀγαθὸς ἄνθρωπος in a phrase.',
  ]),
  box('tip','The grave is not a new accent','Nine times out of ten a grave on a final syllable is an acute in disguise. When you look a word up, mentally restore it: ἀγαθὸς → ἀγαθός.'),

  h('Accents that change the word'),
  p('These are the pairs worth memorising, because here the accent is the only difference and the meanings are not close.'),
  tbl(['Form','Word','Form','Word'],
   [['τίς','who? (interrogative)','τις','someone (indefinite)'],
    ['τί','what? why?','τι','something'],
    ['εἰ','if','εἶ','you are'],
    ['ἦ','truly / or','ἤ','or'],
    ['αὐτή','she herself','αὕτη','this woman (breathing too)'],
    ['μένω','I remain','μενῶ','I will remain']],
   'Minimal pairs'),
  p('The last of those is a whole class: in **liquid verbs** (stems in λ, μ, ν, ρ) the future loses its σ and is marked only by a circumflex on the ending. κρίνω "I judge" versus κρινῶ "I will judge". If you ignore accents you will read a prophecy as a description.'),

  h('Enclitics and proclitics, briefly'),
  p('Some words are too light to carry their own accent. **Proclitics** lean forward onto the next word (ὁ, ἡ, οἱ, αἱ, ἐν, εἰς, ἐκ, οὐ, ὡς) and are written bare. **Enclitics** lean back onto the previous word and often throw an extra accent onto it (μου, μοι, με, σου, τις, ἐστιν, and the rest of εἰμί in the present). This is why you see ἄνθρωπός τις with two accents on one word: the enclitic τις has pushed one back.'),
  box('hist','Why ἐστιν sometimes has an accent','ἐστίν is normally enclitic and bare, but it keeps its accent at the start of a sentence and when it means "exists" rather than linking two things. So an accented ἔστιν is a small but real signal of emphatic existence.'),
 ],
 vocab:['tis_int','tis_ind','ei','meno','krino'],
 drills:[{kind:'vocab'},{kind:'translate', items:[
   {gk:'τίς ἐστιν;', en:'Who is it?', hint:'accented τίς = interrogative'},
   {gk:'ἄνθρωπός τις', en:'a certain man', hint:'unaccented τις = indefinite; note the pushed-back accent'},
   {gk:'εἰ εἶ', en:'if you are', hint:'two words that differ only by accent'},
 ]}],
 check:[
  {q:'Why does ἄνθρωπος become ἀνθρώπου in the genitive?', opts:['A different word','The long ultima -ου pushes the accent forward','Scribal variation'], a:1, why:'The law of limitation: an accent cannot sit on the antepenult when the ultima is long.'},
  {q:'A grave accent on a final syllable usually means…', opts:['a distinct accent type','an acute flattened because a word follows','a long vowel'], a:1, why:'The grave replaces an acute on the ultima when the phrase continues.'},
  {q:'κρινῶ differs from κρίνω how?', opts:['It is plural','It is future — a liquid verb','It is passive'], a:1, why:'Liquid futures drop the σ and are marked by the circumflex on the contracted ending.'},
 ]},

/* ===================== 0.5 ===================== */
{id:'u0l5', title:'Reading aloud: your first Greek', min:30,
 sections:[
  h('Syllable division'),
  p('To read aloud you must break a word into syllables, and the rules are mercifully simple.'),
  ol([
    'A single consonant between two vowels goes with the following vowel: λό-γος, ἀ-γά-πη.',
    'Two or more consonants are divided, unless the cluster could begin a Greek word: ἄν-θρω-πος (νθρ splits after ν, since θρ can begin a word as in θρόνος), but Χρι-στός (χρ can begin a word).',
    'Double consonants are split: θά-λασ-σα.',
    'A diphthong is never divided: εὐ-αγ-γέ-λι-ον.',
  ]),
  p('Every syllable has exactly one vowel or diphthong. Count the vowels and diphthongs and you have counted the syllables. That is the whole method.'),

  h('Read these'),
  p('Say each one aloud, slowly, then at speed. Do not look at the meaning until you have pronounced it.'),
  ex([
    {gk:'ἐν ἀρχῇ ἦν ὁ λόγος', en:'In the beginning was the Word', note:'John 1:1 — you can already read this'},
    {gk:'καὶ ὁ λόγος ἦν πρὸς τὸν θεόν', en:'and the Word was with God'},
    {gk:'ἐγὼ εἰμὶ τὸ φῶς τοῦ κόσμου', en:'I am the light of the world'},
    {gk:'Κύριε, ἐλέησον', en:'Lord, have mercy', note:'the oldest continuously used prayer in Greek'},
    {gk:'ἅγιος ὁ θεός', en:'Holy is God'},
    {gk:'δόξα ἐν ὑψίστοις θεῷ', en:'Glory to God in the highest'},
  ]),
  box('key','What you should now be able to do','Given any Greek word you have never seen — ἀκατασκεύαστος, say — you should be able to split it into syllables and read it aloud correctly. Test yourself on that word now: ἀ-κα-τα-σκεύ-α-στος. If you got it, the mechanical layer is done and we can start on grammar.'),

  h('A word about memorisation'),
  p('From the next unit on, this app will drill you with spaced repetition. A card you get right comes back in a few days; a card you get wrong comes back tomorrow. Two pieces of advice that make the difference between a year of this and three months of it.'),
  ul([
    '**Recall, do not recognise.** Say the answer out loud before you reveal it. Recognising a gloss on screen feels like knowing and is not.',
    '**Learn the full lexical form.** For a noun that means the nominative, the genitive ending, and the article: λόγος, -ου, ὁ. The genitive tells you the declension; the article tells you the gender. Learning only "logos = word" will cost you a hundred hours later.',
  ]),
  p('That is why every vocabulary card in this app shows the full lexical entry. Learn the whole line.'),
 ],
 vocab:['phos','kosmos','doxa','zoe','aletheia'],
 drills:[{kind:'vocab'},{kind:'alphabet', mode:'name'},{kind:'translate', items:[
   {gk:'ἐν ἀρχῇ ἦν ὁ λόγος', en:'In the beginning was the Word'},
   {gk:'ὁ θεὸς ἀγάπη ἐστίν', en:'God is love'},
   {gk:'τὸ φῶς τοῦ κόσμου', en:'the light of the world'},
 ]}],
 check:[
  {q:'How many syllables in εὐαγγέλιον?', opts:['four','five','six'], a:1, why:'εὐ-αγ-γέ-λι-ον — five. The diphthong ευ is one syllable.'},
  {q:'Why does a vocabulary card show λόγος, -ου, ὁ rather than just λόγος?', opts:['Tradition','The genitive gives the declension and the article gives the gender','To show the accent'], a:1, why:'Those three pieces are what you need to inflect the noun at all.'},
 ]},

]};
