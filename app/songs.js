// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Hungarian), en (meaning), gloss: [English, Hungarian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "janos",
    title: "János bácsi",
    titleEn: "Uncle János",
    artist: "Traditional · a children’s round",
    source: yt("János bácsi keljen fel gyerekdal"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? In Hungary he is an older man, bácsi, and gets the polite you. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "János bácsi, János bácsi", en: "Uncle János, Uncle János", gloss: [["Uncle", "bácsi"], ["János", "János"]] },
        { th: "keljen fel, keljen fel", en: "please get up, please get up", gloss: [["please get up", "keljen fel"]] },
        { th: "szólnak a harangok, szólnak a harangok", en: "the bells are ringing, the bells are ringing", gloss: [["the bells", "a harangok"], ["are ringing", "szólnak"]] },
        { th: "bim, bam, bom", en: "ding, dang, dong", gloss: [["ding", "bim"], ["dang", "bam"], ["dong", "bom"]] },
      ] },
    ],
    words: [
      { id: "song-bacsi", en: "an uncle, an older man", th: "Bácsi." },
      { id: "song-getup", en: "please get up! (politely)", th: "Keljen fel!" },
      { id: "song-bell", en: "a bell", th: "Harang." },
    ],
  },
  {
    id: "boci",
    title: "Boci, boci tarka",
    titleEn: "Spotted little calf",
    artist: "Traditional · a nursery rhyme",
    source: yt("Boci boci tarka gyerekdal"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The first song most Hungarian children learn, and the first most of them play on a piano: a spotted calf with no ears and no tail, and a home where there is milk.",
    sections: [
      { name: "Song", lines: [
        { th: "boci, boci tarka", en: "little calf, little spotted calf", gloss: [["calf", "boci"], ["spotted", "tarka"]] },
        { th: "se füle, se farka", en: "it has no ears, it has no tail", gloss: [["no ears", "se füle"], ["no tail", "se farka"]] },
        { th: "oda megyünk lakni", en: "we are going there to live", gloss: [["we are going", "megyünk"], ["there", "oda"], ["to live", "lakni"]] },
        { th: "ahol tejet kapni", en: "where you can get milk", gloss: [["where", "ahol"], ["get", "kapni"], ["milk", "tejet"]] },
      ] },
    ],
    words: [
      { id: "song-calf", en: "a little calf", th: "Boci." },
      { id: "song-spotted", en: "spotted, many-coloured", th: "Tarka." },
      { id: "song-milk", en: "milk", th: "Tej." },
    ],
  },
  {
    id: "nemzeti",
    title: "Nemzeti dal",
    titleEn: "National Song",
    artist: "Sándor Petőfi · 1848",
    source: yt("Petőfi Nemzeti dal vers"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "On 15 March 1848 the young poet Petőfi read this in the streets of Pest, and the revolution began. Every Hungarian knows the first verse by heart, and it is said aloud every year on that day.",
    sections: [
      { name: "First verse", lines: [
        { th: "talpra magyar, hí a haza!", en: "on your feet, Hungarian, the homeland calls!", gloss: [["on your feet", "talpra"], ["Hungarian", "magyar"], ["the homeland", "a haza"], ["calls", "hí"]] },
        { th: "itt az idő, most vagy soha!", en: "the time is here, now or never!", gloss: [["the time", "az idő"], ["is here", "itt"], ["now", "most"], ["or", "vagy"], ["never", "soha"]] },
        { th: "rabok legyünk, vagy szabadok?", en: "shall we be slaves, or free?", gloss: [["shall we be", "legyünk"], ["slaves", "rabok"], ["or", "vagy"], ["free", "szabadok"]] },
        { th: "ez a kérdés, válasszatok!", en: "this is the question, choose!", gloss: [["this is", "ez"], ["the question", "a kérdés"], ["choose", "válasszatok"]] },
      ] },
    ],
    words: [
      { id: "song-homeland", en: "a homeland", th: "Haza." },
      { id: "song-never", en: "never", th: "Soha." },
      { id: "song-question", en: "a question", th: "Kérdés." },
      { id: "song-free", en: "free", th: "Szabad." },
    ],
  },
  {
    id: "himnusz",
    title: "Himnusz",
    titleEn: "Hymn",
    artist: "Ferenc Kölcsey · 1823",
    source: yt("Himnusz magyar himnusz"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem of Hungary is a prayer. It is sung at midnight on New Year’s Eve, with everyone on their feet and a glass in hand. The Hungarian is old and solemn.",
    sections: [
      { name: "First lines", lines: [
        { th: "Isten, áldd meg a magyart", en: "God, bless the Hungarian", gloss: [["God", "Isten"], ["bless", "áldd meg"], ["the Hungarian", "a magyart"]] },
        { th: "jó kedvvel, bőséggel", en: "with good cheer, with plenty", gloss: [["with good cheer", "jó kedvvel"], ["with plenty", "bőséggel"]] },
        { th: "nyújts feléje védő kart", en: "hold out a protecting arm towards him", gloss: [["hold out", "nyújts"], ["a protecting", "védő"], ["arm", "kart"], ["towards him", "feléje"]] },
        { th: "ha küzd ellenséggel", en: "if he fights with an enemy", gloss: [["if", "ha"], ["he fights", "küzd"], ["with an enemy", "ellenséggel"]] },
      ] },
    ],
    words: [
      { id: "song-mood", en: "a mood, good cheer", th: "Kedv." },
      { id: "song-arm", en: "an arm", th: "Kar." },
      { id: "song-enemy", en: "an enemy", th: "Ellenség." },
    ],
  },
  {
    id: "zsoltar",
    title: "Az Úr az én pásztorom",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · Károli Bible, 1908",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in the Bible most Hungarian Protestants grew up with. Its first edition, by Gáspár Károli, was printed in 1590. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "az Úr az én pásztorom", en: "the Lord is my shepherd", gloss: [["the Lord", "az Úr"], ["my", "az én"], ["shepherd", "pásztorom"]] },
        { th: "nem szűkölködöm", en: "I shall not want", gloss: [["not want", "nem szűkölködöm"]] },
        { th: "füves legelőkön nyugtat engem", en: "he lets me rest on grassy pastures", gloss: [["lets me rest", "nyugtat engem"], ["on grassy", "füves"], ["pastures", "legelőkön"]] },
        { th: "és csendes vizekhez terelget engem", en: "and he leads me to quiet waters", gloss: [["and", "és"], ["leads me", "terelget engem"], ["to quiet", "csendes"], ["waters", "vizekhez"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "a lord; sir", th: "Úr." },
      { id: "song-shepherd", en: "a shepherd", th: "Pásztor." },
      { id: "song-quiet", en: "quiet", th: "Csendes." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
