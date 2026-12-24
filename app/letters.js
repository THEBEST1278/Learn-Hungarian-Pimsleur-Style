// Hungarian sounds and spelling, for the Sounds tab. Hungarian is written as it is said: every letter, or
// pair of letters, has one sound, an accent only makes a vowel long (though á and é also change their
// colour), and a double letter is held. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Hungarian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Short vowels",
        items: [
          S("a", "vowel", "a", "alma", "o", "A is short and round, the o of British hot, never the a of cat: magyar is MO-dyor", ex("Hol van a bank?", "Where is the bank?")),
          S("e", "vowel", "e", "este", "e", "E is the open e of bed, and it keeps its sound at the end of a word: este, the evening", ex("Jó estét!", "Good evening!")),
          S("i", "vowel", "i", "igen", "i", "I is the i of sit", ex("Igen, itt.", "Yes, here.")),
          S("o", "vowel", "o", "bor", "oh", "O is a short, round oh, without the glide of English", ex("Jó bor.", "A good wine.")),
          S("u", "vowel", "u", "busz", "u", "U is oo, short, with round lips, as in put", ex("Hol van a busz?", "Where is the bus?")),
          S("oe", "vowel", "ö", "öt", "eu", "O with two dots: say eh, and round your lips as if for oh. It is close to the u of British fur", ex("Öt perc.", "Five minutes.")),
          S("ue", "vowel", "ü", "ül", "ew", "U with two dots: say ee, keep your tongue there, and round your lips", ex("Ülj le!", "Sit down!")),
        ],
      },
      {
        key: "long", title: "Sounds 2 · Long vowels",
        items: [
          S("aa", "vowel", "á", "ház", "ah", "An accent makes a vowel long. Á is a long ah, as in father, quite unlike short a", ex("Szép ház.", "A beautiful house.")),
          S("ee", "vowel", "é", "szép", "ay", "É is ay, held, without the glide of day", ex("Szép!", "Beautiful!")),
          S("ii", "vowel", "í", "víz", "ee", "Í is a long ee, as in see", ex("Hideg víz.", "Cold water.")),
          S("oo", "vowel", "ó", "jó", "ohh", "Ó is a long oh", ex("Jó napot!", "Hello!")),
          S("uu", "vowel", "ú", "húsz", "oo", "Ú is a long oo, as in moon", ex("Húsz forint.", "Twenty forints.")),
          S("long2", "vowel", "ő, ű", "nő", "euu, eww", "Two long strokes, a mark only Hungarian has, make ö and ü long: nő, a woman", ex("Ő a nővérem.", "She's my older sister."), ["ő", "ű"]),
        ],
      },
      {
        key: "s", title: "Sounds 3 · The s family",
        items: [
          S("s", "cons", "s", "só", "sh", "S on its own is sh. So Budapest is BU-do-pesht", ex("Só és bors.", "Salt and pepper.")),
          S("sz", "cons", "sz", "szép", "s", "S z is a plain s. It is the other way round from Polish", ex("Szia!", "Hi!")),
          S("zs", "cons", "zs", "zsemle", "zh", "Z s is the s of pleasure", ex("Egy zsemlét kérek.", "A roll, please.")),
          S("cs", "cons", "cs", "csak", "ch", "C s is ch, as in church", ex("Csak egy kicsit.", "Just a little.")),
          S("c", "cons", "c", "cukor", "ts", "C is ts, as in cats", ex("Cukor nélkül.", "Without sugar.")),
        ],
      },
      {
        key: "y", title: "Sounds 4 · Letters with y",
        items: [
          S("gy", "cons", "gy", "magyar", "dy", "G y is one sound, close to the d and y of British during. Magyar, Hungarian, has it in the middle", ex("Egy kicsit beszélek magyarul.", "I speak a little Hungarian.")),
          S("ny", "cons", "ny", "könyv", "ny", "N y is the ny of canyon", ex("Olvastam egy könyvet.", "I read a book.")),
          S("ty", "cons", "ty", "kutya", "ty", "T y is one sound, close to the t and y of British tune", ex("Szép kutya.", "A nice dog.")),
          S("ly", "cons", "ly, j", "folyó", "y", "L y is simply y, and so is j", ex("A Duna egy folyó.", "The Danube is a river."), ["ly", "j"]),
        ],
      },
      {
        key: "more", title: "Sounds 5 · Length and stress",
        items: [
          S("double", "cons", "tt, ll, nn", "kettő", "t-t", "A double letter is held: stay on it for a moment. Megy is goes, meggy is a sour cherry. With a pair, only the first letter is doubled: ssz is a long sz", ex("Egy, kettő, három.", "One, two, three."), ["tt", "ll", "nn"]),
          S("r", "cons", "r", "három", "r", "R is rolled with the tip of the tongue", ex("Három óra.", "Three o'clock.")),
          S("stress", "spell", "1 – 2 – 3", "viszontlátásra", "1st", "The first syllable is always the strong one, in every word, however long. An accent is about length, not strength", ex("Viszontlátásra!", "Goodbye!"), ["vi"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
