import {p,h,box,ex,par,tbl,ul,ol,wgt} from '../sec.js';

export default {
id:'u2', n:2, title:'First Declension, Adjectives, Prepositions',
blurb:'The feminine nouns, how adjectives attach, and the prepositions that carry most of Greek’s spatial and logical freight.',
lessons:[

/* ===================== 2.1 ===================== */
{id:'u2l1', title:'First declension: the feminine nouns', min:32,
 sections:[
  h('One declension, three surface patterns'),
  p('The first declension is overwhelmingly feminine, and it has one set of plural endings but three variants in the singular. The variation is purely phonetic — it depends on the letter immediately before the ending — so it is predictable rather than arbitrary.'),
  ol([
    'If the stem ends in **ε, ι or ρ**, the singular keeps **α** throughout. ἡμέρα, καρδία, ἁμαρτία, ἐκκλησία.',
    'If the stem ends in a **sibilant** (σ, ζ, ξ, ψ, λλ), the singular has α in the nominative and accusative but **η** in the genitive and dative. δόξα → δόξης, δόξῃ.',
    'Otherwise the singular has **η** throughout. ἀρχή, ζωή, γραφή, φωνή.',
  ]),
  par('1f-eta'),
  par('1f-alpha'),
  par('1f-mixed'),
  box('key','What is actually constant','The plural is identical in all three patterns: -αι, -ων, -αις, -ας. And the genitive plural always carries a circumflex on the ultima — ἀρχῶν, ἡμερῶν, δοξῶν — whatever the accent does elsewhere in the paradigm. That circumflex is a reliable flag for a first declension genitive plural.'),

  h('Dangerous look-alikes'),
  p('Two endings will cost you if you read them carelessly.'),
  ul([
    '**-ας** is both the genitive singular of the α-type (ἡμέρας, "of a day") and the accusative plural of all types (ἡμέρας, "days" as object). Identical. Only the article and the syntax tell them apart: τῆς ἡμέρας versus τὰς ἡμέρας.',
    '**-αι** is nominative plural, and it is *short* for accent purposes even though it is a diphthong — one of only two such exceptions in Greek (the other is final -οι). That is why ἄνθρωποι keeps its accent on the antepenult.',
  ]),
  ex([
    {gk:'ἡ δόξα τοῦ θεοῦ', en:'the glory of God'},
    {gk:'τῆς ἡμέρας', en:'of the day', note:'genitive singular'},
    {gk:'τὰς ἡμέρας', en:'the days (object)', note:'accusative plural — same ending'},
    {gk:'ἐν ταῖς καρδίαις', en:'in the hearts'},
    {gk:'αἱ ἐκκλησίαι τῆς Ἀσίας', en:'the churches of Asia'},
  ]),

  h('Words worth meeting properly'),
  p('Several of the commonest first declension nouns carry meanings that have been bent by the Septuagint, and knowing that is part of knowing the word.'),
  ul([
    '**δόξα** in classical Greek means "opinion" — the root is δοκέω, "I think, seem", which is also where *orthodox* and *docetism* come from. The LXX used it to render Hebrew *kābôd*, a word of weight and radiance. The result is a Greek word that means something it never meant before Alexandria.',
    '**εἰρήνη** is not merely the absence of war; carrying *šālôm*, it means wholeness and ordered flourishing.',
    '**καρδία** is not the seat of emotion as against the head. In Semitic usage it is the inner person entire — thought, will and feeling together. "Understanding with the heart" is not a mixed metaphor in this language.',
    '**ἐκκλησία** is a secular civic word, the assembly of citizens called out to deliberate. The LXX used it for the assembly of Israel, and the New Testament inherits that, not a building.',
  ]),
 ],
 vocab:['arche','hemera','doxa','basileia','ekklesia','kardia','zoe','phone','psyche','eirene','hamartia','aletheia'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['1f-eta','1f-alpha','1f-mixed','article']},{kind:'form', paradigm:'1f-eta'}],
 check:[
  {q:'Why is it δόξης and not δόξας in the genitive singular?', opts:['Irregular','The stem ends in a sibilant, so η appears in gen./dat. sg.','Scribal variation'], a:1, why:'Sibilant stems take the mixed pattern: α in nom./acc., η in gen./dat.'},
  {q:'ἡμέρας could be…', opts:['only genitive singular','only accusative plural','either'], a:2, why:'The two are identical; the article and syntax disambiguate.'},
  {q:'The genitive plural of first declension nouns always…', opts:['ends in -ας','carries a circumflex on -ῶν','has no accent'], a:1, why:'ἀρχῶν, ἡμερῶν, δοξῶν — always -ῶν with a circumflex.'},
 ]},

/* ===================== 2.2 ===================== */
{id:'u2l2', title:'Masculine nouns of the first declension', min:26,
 sections:[
  h('A small but vital class'),
  p('A set of first declension nouns is masculine, and they matter out of all proportion to their number: μαθητής, "disciple", is the eleventh most common noun in the New Testament, and προφήτης is not far behind. They take first declension endings everywhere except two places, where they borrow from the second declension to mark themselves as masculine.'),
  par('1m'),
  p('The two borrowings: the nominative singular adds **-ς** (μαθητής, not *μαθητή), and the genitive singular is **-ου** (μαθητοῦ, not *μαθητῆς), exactly as in λόγου. Everything else is first declension.'),
  box('key','Why the genitive matters here','This is the clearest demonstration of why a lexical entry gives you the genitive. προφήτης, -ου, ὁ tells you three things in six characters: it is a first declension noun, it is masculine, and its genitive is προφήτου. Without the genitive you could not decline it.'),
  p('Two sub-patterns to notice. Nouns in **-ας** after ε, ι or ρ keep α: Ἀνδρέας, Ἀνδρέου; νεανίας, νεανίου. And the vocative is irregular: -α for nouns in -της (προφῆτα, δέσποτα) but -ᾶ for some others.'),
  ex([
    {gk:'ὁ μαθητὴς τοῦ κυρίου', en:'the disciple of the Lord'},
    {gk:'οἱ προφῆται τοῦ θεοῦ', en:'the prophets of God'},
    {gk:'τοῖς μαθηταῖς αὐτοῦ', en:'to his disciples'},
    {gk:'Ἰωάννης ὁ βαπτιστής', en:'John the Baptiser'},
  ]),

  h('The commonest members'),
  ul([
    'μαθητής, -οῦ, ὁ — disciple',
    'προφήτης, -ου, ὁ — prophet',
    'τελώνης, -ου, ὁ — tax collector',
    'στρατιώτης, -ου, ὁ — soldier',
    'ὑποκριτής, -οῦ, ὁ — hypocrite (literally an actor, one who answers from under a mask)',
    'δεσπότης, -ου, ὁ — master, despot',
    'βαπτιστής, -οῦ, ὁ — baptiser',
    'ἐργάτης, -ου, ὁ — worker',
  ]),
  box('hist','ὑποκριτής','The word means a stage actor: ὑπό-κρίνομαι, to answer from beneath (the mask). Classical Greek carries no moral charge in it at all. The transfer to "hypocrite" in the moral sense is largely a Jewish-Greek and then Christian development, and the Gospels are the reason your English word means what it does.'),
 ],
 vocab:['mathetes','prophetes','hagios','kalos','nekros'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['1m','1f-eta','article']},{kind:'form', paradigm:'1m'}],
 check:[
  {q:'What is the genitive singular of προφήτης?', opts:['προφήτης','προφήτου','προφήτῃ'], a:1, why:'Masculine first declension nouns borrow the second declension genitive -ου.'},
  {q:'How can you tell μαθητής is masculine?', opts:['It ends in -ς','The lexical entry gives the article ὁ','It is a person'], a:1, why:'Gender is grammatical and must be learned with the word; the article in the lexical form states it.'},
 ]},

/* ===================== 2.3 ===================== */
{id:'u2l3', title:'Adjectives and the three positions', min:36,
 sections:[
  h('Agreement'),
  p('A Greek adjective agrees with its noun in **gender, number and case**. It does not have to match the noun\'s declension — only those three properties. So a first declension feminine noun can take an adjective with first declension feminine endings, and a third declension noun can take a second declension adjective, as long as the gender, number and case line up.'),
  par('adj-agathos'),
  p('You already know every one of those endings: masculine and neuter are λόγος and ἔργον, feminine is ἀρχή. Nothing new.'),
  ex([
    {gk:'ἀγαθὸς λόγος', en:'a good word', note:'masc. nom. sg. matching masc. nom. sg.'},
    {gk:'ἀγαθῇ καρδίᾳ', en:'with a good heart', note:'fem. dat. sg.'},
    {gk:'ἀγαθὰ ἔργα', en:'good works', note:'neut. nom./acc. pl.'},
    {gk:'πνεύματι ἁγίῳ', en:'with the Holy Spirit', note:'πνεῦμα is third declension, ἅγιος is second — but both are neuter dative singular, so they agree.'},
  ]),

  h('The three positions — the heart of this lesson'),
  p('Where an adjective stands relative to the article decides what it is *doing*. This is one of the genuinely elegant pieces of Greek grammar, and it costs five minutes to learn and pays for years.'),
  tbl(['Position','Pattern','Example','Meaning'],
   [['Attributive','article + adj + noun','ὁ ἀγαθὸς λόγος','the good word'],
    ['Attributive (2nd)','article + noun + article + adj','ὁ λόγος ὁ ἀγαθός','the good word (adj. emphasised)'],
    ['Predicate','adj outside the article group','ἀγαθὸς ὁ λόγος','the word is good'],
    ['Predicate','noun group then adj','ὁ λόγος ἀγαθός','the word is good'],
    ['Substantival','article + adj, no noun','ὁ ἀγαθός','the good man'],
    ['Substantival (neut.)','neuter article + adj','τὸ ἀγαθόν','the good, that which is good']],
   'Adjective positions'),
  box('key','The test','Does the adjective sit *inside* the article–noun bracket? If yes, it is attributive — it modifies ("the good word"). If it sits *outside*, it is predicate — it asserts ("the word is good"), and you supply "is". If there is no noun at all, it is substantival — it *is* the noun ("the good one").'),
  p('Notice what this means: Greek can make a complete sentence with no verb, just by putting an adjective in the predicate position. μακάριοι οἱ πτωχοί — the adjective is outside the article group, so the sentence asserts: "Blessed are the poor." Every Beatitude works this way.'),
  ex([
    {gk:'ὁ πιστὸς δοῦλος', en:'the faithful servant', note:'attributive'},
    {gk:'πιστὸς ὁ δοῦλος', en:'the servant is faithful', note:'predicate — same two words, different claim'},
    {gk:'οἱ ἅγιοι', en:'the saints', note:'substantival'},
    {gk:'ἡ καινὴ διαθήκη', en:'the new covenant', note:'attributive'},
    {gk:'τὰ πνευματικά', en:'spiritual things', note:'substantival neuter plural'},
  ]),

  h('When there is no article'),
  p('With an anarthrous noun the position test is unavailable, and the phrase is ambiguous between attributive and predicate. ἀγαθὸς λόγος can be "a good word" or "a word is good". Context decides, and in practice attributive is far more common.'),

  h('Two- and three-termination adjectives'),
  p('Most adjectives have three sets of endings, one per gender. Many compounds — especially those built with the alpha privative or a preposition — have only two, with the masculine form doing duty for the feminine as well.'),
  par('adj-aionios'),
  ex([
    {gk:'ζωὴ αἰώνιος', en:'eternal life', note:'ζωή is feminine, but αἰώνιος has no separate feminine. The masculine-looking form is correct.'},
    {gk:'ἀκάθαρτον πνεῦμα', en:'an unclean spirit'},
    {gk:'ἀδύνατος', en:'powerless, impossible', note:'ἀ- privative + δύναμις — the same prefix as in atheist, anonymous, amorphous.'},
  ]),
 ],
 vocab:['agathos','kakos','kalos','prwtos','eschatos','idios','aionios','aion'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['adj-agathos','article']},{kind:'form', paradigm:'adj-agathos'},
   {kind:'translate', items:[
     {gk:'ὁ ἀγαθὸς δοῦλος', en:'the good servant', hint:'inside the bracket — attributive'},
     {gk:'ἀγαθὸς ὁ δοῦλος', en:'the servant is good', hint:'outside the bracket — predicate'},
     {gk:'οἱ ἅγιοι ἐν Χριστῷ', en:'the saints in Christ'},
     {gk:'ζωὴ αἰώνιος', en:'eternal life'},
   ]}],
 check:[
  {q:'ἀγαθὸς ὁ λόγος means…', opts:['the good word','the word is good','a good word'], a:1, why:'The adjective is outside the article–noun bracket, so it is predicate: supply "is".'},
  {q:'What does ὁ ἀγαθός mean with no noun?', opts:['it is good','the good man / the good one','good things'], a:1, why:'Article + adjective with no noun is substantival.'},
  {q:'Why is πνεύματι ἁγίῳ grammatical when the words are from different declensions?', opts:['It is not','Agreement requires gender, number and case — not declension','ἅγιος is irregular'], a:1, why:'Adjectives agree in gender, number and case only.'},
 ]},

/* ===================== 2.4 ===================== */
{id:'u2l4', title:'Connectives and how a Greek paragraph is built', min:28,
 sections:[
  h('Greek never just starts a sentence'),
  p('English joins sentences with full stops and the occasional "however". Greek joins almost every sentence to the one before with a small connective word, and the choice of word is a genuine piece of information about the logic of the argument. Learning to read these is learning to read paragraphs instead of sentences.'),
  tbl(['Word','Force','Position'],
   [['καί','and, also, even — simple addition','first'],
    ['δέ','and, but, now — mild contrast or a new step','second (postpositive)'],
    ['ἀλλά','but — strong, corrective contrast','first'],
    ['γάρ','for, because — gives the ground','second (postpositive)'],
    ['οὖν','therefore, so — draws the inference','second (postpositive)'],
    ['ὅτι','that, because','first'],
    ['τε','and (weak, often τε … καί)','second (postpositive)'],
    ['μέν … δέ','on the one hand … on the other','μέν second in its clause']],
   'The core connectives'),
  box('key','Postpositive','A postpositive word cannot stand first in its clause; it takes second place, or occasionally third. So when you see ὁ δὲ ἄνθρωπος, the δέ belongs to the whole clause, not to ὁ. Translate it as if it were first: "But the man…". Beginners routinely mis-attach postpositives, and the sentence falls apart.'),

  h('καί does more than "and"'),
  p('καί is addition, but it is also "even" and "also", and in narrative it is often simply a sentence boundary with no logical content at all. Mark strings dozens of clauses together with καί — a feature called **parataxis**, placing clauses side by side rather than subordinating them. This is partly oral style and partly Hebrew influence, since Hebrew narrative does exactly the same thing with *waw*.'),
  ex([
    {gk:'καὶ εὐθὺς ἦλθεν', en:'And immediately he came', note:'καὶ εὐθύς is practically a tic in Mark.'},
    {gk:'καὶ αὐτὸς ἦν', en:'and he himself was'},
    {gk:'καὶ οἱ τελῶναι τοῦτο ποιοῦσιν;', en:'Do not even the tax collectors do this?', note:'Here καί means "even".'},
  ]),

  h('μέν … δέ'),
  p('The balancing pair. μέν raises a flag that says "something is being set against this"; δέ delivers it. English has no equivalent particle, so μέν is usually left untranslated or rendered by the structure of the sentence.'),
  ex([
    {gk:'ὁ μὲν θερισμὸς πολύς, οἱ δὲ ἐργάται ὀλίγοι.',
     en:'The harvest is plentiful, but the workers are few.',
     note:'Two nominal sentences, no verbs, balanced by μέν … δέ. Matthew 9:37.'},
  ]),

  h('Word order and emphasis'),
  p('Because endings carry the grammar, position carries emphasis. The two emphatic slots in a Greek clause are the **front** and, to a lesser extent, the **end**. Fronting something is how Greek shouts.'),
  ex([
    {gk:'θεὸς ἦν ὁ λόγος.', en:'The Word was God.', note:'θεός has been fronted. English cannot reproduce this without clumsiness, which is why translations of John 1:1c all feel slightly flat.'},
    {gk:'σὺ εἶ ὁ Χριστός.', en:'*You* are the Christ.', note:'The pronoun σύ is not grammatically needed — the verb already says "you are". Its presence is emphasis.'},
    {gk:'πολλάκις γὰρ ἔπεσεν εἰς τὸ πῦρ.', en:'For often he fell into the fire.'},
  ]),
  box('tip','A reading habit worth forming','Whenever you see an explicit subject pronoun — ἐγώ, σύ, ἡμεῖς, ὑμεῖς — with a finite verb, mark it as emphatic. The verb ending already gives the person, so the pronoun is doing extra work. It is one of the easiest pieces of authorial tone to pick up in Greek, and translations almost never show it.'),
 ],
 vocab:['kai','de','gar','alla','oun','hoti','houtos_adv','nyn'],
 drills:[{kind:'vocab'},
   {kind:'translate', items:[
     {gk:'ὁ δὲ ἄνθρωπος οὐκ ἦν ἐκεῖ.', en:'But the man was not there.', hint:'δέ is postpositive — read it as if first'},
     {gk:'οὐ γάρ ἐστιν θεὸς νεκρῶν.', en:'For he is not God of the dead.'},
     {gk:'σὺ εἶ ὁ υἱὸς τοῦ θεοῦ.', en:'You are the Son of God.', hint:'σύ is emphatic'},
     {gk:'ὁ μὲν θερισμὸς πολύς, οἱ δὲ ἐργάται ὀλίγοι.', en:'The harvest is plentiful, but the workers are few.'},
   ]}],
 check:[
  {q:'In ὁ δὲ ἄνθρωπος, what does δέ modify?', opts:['the article ὁ','the whole clause','ἄνθρωπος only'], a:1, why:'Postpositives take second place but belong to the clause as a whole.'},
  {q:'Why is σύ present in σὺ εἶ ὁ Χριστός when εἶ already means "you are"?', opts:['Required by grammar','Emphasis','To mark the case'], a:1, why:'Explicit subject pronouns with finite verbs are emphatic.'},
  {q:'Mark’s endless chains of καί are an example of…', opts:['hypotaxis','parataxis','anacoluthon'], a:1, why:'Parataxis sets clauses side by side rather than subordinating them — oral style, reinforced by Semitic narrative convention.'},
 ]},

/* ===================== 2.5 ===================== */
{id:'u2l5', title:'Prepositions, and reading Genesis 1', min:38,
 sections:[
  h('A preposition plus a case, not a preposition'),
  p('In English a preposition has one meaning: "in" is "in". In Greek many prepositions take two or three different cases, and the case changes the meaning — sometimes drastically. The unit of meaning is therefore **preposition + case**, and that is how you must learn them.'),
  tbl(['Preposition','+ Genitive','+ Dative','+ Accusative'],
   [['διά','through, by means of','—','because of, for the sake of'],
    ['κατά','down from, against','—','according to, along'],
    ['μετά','with','—','after'],
    ['παρά','from (a person)','beside, in the presence of','alongside, to'],
    ['περί','concerning, about','—','around'],
    ['ὑπέρ','on behalf of, for','—','above, beyond'],
    ['ὑπό','by (agent of a passive)','—','under'],
    ['ἐπί','on, over, in the time of','on, at','on, to, against']],
   'The multi-case prepositions'),
  p('And the single-case ones, which are simpler but far more frequent:'),
  tbl(['Preposition','Case','Meaning'],
   [['ἐν','dative','in, among, by'],
    ['σύν','dative','together with'],
    ['εἰς','accusative','into, to, for'],
    ['πρός','accusative','to, toward, with'],
    ['ἐκ / ἐξ','genitive','out of, from'],
    ['ἀπό','genitive','from, away from'],
    ['πρό','genitive','before'],
    ['ἀνά','accusative','up, each (distributive)']],
   'The single-case prepositions'),
  box('key','The two most important','ἐν + dative and εἰς + accusative between them account for well over four thousand occurrences in the New Testament. ἐν is static — location, sphere, instrument. εἰς is dynamic — motion into, or purpose. In Koine the boundary blurs and εἰς sometimes does ἐν’s job, which is a real feature of the period, not sloppiness.'),

  h('Prepositions as prefixes'),
  p('Most prepositions also serve as verbal prefixes, and the compound is often transparent once you see it. This is the single most efficient vocabulary multiplier in Greek.'),
  ex([
    {gk:'βάλλω → ἐκβάλλω', en:'I throw → I throw out, cast out'},
    {gk:'ἔρχομαι → προσέρχομαι', en:'I come → I come toward, approach'},
    {gk:'ἄγω → συνάγω', en:'I lead → I lead together, gather', note:'whence συναγωγή'},
    {gk:'στέλλω → ἀποστέλλω', en:'I send → I send away, commission', note:'whence ἀπόστολος'},
    {gk:'γινώσκω → ἐπιγινώσκω', en:'I know → I know fully, recognise'},
  ]),
  p('Sometimes the prefix merely intensifies and adds nothing you can translate. Do not over-read it: ἀποκρίνομαι is simply "I answer", not "I answer away".'),

  h('Reading Genesis 1:1–5 in the Septuagint'),
  p('You are now equipped to read the opening of the Greek Bible. Two things to watch for, because they are the point of this reading:'),
  ol([
    '**ἐν ἀρχῇ ἐποίησεν ὁ θεός** — compare John 1:1, ἐν ἀρχῇ ἦν ὁ λόγος. John is deliberately echoing this verse. Reading them in Greek you can see the quotation that English translations can only hint at.',
    '**ἀνὰ μέσον … καὶ ἀνὰ μέσον** — "between … and between". This is not Greek. It is Hebrew *bên … ûbên* rendered mechanically, word for word. This is the texture of translation Greek, and once you notice it you will see it on every page of the Pentateuch.',
  ]),
  p('Open the passage, read each verse aloud, and only then look at the English and the notes.'),
  box('hist','What the LXX actually is','The Letter of Aristeas tells a story about seventy-two translators producing the Pentateuch in Alexandria under Ptolemy II, which is where the name *Septuagint* and the siglum LXX come from. The historical core is probably that the Torah was translated in third-century Alexandria for a Greek-speaking Jewish community; the rest of the books were translated by many hands over the next two centuries, with wildly varying technique — some nearly interlinear, some free literary Greek. "The Septuagint" is a library, not a book.'),

  h('What you have learned in this unit'),
  ul([
    'All three patterns of the first declension, plus the masculine nouns in -ης.',
    'Adjective agreement, and the attributive, predicate and substantival positions.',
    'The connective system, postpositives, and what fronting a word does.',
    'The main prepositions with the cases they govern, and compounding as a vocabulary engine.',
  ]),
 ],
 vocab:['en','eis','ek','apo','pros','dia','epi','meta','kata','peri','hypo','hyper','syn','para'],
 reading:'gen1',
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['1f-eta','1f-alpha','2m','2n','article']},
   {kind:'translate', items:[
     {gk:'ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανόν', en:'In the beginning God made the heaven'},
     {gk:'διὰ τοῦ λόγου', en:'through the word', hint:'διά + genitive'},
     {gk:'διὰ τὸν λόγον', en:'because of the word', hint:'διά + accusative'},
     {gk:'μετὰ τῶν μαθητῶν', en:'with the disciples'},
     {gk:'μετὰ τὰς ἡμέρας', en:'after the days'},
   ]}],
 check:[
  {q:'διὰ τοῦ λόγου versus διὰ τὸν λόγον:', opts:['No difference','through the word / because of the word','singular / plural'], a:1, why:'διά + genitive is instrumental ("through"); διά + accusative is causal ("because of").'},
  {q:'ἀνὰ μέσον … καὶ ἀνὰ μέσον in Genesis 1:4 is…', opts:['elegant Greek idiom','a word-for-word rendering of a Hebrew construction','a textual error'], a:1, why:'Hebrew bên … ûbên rendered mechanically — a hallmark of translation Greek.'},
  {q:'ὑπό + genitive after a passive verb marks…', opts:['place under','the personal agent','time'], a:1, why:'It is the standard agent marker: "by".'},
 ]},

]};
