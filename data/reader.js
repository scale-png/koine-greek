// Reading passages. Each word: w = surface form, l = lexical form, p = parse, g = gloss.
// Texts: NT after the SBL Greek New Testament; LXX after Rahlfs; Apostolic Fathers after Lightfoot.
// All of these editions are in the public domain or freely licensed for this use.

const w = (w, l, p, g) => ({w, l, p, g});

export const PASSAGES = [
{
  id:'john1', title:'In the beginning was the Word', ref:'John 1:1–5', corpus:'gnt', unit:1,
  blurb:'Deliberately simple Greek — John writes the plainest prose in the New Testament, which is why everyone starts here.',
  verses:[
    {n:1, en:'In the beginning was the Word, and the Word was with God, and the Word was God.', words:[
      w('Ἐν','ἐν','prep + dat.','in'), w('ἀρχῇ','ἀρχή','noun · dat sg fem','beginning'),
      w('ἦν','εἰμί','verb · impf act ind 3 sg','was'), w('ὁ','ὁ','art · nom sg masc','the'),
      w('λόγος','λόγος','noun · nom sg masc','word'), w('καὶ','καί','conj','and'),
      w('ὁ','ὁ','art · nom sg masc','the'), w('λόγος','λόγος','noun · nom sg masc','word'),
      w('ἦν','εἰμί','verb · impf act ind 3 sg','was'), w('πρὸς','πρός','prep + acc.','with, toward'),
      w('τὸν','ὁ','art · acc sg masc','the'), w('θεόν','θεός','noun · acc sg masc','God'),
      w('καὶ','καί','conj','and'), w('θεὸς','θεός','noun · nom sg masc','God'),
      w('ἦν','εἰμί','verb · impf act ind 3 sg','was'), w('ὁ','ὁ','art · nom sg masc','the'),
      w('λόγος','λόγος','noun · nom sg masc','word')]},
    {n:2, en:'This one was in the beginning with God.', words:[
      w('οὗτος','οὗτος','pron · nom sg masc','this one'), w('ἦν','εἰμί','verb · impf act ind 3 sg','was'),
      w('ἐν','ἐν','prep + dat.','in'), w('ἀρχῇ','ἀρχή','noun · dat sg fem','beginning'),
      w('πρὸς','πρός','prep + acc.','with'), w('τὸν','ὁ','art · acc sg masc','the'),
      w('θεόν','θεός','noun · acc sg masc','God')]},
    {n:3, en:'All things came to be through him, and apart from him not one thing came to be that has come to be.', words:[
      w('πάντα','πᾶς','adj · nom pl neut','all things'), w('δι’','διά','prep + gen.','through'),
      w('αὐτοῦ','αὐτός','pron · gen sg masc','him'), w('ἐγένετο','γίνομαι','verb · aor mid ind 3 sg','came to be'),
      w('καὶ','καί','conj','and'), w('χωρὶς','χωρίς','prep + gen.','apart from'),
      w('αὐτοῦ','αὐτός','pron · gen sg masc','him'), w('ἐγένετο','γίνομαι','verb · aor mid ind 3 sg','came to be'),
      w('οὐδὲ','οὐδέ','conj','not even'), w('ἕν','εἷς','adj · nom sg neut','one'),
      w('ὃ','ὅς','pron · nom sg neut','which'), w('γέγονεν','γίνομαι','verb · pf act ind 3 sg','has come to be')]},
    {n:4, en:'In him was life, and the life was the light of humanity.', words:[
      w('ἐν','ἐν','prep + dat.','in'), w('αὐτῷ','αὐτός','pron · dat sg masc','him'),
      w('ζωὴ','ζωή','noun · nom sg fem','life'), w('ἦν','εἰμί','verb · impf act ind 3 sg','was'),
      w('καὶ','καί','conj','and'), w('ἡ','ὁ','art · nom sg fem','the'),
      w('ζωὴ','ζωή','noun · nom sg fem','life'), w('ἦν','εἰμί','verb · impf act ind 3 sg','was'),
      w('τὸ','ὁ','art · nom sg neut','the'), w('φῶς','φῶς','noun · nom sg neut','light'),
      w('τῶν','ὁ','art · gen pl masc','of the'), w('ἀνθρώπων','ἄνθρωπος','noun · gen pl masc','human beings')]},
    {n:5, en:'And the light shines in the darkness, and the darkness did not overcome it.', words:[
      w('καὶ','καί','conj','and'), w('τὸ','ὁ','art · nom sg neut','the'),
      w('φῶς','φῶς','noun · nom sg neut','light'), w('ἐν','ἐν','prep + dat.','in'),
      w('τῇ','ὁ','art · dat sg fem','the'), w('σκοτίᾳ','σκοτία','noun · dat sg fem','darkness'),
      w('φαίνει','φαίνω','verb · pres act ind 3 sg','shines'), w('καὶ','καί','conj','and'),
      w('ἡ','ὁ','art · nom sg fem','the'), w('σκοτία','σκοτία','noun · nom sg fem','darkness'),
      w('αὐτὸ','αὐτός','pron · acc sg neut','it'), w('οὐ','οὐ','part','not'),
      w('κατέλαβεν','καταλαμβάνω','verb · aor act ind 3 sg','seized, overcame')]},
  ],
  notes:[
    'Verse 1: θεὸς ἦν ὁ λόγος. The article marks ὁ λόγος as the subject; θεός without the article is the predicate. Word order puts θεός first for emphasis, not to make it indefinite.',
    'ἦν is imperfect — durative past. John does not say the Word *came to be* (ἐγένετο, v. 3) but that it *was*, continuously. The contrast between ἦν and ἐγένετο is the argument of the whole prologue.',
    'κατέλαβεν can mean "grasp" (understand) or "seize" (overpower). John probably wants both.',
  ]
},
{
  id:'gen1', title:'In the beginning God made', ref:'Genesis 1:1–5 (LXX)', corpus:'lxx', unit:2,
  blurb:'The opening of the Septuagint. Compare it word for word with John 1:1 — John is quoting this.',
  verses:[
    {n:1, en:'In the beginning God made the heaven and the earth.', words:[
      w('Ἐν','ἐν','prep + dat.','in'), w('ἀρχῇ','ἀρχή','noun · dat sg fem','beginning'),
      w('ἐποίησεν','ποιέω','verb · aor act ind 3 sg','made'), w('ὁ','ὁ','art · nom sg masc','the'),
      w('θεὸς','θεός','noun · nom sg masc','God'), w('τὸν','ὁ','art · acc sg masc','the'),
      w('οὐρανὸν','οὐρανός','noun · acc sg masc','heaven'), w('καὶ','καί','conj','and'),
      w('τὴν','ὁ','art · acc sg fem','the'), w('γῆν','γῆ','noun · acc sg fem','earth')]},
    {n:2, en:'But the earth was unseen and unformed, and darkness was over the abyss, and God’s Spirit was borne over the water.', words:[
      w('ἡ','ὁ','art · nom sg fem','the'), w('δὲ','δέ','conj','but, now'),
      w('γῆ','γῆ','noun · nom sg fem','earth'), w('ἦν','εἰμί','verb · impf act ind 3 sg','was'),
      w('ἀόρατος','ἀόρατος','adj · nom sg fem','unseen, invisible'), w('καὶ','καί','conj','and'),
      w('ἀκατασκεύαστος','ἀκατασκεύαστος','adj · nom sg fem','unformed'), w('καὶ','καί','conj','and'),
      w('σκότος','σκότος','noun · nom sg neut','darkness'), w('ἐπάνω','ἐπάνω','prep + gen.','above, over'),
      w('τῆς','ὁ','art · gen sg fem','the'), w('ἀβύσσου','ἄβυσσος','noun · gen sg fem','abyss, deep'),
      w('καὶ','καί','conj','and'), w('πνεῦμα','πνεῦμα','noun · nom sg neut','spirit, wind'),
      w('θεοῦ','θεός','noun · gen sg masc','of God'), w('ἐπεφέρετο','ἐπιφέρω','verb · impf mid/pass ind 3 sg','was borne over'),
      w('ἐπάνω','ἐπάνω','prep + gen.','over'), w('τοῦ','ὁ','art · gen sg neut','the'),
      w('ὕδατος','ὕδωρ','noun · gen sg neut','water')]},
    {n:3, en:'And God said, “Let light come to be.” And light came to be.', words:[
      w('καὶ','καί','conj','and'), w('εἶπεν','λέγω','verb · aor act ind 3 sg','said'),
      w('ὁ','ὁ','art · nom sg masc','the'), w('θεός','θεός','noun · nom sg masc','God'),
      w('Γενηθήτω','γίνομαι','verb · aor pass imperative 3 sg','let there be'), w('φῶς','φῶς','noun · nom sg neut','light'),
      w('καὶ','καί','conj','and'), w('ἐγένετο','γίνομαι','verb · aor mid ind 3 sg','there came to be'),
      w('φῶς','φῶς','noun · nom sg neut','light')]},
    {n:4, en:'And God saw the light, that it was good; and God separated between the light and between the darkness.', words:[
      w('καὶ','καί','conj','and'), w('εἶδεν','ὁράω','verb · aor act ind 3 sg','saw'),
      w('ὁ','ὁ','art · nom sg masc','the'), w('θεὸς','θεός','noun · nom sg masc','God'),
      w('τὸ','ὁ','art · acc sg neut','the'), w('φῶς','φῶς','noun · acc sg neut','light'),
      w('ὅτι','ὅτι','conj','that'), w('καλόν','καλός','adj · nom sg neut','good, beautiful'),
      w('καὶ','καί','conj','and'), w('διεχώρισεν','διαχωρίζω','verb · aor act ind 3 sg','separated'),
      w('ὁ','ὁ','art · nom sg masc','the'), w('θεὸς','θεός','noun · nom sg masc','God'),
      w('ἀνὰ','ἀνά','prep + acc.','between (idiom)'), w('μέσον','μέσος','adj · acc sg neut','middle'),
      w('τοῦ','ὁ','art · gen sg neut','the'), w('φωτὸς','φῶς','noun · gen sg neut','light'),
      w('καὶ','καί','conj','and'), w('ἀνὰ','ἀνά','prep + acc.','between'),
      w('μέσον','μέσος','adj · acc sg neut','middle'), w('τοῦ','ὁ','art · gen sg neut','the'),
      w('σκότους','σκότος','noun · gen sg neut','darkness')]},
    {n:5, en:'And God called the light Day, and the darkness he called Night. And there came to be evening, and there came to be morning — day one.', words:[
      w('καὶ','καί','conj','and'), w('ἐκάλεσεν','καλέω','verb · aor act ind 3 sg','called'),
      w('ὁ','ὁ','art · nom sg masc','the'), w('θεὸς','θεός','noun · nom sg masc','God'),
      w('τὸ','ὁ','art · acc sg neut','the'), w('φῶς','φῶς','noun · acc sg neut','light'),
      w('ἡμέραν','ἡμέρα','noun · acc sg fem','day'), w('καὶ','καί','conj','and'),
      w('τὸ','ὁ','art · acc sg neut','the'), w('σκότος','σκότος','noun · acc sg neut','darkness'),
      w('ἐκάλεσεν','καλέω','verb · aor act ind 3 sg','he called'), w('νύκτα','νύξ','noun · acc sg fem','night'),
      w('καὶ','καί','conj','and'), w('ἐγένετο','γίνομαι','verb · aor mid ind 3 sg','there came to be'),
      w('ἑσπέρα','ἑσπέρα','noun · nom sg fem','evening'), w('καὶ','καί','conj','and'),
      w('ἐγένετο','γίνομαι','verb · aor mid ind 3 sg','there came to be'), w('πρωί','πρωί','adv','morning'),
      w('ἡμέρα','ἡμέρα','noun · nom sg fem','day'), w('μία','εἷς','adj · nom sg fem','one')]},
  ],
  notes:[
    'ἀνὰ μέσον … καὶ ἀνὰ μέσον is not Greek. It is Hebrew bên … ûbên rendered mechanically. This is what translators mean by "translation Greek", and it is all over the Pentateuch.',
    'ἡμέρα μία — "day one", a cardinal where Greek would prefer the ordinal πρώτη. Again the Hebrew shows through.',
    'The LXX reads ἀόρατος καὶ ἀκατασκεύαστος for tohu wa-bohu — a philosophical, almost Platonic choice that the Hebrew does not require.',
  ]
},
{
  id:'mark1', title:'The beginning of the gospel', ref:'Mark 1:1–4', corpus:'gnt', unit:3,
  blurb:'Mark’s Greek is rough, fast and oral. Note how many sentences simply start with καί.',
  verses:[
    {n:1, en:'The beginning of the gospel of Jesus Christ, Son of God.', words:[
      w('Ἀρχὴ','ἀρχή','noun · nom sg fem','beginning'), w('τοῦ','ὁ','art · gen sg neut','of the'),
      w('εὐαγγελίου','εὐαγγέλιον','noun · gen sg neut','gospel'), w('Ἰησοῦ','Ἰησοῦς','noun · gen sg masc','of Jesus'),
      w('Χριστοῦ','Χριστός','noun · gen sg masc','Christ'), w('υἱοῦ','υἱός','noun · gen sg masc','son'),
      w('θεοῦ','θεός','noun · gen sg masc','of God')]},
    {n:2, en:'As it stands written in Isaiah the prophet: “Behold, I send my messenger before your face, who will prepare your way.”', words:[
      w('Καθὼς','καθώς','conj','just as'), w('γέγραπται','γράφω','verb · pf mid/pass ind 3 sg','it stands written'),
      w('ἐν','ἐν','prep + dat.','in'), w('τῷ','ὁ','art · dat sg masc','the'),
      w('Ἠσαΐᾳ','Ἠσαΐας','noun · dat sg masc','Isaiah'), w('τῷ','ὁ','art · dat sg masc','the'),
      w('προφήτῃ','προφήτης','noun · dat sg masc','prophet'), w('Ἰδοὺ','ἰδού','part','behold'),
      w('ἀποστέλλω','ἀποστέλλω','verb · pres act ind 1 sg','I send'), w('τὸν','ὁ','art · acc sg masc','the'),
      w('ἄγγελόν','ἄγγελος','noun · acc sg masc','messenger'), w('μου','ἐγώ','pron · gen sg','my'),
      w('πρὸ','πρό','prep + gen.','before'), w('προσώπου','πρόσωπον','noun · gen sg neut','face'),
      w('σου','σύ','pron · gen sg','your'), w('ὃς','ὅς','pron · nom sg masc','who'),
      w('κατασκευάσει','κατασκευάζω','verb · fut act ind 3 sg','will prepare'), w('τὴν','ὁ','art · acc sg fem','the'),
      w('ὁδόν','ὁδός','noun · acc sg fem','way, road'), w('σου','σύ','pron · gen sg','your')]},
    {n:3, en:'A voice of one crying in the wilderness: “Prepare the way of the Lord, make his paths straight.”', words:[
      w('φωνὴ','φωνή','noun · nom sg fem','voice'), w('βοῶντος','βοάω','ptc · pres act gen sg masc','of one crying out'),
      w('ἐν','ἐν','prep + dat.','in'), w('τῇ','ὁ','art · dat sg fem','the'),
      w('ἐρήμῳ','ἔρημος','noun · dat sg fem','wilderness'), w('Ἑτοιμάσατε','ἑτοιμάζω','verb · aor act imperative 2 pl','prepare!'),
      w('τὴν','ὁ','art · acc sg fem','the'), w('ὁδὸν','ὁδός','noun · acc sg fem','way'),
      w('κυρίου','κύριος','noun · gen sg masc','of the Lord'), w('εὐθείας','εὐθύς','adj · acc pl fem','straight'),
      w('ποιεῖτε','ποιέω','verb · pres act imperative 2 pl','make'), w('τὰς','ὁ','art · acc pl fem','the'),
      w('τρίβους','τρίβος','noun · acc pl fem','paths'), w('αὐτοῦ','αὐτός','pron · gen sg masc','his')]},
    {n:4, en:'John came, baptising in the wilderness and proclaiming a baptism of repentance for forgiveness of sins.', words:[
      w('ἐγένετο','γίνομαι','verb · aor mid ind 3 sg','there came'), w('Ἰωάννης','Ἰωάννης','noun · nom sg masc','John'),
      w('ὁ','ὁ','art · nom sg masc','the'), w('βαπτίζων','βαπτίζω','ptc · pres act nom sg masc','baptising one'),
      w('ἐν','ἐν','prep + dat.','in'), w('τῇ','ὁ','art · dat sg fem','the'),
      w('ἐρήμῳ','ἔρημος','noun · dat sg fem','wilderness'), w('καὶ','καί','conj','and'),
      w('κηρύσσων','κηρύσσω','ptc · pres act nom sg masc','proclaiming'), w('βάπτισμα','βάπτισμα','noun · acc sg neut','baptism'),
      w('μετανοίας','μετάνοια','noun · gen sg fem','of repentance'), w('εἰς','εἰς','prep + acc.','for, unto'),
      w('ἄφεσιν','ἄφεσις','noun · acc sg fem','forgiveness, release'), w('ἁμαρτιῶν','ἁμαρτία','noun · gen pl fem','of sins')]},
  ],
  notes:[
    'γέγραπται — perfect passive, "it has been written and still stands written". The standard formula for citing Scripture; the perfect does real work here.',
    'φωνὴ βοῶντος ἐν τῇ ἐρήμῳ: in the Hebrew the phrase is "a voice crying: in the wilderness prepare". The Greek punctuation of the LXX moved the wilderness into the crying, and the Gospels follow the Greek.',
    'Mark 1:2 attributes to Isaiah a text that is in fact Malachi 3:1 plus Isaiah 40:3 — a composite citation, normal practice at the time.',
  ]
},
{
  id:'pater', title:'The Lord’s Prayer', ref:'Matthew 6:9–13', corpus:'gnt', unit:6,
  blurb:'Four aorist imperatives in a row. If you can parse this prayer you can parse most of the Sermon on the Mount.',
  verses:[
    {n:9, en:'So pray like this: Our Father in the heavens, let your name be hallowed.', words:[
      w('Οὕτως','οὕτως','adv','thus'), w('οὖν','οὖν','conj','therefore'),
      w('προσεύχεσθε','προσεύχομαι','verb · pres mid imperative 2 pl','pray!'), w('ὑμεῖς','σύ','pron · nom pl','you'),
      w('Πάτερ','πατήρ','noun · voc sg masc','Father'), w('ἡμῶν','ἐγώ','pron · gen pl','our'),
      w('ὁ','ὁ','art · nom sg masc','the one'), w('ἐν','ἐν','prep + dat.','in'),
      w('τοῖς','ὁ','art · dat pl masc','the'), w('οὐρανοῖς','οὐρανός','noun · dat pl masc','heavens'),
      w('ἁγιασθήτω','ἁγιάζω','verb · aor pass imperative 3 sg','let it be hallowed'), w('τὸ','ὁ','art · nom sg neut','the'),
      w('ὄνομά','ὄνομα','noun · nom sg neut','name'), w('σου','σύ','pron · gen sg','your')]},
    {n:10, en:'Let your kingdom come; let your will come to pass, as in heaven also on earth.', words:[
      w('ἐλθέτω','ἔρχομαι','verb · aor act imperative 3 sg','let it come'), w('ἡ','ὁ','art · nom sg fem','the'),
      w('βασιλεία','βασιλεία','noun · nom sg fem','kingdom'), w('σου','σύ','pron · gen sg','your'),
      w('γενηθήτω','γίνομαι','verb · aor pass imperative 3 sg','let it come to be'), w('τὸ','ὁ','art · nom sg neut','the'),
      w('θέλημά','θέλημα','noun · nom sg neut','will'), w('σου','σύ','pron · gen sg','your'),
      w('ὡς','ὡς','conj','as'), w('ἐν','ἐν','prep + dat.','in'),
      w('οὐρανῷ','οὐρανός','noun · dat sg masc','heaven'), w('καὶ','καί','conj','also'),
      w('ἐπὶ','ἐπί','prep + gen.','upon'), w('γῆς','γῆ','noun · gen sg fem','earth')]},
    {n:11, en:'Give us today our daily bread.', words:[
      w('τὸν','ὁ','art · acc sg masc','the'), w('ἄρτον','ἄρτος','noun · acc sg masc','bread'),
      w('ἡμῶν','ἐγώ','pron · gen pl','our'), w('τὸν','ὁ','art · acc sg masc','the'),
      w('ἐπιούσιον','ἐπιούσιος','adj · acc sg masc','daily (?)'), w('δὸς','δίδωμι','verb · aor act imperative 2 sg','give!'),
      w('ἡμῖν','ἐγώ','pron · dat pl','to us'), w('σήμερον','σήμερον','adv','today')]},
    {n:12, en:'And forgive us our debts, as we also have forgiven our debtors.', words:[
      w('καὶ','καί','conj','and'), w('ἄφες','ἀφίημι','verb · aor act imperative 2 sg','forgive!'),
      w('ἡμῖν','ἐγώ','pron · dat pl','us'), w('τὰ','ὁ','art · acc pl neut','the'),
      w('ὀφειλήματα','ὀφείλημα','noun · acc pl neut','debts'), w('ἡμῶν','ἐγώ','pron · gen pl','our'),
      w('ὡς','ὡς','conj','as'), w('καὶ','καί','conj','also'),
      w('ἡμεῖς','ἐγώ','pron · nom pl','we'), w('ἀφήκαμεν','ἀφίημι','verb · aor act ind 1 pl','forgave'),
      w('τοῖς','ὁ','art · dat pl masc','the'), w('ὀφειλέταις','ὀφειλέτης','noun · dat pl masc','debtors'),
      w('ἡμῶν','ἐγώ','pron · gen pl','our')]},
    {n:13, en:'And do not bring us into testing, but rescue us from the evil one.', words:[
      w('καὶ','καί','conj','and'), w('μὴ','μή','part','not'),
      w('εἰσενέγκῃς','εἰσφέρω','verb · aor act subj 2 sg','bring in'), w('ἡμᾶς','ἐγώ','pron · acc pl','us'),
      w('εἰς','εἰς','prep + acc.','into'), w('πειρασμόν','πειρασμός','noun · acc sg masc','testing, temptation'),
      w('ἀλλὰ','ἀλλά','conj','but'), w('ῥῦσαι','ῥύομαι','verb · aor mid imperative 2 sg','rescue!'),
      w('ἡμᾶς','ἐγώ','pron · acc pl','us'), w('ἀπὸ','ἀπό','prep + gen.','from'),
      w('τοῦ','ὁ','art · gen sg masc','the'), w('πονηροῦ','πονηρός','adj · gen sg masc','evil one / evil')]},
  ],
  notes:[
    'μὴ εἰσενέγκῃς is an aorist subjunctive, not an imperative: μή + aorist subjunctive is the standard way Greek forbids an action as a whole. "Don’t let it happen that you bring us in."',
    'ἐπιούσιος occurs almost nowhere else in all of Greek. "Daily", "for the coming day" and "necessary for existence" are all defensible; nobody knows.',
    'τοῦ πονηροῦ is masculine or neuter — identical in the genitive. "The evil one" or "evil" is grammatically undecidable here.',
  ]
},
{
  id:'ps22', title:'The Lord shepherds me', ref:'Psalm 22:1–4 LXX (= Psalm 23)', corpus:'lxx', unit:5,
  blurb:'The Greek of the Psalter, read daily in the Church for two thousand years.',
  verses:[
    {n:1, en:'The Lord shepherds me, and nothing will be lacking to me.', words:[
      w('Κύριος','κύριος','noun · nom sg masc','the Lord'), w('ποιμαίνει','ποιμαίνω','verb · pres act ind 3 sg','shepherds'),
      w('με','ἐγώ','pron · acc sg','me'), w('καὶ','καί','conj','and'),
      w('οὐδέν','οὐδείς','adj · nom sg neut','nothing'), w('με','ἐγώ','pron · acc sg','me'),
      w('ὑστερήσει','ὑστερέω','verb · fut act ind 3 sg','will be lacking')]},
    {n:2, en:'In a place of green pasture, there he settled me; by water of rest he reared me.', words:[
      w('εἰς','εἰς','prep + acc.','in, into'), w('τόπον','τόπος','noun · acc sg masc','place'),
      w('χλόης','χλόη','noun · gen sg fem','of green grass'), w('ἐκεῖ','ἐκεῖ','adv','there'),
      w('με','ἐγώ','pron · acc sg','me'), w('κατεσκήνωσεν','κατασκηνόω','verb · aor act ind 3 sg','he made to dwell'),
      w('ἐπὶ','ἐπί','prep + gen.','by, upon'), w('ὕδατος','ὕδωρ','noun · gen sg neut','water'),
      w('ἀναπαύσεως','ἀνάπαυσις','noun · gen sg fem','of rest'), w('ἐξέθρεψέν','ἐκτρέφω','verb · aor act ind 3 sg','he nourished'),
      w('με','ἐγώ','pron · acc sg','me')]},
    {n:3, en:'He turned my soul back; he guided me on paths of righteousness for his name’s sake.', words:[
      w('τὴν','ὁ','art · acc sg fem','the'), w('ψυχήν','ψυχή','noun · acc sg fem','soul'),
      w('μου','ἐγώ','pron · gen sg','my'), w('ἐπέστρεψεν','ἐπιστρέφω','verb · aor act ind 3 sg','he turned back'),
      w('ὡδήγησέν','ὁδηγέω','verb · aor act ind 3 sg','he led'), w('με','ἐγώ','pron · acc sg','me'),
      w('ἐπὶ','ἐπί','prep + acc.','upon'), w('τρίβους','τρίβος','noun · acc pl fem','paths'),
      w('δικαιοσύνης','δικαιοσύνη','noun · gen sg fem','of righteousness'), w('ἕνεκεν','ἕνεκεν','prep + gen.','for the sake of'),
      w('τοῦ','ὁ','art · gen sg neut','the'), w('ὀνόματος','ὄνομα','noun · gen sg neut','name'),
      w('αὐτοῦ','αὐτός','pron · gen sg masc','his')]},
    {n:4, en:'For even if I walk in the midst of death’s shadow, I will fear no evils, because you are with me.', words:[
      w('ἐὰν','ἐάν','conj','if, even if'), w('γὰρ','γάρ','conj','for'),
      w('καὶ','καί','conj','even'), w('πορευθῶ','πορεύομαι','verb · aor pass subj 1 sg','I walk'),
      w('ἐν','ἐν','prep + dat.','in'), w('μέσῳ','μέσος','adj · dat sg neut','the midst'),
      w('σκιᾶς','σκιά','noun · gen sg fem','of shadow'), w('θανάτου','θάνατος','noun · gen sg masc','of death'),
      w('οὐ','οὐ','part','not'), w('φοβηθήσομαι','φοβέομαι','verb · fut pass ind 1 sg','I will fear'),
      w('κακά','κακός','adj · acc pl neut','evils'), w('ὅτι','ὅτι','conj','because'),
      w('σὺ','σύ','pron · nom sg','you'), w('μετ’','μετά','prep + gen.','with'),
      w('ἐμοῦ','ἐγώ','pron · gen sg','me'), w('εἶ','εἰμί','verb · pres act ind 2 sg','are')]},
  ],
  notes:[
    'ποιμαίνει, present tense: "shepherds me", a standing relation, not a single act.',
    'οὐ φοβηθήσομαι is future passive in form but active in sense — φοβέομαι is one of the verbs whose passive forms carry middle meaning.',
    'The genitive chain σκιᾶς θανάτου renders a Hebrew construct chain word for word. Greek would more naturally use an adjective.',
  ]
},
{
  id:'didache', title:'The Two Ways', ref:'Didache 1:1–2', corpus:'patr', unit:7,
  blurb:'The earliest surviving Christian church manual, perhaps older than some of the New Testament. The Greek is plain and moralising.',
  verses:[
    {n:1, en:'There are two ways, one of life and one of death, and there is a great difference between the two ways.', words:[
      w('Ὁδοὶ','ὁδός','noun · nom pl fem','ways'), w('δύο','δύο','adj · nom pl fem','two'),
      w('εἰσί','εἰμί','verb · pres act ind 3 pl','there are'), w('μία','εἷς','adj · nom sg fem','one'),
      w('τῆς','ὁ','art · gen sg fem','of the'), w('ζωῆς','ζωή','noun · gen sg fem','life'),
      w('καὶ','καί','conj','and'), w('μία','εἷς','adj · nom sg fem','one'),
      w('τοῦ','ὁ','art · gen sg masc','of the'), w('θανάτου','θάνατος','noun · gen sg masc','death'),
      w('διαφορὰ','διαφορά','noun · nom sg fem','difference'), w('δὲ','δέ','conj','and'),
      w('πολλὴ','πολύς','adj · nom sg fem','great'), w('μεταξὺ','μεταξύ','prep + gen.','between'),
      w('τῶν','ὁ','art · gen pl fem','the'), w('δύο','δύο','adj · gen pl fem','two'),
      w('ὁδῶν','ὁδός','noun · gen pl fem','ways')]},
    {n:2, en:'Now the way of life is this: first, you shall love the God who made you; second, your neighbour as yourself.', words:[
      w('Ἡ','ὁ','art · nom sg fem','the'), w('μὲν','μέν','part','on the one hand'),
      w('οὖν','οὖν','conj','then'), w('ὁδὸς','ὁδός','noun · nom sg fem','way'),
      w('τῆς','ὁ','art · gen sg fem','of the'), w('ζωῆς','ζωή','noun · gen sg fem','life'),
      w('ἐστιν','εἰμί','verb · pres act ind 3 sg','is'), w('αὕτη','οὗτος','pron · nom sg fem','this'),
      w('πρῶτον','πρῶτος','adv','first'), w('ἀγαπήσεις','ἀγαπάω','verb · fut act ind 2 sg','you shall love'),
      w('τὸν','ὁ','art · acc sg masc','the'), w('θεὸν','θεός','noun · acc sg masc','God'),
      w('τὸν','ὁ','art · acc sg masc','the one'), w('ποιήσαντά','ποιέω','ptc · aor act acc sg masc','who made'),
      w('σε','σύ','pron · acc sg','you'), w('δεύτερον','δεύτερος','adv','second'),
      w('τὸν','ὁ','art · acc sg masc','the'), w('πλησίον','πλησίον','adv as noun','neighbour'),
      w('σου','σύ','pron · gen sg','your'), w('ὡς','ὡς','conj','as'),
      w('σεαυτόν','σεαυτοῦ','pron · acc sg masc','yourself')]},
  ],
  notes:[
    'ἀγαπήσεις — a future indicative used as a command. This is Septuagint style, imitating the Hebrew imperfect in the Decalogue: "thou shalt love".',
    'μέν … δέ is the great Greek balancing pair. μέν signals "on the one hand, and something is coming"; here the δέ clause arrives in the next sentence.',
    'τὸν ποιήσαντά σε: an articular participle used substantivally — "the one who made you". Learn this construction and patristic Greek opens up.',
  ]
},
{
  id:'responses', title:'Lord, have mercy', ref:'Liturgical responses', corpus:'lit', unit:2,
  blurb:'The first Greek most people in an Orthodox parish learn, because it comes round every few minutes. Short, fixed, and worth knowing cold.',
  verses:[
    {n:1, label:'The litany response', en:'Lord, have mercy.', words:[
      w('Κύριε','κύριος','noun · voc sg masc','Lord'),
      w('ἐλέησον','ἐλεέω','verb · aor act impv 2 sg','have mercy')]},
    {n:2, label:'Before the Gospel', en:'Wisdom. Stand upright.', words:[
      w('Σοφία','σοφία','noun · nom sg fem','wisdom'),
      w('Ὀρθοί','ὀρθός','adj · nom pl masc','upright, standing')]},
    {n:3, label:'Before the Creed', en:'Let us attend.', words:[
      w('Πρόσχωμεν','προσέχω','verb · aor act subj 1 pl','let us attend')]},
    {n:4, label:'To the bishop', en:'For many years, master.', words:[
      w('Εἰς','εἰς','prep + acc.','for, unto'),
      w('πολλὰ','πολύς','adj · acc pl neut','many'),
      w('ἔτη','ἔτος','noun · acc pl neut','years'),
      w('δέσποτα','δεσπότης','noun · voc sg masc','master')]},
    {n:5, label:'The assent', en:'Amen.', words:[
      w('Ἀμήν','ἀμήν','indecl. (Hebrew)','amen, truly, so be it')]},
  ],
  notes:['Ἐλέησον is an aorist imperative — the aorist asks for the act itself, not for mercy kept up over time. Πρόσχωμεν is a hortatory subjunctive: "let us", first person plural, the form a leader uses to include himself in the command.']
},
{
  id:'trisagion', title:'Holy God', ref:'The Trisagion', corpus:'lit', unit:4,
  blurb:'Sung at nearly every service. Four words of vocabulary and one grammatical trick you have already met in John 1:1.',
  verses:[
    {n:1, label:'The Trisagion', en:'Holy God, Holy Mighty, Holy Immortal, have mercy on us.', words:[
      w('Ἅγιος','ἅγιος','adj · nom sg masc','holy'),
      w('ὁ','ὁ','art · nom sg masc','the'),
      w('Θεός','θεός','noun · nom sg masc','God'),
      w('Ἅγιος','ἅγιος','adj · nom sg masc','holy'),
      w('Ἰσχυρός','ἰσχυρός','adj · nom sg masc','mighty, strong'),
      w('Ἅγιος','ἅγιος','adj · nom sg masc','holy'),
      w('Ἀθάνατος','ἀθάνατος','adj · nom sg masc','immortal'),
      w('ἐλέησον','ἐλεέω','verb · aor act impv 2 sg','have mercy'),
      w('ἡμᾶς','ἐγώ','pron · acc pl','us')]},
  ],
  notes:['There is no verb in the first three clauses: Greek simply sets the adjective beside the noun and leaves "is" to be understood. And note which word carries the article — ὁ Θεός is the subject, Ἅγιος the predicate, exactly the pattern that makes θεὸς ἦν ὁ λόγος mean "the Word was God" and not "God was the Word".']
},
{
  id:'paschal', title:'Christ is risen', ref:'The Paschal troparion', corpus:'lit', unit:7,
  blurb:'Sung over and over through the forty days of Pascha. Two aorist participles doing the work of two whole clauses — the cleanest example of the construction you will ever meet.',
  verses:[
    {n:1, label:'The troparion', en:'Christ is risen from the dead, trampling down death by death, and granting life to those in the tombs.', words:[
      w('Χριστὸς','Χριστός','noun · nom sg masc','Christ'),
      w('ἀνέστη','ἀνίστημι','verb · aor act ind 3 sg','rose, stood up'),
      w('ἐκ','ἐκ','prep + gen.','out of, from'),
      w('νεκρῶν','νεκρός','adj · gen pl masc','the dead'),
      w('θανάτῳ','θάνατος','noun · dat sg masc','by death'),
      w('θάνατον','θάνατος','noun · acc sg masc','death'),
      w('πατήσας','πατέω','verb · aor act ptc nom sg masc','having trampled'),
      w('καὶ','καί','conj','and'),
      w('τοῖς','ὁ','art · dat pl masc','to those'),
      w('ἐν','ἐν','prep + dat.','in'),
      w('τοῖς','ὁ','art · dat pl neut','the'),
      w('μνήμασι','μνῆμα','noun · dat pl neut','tombs'),
      w('ζωὴν','ζωή','noun · acc sg fem','life'),
      w('χαρισάμενος','χαρίζομαι','verb · aor mid ptc nom sg masc','having granted')]},
  ],
  notes:['Ἀνέστη is intransitive: the aorist active of ἀνίστημι means "he rose", not "he raised". Θανάτῳ θάνατον is a dative of means beside its own accusative object — death as the instrument, death as the thing destroyed. Both participles are nominative masculine singular, agreeing with Χριστός across the whole sentence.']
},
{
  id:'theotokos', title:'Rejoice, O Virgin', ref:'Θεοτόκε Παρθένε', corpus:'lit', unit:8,
  blurb:'Gabriel’s greeting and Elizabeth’s, joined into one hymn. Vocatives throughout, and two perfect passive participles.',
  verses:[
    {n:1, label:'Gabriel\u2019s greeting', en:'Virgin Mother of God, rejoice, Mary full of grace, the Lord is with you.', words:[
      w('Θεοτόκε','Θεοτόκος','noun · voc sg fem','Birthgiver of God'),
      w('Παρθένε','παρθένος','noun · voc sg fem','Virgin'),
      w('χαῖρε','χαίρω','verb · pres act impv 2 sg','rejoice, hail'),
      w('κεχαριτωμένη','χαριτόω','verb · perf pass ptc voc sg fem','having been graced'),
      w('Μαρία','Μαρία','noun · voc sg fem','Mary'),
      w('ὁ','ὁ','art · nom sg masc','the'),
      w('Κύριος','κύριος','noun · nom sg masc','Lord'),
      w('μετὰ','μετά','prep + gen.','with'),
      w('σοῦ','σύ','pron · gen sg','you')]},
    {n:2, label:'Elizabeth\u2019s greeting', en:'Blessed are you among women, and blessed is the fruit of your womb, for you bore the Saviour of our souls.', words:[
      w('εὐλογημένη','εὐλογέω','verb · perf pass ptc nom sg fem','blessed'),
      w('σὺ','σύ','pron · nom sg','you'),
      w('ἐν','ἐν','prep + dat.','among'),
      w('γυναιξί','γυνή','noun · dat pl fem','women'),
      w('καὶ','καί','conj','and'),
      w('εὐλογημένος','εὐλογέω','verb · perf pass ptc nom sg masc','blessed'),
      w('ὁ','ὁ','art · nom sg masc','the'),
      w('καρπὸς','καρπός','noun · nom sg masc','fruit'),
      w('τῆς','ὁ','art · gen sg fem','the'),
      w('κοιλίας','κοιλία','noun · gen sg fem','womb'),
      w('σου','σύ','pron · gen sg','your'),
      w('ὅτι','ὅτι','conj','because, for'),
      w('Σωτῆρα','σωτήρ','noun · acc sg masc','Saviour'),
      w('ἔτεκες','τίκτω','verb · aor act ind 2 sg','you bore'),
      w('τῶν','ὁ','art · gen pl fem','of the'),
      w('ψυχῶν','ψυχή','noun · gen pl fem','souls'),
      w('ἡμῶν','ἐγώ','pron · gen pl','our')]},
  ],
  notes:['Κεχαριτωμένη is a perfect passive participle with its reduplicated κε-: not "full of grace" as a quality she has, but "having been graced" — something done to her, and still standing. The same tense sits behind εὐλογημένη. Greek perfects describe a past act whose result is present.']
},
{
  id:'phos', title:'O gladsome light', ref:'Φῶς ἱλαρόν · Vespers', corpus:'lit', unit:8,
  blurb:'Sung at sunset as the lamps are lit, and already called ancient in the fourth century — among the oldest Christian hymns outside the Bible still in use.',
  verses:[
    {n:1, label:'The invocation', en:'O gladsome light of the holy glory of the immortal Father, heavenly, holy, blessed, Jesus Christ,', words:[
      w('Φῶς','φῶς','noun · voc sg neut','light'),
      w('ἱλαρὸν','ἱλαρός','adj · voc sg neut','gladsome, cheerful'),
      w('ἁγίας','ἅγιος','adj · gen sg fem','holy'),
      w('δόξης','δόξα','noun · gen sg fem','glory'),
      w('ἀθανάτου','ἀθάνατος','adj · gen sg masc','immortal'),
      w('Πατρός','πατήρ','noun · gen sg masc','Father'),
      w('οὐρανίου','οὐράνιος','adj · gen sg masc','heavenly'),
      w('ἁγίου','ἅγιος','adj · gen sg masc','holy'),
      w('μάκαρος','μάκαρ','adj · gen sg masc','blessed'),
      w('Ἰησοῦ','Ἰησοῦς','noun · voc sg masc','Jesus'),
      w('Χριστέ','Χριστός','noun · voc sg masc','Christ')]},
    {n:2, label:'The praise', en:'having come to the setting of the sun, having seen the evening light, we praise the Father, the Son, and the Holy Spirit, God.', words:[
      w('ἐλθόντες','ἔρχομαι','verb · aor act ptc nom pl masc','having come'),
      w('ἐπὶ','ἐπί','prep + acc.','to, upon'),
      w('τὴν','ὁ','art · acc sg fem','the'),
      w('ἡλίου','ἥλιος','noun · gen sg masc','of the sun'),
      w('δύσιν','δύσις','noun · acc sg fem','setting'),
      w('ἰδόντες','ὁράω','verb · aor act ptc nom pl masc','having seen'),
      w('φῶς','φῶς','noun · acc sg neut','light'),
      w('ἑσπερινόν','ἑσπερινός','adj · acc sg neut','of the evening'),
      w('ὑμνοῦμεν','ὑμνέω','verb · pres act ind 1 pl','we praise, we hymn'),
      w('Πατέρα','πατήρ','noun · acc sg masc','Father'),
      w('Υἱόν','υἱός','noun · acc sg masc','Son'),
      w('καὶ','καί','conj','and'),
      w('ἅγιον','ἅγιος','adj · acc sg neut','holy'),
      w('Πνεῦμα','πνεῦμα','noun · acc sg neut','Spirit'),
      w('Θεόν','θεός','noun · acc sg masc','God')]},
  ],
  notes:['The whole first verse is one long vocative: everything is addressed to Christ, and the main verb does not arrive until ὑμνοῦμεν near the end. Greek can hold a sentence open like that for as long as it likes, which is why reading it aloud is how you learn to hear where it is going.']
},
];

export const PASSAGE_BY_ID = Object.fromEntries(PASSAGES.map(p => [p.id, p]));
