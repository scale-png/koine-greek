// Paradigm tables. Each paradigm has one or more `groups`; a group is a grid.
// cells are keyed "rowKey|colKey". Drills flatten every cell into {form, answer}.

const G = (label, rows, cols, cells) => ({label, rows, cols, cells});
const CASES   = [['nom','Nom.'],['gen','Gen.'],['dat','Dat.'],['acc','Acc.'],['voc','Voc.']];
const CASES4  = [['nom','Nom.'],['gen','Gen.'],['dat','Dat.'],['acc','Acc.']];
const PERSONS = [['1s','1 sg.'],['2s','2 sg.'],['3s','3 sg.'],['1p','1 pl.'],['2p','2 pl.'],['3p','3 pl.']];
const NUM     = [['sg','Singular'],['pl','Plural']];
const GEN3    = [['m','Masc.'],['f','Fem.'],['n','Neut.']];
const ONE     = [['x','Form']];

export const PARADIGMS = {

/* ---------- the article ---------- */
'article': {id:'article', kind:'art', title:'The article ὁ, ἡ, τό',
  note:'There is no indefinite article in Greek. The absence of ὁ does not mean "a" — it often means the noun is qualitative.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'ὁ','nom|f':'ἡ','nom|n':'τό','gen|m':'τοῦ','gen|f':'τῆς','gen|n':'τοῦ','dat|m':'τῷ','dat|f':'τῇ','dat|n':'τῷ','acc|m':'τόν','acc|f':'τήν','acc|n':'τό'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'οἱ','nom|f':'αἱ','nom|n':'τά','gen|m':'τῶν','gen|f':'τῶν','gen|n':'τῶν','dat|m':'τοῖς','dat|f':'ταῖς','dat|n':'τοῖς','acc|m':'τούς','acc|f':'τάς','acc|n':'τά'}),
  ]},

/* ---------- second declension ---------- */
'2m': {id:'2m', kind:'noun', title:'Second declension masculine: λόγος',
  note:'Learn these eight endings and you can read a third of the nouns in the New Testament.',
  groups:[G('', CASES, NUM, {'nom|sg':'λόγος','gen|sg':'λόγου','dat|sg':'λόγῳ','acc|sg':'λόγον','voc|sg':'λόγε','nom|pl':'λόγοι','gen|pl':'λόγων','dat|pl':'λόγοις','acc|pl':'λόγους','voc|pl':'λόγοι'})]},

'2n': {id:'2n', kind:'noun', title:'Second declension neuter: ἔργον',
  note:'Rule of neuters, no exceptions: nominative and accusative are always identical, and the neuter plural ends in -α.',
  groups:[G('', CASES, NUM, {'nom|sg':'ἔργον','gen|sg':'ἔργου','dat|sg':'ἔργῳ','acc|sg':'ἔργον','voc|sg':'ἔργον','nom|pl':'ἔργα','gen|pl':'ἔργων','dat|pl':'ἔργοις','acc|pl':'ἔργα','voc|pl':'ἔργα'})]},

/* ---------- first declension ---------- */
'1f-eta': {id:'1f-eta', kind:'noun', title:'First declension in -η: ἀρχή',
  note:'Stems not ending in ε, ι or ρ keep η throughout the singular.',
  groups:[G('', CASES, NUM, {'nom|sg':'ἀρχή','gen|sg':'ἀρχῆς','dat|sg':'ἀρχῇ','acc|sg':'ἀρχήν','voc|sg':'ἀρχή','nom|pl':'ἀρχαί','gen|pl':'ἀρχῶν','dat|pl':'ἀρχαῖς','acc|pl':'ἀρχάς','voc|pl':'ἀρχαί'})]},

'1f-alpha': {id:'1f-alpha', kind:'noun', title:'First declension in -α (pure): ἡμέρα',
  note:'After ε, ι or ρ the α is kept all the way through the singular. Note that the genitive plural is always -ῶν, circumflexed.',
  groups:[G('', CASES, NUM, {'nom|sg':'ἡμέρα','gen|sg':'ἡμέρας','dat|sg':'ἡμέρᾳ','acc|sg':'ἡμέραν','voc|sg':'ἡμέρα','nom|pl':'ἡμέραι','gen|pl':'ἡμερῶν','dat|pl':'ἡμέραις','acc|pl':'ἡμέρας','voc|pl':'ἡμέραι'})]},

'1f-mixed': {id:'1f-mixed', kind:'noun', title:'First declension mixed: δόξα',
  note:'Stems ending in a sibilant (ζ, σ, ξ, ψ, λλ) show α in nom./acc. but η in gen./dat. singular.',
  groups:[G('', CASES, NUM, {'nom|sg':'δόξα','gen|sg':'δόξης','dat|sg':'δόξῃ','acc|sg':'δόξαν','voc|sg':'δόξα','nom|pl':'δόξαι','gen|pl':'δοξῶν','dat|pl':'δόξαις','acc|pl':'δόξας','voc|pl':'δόξαι'})]},

'1m': {id:'1m', kind:'noun', title:'First declension masculine: μαθητής',
  note:'Masculine nouns in the first declension borrow the second declension genitive -ου, and add -ς in the nominative.',
  groups:[G('', CASES, NUM, {'nom|sg':'μαθητής','gen|sg':'μαθητοῦ','dat|sg':'μαθητῇ','acc|sg':'μαθητήν','voc|sg':'μαθητά','nom|pl':'μαθηταί','gen|pl':'μαθητῶν','dat|pl':'μαθηταῖς','acc|pl':'μαθητάς','voc|pl':'μαθηταί'})]},

/* ---------- adjectives ---------- */
'adj-agathos': {id:'adj-agathos', kind:'adj', title:'Adjective 2-1-2: ἀγαθός, -ή, -όν',
  note:'Masculine and neuter follow the second declension, feminine the first. Nothing new to learn.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'ἀγαθός','nom|f':'ἀγαθή','nom|n':'ἀγαθόν','gen|m':'ἀγαθοῦ','gen|f':'ἀγαθῆς','gen|n':'ἀγαθοῦ','dat|m':'ἀγαθῷ','dat|f':'ἀγαθῇ','dat|n':'ἀγαθῷ','acc|m':'ἀγαθόν','acc|f':'ἀγαθήν','acc|n':'ἀγαθόν'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'ἀγαθοί','nom|f':'ἀγαθαί','nom|n':'ἀγαθά','gen|m':'ἀγαθῶν','gen|f':'ἀγαθῶν','gen|n':'ἀγαθῶν','dat|m':'ἀγαθοῖς','dat|f':'ἀγαθαῖς','dat|n':'ἀγαθοῖς','acc|m':'ἀγαθούς','acc|f':'ἀγαθάς','acc|n':'ἀγαθά'}),
  ]},

'adj-pas': {id:'adj-pas', kind:'adj', title:'πᾶς, πᾶσα, πᾶν — all, every',
  note:'A 3-1-3 adjective: third declension in masc./neut., first declension in fem. The dative plural πᾶσι(ν) looks deceptively like a participle.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'πᾶς','nom|f':'πᾶσα','nom|n':'πᾶν','gen|m':'παντός','gen|f':'πάσης','gen|n':'παντός','dat|m':'παντί','dat|f':'πάσῃ','dat|n':'παντί','acc|m':'πάντα','acc|f':'πᾶσαν','acc|n':'πᾶν'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'πάντες','nom|f':'πᾶσαι','nom|n':'πάντα','gen|m':'πάντων','gen|f':'πασῶν','gen|n':'πάντων','dat|m':'πᾶσι(ν)','dat|f':'πάσαις','dat|n':'πᾶσι(ν)','acc|m':'πάντας','acc|f':'πάσας','acc|n':'πάντα'}),
  ]},

'adj-polys': {id:'adj-polys', kind:'adj', title:'πολύς, πολλή, πολύ — much, many',
  note:'Irregular only in the nom./acc. singular of masc. and neut.; everywhere else it is a regular πολλ- stem.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'πολύς','nom|f':'πολλή','nom|n':'πολύ','gen|m':'πολλοῦ','gen|f':'πολλῆς','gen|n':'πολλοῦ','dat|m':'πολλῷ','dat|f':'πολλῇ','dat|n':'πολλῷ','acc|m':'πολύν','acc|f':'πολλήν','acc|n':'πολύ'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'πολλοί','nom|f':'πολλαί','nom|n':'πολλά','gen|m':'πολλῶν','gen|f':'πολλῶν','gen|n':'πολλῶν','dat|m':'πολλοῖς','dat|f':'πολλαῖς','dat|n':'πολλοῖς','acc|m':'πολλούς','acc|f':'πολλάς','acc|n':'πολλά'}),
  ]},

'adj-megas': {id:'adj-megas', kind:'adj', title:'μέγας, μεγάλη, μέγα — great',
  note:'Same pattern of irregularity as πολύς: odd in nom./acc. sg. masc./neut., regular μεγαλ- elsewhere.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'μέγας','nom|f':'μεγάλη','nom|n':'μέγα','gen|m':'μεγάλου','gen|f':'μεγάλης','gen|n':'μεγάλου','dat|m':'μεγάλῳ','dat|f':'μεγάλῃ','dat|n':'μεγάλῳ','acc|m':'μέγαν','acc|f':'μεγάλην','acc|n':'μέγα'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'μεγάλοι','nom|f':'μεγάλαι','nom|n':'μεγάλα','gen|m':'μεγάλων','gen|f':'μεγάλων','gen|n':'μεγάλων','dat|m':'μεγάλοις','dat|f':'μεγάλαις','dat|n':'μεγάλοις','acc|m':'μεγάλους','acc|f':'μεγάλας','acc|n':'μεγάλα'}),
  ]},

'adj-aionios': {id:'adj-aionios', kind:'adj', title:'Two-termination adjective: αἰώνιος, -ον',
  note:'Many compound adjectives have no separate feminine: ζωὴ αἰώνιος is "eternal life", with a masculine-looking form modifying a feminine noun.',
  groups:[
    G('Singular', CASES4, [['mf','Masc./Fem.'],['n','Neut.']], {'nom|mf':'αἰώνιος','nom|n':'αἰώνιον','gen|mf':'αἰωνίου','gen|n':'αἰωνίου','dat|mf':'αἰωνίῳ','dat|n':'αἰωνίῳ','acc|mf':'αἰώνιον','acc|n':'αἰώνιον'}),
    G('Plural',   CASES4, [['mf','Masc./Fem.'],['n','Neut.']], {'nom|mf':'αἰώνιοι','nom|n':'αἰώνια','gen|mf':'αἰωνίων','gen|n':'αἰωνίων','dat|mf':'αἰωνίοις','dat|n':'αἰωνίοις','acc|mf':'αἰωνίους','acc|n':'αἰώνια'}),
  ]},

/* ---------- third declension ---------- */
'3-sarx': {id:'3-sarx', kind:'noun', title:'Third declension, velar stem: σάρξ (σαρκ-)',
  note:'Find the stem by removing -ος from the genitive singular. σαρκ- + σι gives σαρξί by consonant fusion.',
  groups:[G('', CASES, NUM, {'nom|sg':'σάρξ','gen|sg':'σαρκός','dat|sg':'σαρκί','acc|sg':'σάρκα','voc|sg':'σάρξ','nom|pl':'σάρκες','gen|pl':'σαρκῶν','dat|pl':'σαρξί(ν)','acc|pl':'σάρκας','voc|pl':'σάρκες'})]},

'3-onoma': {id:'3-onoma', kind:'noun', title:'Third declension neuter: ὄνομα (ὀνοματ-)',
  note:'A huge and regular class: every -μα noun is neuter and goes this way (πνεῦμα, σῶμα, ῥῆμα, θέλημα, αἷμα…).',
  groups:[G('', CASES4, NUM, {'nom|sg':'ὄνομα','gen|sg':'ὀνόματος','dat|sg':'ὀνόματι','acc|sg':'ὄνομα','nom|pl':'ὀνόματα','gen|pl':'ὀνομάτων','dat|pl':'ὀνόμασι(ν)','acc|pl':'ὀνόματα'})]},

'3-polis': {id:'3-polis', kind:'noun', title:'Third declension -ις: πόλις (πολε-)',
  note:'Watch the genitive singular: πόλεως, not πόλεος. The accent stays put even though the ultima is long — a licensed exception.',
  groups:[G('', CASES, NUM, {'nom|sg':'πόλις','gen|sg':'πόλεως','dat|sg':'πόλει','acc|sg':'πόλιν','voc|sg':'πόλι','nom|pl':'πόλεις','gen|pl':'πόλεων','dat|pl':'πόλεσι(ν)','acc|pl':'πόλεις'})]},

'3-basileus': {id:'3-basileus', kind:'noun', title:'Third declension -ευς: βασιλεύς (βασιλε-)',
  note:'Agent nouns: βασιλεύς, ἱερεύς, γραμματεύς, ἀρχιερεύς.',
  groups:[G('', CASES, NUM, {'nom|sg':'βασιλεύς','gen|sg':'βασιλέως','dat|sg':'βασιλεῖ','acc|sg':'βασιλέα','voc|sg':'βασιλεῦ','nom|pl':'βασιλεῖς','gen|pl':'βασιλέων','dat|pl':'βασιλεῦσι(ν)','acc|pl':'βασιλεῖς'})]},

'3-genos': {id:'3-genos', kind:'noun', title:'Third declension -ος neuter: γένος (γενε-)',
  note:'Dangerous: γένος looks like a 2nd declension masculine nominative but is a neuter. Only the genitive γένους gives it away.',
  groups:[G('', CASES4, NUM, {'nom|sg':'γένος','gen|sg':'γένους','dat|sg':'γένει','acc|sg':'γένος','nom|pl':'γένη','gen|pl':'γενῶν','dat|pl':'γένεσι(ν)','acc|pl':'γένη'})]},

'3-pater': {id:'3-pater', kind:'noun', title:'Syncopated: πατήρ (πατ(ε)ρ-)',
  note:'The ε drops out in gen./dat. sg. and reappears elsewhere. μήτηρ, θυγάτηρ and ἀνήρ behave the same way.',
  groups:[G('', CASES, NUM, {'nom|sg':'πατήρ','gen|sg':'πατρός','dat|sg':'πατρί','acc|sg':'πατέρα','voc|sg':'πάτερ','nom|pl':'πατέρες','gen|pl':'πατέρων','dat|pl':'πατράσι(ν)','acc|pl':'πατέρας','voc|pl':'πατέρες'})]},

/* ---------- pronouns ---------- */
'pron-ego': {id:'pron-ego', kind:'pron', title:'First and second person pronouns',
  note:'The short forms (μου, μοι, με) are enclitic and unemphatic; the long forms (ἐμοῦ, ἐμοί, ἐμέ) carry weight, especially after a preposition.',
  groups:[
    G('Singular', CASES4, [['1','I'],['2','you']], {'nom|1':'ἐγώ','nom|2':'σύ','gen|1':'ἐμοῦ / μου','gen|2':'σοῦ / σου','dat|1':'ἐμοί / μοι','dat|2':'σοί / σοι','acc|1':'ἐμέ / με','acc|2':'σέ / σε'}),
    G('Plural',   CASES4, [['1','we'],['2','you']], {'nom|1':'ἡμεῖς','nom|2':'ὑμεῖς','gen|1':'ἡμῶν','gen|2':'ὑμῶν','dat|1':'ἡμῖν','dat|2':'ὑμῖν','acc|1':'ἡμᾶς','acc|2':'ὑμᾶς'}),
  ]},

'pron-autos': {id:'pron-autos', kind:'pron', title:'αὐτός, -ή, -ό',
  note:'Identical to a 2-1-2 adjective except the neuter nom./acc. sg. is αὐτό, not αὐτόν.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'αὐτός','nom|f':'αὐτή','nom|n':'αὐτό','gen|m':'αὐτοῦ','gen|f':'αὐτῆς','gen|n':'αὐτοῦ','dat|m':'αὐτῷ','dat|f':'αὐτῇ','dat|n':'αὐτῷ','acc|m':'αὐτόν','acc|f':'αὐτήν','acc|n':'αὐτό'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'αὐτοί','nom|f':'αὐταί','nom|n':'αὐτά','gen|m':'αὐτῶν','gen|f':'αὐτῶν','gen|n':'αὐτῶν','dat|m':'αὐτοῖς','dat|f':'αὐταῖς','dat|n':'αὐτοῖς','acc|m':'αὐτούς','acc|f':'αὐτάς','acc|n':'αὐτά'}),
  ]},

'pron-houtos': {id:'pron-houtos', kind:'pron', title:'οὗτος, αὕτη, τοῦτο — this',
  note:'Two tells: the rough breathing appears wherever the article has it, and every form contains either ου or αυ in the first syllable.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'οὗτος','nom|f':'αὕτη','nom|n':'τοῦτο','gen|m':'τούτου','gen|f':'ταύτης','gen|n':'τούτου','dat|m':'τούτῳ','dat|f':'ταύτῃ','dat|n':'τούτῳ','acc|m':'τοῦτον','acc|f':'ταύτην','acc|n':'τοῦτο'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'οὗτοι','nom|f':'αὗται','nom|n':'ταῦτα','gen|m':'τούτων','gen|f':'τούτων','gen|n':'τούτων','dat|m':'τούτοις','dat|f':'ταύταις','dat|n':'τούτοις','acc|m':'τούτους','acc|f':'ταύτας','acc|n':'ταῦτα'}),
  ]},

'pron-hos': {id:'pron-hos', kind:'pron', title:'Relative pronoun ὅς, ἥ, ὅ',
  note:'Distinguish ὅς (relative, rough breathing + accent) from ὁ (article). And ᾧ, ᾗ, οὗ are relative pronouns, not stray articles.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'ὅς','nom|f':'ἥ','nom|n':'ὅ','gen|m':'οὗ','gen|f':'ἧς','gen|n':'οὗ','dat|m':'ᾧ','dat|f':'ᾗ','dat|n':'ᾧ','acc|m':'ὅν','acc|f':'ἥν','acc|n':'ὅ'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'οἵ','nom|f':'αἵ','nom|n':'ἅ','gen|m':'ὧν','gen|f':'ὧν','gen|n':'ὧν','dat|m':'οἷς','dat|f':'αἷς','dat|n':'οἷς','acc|m':'οὕς','acc|f':'ἅς','acc|n':'ἅ'}),
  ]},

'pron-tis': {id:'pron-tis', kind:'pron', title:'τίς, τί — who? what?',
  note:'The interrogative always keeps an acute on the first syllable. The indefinite τις, τι is enclitic and normally bare.',
  groups:[
    G('Singular', CASES4, [['mf','Masc./Fem.'],['n','Neut.']], {'nom|mf':'τίς','nom|n':'τί','gen|mf':'τίνος','gen|n':'τίνος','dat|mf':'τίνι','dat|n':'τίνι','acc|mf':'τίνα','acc|n':'τί'}),
    G('Plural',   CASES4, [['mf','Masc./Fem.'],['n','Neut.']], {'nom|mf':'τίνες','nom|n':'τίνα','gen|mf':'τίνων','gen|n':'τίνων','dat|mf':'τίσι(ν)','dat|n':'τίσι(ν)','acc|mf':'τίνας','acc|n':'τίνα'}),
  ]},

/* ---------- εἰμί ---------- */
'eimi-pres': {id:'eimi-pres', kind:'verb', title:'εἰμί — present indicative',
  note:'Every form but εἶ is enclitic. ἐστίν takes the movable ν before a vowel or at a pause.',
  groups:[G('', PERSONS, ONE, {'1s|x':'εἰμί','2s|x':'εἶ','3s|x':'ἐστί(ν)','1p|x':'ἐσμέν','2p|x':'ἐστέ','3p|x':'εἰσί(ν)'})]},
'eimi-impf': {id:'eimi-impf', kind:'verb', title:'εἰμί — imperfect indicative',
  note:'ἦν, "he/she/it was", is one of the most frequent verbs on any page of narrative.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἤμην','2s|x':'ἦς','3s|x':'ἦν','1p|x':'ἦμεν','2p|x':'ἦτε','3p|x':'ἦσαν'})]},
'eimi-fut': {id:'eimi-fut', kind:'verb', title:'εἰμί — future indicative',
  note:'Middle in form: ἔσομαι, ἔσῃ, ἔσται… Note ἔσται, not ἔσεται.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἔσομαι','2s|x':'ἔσῃ','3s|x':'ἔσται','1p|x':'ἐσόμεθα','2p|x':'ἔσεσθε','3p|x':'ἔσονται'})]},

/* ---------- λύω: the present system ---------- */
'luo-pai': {id:'luo-pai', kind:'verb', title:'λύω — present active indicative',
  note:'Stem λυ- + connecting vowel ο/ε + personal ending. The ο appears before μ and ν, the ε elsewhere.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λύω','2s|x':'λύεις','3s|x':'λύει','1p|x':'λύομεν','2p|x':'λύετε','3p|x':'λύουσι(ν)'})]},
'luo-pmp': {id:'luo-pmp', kind:'verb', title:'λύω — present middle/passive indicative',
  note:'One set of forms does duty for both middle and passive in the present. Context decides which.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λύομαι','2s|x':'λύῃ','3s|x':'λύεται','1p|x':'λυόμεθα','2p|x':'λύεσθε','3p|x':'λύονται'})]},
'luo-iai': {id:'luo-iai', kind:'verb', title:'λύω — imperfect active indicative',
  note:'Augment ἐ- in front, secondary endings behind. The augment is the past-time flag of the indicative mood only.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἔλυον','2s|x':'ἔλυες','3s|x':'ἔλυε(ν)','1p|x':'ἐλύομεν','2p|x':'ἐλύετε','3p|x':'ἔλυον'})]},
'luo-imp': {id:'luo-imp', kind:'verb', title:'λύω — imperfect middle/passive indicative',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἐλυόμην','2s|x':'ἐλύου','3s|x':'ἐλύετο','1p|x':'ἐλυόμεθα','2p|x':'ἐλύεσθε','3p|x':'ἐλύοντο'})]},

/* ---------- contract verbs ---------- */
'contract-ao': {id:'contract-ao', kind:'verb', title:'α-contract: ἀγαπάω → ἀγαπῶ',
  note:'α + ο-sound → ω; α + ε-sound → α-long. The iota of the ending survives as a subscript: ἀγαπᾷ.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἀγαπῶ','2s|x':'ἀγαπᾷς','3s|x':'ἀγαπᾷ','1p|x':'ἀγαπῶμεν','2p|x':'ἀγαπᾶτε','3p|x':'ἀγαπῶσι(ν)'})]},
'contract-eo': {id:'contract-eo', kind:'verb', title:'ε-contract: ποιέω → ποιῶ',
  note:'ε + ε → ει; ε + ο → ου; ε is swallowed before any long vowel.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ποιῶ','2s|x':'ποιεῖς','3s|x':'ποιεῖ','1p|x':'ποιοῦμεν','2p|x':'ποιεῖτε','3p|x':'ποιοῦσι(ν)'})]},
'contract-oo': {id:'contract-oo', kind:'verb', title:'ο-contract: πληρόω → πληρῶ',
  note:'ο + short vowel → ου; ο + long vowel → ω; ο + any ι-diphthong → οι.',
  groups:[G('', PERSONS, ONE, {'1s|x':'πληρῶ','2s|x':'πληροῖς','3s|x':'πληροῖ','1p|x':'πληροῦμεν','2p|x':'πληροῦτε','3p|x':'πληροῦσι(ν)'})]},

/* ---------- aorist, future, perfect ---------- */
'luo-aai': {id:'luo-aai', kind:'verb', title:'λύω — first aorist active indicative',
  note:'Augment + stem + σα + secondary endings. The tell-tale sign is the -σα-. Third singular ἔλυσε(ν) has no σα-vowel.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἔλυσα','2s|x':'ἔλυσας','3s|x':'ἔλυσε(ν)','1p|x':'ἐλύσαμεν','2p|x':'ἐλύσατε','3p|x':'ἔλυσαν'})]},
'luo-ami': {id:'luo-ami', kind:'verb', title:'λύω — first aorist middle indicative',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἐλυσάμην','2s|x':'ἐλύσω','3s|x':'ἐλύσατο','1p|x':'ἐλυσάμεθα','2p|x':'ἐλύσασθε','3p|x':'ἐλύσαντο'})]},
'lambano-2aor': {id:'lambano-2aor', kind:'verb', title:'Second aorist: ἔλαβον (λαμβάνω)',
  note:'Same endings as the imperfect — the difference is the STEM. λαμβαν- is present, λαβ- is aorist. You must know the verb to parse the form.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἔλαβον','2s|x':'ἔλαβες','3s|x':'ἔλαβε(ν)','1p|x':'ἐλάβομεν','2p|x':'ἐλάβετε','3p|x':'ἔλαβον'})]},
'luo-api': {id:'luo-api', kind:'verb', title:'λύω — aorist passive indicative',
  note:'The θη marker. It has active-looking endings, which trips up every beginner exactly once.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἐλύθην','2s|x':'ἐλύθης','3s|x':'ἐλύθη','1p|x':'ἐλύθημεν','2p|x':'ἐλύθητε','3p|x':'ἐλύθησαν'})]},
'luo-fai': {id:'luo-fai', kind:'verb', title:'λύω — future active indicative',
  note:'σ + primary endings, and no augment: the future is never past, so it never takes one.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λύσω','2s|x':'λύσεις','3s|x':'λύσει','1p|x':'λύσομεν','2p|x':'λύσετε','3p|x':'λύσουσι(ν)'})]},
'luo-fpi': {id:'luo-fpi', kind:'verb', title:'λύω — future passive indicative',
  note:'Built on the aorist passive stem λυθ- plus future middle endings.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λυθήσομαι','2s|x':'λυθήσῃ','3s|x':'λυθήσεται','1p|x':'λυθησόμεθα','2p|x':'λυθήσεσθε','3p|x':'λυθήσονται'})]},
'luo-rai': {id:'luo-rai', kind:'verb', title:'λύω — perfect active indicative',
  note:'Reduplication (λε-) + κα. The perfect states a present condition arising from a past act.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λέλυκα','2s|x':'λέλυκας','3s|x':'λέλυκε(ν)','1p|x':'λελύκαμεν','2p|x':'λελύκατε','3p|x':'λελύκασι(ν)'})]},
'luo-rmp': {id:'luo-rmp', kind:'verb', title:'λύω — perfect middle/passive indicative',
  note:'No κ and no connecting vowel: endings attach straight onto the reduplicated stem. γέγραπται, "it stands written", is this form.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λέλυμαι','2s|x':'λέλυσαι','3s|x':'λέλυται','1p|x':'λελύμεθα','2p|x':'λέλυσθε','3p|x':'λέλυνται'})]},

/* ---------- non-indicative moods ---------- */
'luo-psa': {id:'luo-psa', kind:'verb', title:'λύω — present active subjunctive',
  note:'The subjunctive is simply the indicative with lengthened connecting vowels: ο→ω, ε→η. Nothing else changes.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λύω','2s|x':'λύῃς','3s|x':'λύῃ','1p|x':'λύωμεν','2p|x':'λύητε','3p|x':'λύωσι(ν)'})]},
'luo-asa': {id:'luo-asa', kind:'verb', title:'λύω — aorist active subjunctive',
  note:'Aorist stem, no augment (there is no augment outside the indicative), long connecting vowel.',
  groups:[G('', PERSONS, ONE, {'1s|x':'λύσω','2s|x':'λύσῃς','3s|x':'λύσῃ','1p|x':'λύσωμεν','2p|x':'λύσητε','3p|x':'λύσωσι(ν)'})]},
'luo-aps': {id:'luo-aps', kind:'verb', title:'λύω — aorist passive subjunctive',
  groups:[G('', PERSONS, ONE, {'1s|x':'λυθῶ','2s|x':'λυθῇς','3s|x':'λυθῇ','1p|x':'λυθῶμεν','2p|x':'λυθῆτε','3p|x':'λυθῶσι(ν)'})]},
'luo-impv': {id:'luo-impv', kind:'verb', title:'Imperative: present and aorist active',
  note:'Greek has a third-person imperative, which English must paraphrase: λυέτω = "let him loose".',
  groups:[G('', [['2s','2 sg.'],['3s','3 sg.'],['2p','2 pl.'],['3p','3 pl.']], [['pres','Present'],['aor','Aorist']],
    {'2s|pres':'λῦε','3s|pres':'λυέτω','2p|pres':'λύετε','3p|pres':'λυέτωσαν','2s|aor':'λῦσον','3s|aor':'λυσάτω','2p|aor':'λύσατε','3p|aor':'λυσάτωσαν'})]},
'infinitives': {id:'infinitives', kind:'verb', title:'The infinitives of λύω',
  note:'Infinitives are indeclinable verbal nouns. The neuter article τό can be attached to any of them and then declined.',
  groups:[G('', [['act','Active'],['mid','Middle'],['pass','Passive']], [['pres','Present'],['aor','Aorist'],['perf','Perfect']],
    {'act|pres':'λύειν','mid|pres':'λύεσθαι','pass|pres':'λύεσθαι','act|aor':'λῦσαι','mid|aor':'λύσασθαι','pass|aor':'λυθῆναι','act|perf':'λελυκέναι','mid|perf':'λελύσθαι','pass|perf':'λελύσθαι'})]},

/* ---------- participles ---------- */
'ptc-pres-act': {id:'ptc-pres-act', kind:'ptc', title:'Present active participle: λύων, λύουσα, λῦον',
  note:'Masc./neut. third declension on the stem λυοντ-, feminine first declension. "Loosing, while loosing".',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'λύων','nom|f':'λύουσα','nom|n':'λῦον','gen|m':'λύοντος','gen|f':'λυούσης','gen|n':'λύοντος','dat|m':'λύοντι','dat|f':'λυούσῃ','dat|n':'λύοντι','acc|m':'λύοντα','acc|f':'λύουσαν','acc|n':'λῦον'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'λύοντες','nom|f':'λύουσαι','nom|n':'λύοντα','gen|m':'λυόντων','gen|f':'λυουσῶν','gen|n':'λυόντων','dat|m':'λύουσι(ν)','dat|f':'λυούσαις','dat|n':'λύουσι(ν)','acc|m':'λύοντας','acc|f':'λυούσας','acc|n':'λύοντα'}),
  ]},
'ptc-aor-act': {id:'ptc-aor-act', kind:'ptc', title:'Aorist active participle: λύσας, λύσασα, λῦσαν',
  note:'The σα marker plus third-declension -ντ- endings. Usually denotes action antecedent to the main verb.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'λύσας','nom|f':'λύσασα','nom|n':'λῦσαν','gen|m':'λύσαντος','gen|f':'λυσάσης','gen|n':'λύσαντος','dat|m':'λύσαντι','dat|f':'λυσάσῃ','dat|n':'λύσαντι','acc|m':'λύσαντα','acc|f':'λύσασαν','acc|n':'λῦσαν'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'λύσαντες','nom|f':'λύσασαι','nom|n':'λύσαντα','gen|m':'λυσάντων','gen|f':'λυσασῶν','gen|n':'λυσάντων','dat|m':'λύσασι(ν)','dat|f':'λυσάσαις','dat|n':'λύσασι(ν)','acc|m':'λύσαντας','acc|f':'λυσάσας','acc|n':'λύσαντα'}),
  ]},
'ptc-aor-pass': {id:'ptc-aor-pass', kind:'ptc', title:'Aorist passive participle: λυθείς, λυθεῖσα, λυθέν',
  note:'θε- + ντ-. Extremely common: ἀποκριθείς, "having answered", opens hundreds of sentences.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'λυθείς','nom|f':'λυθεῖσα','nom|n':'λυθέν','gen|m':'λυθέντος','gen|f':'λυθείσης','gen|n':'λυθέντος','dat|m':'λυθέντι','dat|f':'λυθείσῃ','dat|n':'λυθέντι','acc|m':'λυθέντα','acc|f':'λυθεῖσαν','acc|n':'λυθέν'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'λυθέντες','nom|f':'λυθεῖσαι','nom|n':'λυθέντα','gen|m':'λυθέντων','gen|f':'λυθεισῶν','gen|n':'λυθέντων','dat|m':'λυθεῖσι(ν)','dat|f':'λυθείσαις','dat|n':'λυθεῖσι(ν)','acc|m':'λυθέντας','acc|f':'λυθείσας','acc|n':'λυθέντα'}),
  ]},
'ptc-pres-mp': {id:'ptc-pres-mp', kind:'ptc', title:'Present middle/passive participle: λυόμενος, -η, -ον',
  note:'The easy one: -μενος declines exactly like ἀγαθός. Any form in -μενος, -μένη, -μενον is a participle.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'λυόμενος','nom|f':'λυομένη','nom|n':'λυόμενον','gen|m':'λυομένου','gen|f':'λυομένης','gen|n':'λυομένου','dat|m':'λυομένῳ','dat|f':'λυομένῃ','dat|n':'λυομένῳ','acc|m':'λυόμενον','acc|f':'λυομένην','acc|n':'λυόμενον'}),
    G('Plural',   CASES4, GEN3, {'nom|m':'λυόμενοι','nom|f':'λυόμεναι','nom|n':'λυόμενα','gen|m':'λυομένων','gen|f':'λυομένων','gen|n':'λυομένων','dat|m':'λυομένοις','dat|f':'λυομέναις','dat|n':'λυομένοις','acc|m':'λυομένους','acc|f':'λυομένας','acc|n':'λυόμενα'}),
  ]},
'ptc-perf-act': {id:'ptc-perf-act', kind:'ptc', title:'Perfect active participle: λελυκώς, λελυκυῖα, λελυκός',
  note:'Reduplication + κοτ-. The feminine -υῖα is unmistakable.',
  groups:[
    G('Singular', CASES4, GEN3, {'nom|m':'λελυκώς','nom|f':'λελυκυῖα','nom|n':'λελυκός','gen|m':'λελυκότος','gen|f':'λελυκυίας','gen|n':'λελυκότος','dat|m':'λελυκότι','dat|f':'λελυκυίᾳ','dat|n':'λελυκότι','acc|m':'λελυκότα','acc|f':'λελυκυῖαν','acc|n':'λελυκός'}),
  ]},

/* ---------- μι-verbs ---------- */
'didomi-pres': {id:'didomi-pres', kind:'verb', title:'δίδωμι — present active indicative',
  note:'No connecting vowel: endings go straight onto the reduplicated stem διδο-/διδω-. Long vowel in the singular, short in the plural.',
  groups:[G('', PERSONS, ONE, {'1s|x':'δίδωμι','2s|x':'δίδως','3s|x':'δίδωσι(ν)','1p|x':'δίδομεν','2p|x':'δίδοτε','3p|x':'διδόασι(ν)'})]},
'didomi-aor': {id:'didomi-aor', kind:'verb', title:'δίδωμι — aorist active indicative',
  note:'A κ-aorist: ἔδωκα, not *ἔδωσα. Likewise ἔθηκα (τίθημι) and ἧκα (ἵημι).',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἔδωκα','2s|x':'ἔδωκας','3s|x':'ἔδωκε(ν)','1p|x':'ἐδώκαμεν','2p|x':'ἐδώκατε','3p|x':'ἔδωκαν'})]},
'tithemi-pres': {id:'tithemi-pres', kind:'verb', title:'τίθημι — present active indicative',
  groups:[G('', PERSONS, ONE, {'1s|x':'τίθημι','2s|x':'τίθης','3s|x':'τίθησι(ν)','1p|x':'τίθεμεν','2p|x':'τίθετε','3p|x':'τιθέασι(ν)'})]},
'histemi-pres': {id:'histemi-pres', kind:'verb', title:'ἵστημι — present active indicative',
  note:'The reduplication shows as a rough breathing: σι-στη- became ἱ-στη-.',
  groups:[G('', PERSONS, ONE, {'1s|x':'ἵστημι','2s|x':'ἵστης','3s|x':'ἵστησι(ν)','1p|x':'ἵσταμεν','2p|x':'ἵστατε','3p|x':'ἱστᾶσι(ν)'})]},
'oida': {id:'oida', kind:'verb', title:'οἶδα — I know',
  note:'Perfect in form, present in meaning. Learn it as a separate word.',
  groups:[G('', PERSONS, ONE, {'1s|x':'οἶδα','2s|x':'οἶδας','3s|x':'οἶδε(ν)','1p|x':'οἴδαμεν','2p|x':'οἴδατε','3p|x':'οἴδασι(ν)'})]},
};

export const PARADIGM_LIST = Object.values(PARADIGMS);

// Flatten a paradigm into drillable {form, answer, paradigm} items.
export function flattenParadigm(p){
  const out = [];
  for (const g of p.groups){
    for (const [rk, rl] of g.rows){
      for (const [ck, cl] of g.cols){
        const form = g.cells[`${rk}|${ck}`];
        if (!form) continue;
        const bits = [rl, ck === 'x' ? '' : cl, g.label].filter(Boolean);
        out.push({form, answer: bits.join(' · '), rowKey: rk, colKey: ck, group: g.label, paradigm: p.id});
      }
    }
  }
  return out;
}
