import {p,h,box,ex,par,tbl,ul,ol,wgt} from '../sec.js';

export default {
id:'u7', n:7, title:'μι-Verbs, Syntax, and Real Texts',
blurb:'The last irregular machinery, the syntax that commentaries argue about, and how to keep reading once the course ends.',
lessons:[

/* ===================== 7.1 ===================== */
{id:'u7l1', title:'μι-verbs', min:36,
 sections:[
  h('An older conjugation'),
  p('Most Greek verbs end in -ω in the first person singular. A small, ancient and very frequent group ends in **-μι**, and these are the oldest verbs in the language — the same class as Sanskrit *dadāmi* and Latin *dō*. Only about a dozen matter, but δίδωμι, τίθημι, ἵστημι and ἀφίημι between them appear over 800 times in the New Testament.'),
  box('key','What makes them different','Two things. First, **no connecting vowel**: the personal endings attach directly to the stem. Second, **reduplication in the present**, with ι rather than ε: δι-δω-μι, τι-θη-μι, ἱ-στη-μι (where the reduplicating σ became a rough breathing). And the stem vowel alternates — long in the singular, short in the plural.'),
  par('didomi-pres'),
  p('Read the pattern: δίδω-μι, δίδω-ς, δίδω-σι in the singular with long ω; δίδο-μεν, δίδο-τε with short ο. The third plural διδόασι is a contraction of διδο-ντι. There is no connecting vowel anywhere.'),
  par('tithemi-pres'),
  par('histemi-pres'),

  h('The aorists'),
  p('δίδωμι and τίθημι form **κ-aorists**: ἔδωκα, ἔθηκα, ἧκα. These look like perfects but have no reduplication, and they are aorists.'),
  par('didomi-aor'),
  p('In the plural the κ often drops: ἔδομεν alongside ἐδώκαμεν, ἔθετε alongside ἐθήκατε. Both are found.'),
  box('warn','ἵστημι has two aorists with different meanings','ἔστησα (first aorist, with σ) is **transitive**: "I set, I placed something". ἔστην (second aorist, athematic) is **intransitive**: "I stood". And the perfect ἕστηκα is also intransitive, "I stand". So the voice-and-transitivity map of ἵστημι has to be learned slot by slot. This is the single most confusing verb in Koine, and knowing that it is confusing is most of the battle.'),
  tbl(['Form','Parse','Meaning'],
   [['ἵστημι','pres. act.','I set, place (trans.)'],
    ['ἔστησα','1 aor. act.','I set, placed (trans.)'],
    ['ἔστην','2 aor. act.','I stood (intrans.)'],
    ['ἕστηκα','perf. act.','I stand (intrans.)'],
    ['εἱστήκειν','pluperf.','I was standing'],
    ['ἐστάθην','aor. pass.','I was set / I stood'],
    ['σταθήσομαι','fut. pass.','I will stand']],
   'ἵστημι'),

  h('ἀφίημι and the compounds'),
  p('ἀφίημι — "I forgive, I leave, I permit" — is ἀπό + ἵημι, and ἵημι itself barely survives outside compounds. Its forms are irregular enough that they are worth listing: ἀφίημι, ἀφίης, ἀφίησιν, ἀφίεμεν, ἀφίετε, ἀφίουσιν; aorist ἀφῆκα, ἀφῆκας, ἀφῆκεν; imperative ἄφες, ἄφετε; participle ἀφείς.'),
  ex([
    {gk:'ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν.', en:'Forgive us our debts.'},
    {gk:'ἀφέωνταί σου αἱ ἁμαρτίαι.', en:'Your sins are forgiven.', note:'A perfect passive — the state of being forgiven.'},
    {gk:'δὸς ἡμῖν σήμερον.', en:'Give us today.'},
    {gk:'θεὶς τὰ γόνατα', en:'having knelt', note:'literally "having placed the knees" — aorist participle of τίθημι'},
    {gk:'τὴν ψυχήν μου τίθημι ὑπὲρ τῶν προβάτων.', en:'I lay down my life for the sheep.'},
    {gk:'παρέδωκεν αὐτὸν αὐτοῖς.', en:'He handed him over to them.', note:'παρα + δίδωμι — the verb used of the betrayal, and of handing on tradition.'},
  ]),
  p('Note the last one. παραδίδωμι means both "betray" and "hand down, transmit". παράδοσις, "tradition", is the same root. The ambiguity is not an accident of translation; it is in the word.'),
 ],
 vocab:['didomi','tithemi','histemi','aphiemi','apollymi','deiknymi'],
 drills:[{kind:'vocab'},{kind:'form', paradigm:'didomi-pres'},{kind:'parse', paradigms:['didomi-pres','didomi-aor','tithemi-pres','histemi-pres']},
   {kind:'translate', items:[
     {gk:'δίδωσιν αὐτοῖς ἐξουσίαν.', en:'He gives them authority.'},
     {gk:'ἔδωκεν ἡμῖν ζωήν.', en:'He gave us life.'},
     {gk:'ἄφες αὐτοῖς.', en:'Forgive them.'},
   ]}],
 check:[
  {q:'What distinguishes a μι-verb morphologically?', opts:['An extra augment','No connecting vowel, plus ι-reduplication in the present','A doubled sigma'], a:1, why:'Endings attach straight to the stem; the stem vowel alternates long/short.'},
  {q:'ἔστην means…', opts:['I set (something) up','I stood','I was set up'], a:1, why:'The second aorist of ἵστημι is intransitive; the first aorist ἔστησα is transitive.'},
  {q:'ἔδωκα is a…', opts:['perfect','κ-aorist','pluperfect'], a:1, why:'A κ-aorist: it looks perfect-like but has no reduplication.'},
 ]},

/* ===================== 7.2 ===================== */
{id:'u7l2', title:'The remaining irregulars', min:28,
 sections:[
  h('οἶδα'),
  p('A perfect in form with a present meaning: "I know". There is no present tense. It comes from the same root as εἶδον, "I saw" — the Indo-European root *weid-, which also gives Latin *video* and English *wit*. "To have seen" became "to know".'),
  par('oida'),
  p('Its pluperfect ᾔδειν means "I knew", its future εἰδήσω "I will know", its participle εἰδώς "knowing", its infinitive εἰδέναι, its subjunctive εἰδῶ.'),
  box('tip','οἶδα versus γινώσκω','Much has been made of a supposed distinction — οἶδα as intuitive or complete knowledge, γινώσκω as experiential or progressive. In Koine the two are largely interchangeable, and John 21:17 uses both in one verse with no evident difference. Be cautious of any argument that depends on separating them.'),

  h('φημί, εἶμι, κάθημαι, κεῖμαι'),
  ul([
    '**φημί** "I say" — a μι-verb, usually in the forms φησίν ("he says") and ἔφη ("he said"). Enclitic in the present.',
    '**εἶμι** "I will go" — distinct from εἰμί "I am" by the accent and the smooth breathing. Almost extinct in the New Testament except in compounds (ἔξειμι, εἴσειμι in Acts).',
    '**κάθημαι** "I sit" — a μι-verb deponent. κάθηται, "he sits"; ἐκάθητο, "he was sitting"; καθήμενος, "sitting", which is very frequent in Revelation.',
    '**κεῖμαι** "I lie, am laid" — functions as the perfect passive of τίθημι. ἀνάκειμαι "I recline at table", ἐπίκειμαι "I press upon", πρόκειμαι "I am set before".',
  ]),

  h('The verbs you will stumble over'),
  p('A short list of forms that look like nothing you have learned, and where they come from. Reading these once attentively saves hours later.'),
  tbl(['Form','From','Meaning'],
   [['εἶπεν','λέγω','he said'],
    ['εἶδεν','ὁράω','he saw'],
    ['ἦλθεν','ἔρχομαι','he came'],
    ['ἔφαγεν','ἐσθίω','he ate'],
    ['ἤνεγκεν','φέρω','he brought'],
    ['ἔσχεν','ἔχω','he had'],
    ['εἶχεν','ἔχω','he was having (imperfect)'],
    ['ἤθελεν','θέλω','he was willing'],
    ['ἐγένετο','γίνομαι','it happened'],
    ['γέγονεν','γίνομαι','it has come to be'],
    ['ἀπεκρίθη','ἀποκρίνομαι','he answered'],
    ['ὤφθη','ὁράω','he appeared / was seen'],
    ['ἔγνω','γινώσκω','he knew'],
    ['ἔδωκεν','δίδωμι','he gave'],
    ['ἀφῆκεν','ἀφίημι','he forgave / left'],
    ['ἀνέστη','ἀνίστημι','he rose'],
    ['ἐπέθηκεν','ἐπιτίθημι','he laid upon']],
   'The forms that stop beginners'),
  box('key','How to use this table','Do not memorise it. Read it, then come back to it the first three times a form on it stops you. After that you will know them, because they are frequent — which is precisely why they are irregular. High frequency protects irregularity in every language; the commonest verbs resist regularisation.'),
 ],
 vocab:['oida','phemi','kathemai','poimen','presbyteros'],
 drills:[{kind:'vocab'},{kind:'form', paradigm:'oida'},{kind:'parse', paradigms:['oida','didomi-aor','lambano-2aor','luo-api']}],
 check:[
  {q:'οἶδα is a perfect in form but…', opts:['future in meaning','present in meaning','aorist in meaning'], a:1, why:'"I have seen" became "I know". There is no present tense of this verb.'},
  {q:'Why do the commonest verbs tend to be the most irregular?', opts:['Scribal corruption','High frequency protects irregular forms from being regularised','Dialect mixing'], a:1, why:'A rarely used verb gets levelled to the regular pattern; a constantly used one does not.'},
  {q:'ὤφθη is from…', opts:['ἀφίημι','ὁράω','ὀφείλω'], a:1, why:'The aorist passive of ὁράω, "he appeared / was seen".'},
 ]},

/* ===================== 7.3 ===================== */
{id:'u7l3', title:'Syntax that commentaries fight about', min:36,
 sections:[
  h('Why this lesson exists'),
  p('You now know enough grammar to read. What separates a competent reader from a confident one is knowing *where the genuine ambiguities are*, so that you neither miss them nor invent them. Here are the places where real scholarly disagreement lives, and what the Greek actually permits.'),

  h('1. Subjective or objective genitive'),
  p('πίστις Χριστοῦ. Subjective: "the faithfulness *of* Christ", Christ as the one who is faithful. Objective: "faith *in* Christ", Christ as the object of believing. The phrase occurs about seven times in Paul, and the choice reshapes his doctrine of justification. The Greek genitive does not decide. Anyone who tells you it is obvious is arguing from theology.'),
  ex([
    {gk:'διὰ πίστεως Ἰησοῦ Χριστοῦ', en:'through faith in Jesus Christ / through the faithfulness of Jesus Christ', note:'Romans 3:22'},
    {gk:'ἡ ἀγάπη τοῦ Χριστοῦ συνέχει ἡμᾶς.', en:'The love of Christ compels us.', note:'2 Corinthians 5:14 — his love for us, or ours for him? Both are good Greek.'},
  ]),

  h('2. Middle or passive'),
  p('In the present, imperfect and perfect, middle and passive share forms. Where the choice matters theologically, the Greek is silent. 1 Corinthians 13:8, γλῶσσαι παύσονται — the tongues "will cease" (middle, of themselves) or "will be stopped" (passive, by something). An entire doctrinal position has been built on reading that middle as self-terminating; the form cannot bear the weight.'),

  h('3. The article and the Granville Sharp construction'),
  p('When two singular, personal, non-proper nouns are joined by καί and only the first has the article — **article + noun + καί + noun** — the two nouns refer to the same person. τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ (Titus 2:13) therefore names one person, not two.'),
  box('warn','The limits of the rule','The rule holds only for nouns that are **singular, personal, and not proper names**. It does not apply to plurals (where exceptions abound), to impersonal nouns, or to proper names. It is frequently cited in forms far broader than Sharp himself stated, and in those broader forms it is simply false. Know the real rule and its four conditions.'),

  h('4. Word order and emphasis'),
  p('Greek fronts for emphasis, but Greek also has unmarked orders, and distinguishing a marked fronting from ordinary word order requires a feel for the author. Verb-initial clauses are normal in narrative; they are not emphatic. A fronted *object*, or a fronted predicate nominative, usually is.'),

  h('5. ἵνα: purpose or result'),
  p('Classically ἵνα is purpose, "in order that". In Koine it also expresses result, "with the result that", and content, "that". John 9:2, τίς ἥμαρτεν … ἵνα τυφλὸς γεννηθῇ — "who sinned, *in order that* he should be born blind" makes God\'s purpose the point; "*with the result that*" makes it consequence. The grammar permits both.'),

  h('6. The historical present'),
  p('Mark has about 150. They are not all equally significant. Some mark a new scene or a shift of speaker, which is a real discourse function; others are simply Mark\'s habit. Treating every historical present as dramatic highlighting over-reads the evidence.'),

  h('7. Aspect and the "verbal aspect" debate'),
  p('Since the late 1980s — Porter, Fanning, Campbell and the rest — there has been a live argument about whether Greek tense forms encode time at all, even in the indicative. The strong position says aspect only, with time supplied entirely by context and deixis; the moderate position says aspect primarily, with time grammaticalised in the indicative.'),
  box('key','Where to stand','For a reader, the practical upshot is the same either way: **read aspect first, time second**, and never build an argument on tense alone. That principle is safe whichever side of the debate turns out to be right, and it will improve your reading immediately.'),

  h('8. Semitic interference'),
  p('A real phenomenon, and chronically over-diagnosed. καὶ ἐγένετο, ἰδού, ἐνώπιον, ἀποκριθεὶς εἶπεν, the periphrastic imperfect, and ἐν τῷ + infinitive are all genuine Septuagintalisms. But Koine papyri show that many constructions once labelled "Hebraisms" are ordinary non-literary Greek. The discovery of the Egyptian papyri in the 1890s — Deissmann\'s great contribution — demolished the older idea that New Testament Greek was a special "language of the Holy Spirit". It is the Greek of ordinary people, with a Septuagintal accent.'),
 ],
 vocab:['diatheke','anomia','homonoia','thysia','skene'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['ptc-pres-act','ptc-aor-pass','infinitives','luo-rmp','didomi-aor']}],
 check:[
  {q:'πίστις Χριστοῦ is ambiguous because…', opts:['the manuscripts vary','the genitive may be subjective or objective','Χριστοῦ may be a different case'], a:1, why:'The genitive marks a relation without specifying its direction, and both readings are grammatical.'},
  {q:'The Granville Sharp rule applies to nouns that are…', opts:['any two nouns joined by καί','singular, personal, and not proper names','plural and impersonal'], a:1, why:'The broader versions commonly cited are not valid.'},
  {q:'The safest reading principle regarding tense is…', opts:['time first, aspect second','aspect first, time second','ignore both'], a:1, why:'It holds on either side of the verbal aspect debate and improves reading at once.'},
 ]},

/* ===================== 7.4 ===================== */
{id:'u7l4', title:'The three corpora, and how their Greek differs', min:32,
 sections:[
  h('The Septuagint'),
  p('Translation Greek, book by book, with wildly varying technique. The Pentateuch is moderately free; Ecclesiastes is nearly interlinear; the Psalms are formulaic; 2 Maccabees and Wisdom are composed in Greek and read like literature. "Septuagintal style" is therefore not one thing, but its characteristic markers are:'),
  ul([
    'καὶ ἐγένετο + a time expression + a main verb — rendering Hebrew *wayəhî*.',
    'ἰδού as a discourse marker, for *hinnēh*.',
    'Redundant pronouns after relatives: τὸν ἄνθρωπον ὃν ἐποίησεν αὐτόν — "the man whom he made him", copying Hebrew resumptive pronouns.',
    'ἐνώπιον, ἐν μέσῳ, ἀνὰ μέσον, ἐν χειρί — prepositional phrases built to mirror Hebrew compound prepositions.',
    'The imperatival future, "thou shalt".',
    'Cognate datives and participles for Hebrew infinitive absolutes: θανάτῳ ἀποθανεῖται, "he shall surely die", literally "by death he shall die".',
  ]),
  ex([
    {gk:'καὶ ἐγένετο ἐν ταῖς ἡμέραις ἐκείναις', en:'and it came to pass in those days'},
    {gk:'θανάτῳ ἀποθανεῖσθε', en:'you shall surely die', note:'Genesis 2:17 — a cognate dative rendering the Hebrew infinitive absolute. Not idiomatic Greek at all.'},
    {gk:'εὐλογῶν εὐλογήσω σε', en:'I will surely bless you', note:'Genesis 22:17 — same construction with a participle.'},
  ]),

  h('The New Testament'),
  p('Twenty-seven documents with a real range of competence. Hebrews and Luke–Acts are polished literary Koine; Paul writes vigorous, difficult, sometimes broken Greek; Mark is plain and oral; Revelation contains solecisms so striking that readers have argued for centuries whether they are incompetence, Semitic interference, or deliberate.'),
  ex([
    {gk:'ἀπὸ ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος', en:'from him who is and who was and who is coming',
     note:'Revelation 1:4. ἀπό requires the genitive, but John leaves the whole phrase in the nominative — and uses ὁ ἦν, an article with a finite verb, which is not Greek at all. The usual reading is that he is treating the divine name as indeclinable, on purpose.'},
  ]),

  h('The Apostolic Fathers and beyond'),
  p('Here Greek becomes self-conscious again. 1 Clement is a letter in the style of Greek civic rhetoric, full of ὁμόνοια and στάσις, the vocabulary of concord and faction that a Corinthian magistrate would recognise. Ignatius writes compressed, excited, almost telegraphic Greek. The Didache is plain and catechetical. The Shepherd of Hermas is long, simple and repetitive — which makes it, incidentally, excellent reading practice.'),
  p('By the fourth century you are in a different world again: Athanasius, the Cappadocians and Chrysostom write Atticising literary Greek, consciously reaching back past Koine to classical models. If you want to read Gregory of Nyssa you will need more syntax than this course gives; if you want to read the Didache, Ignatius and Hermas, you have enough now.'),
  box('tip','A reading order that works','Start with 1 John — short sentences, tiny vocabulary, endless repetition. Then the Gospel of John. Then Mark. Then the Didache. Then LXX Genesis or Jonah. Then Luke, then Acts. Leave Hebrews, Revelation and 2 Peter until last; they are the hardest Greek in the New Testament for quite different reasons.'),

  h('Lexicons and tools'),
  ul([
    '**BDAG** (Bauer–Danker) — the standard New Testament lexicon. Expensive, indispensable, and organised by sense with full citation.',
    '**LSJ** (Liddell–Scott–Jones) — the great lexicon of all ancient Greek, free online at Perseus. Weaker on specifically Christian usage, unmatched on everything else.',
    '**Muraoka** — the lexicon of the Septuagint, which often differs from classical usage in ways BDAG does not cover.',
    '**Lampe** — the Patristic Greek Lexicon, for anything after the second century.',
    '**NA28 / UBS5** — the critical editions of the New Testament, with the apparatus at the foot of the page.',
    '**Rahlfs–Hanhart** — the standard hand edition of the Septuagint. The Göttingen edition is the critical one, volume by volume.',
  ]),
 ],
 vocab:['egeneto','hieros_lxx','episkopos','diakonos'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['ptc-aor-act','luo-rmp','didomi-pres','3-onoma']},
   {kind:'translate', items:[
     {gk:'καὶ ἐγένετο ἐν ταῖς ἡμέραις ἐκείναις', en:'and it came to pass in those days'},
     {gk:'θανάτῳ ἀποθανεῖσθε.', en:'You shall surely die.', hint:'cognate dative — a Hebrew infinitive absolute'},
     {gk:'ἰδοὺ ὁ ἀμνὸς τοῦ θεοῦ.', en:'Behold the lamb of God.'},
   ]}],
 check:[
  {q:'θανάτῳ ἀποθανεῖσθε is an example of…', opts:['a cognate dative rendering a Hebrew infinitive absolute','a dative of time','an instrumental dative'], a:0, why:'Hebrew doubles the verb for emphasis; the LXX renders it with a cognate noun in the dative.'},
  {q:'Which New Testament book contains the most striking solecisms?', opts:['Hebrews','Revelation','Luke'], a:1, why:'ἀπὸ ὁ ὢν καὶ ὁ ἦν is grammatically impossible and almost certainly deliberate.'},
  {q:'Which lexicon covers the Septuagint specifically?', opts:['BDAG','Muraoka','Lampe'], a:1, why:'LSJ and BDAG both under-serve LXX usage; Lampe covers patristic Greek.'},
 ]},

/* ===================== 7.5 ===================== */
{id:'u7l5', title:'Text criticism, and what an apparatus tells you', min:30,
 sections:[
  h('What you are actually reading'),
  p('There is no original manuscript of any biblical book. What you read is a **reconstruction**, printed by editors from thousands of witnesses that disagree with each other, and the apparatus at the foot of the page records where and how they disagree. Knowing how to read it is part of knowing Greek.'),
  p('The witnesses fall into groups:'),
  ul([
    '**Papyri** (𝔓⁴⁵, 𝔓⁶⁶, 𝔓⁷⁵) — the oldest, second to third century, fragmentary.',
    '**Majuscules** (ℵ Sinaiticus, B Vaticanus, A Alexandrinus, D Bezae) — fourth century onward, written in capitals without word division.',
    '**Minuscules** — ninth century onward, in cursive, far more numerous, mostly carrying the Byzantine text.',
    '**Versions** — Latin, Syriac, Coptic. They tell you what the Greek in front of a translator said.',
    '**Patristic citations** — a Father quoting a verse tells you what his copy read, and where he was.',
  ]),

  h('How variants arise'),
  p('Almost all of them are mechanical and boring, which is good news.'),
  tbl(['Type','What happened','Example effect'],
   [['Itacism','Vowels that came to sound alike were confused','ἡμεῖς / ὑμεῖς — we / you'],
    ['Haplography','A scribe’s eye skipped a repeated sequence','a word or line dropped'],
    ['Dittography','A sequence copied twice','a word repeated'],
    ['Homoioteleuton','Two lines ending alike; the eye jumped','an omitted clause'],
    ['Harmonisation','A Gospel parallel assimilated','Luke conformed to Matthew'],
    ['Nomina sacra','Sacred names abbreviated: ΘΣ, ΚΣ, ΙΣ','abbreviations misread'],
    ['Clarification','A pronoun replaced by a name','"he" becomes "Jesus"']],
   'Common causes of variation'),
  box('key','ἡμεῖς and ὑμεῖς','By the Koine period η and υ were pronounced identically. A scribe taking dictation, or reading aloud to himself, could not hear the difference. This single confusion accounts for a substantial fraction of all variants in the New Testament, and it matters: "the joy of *us*" and "the joy of *you*" are different claims.'),

  h('The two criteria'),
  p('Editors weigh evidence by two kinds of argument, which can pull against each other.'),
  ul([
    '**External** — the age, geographical spread and quality of the manuscripts supporting a reading. An early reading attested in several unrelated text-types is strong.',
    '**Internal** — which reading best explains the rise of the others. Two maxims: *lectio brevior potior*, the shorter reading is generally preferable, because scribes add more often than they omit; and *lectio difficilior potior*, the harder reading is preferable, because scribes smooth difficulties rather than create them.',
  ]),
  p('Both maxims have real exceptions and are applied with judgement, not mechanically.'),

  h('Three famous passages'),
  ul([
    '**Mark 16:9–20** — absent from ℵ and B, and from the patristic witnesses who comment on the ending; the vocabulary differs markedly from Mark\'s. Almost certainly not original.',
    '**John 7:53–8:11** — the woman taken in adultery. Absent from the earliest manuscripts, and in some witnesses it floats to a different place in John or into Luke. A genuine piece of early tradition, almost certainly not part of John\'s text.',
    '**1 John 5:7–8**, the Comma Johanneum — the explicit Trinitarian clause, absent from every Greek manuscript before the fourteenth century. It entered the printed text through Erasmus and from there the King James Version. The Greek evidence against it is as close to unanimous as such evidence gets.',
  ]),
  box('tip','What to do with all this','Read the apparatus when a verse carries weight for you. Most of the time the variants will not affect the sense. When they do, the apparatus tells you so, and you can then see for yourself what the choice is rather than taking a footnote in English on trust. That is one of the real dividends of learning the language.'),
 ],
 vocab:['graphe','martyreo','didache','hypomone','eleos'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['luo-rmp','ptc-perf-act','3-polis','oida']}],
 check:[
  {q:'Why are ἡμεῖς and ὑμεῖς so often confused in manuscripts?', opts:['They look alike','By Koine times they were pronounced identically','Scribes were careless'], a:1, why:'Itacism: η and υ had both collapsed to "ee".'},
  {q:'Lectio brevior potior means…', opts:['the longer reading is better','the shorter reading is generally preferable','the oldest reading wins'], a:1, why:'Scribes add more readily than they omit — though the maxim has exceptions.'},
  {q:'The Comma Johanneum is absent from…', opts:['a few late manuscripts','every Greek manuscript before the 14th century','only the Latin tradition'], a:1, why:'It entered the printed Greek text via Erasmus.'},
 ]},

/* ===================== 7.6 ===================== */
{id:'u7l6', title:'Where to go next', min:30,
 sections:[
  h('What you now have'),
  p('If you have worked through this course honestly you have: the complete morphology of the Greek noun, adjective, pronoun and article; the complete verbal system in six tenses, three voices and four moods; the participle and infinitive in all their uses; roughly 200 core words covering a large share of any Koine page; and the habit of reading aspect before time and position before gloss.'),
  p('That is a first-year course. It is not fluency. What it is, precisely, is the point at which further progress comes from **reading** rather than from studying grammar.'),

  h('The honest arithmetic'),
  p('The New Testament contains about 138,000 words of running text and roughly 5,400 distinct vocabulary items. But frequency is steeply skewed:'),
  tbl(['Words known','Coverage of the NT text'],
   [['The 10 commonest','about 25%'],
    ['100 words','about 50%'],
    ['200 words','about 60%'],
    ['330 words (all occurring 50+ times)','about 80%'],
    ['1,000 words','about 90%'],
    ['2,000 words','about 95%']],
   'Vocabulary and coverage'),
  box('key','The implication','You are at roughly 60% coverage. Getting to 80% costs about another 130 words — a few weeks of steady review. Getting from 80% to 90% costs 700 more. The cheapest possible investment right now is to finish the 50+ frequency list, and the app’s review queue is built to take you there.'),

  h('A twelve-month plan'),
  ol([
    '**Months 1–2.** Re-read every passage in this app without tapping any word. Keep the review queue empty daily. Add the remaining 50+ frequency words.',
    '**Months 3–4.** Read 1 John straight through, a chapter a week, with a lexicon and no English translation beside you. It is 2,100 words long and uses a tiny vocabulary with enormous repetition — the single best first text in the language.',
    '**Months 5–7.** The Gospel of John. Twenty-one chapters, simple syntax, deliberate repetition. Aim for a chapter a week and do not look things up twice.',
    '**Months 8–9.** Mark, which is faster and rougher, then the Didache, which is short and will show you what non-canonical Koine feels like.',
    '**Months 10–12.** Choose a direction: LXX Genesis and Jonah for Septuagint Greek; Ignatius and 1 Clement for the Fathers; Romans or Galatians if you want Paul at his most argumentative.',
  ]),

  h('Habits that matter more than method'),
  ul([
    '**Read daily, even badly.** Twenty minutes every day beats three hours on Saturday, and it is not close. Language learning is consolidation, and consolidation happens between sessions.',
    '**Read aloud.** It forces you through every word, slows you to the pace of the syntax, and recruits more of your memory.',
    '**Do not translate.** Translating is a different skill and it slows reading. Aim to understand the Greek as Greek and only render it into English when someone asks you to.',
    '**Re-read.** A passage you have read five times teaches you more than five new passages. Fluency comes from density, not coverage.',
    '**Let the lexicon wait.** Finish the sentence, guess, then check. Guessing and being corrected lays down memory; looking up first does not.',
  ]),
  box('tip','The thing that actually stops people','Not difficulty — attrition. The people who learn Greek are not the quickest; they are the ones still opening the book in month eight. Build the smallest daily habit you will actually keep, and protect it.'),

  h('Last reading'),
  p('Read Didache 1:1–2 one more time, and notice that you can simply read it. Two ways, a difference between them, and a command to love. There is nothing left in those two sentences that you cannot parse.'),
  p('χάρις ὑμῖν καὶ εἰρήνη.'),
 ],
 vocab:['presbyteros','episkopos','diakonos','homonoia','poimen'],
 reading:'didache',
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['ptc-aor-act','ptc-pres-act','luo-fai','didomi-aor','3-polis','adj-pas']}],
 check:[
  {q:'Roughly how much of the NT text do the 330 words occurring 50+ times cover?', opts:['about 50%','about 80%','about 95%'], a:1, why:'Frequency is steeply skewed, which is why the 50+ list is the highest-value study you can do.'},
  {q:'The best first continuous text to read is usually…', opts:['Hebrews','1 John','Revelation'], a:1, why:'Short, repetitive, small vocabulary, simple syntax.'},
  {q:'What most commonly stops people learning Greek?', opts:['The difficulty of the grammar','Attrition — stopping','Lack of good lexicons'], a:1, why:'Daily consistency beats intensity. Protect the habit.'},
 ]},

]};
