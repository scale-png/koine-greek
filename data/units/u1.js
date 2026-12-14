import {p,h,box,ex,par,tbl,ul,ol,wgt} from '../sec.js';

export default {
id:'u1', n:1, title:'The Sentence: Nouns and Being',
blurb:'Cases, the article, and the verb "to be". By the end of this unit you will read John 1:1–5 without help.',
lessons:[

/* ===================== 1.1 ===================== */
{id:'u1l1', title:'Inflection and the first two cases', min:35,
 sections:[
  h('What an inflected language does'),
  p('In English, "the dog bites the man" and "the man bites the dog" use identical words. Only the order tells you who is doing the biting. English is a *word-order* language: grammatical role is position.'),
  p('Greek marks the role on the word itself. The subject wears one ending, the direct object another, and once they are marked the order is free. ὁ ἄνθρωπος βλέπει τὸν λόγον and τὸν λόγον βλέπει ὁ ἄνθρωπος mean the same thing — "the man sees the word" — because ἄνθρωπος is wearing its subject ending and λόγον its object ending. Word order in Greek is therefore available for *emphasis* rather than consumed by grammar, which is why Greek can be so much more pointed than English.'),
  box('key','The one idea in this lesson','The ending is the grammar. From now on, when you meet a noun, your first question is never "what does it mean?" but "what ending is that, and what role does the ending assign?" Meaning is the second question.'),
  p('A noun\'s set of endings is called its **declension**, and the act of listing them is **declining**. Greek has three declensions. The second is the most common and the most regular, so we start there.'),

  h('Case, number, gender'),
  p('Every Greek noun carries three pieces of information at once.'),
  ul([
    '**Case** — the grammatical role. There are five: nominative, genitive, dative, accusative, vocative.',
    '**Number** — singular or plural. (Classical Greek had a dual, for natural pairs; Koine has essentially lost it.)',
    '**Gender** — masculine, feminine or neuter. This is grammatical, not biological: λόγος "word" is masculine, ἁμαρτία "sin" is feminine, τέκνον "child" is neuter. You must learn the gender with the word, which is why the lexical form includes the article.',
  ]),

  h('Nominative and accusative'),
  p('The **nominative** names the subject — the one doing or being. The **accusative** marks the direct object — the one being acted upon. These two do most of the work in most sentences.'),
  par('2m'),
  p('Look at what distinguishes them in the singular: -ος against -ον. In the plural: -οι against -ους. That is the whole distinction between subject and object in the second declension, and you now know it.'),
  ex([
    {gk:'ὁ λόγος', en:'the word (subject)'},
    {gk:'τὸν λόγον', en:'the word (object)'},
    {gk:'οἱ ἄνθρωποι βλέπουσι τοὺς ἀδελφούς.', en:'The men see the brothers.', note:'Subject plural -οι, object plural -ους.'},
    {gk:'τοὺς ἀδελφοὺς βλέπουσι οἱ ἄνθρωποι.', en:'The men see the brothers.', note:'Same meaning. Greek has simply fronted the object for emphasis.'},
  ]),
  box('warn','The trap of the -ος ending','-ος is a nominative singular in the second declension — but it is also a *genitive singular* ending in the third declension (σαρκός, πατρός) and the nominative of some neuters (γένος). For now, -ος on a word you have learned as a 2nd declension noun means nominative. We will untangle the rest in Unit 5.'),

  h('The vocative'),
  p('The fifth case is for direct address: "O man!", "Lord!". In the second declension it is -ε in the singular (ἀδελφέ, "brother!") and identical to the nominative in the plural. Other declensions mostly reuse the nominative form. It is a small case with an outsized emotional role — πάτερ, "Father", opening the Lord\'s Prayer, is a vocative.'),
  ex([
    {gk:'κύριε', en:'Lord! (address)', note:'Κύριε, ἐλέησον'},
    {gk:'ἀδελφέ', en:'brother!'},
    {gk:'διδάσκαλε', en:'teacher!'},
  ]),

  h('Practice reading an ending'),
  p('Before you touch the drills, do this by eye. For each form, name the case and number — do not translate.'),
  ex([
    {gk:'ἀδελφούς', en:'accusative plural'},
    {gk:'δούλῳ', en:'dative singular — the subscript', note:'we meet the dative properly in 1.5'},
    {gk:'νόμοι', en:'nominative plural'},
    {gk:'οἴκων', en:'genitive plural — every genitive plural in Greek ends -ων'},
    {gk:'θεόν', en:'accusative singular'},
  ]),
 ],
 vocab:['adelphos','doulos','nomos','oikos','laos','topos','karpos','thanatos'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['2m']},{kind:'form', paradigm:'2m'}],
 check:[
  {q:'In ὁ ἄνθρωπος βλέπει τὸν λόγον, which word is the direct object?', opts:['ἄνθρωπος','λόγον','βλέπει'], a:1, why:'The -ον ending marks the accusative, the direct object.'},
  {q:'Greek word order is free because…', opts:['Greek writers were careless','case endings carry the grammatical roles','there was no punctuation'], a:1, why:'Once role is marked morphologically, position is free for emphasis.'},
  {q:'Which ending is the genitive plural in every Greek declension?', opts:['-ους','-ων','-οις'], a:1, why:'-ων is universal for the genitive plural. It is the single most reliable ending in the language.'},
 ]},

/* ===================== 1.2 ===================== */
{id:'u1l2', title:'The article, and why Greek has no "a"', min:32,
 sections:[
  h('The most common word in the language'),
  p('ὁ, ἡ, τό appears nearly twenty thousand times in the New Testament — about one word in seven. It agrees with its noun in gender, number and case, so it is also the single best diagnostic tool you have: when a noun ending is ambiguous, the article usually settles it.'),
  par('article'),
  p('Memorise this table cold. Not "look it up quickly" — cold, in order, down the columns. It will repay the twenty minutes more than anything else in this unit, because the article\'s endings are the pattern that adjectives, pronouns and participles all follow.'),
  box('tip','A pattern to notice','With two exceptions, every form either begins with τ or is one of ὁ, ἡ, οἱ, αἱ. Those four — the nominatives — are the ones with no τ, and they are proclitics with no accent. If a form begins with τ and you are unsure, it is almost certainly the article or a form of οὗτος.'),

  h('There is no indefinite article'),
  p('Greek has no word for "a" or "an". ἄνθρωπος on its own may be translated "a man" — but that is an English requirement, not a Greek statement. The real contrast in Greek is between a noun *with* the article and a noun *without* it, and the absence of the article does three different jobs:'),
  ol([
    '**Indefinite** — one of a class. ἄνθρωπος ἦν, "there was a man".',
    '**Qualitative** — stressing the nature or character of the thing. θεὸς ἦν ὁ λόγος in John 1:1 is not "the Word was a god" and not quite "the Word was the God": the anarthrous θεός characterises. "What God was, the Word was."',
    '**Generic or formulaic** — fixed phrases and prepositional phrases drop the article freely. ἐν ἀρχῇ, "in the beginning", has no article and loses nothing.',
  ]),
  box('key','Colwell territory, stated simply','When a predicate noun stands before the verb, it very often drops the article even though it is definite or qualitative. So the absence of ὁ before θεός in John 1:1 tells you about word order and emphasis, not about indefiniteness. Any argument about that verse that rests on "there is no article, therefore *a* god" has misunderstood how the Greek article works.'),

  h('What the article actually does'),
  p('Beyond definiteness, the article is a *nominaliser*: put it in front of almost anything and that thing becomes a noun.'),
  ex([
    {gk:'οἱ ἅγιοι', en:'the holy ones, the saints', note:'article + adjective → noun'},
    {gk:'τὸ ἀγαθόν', en:'the good, that which is good', note:'neuter article → abstract noun'},
    {gk:'οἱ ἐν τῷ οἴκῳ', en:'those in the house', note:'article + prepositional phrase → noun'},
    {gk:'τὸ ἀγαπᾶν', en:'the act of loving', note:'article + infinitive → verbal noun'},
    {gk:'ὁ βαπτίζων', en:'the one baptising, the Baptiser', note:'article + participle → noun. Mark 1:4.'},
  ]),
  p('That last construction — article plus participle — is everywhere in the New Testament and the Fathers, and once you see it as "the one who ___" you will read a great deal more fluently.'),

  h('The article with proper names'),
  p('Greek frequently puts the article on personal names, where English cannot: ὁ Ἰησοῦς, ὁ Παῦλος, literally "the Jesus". Do not translate it. Its presence or absence sometimes tracks whether the person has already been mentioned, but it is often just idiom.'),
 ],
 vocab:['ho','ouranos','uios','kosmos','teknon','ergon'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['article']},{kind:'form', paradigm:'article'}],
 check:[
  {q:'What does the absence of the article in θεὸς ἦν ὁ λόγος most likely indicate?', opts:['That θεός is indefinite, "a god"','That θεός is the qualitative predicate, fronted for emphasis','A scribal omission'], a:1, why:'A predicate noun before the verb regularly drops the article. The construction marks predication and emphasis, not indefiniteness.'},
  {q:'ὁ βαπτίζων means…', opts:['he baptises','the one who baptises','the baptism'], a:1, why:'Article + participle makes a noun: "the one who ___".'},
  {q:'How do you say "a word" in Greek?', opts:['εἷς λόγος','λόγος, with no article','ἄ λόγος'], a:1, why:'There is no indefinite article; a bare noun covers it.'},
 ]},

/* ===================== 1.3 ===================== */
{id:'u1l3', title:'εἰμί and the predicate nominative', min:30,
 sections:[
  h('A verb that does nothing'),
  p('εἰμί, "I am", is a **copula**: it does not describe an action, it links two things and asserts that they are the same or that one characterises the other. That has a direct grammatical consequence, and it is the point of this lesson.'),
  box('key','The rule','εἰμί takes no direct object. What follows it is not accusative but **nominative** — a predicate nominative — because the thing on either side of the verb is the same thing. ὁ λόγος ἦν θεός: both λόγος and θεός are nominative.'),
  par('eimi-pres'),
  par('eimi-impf'),
  p('Note how much work the imperfect ἦν does in narrative: "he was", "she was", "it was", "there was". Open the Gospel of Mark at almost any page and you will find it.'),

  h('Telling subject from predicate'),
  p('If both nouns are nominative, which is the subject? Greek gives you a reliable hierarchy:'),
  ol([
    'A pronoun is the subject. ἐγώ εἰμι ἡ ὁδός — "I am the way", not "the way is I".',
    'A noun with the article is the subject over one without. θεὸς ἦν ὁ λόγος: ὁ λόγος has the article, so it is the subject — "the Word was God", not "God was the Word".',
    'A proper name is the subject over a common noun.',
    'If both have the article, the first is usually the subject.',
  ]),
  ex([
    {gk:'ὁ θεὸς ἀγάπη ἐστίν.', en:'God is love.', note:'1 John 4:8. ὁ θεός has the article and is the subject; ἀγάπη is the qualitative predicate. "Love is God" would be a different claim and bad Greek.'},
    {gk:'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου.', en:'I am the light of the world.'},
    {gk:'ὁ λόγος σάρξ ἐγένετο.', en:'The Word became flesh.', note:'γίνομαι behaves like εἰμί and also takes a predicate nominative.'},
    {gk:'μακάριοι οἱ πτωχοί.', en:'Blessed are the poor.', note:'The verb is simply omitted — see below.'},
  ]),

  h('The missing verb'),
  p('Greek frequently leaves εἰμί out altogether when it would be obvious, especially in proverbs, blessings and exclamations. The construction is called a **nominal sentence** and it is extremely common in the Beatitudes, the Psalms, and patristic aphorism. If you have two nominatives and no verb, supply "is" or "are".'),
  ex([
    {gk:'ἅγιος ὁ θεός.', en:'God is holy. / Holy is God.'},
    {gk:'πιστὸς ὁ λόγος.', en:'The saying is trustworthy.', note:'A formula in the Pastoral Epistles.'},
    {gk:'ἀγαθὸς ὁ κύριος.', en:'The Lord is good.', note:'Psalm 33:9 LXX.'},
  ]),

  h('Negation'),
  p('To negate an indicative verb, put οὐ in front of it. The form adapts to what follows: οὐ before a consonant, οὐκ before a smooth breathing, οὐχ before a rough one.'),
  ex([
    {gk:'οὐκ ἔστιν ὧδε.', en:'He is not here.'},
    {gk:'οὐ γάρ ἐστιν θεὸς νεκρῶν.', en:'For he is not God of the dead.'},
  ]),
  box('warn','Enclitic εἰμί','Every present form of εἰμί except εἶ is enclitic: it normally has no accent of its own and leans on the preceding word, which is why you see λόγος ἐστίν printed as λόγος ἐστιν, and why a preceding word can end up with two accents. An *accented* ἔστιν at the head of a clause tends to mean "there exists".'),
 ],
 vocab:['eimi','zoe','phone','psyche','agathos','pistos'],
 drills:[{kind:'vocab'},{kind:'form', paradigm:'eimi-pres'},{kind:'form', paradigm:'eimi-impf'},
   {kind:'translate', items:[
     {gk:'ὁ θεὸς ἀγάπη ἐστίν.', en:'God is love.'},
     {gk:'ἅγιος ὁ κύριος.', en:'The Lord is holy.', hint:'no verb — supply "is"'},
     {gk:'οὐκ ἔσμεν δοῦλοι.', en:'We are not slaves.'},
     {gk:'ἦν ὁ λόγος πρὸς τὸν θεόν.', en:'The Word was with God.'},
   ]}],
 check:[
  {q:'What case follows εἰμί?', opts:['accusative','nominative','genitive'], a:1, why:'εἰμί is a copula and takes a predicate nominative, not an object.'},
  {q:'In θεὸς ἦν ὁ λόγος, which is the subject?', opts:['θεός','ὁ λόγος','either'], a:1, why:'The articular noun is the subject.'},
  {q:'μακάριοι οἱ πτωχοί has no verb because…', opts:['the text is damaged','Greek often omits εἰμί in nominal sentences','it is a question'], a:1, why:'Nominal sentences simply drop the copula; the reader supplies "are".'},
 ]},

/* ===================== 1.4 ===================== */
{id:'u1l4', title:'The genitive: the case of the boundary', min:34,
 sections:[
  h('Not simply "of"'),
  p('Most courses teach the genitive as "the of case". That gets you through the first month and then becomes a liability, because perhaps a third of genitives in the New Testament do not mean "of" in any useful English sense. The better way to hold it: the genitive **restricts** or **qualifies** the noun it depends on. It draws a boundary around it. ὁ λόγος is "the word"; ὁ λόγος τοῦ θεοῦ is "the word" with its scope narrowed to God\'s.'),
  p('The second declension genitive singular is -ου and the plural is -ων. The plural -ων is worth special attention: *every* genitive plural in Greek, in all three declensions and in every gender, ends in -ων. There is no exception. It is the most reliable fact in Greek morphology.'),
  ex([
    {gk:'ὁ λόγος τοῦ θεοῦ', en:'the word of God'},
    {gk:'ἡ βασιλεία τῶν οὐρανῶν', en:'the kingdom of the heavens'},
    {gk:'οἱ λόγοι τῶν ἀνθρώπων', en:'the words of the men'},
  ]),

  h('The main uses, with the questions that identify them'),
  p('When you meet a genitive, ask what relation it is drawing. These are the categories you will actually need:'),
  tbl(['Use','Force','Example','Rendering'],
   [['Possessive','belongs to','ὁ οἶκος τοῦ ἀνθρώπου','the man\'s house'],
    ['Subjective','the noun does the action','ἡ ἀγάπη τοῦ θεοῦ','God\'s love for us'],
    ['Objective','the noun receives the action','ἡ ἀγάπη τοῦ θεοῦ','our love for God'],
    ['Attributive','acts like an adjective','ὁ οἰκονόμος τῆς ἀδικίας','the dishonest steward'],
    ['Source','out of, from','δικαιοσύνη θεοῦ','righteousness from God'],
    ['Partitive','the whole of which a part','τινὲς τῶν μαθητῶν','some of the disciples'],
    ['Apposition','identifies','τὸ σημεῖον τῆς περιτομῆς','the sign which is circumcision'],
    ['Time within which','during','νυκτός','during the night']],
   'Genitive uses'),
  box('key','The famous ambiguity','ἡ ἀγάπη τοῦ θεοῦ is grammatically both "God\'s love for us" (subjective) and "our love for God" (objective). The Greek does not decide; only context does. This is not a defect in your understanding — it is a real ambiguity in the language, and a great deal of theological argument lives in it. The honest reading says "the genitive is open here" and then argues from context.'),

  h('Genitive after prepositions'),
  p('Several prepositions govern the genitive, and the combination is often best learned as a unit rather than as preposition plus case.'),
  ex([
    {gk:'ἐκ τοῦ οἴκου', en:'out of the house'},
    {gk:'ἀπὸ τοῦ θεοῦ', en:'from God'},
    {gk:'διὰ τοῦ λόγου', en:'through the word', note:'διά + genitive = through, by means of'},
    {gk:'μετὰ τῶν ἀδελφῶν', en:'with the brothers', note:'μετά + genitive = with; + accusative = after'},
    {gk:'ὑπὸ τοῦ κυρίου', en:'by the Lord', note:'ὑπό + genitive marks the personal agent of a passive verb'},
  ]),

  h('Genitive after certain verbs'),
  p('A handful of very common verbs take a genitive rather than an accusative object. These must simply be learned.'),
  ul([
    'ἀκούω "I hear" — genitive of the person heard, accusative of the thing heard. ἀκούω τῆς φωνῆς, "I hear the voice".',
    'ἄρχω "I rule", κρατέω "I take hold of", ἅπτομαι "I touch" — all genitive.',
    'Verbs of remembering, filling and lacking take the genitive of the thing.',
  ]),
  box('hist','Where the "eight-case system" comes from','Some grammars (Robertson, and Dana & Mantey after him) count eight cases rather than five, splitting the genitive into genitive and ablative, and the dative into dative, locative and instrumental. This reflects the Proto-Indo-European ancestry: Greek merged forms that Sanskrit keeps separate. It is historically true and practically unhelpful — you still see one set of endings on the page. We use five cases and many uses, which is the modern consensus.'),
 ],
 vocab:['nomos','hamartia','basileia','ekklesia','akouo','doxa'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['2m','article']},
   {kind:'translate', items:[
     {gk:'ὁ λόγος τοῦ θεοῦ', en:'the word of God'},
     {gk:'ἡ βασιλεία τῶν οὐρανῶν', en:'the kingdom of the heavens'},
     {gk:'ἀκούουσι τῆς φωνῆς.', en:'They hear the voice.', hint:'ἀκούω takes the genitive of the person/voice heard'},
     {gk:'οἱ υἱοὶ τοῦ ἀνθρώπου', en:'the sons of the man'},
   ]}],
 check:[
  {q:'Every genitive plural in Greek ends in…', opts:['-ους','-ων','-οις'], a:1, why:'Without exception, in all declensions and genders.'},
  {q:'ἡ ἀγάπη τοῦ θεοῦ can mean both "God\'s love" and "love for God" because…', opts:['the text is corrupt','the genitive may be subjective or objective','θεοῦ is ambiguous in case'], a:1, why:'The genitive marks a relation without specifying its direction.'},
  {q:'ὑπό + genitive after a passive verb marks…', opts:['the instrument','the personal agent','place'], a:1, why:'ὑπό + gen. is the standard marker of the agent by whom something is done.'},
 ]},

/* ===================== 1.5 ===================== */
{id:'u1l5', title:'The dative: to, with, in', min:32,
 sections:[
  h('Three cases wearing one coat'),
  p('The Greek dative absorbed three older Indo-European cases, and it is genuinely easier to learn it that way than to pretend it is one thing. Every dative you meet is doing one of three jobs.'),
  tbl(['Job','Old case','Question it answers','Typical English'],
   [['Indirect object / interest','dative proper','to whom? for whom?','to, for'],
    ['Place','locative','where? when?','in, on, among, at'],
    ['Means / accompaniment','instrumental','with what? by what?','with, by']],
   'The three functions of the dative'),
  p('The second declension dative singular is -ῳ and the plural is -οις. The singular is marked by nothing but the iota subscript, which is why Unit 0 insisted on it.'),

  h('Dative as indirect object and interest'),
  ex([
    {gk:'λέγω τὸν λόγον τοῖς ἀνθρώποις.', en:'I speak the word to the men.', note:'Accusative for the thing said, dative for the people said to.'},
    {gk:'ἔδωκεν αὐτοῖς ἐξουσίαν.', en:'He gave them authority.'},
    {gk:'οὐαὶ ὑμῖν.', en:'Woe to you.'},
    {gk:'πιστεύω τῷ θεῷ.', en:'I believe God / I trust God.', note:'πιστεύω + dative = believe a person. πιστεύω εἰς + accusative = believe *into*, commit oneself to — a construction Greek essentially invented for the New Testament.'},
  ]),

  h('Dative of place and time'),
  p('The locative dative is nearly always introduced by ἐν, and the combination is so common that "ἐν + dative" should be a single unit in your head.'),
  ex([
    {gk:'ἐν τῷ οἴκῳ', en:'in the house'},
    {gk:'ἐν ἀρχῇ', en:'in the beginning'},
    {gk:'ἐν τῇ καρδίᾳ', en:'in the heart'},
    {gk:'τῇ τρίτῃ ἡμέρᾳ', en:'on the third day', note:'Dative of time *at which*, with no preposition. Compare the genitive of time *within which*, and the accusative of *extent* of time.'},
  ]),
  box('key','The three time cases','Genitive = time within which (νυκτός, "during the night"). Dative = point of time at which (τῇ τρίτῃ ἡμέρᾳ, "on the third day"). Accusative = extent of time (τρεῖς ἡμέρας, "for three days"). If you remember only one, remember that the accusative measures duration.'),

  h('Dative of means and accompaniment'),
  p('Instrumental datives usually appear bare, without a preposition. Where σύν or μετά is present, the sense is accompaniment rather than instrument.'),
  ex([
    {gk:'ἐβάπτισα ὑμᾶς ὕδατι.', en:'I baptised you with water.', note:'Bare dative of means.'},
    {gk:'σὺν τοῖς ἀδελφοῖς', en:'together with the brothers', note:'σύν always takes the dative.'},
    {gk:'τῇ γὰρ χάριτί ἐστε σεσῳσμένοι.', en:'For by grace you have been saved.', note:'Ephesians 2:8 — dative of means.'},
  ]),

  h('The full picture so far'),
  p('You now have four cases and can read a great many sentences. Here is the second declension once more, and then a set of sentences using everything in this unit.'),
  par('2m'),
  ex([
    {gk:'ὁ κύριος λέγει τοὺς λόγους τοῦ θεοῦ τοῖς ἀνθρώποις ἐν τῷ ἱερῷ.',
     en:'The Lord speaks the words of God to the men in the temple.',
     note:'Nominative subject, accusative object, genitive qualifier, dative indirect object, dative of place. The whole unit in one line.'},
  ]),
 ],
 vocab:['pisteuo','lego','hemera','entole','hora','eirene'],
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['2m','article']},{kind:'form', paradigm:'2m'},
   {kind:'translate', items:[
     {gk:'ἐν τῷ οἴκῳ τοῦ κυρίου', en:'in the house of the Lord'},
     {gk:'λέγει τοῖς ἀδελφοῖς.', en:'He speaks to the brothers.'},
     {gk:'πιστεύομεν τῷ θεῷ.', en:'We believe God.'},
     {gk:'τῇ τρίτῃ ἡμέρᾳ', en:'on the third day'},
   ]}],
 check:[
  {q:'ἐβάπτισα ὑμᾶς ὕδατι — what is ὕδατι?', opts:['indirect object','dative of means','dative of place'], a:1, why:'A bare dative with no preposition, answering "with what?" — means.'},
  {q:'Which case expresses extent of time ("for three days")?', opts:['genitive','dative','accusative'], a:2, why:'The accusative measures duration; the dative gives a point; the genitive gives the period within which.'},
  {q:'What distinguishes the 2nd declension dative singular in writing?', opts:['a final ν','the iota subscript','the rough breathing'], a:1, why:'-ῳ — the iota subscript is the whole signal.'},
 ]},

/* ===================== 1.6 ===================== */
{id:'u1l6', title:'Neuter nouns, and your first passage', min:40,
 sections:[
  h('The rule of neuters'),
  p('Neuter nouns follow one absolute rule, and it holds in every declension, for nouns, adjectives, pronouns and participles alike:'),
  box('key','The rule','In the neuter, the nominative and the accusative are **always identical** — singular and plural. And the neuter plural nominative/accusative always ends in **-α**.'),
  par('2n'),
  p('The consequence is that a neuter noun never tells you by itself whether it is subject or object. You decide from the verb and the rest of the sentence. τὸ τέκνον βλέπει τὸ ἔργον — "the child sees the work" — is resolved only by sense, since both nouns look identical in both cases.'),

  h('A famous agreement rule'),
  p('A neuter plural subject normally takes a **singular** verb. τὰ τέκνα ἐστίν, not εἰσίν — literally "the children is". Classical Greek treats a neuter plural as a collective mass rather than a set of individuals.'),
  ex([
    {gk:'τὰ δαιμόνια πιστεύουσιν καὶ φρίσσουσιν.', en:'The demons believe and shudder.', note:'James 2:19 — here Koine has broken the rule and used plural verbs. Koine applies it inconsistently, so do not treat a plural verb as an error.'},
    {gk:'πάντα δι’ αὐτοῦ ἐγένετο.', en:'All things came to be through him.', note:'John 1:3. πάντα is neuter plural; ἐγένετο is third person *singular*. The rule in action, and your first encounter with the sentence you are about to read.'},
  ]),

  h('Reading John 1:1–5'),
  p('You now know enough to read the opening of the Fourth Gospel without a crutch. Before you open the reader, work through it by eye and notice these things:'),
  ol([
    'ἦν appears four times in two verses. It is imperfect — continuous past. John is not saying the Word *began*; he is saying it *was*, durably.',
    'ἐγένετο in verse 3 is aorist — a single completed event. The contrast between ἦν (the Word) and ἐγένετο (everything else) is the argument of the prologue, and it is carried entirely by tense.',
    'θεὸς ἦν ὁ λόγος: ὁ λόγος has the article and is therefore the subject; θεός is the fronted, anarthrous, qualitative predicate.',
    'πρὸς τὸν θεόν — πρός with the accusative, normally "toward", here used of presence and relationship: "with God", face to face.',
  ]),
  p('Now open the passage. Tap any word to see its parsing. Read each verse aloud before you look at the English.'),
  box('tip','How to read a passage in this app','First pass: read aloud, no help, do not stop. Second pass: tap only the words you genuinely could not place. Third pass: read aloud again without tapping anything. The third pass is the one that teaches.'),

  h('What you have learned in this unit'),
  ul([
    'Greek marks grammatical role with endings, which frees word order for emphasis.',
    'Four working cases: nominative (subject), accusative (object), genitive (qualifier), dative (to/in/with), plus the vocative for address.',
    'The article in all 24 forms, and the fact that its absence is meaningful in three different ways.',
    'εἰμί in the present and imperfect, and the predicate nominative that follows it.',
    'The second declension, masculine and neuter, and the rule of neuters.',
  ]),
 ],
 vocab:['ergon','teknon','hieron','ploion','daimonion','biblion','euangelion'],
 reading:'john1',
 drills:[{kind:'vocab'},{kind:'parse', paradigms:['2n','2m','article']},{kind:'form', paradigm:'2n'},
   {kind:'translate', items:[
     {gk:'ἐν ἀρχῇ ἦν ὁ λόγος', en:'In the beginning was the Word'},
     {gk:'πάντα δι’ αὐτοῦ ἐγένετο', en:'All things came to be through him'},
     {gk:'τὰ τέκνα τοῦ θεοῦ', en:'the children of God'},
     {gk:'τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', en:'The light shines in the darkness'},
   ]}],
 check:[
  {q:'A neuter plural subject normally takes which verb form in Greek?', opts:['plural','singular','either, freely'], a:1, why:'Neuter plurals are treated as a collective, so classically the verb is singular. Koine applies this loosely.'},
  {q:'In John 1:3, why is ἐγένετο significant next to ἦν?', opts:['It is a scribal variant','Aorist marks a completed coming-into-being, contrasted with the durative ἦν of the Word','It is plural'], a:1, why:'The whole prologue turns on the contrast between what was and what came to be.'},
  {q:'τὸ ἔργον could be…', opts:['only nominative','only accusative','either nominative or accusative'], a:2, why:'Neuter nominative and accusative are always identical.'},
 ]},

]};
