// Hungarian's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Hungarian builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Hungarian, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'person', title: 'The ending says who', note: 'Hungarian puts I, you and we on the end of the verb, so the little words are often left out.',
      words: [W('beszélek', 'I speak'), W('beszélsz', 'you speak (to a friend)'), W('beszél', 'he or she speaks; you speak (politely)'), W('beszélünk', 'we speak'), W('beszéltek', 'you speak (you all)'), W('beszélnek', 'they speak')] },
    { key: 'in', title: 'In, out of, into', note: 'Where English puts a small word in front, Hungarian adds an ending: ban is in, ból is out of, ba is into.',
      words: [W('ház', 'a house'), W('házban', 'in the house'), W('házból', 'out of the house'), W('házba', 'into the house')] },
    { key: 'on', title: 'On, off, onto', note: 'The second set, for surfaces, stations and most Hungarian towns: on or en is on, ról is off or from, ra is onto or to.',
      words: [W('asztal', 'a table'), W('asztalon', 'on the table'), W('asztalról', 'off the table'), W('asztalra', 'onto the table'), W('Szegeden', 'in Szeged'), W('Szegedre', 'to Szeged')] },
    { key: 'at', title: 'At, from, to', note: 'The third set, for people and for being next to things: nál is at, tól is from, hoz is to.',
      words: [W('orvos', 'a doctor'), W('orvosnál', 'at the doctor’s'), W('orvostól', 'from the doctor'), W('orvoshoz', 'to the doctor')] },
    { key: 'harmony', title: 'Vowels that match', note: 'A word has either a, o, u or their front sisters e, ö, ü, and the ending follows along: ban or ben, ra or re.',
      words: [W('házban', 'in the house'), W('kertben', 'in the garden'), W('Londonban', 'in London'), W('Szegedre', 'to Szeged'), W('Budapestre', 'to Budapest')] },
    { key: 'object', title: 'A t for the thing you want', note: 'The thing you want, see or eat takes a t. You hear it all day long.',
      words: [W('kávé', 'coffee'), W('kávét', 'coffee (I want it)'), W('víz', 'water'), W('vizet', 'water (I want it)'), W('jegy', 'a ticket'), W('jegyet', 'a ticket (I want it)')] },
    { key: 'with', title: 'With', note: 'Val or vel is with. Its v turns into the last letter of the word.',
      words: [W('tej', 'milk'), W('tejjel', 'with milk'), W('busz', 'a bus'), W('busszal', 'by bus'), W('kártya', 'a card'), W('kártyával', 'with a card')] },
    { key: 'my', title: 'My and your', note: 'My is an m at the end, your, to a friend, a d, and his, her or polite your an a or e.',
      words: [W('ház', 'a house'), W('házam', 'my house'), W('házad', 'your house'), W('háza', 'his, her or your house'), W('nevem', 'my name'), W('neved', 'your name')] },
    { key: 'have', title: 'I have: there is my', note: 'Hungarian has no verb to have. It says: there is my time; there isn’t my time.',
      words: [W('van', 'there is'), W('nincs', 'there isn’t'), W('van időm', 'I have time'), W('nincs időm', 'I don’t have time'), W('van egy bátyám', 'I have an older brother')] },
    { key: 'prefix', title: 'Little words that finish the job', note: 'Meg, el, ki, be, fel in front of a verb say where to, or that it is done. In a question or a no they jump behind.',
      words: [W('megy', 'goes'), W('elmegy', 'goes away'), W('kimegy', 'goes out'), W('bemegy', 'goes in'), W('elmentem', 'I went away'), W('nem mentem el', 'I didn’t go')] },
    { key: 'two-ways', title: 'A thing, or the thing', note: 'Verbs have two sets of endings: one for a thing, one for the thing, that one you both know.',
      words: [W('kérek egy kávét', 'I’d like a coffee'), W('kérem a kávét', 'I’d like the coffee'), W('látok egy házat', 'I see a house'), W('látom a házat', 'I see the house')] },
    { key: 'more', title: 'More and most', note: 'Add bb and you have more; put leg in front as well and you have the most.',
      words: [W('nagy', 'big'), W('nagyobb', 'bigger'), W('legnagyobb', 'the biggest'), W('jó', 'good'), W('jobb', 'better'), W('legjobb', 'the best')] },
    { key: 'past', title: 'Yesterday is a t', note: 'To make the past, slip in a t.',
      words: [W('kérek', 'I ask for'), W('kértem', 'I asked for'), W('dolgozom', 'I work'), W('dolgoztam', 'I worked'), W('vagyok', 'I am'), W('voltam', 'I was')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'acc-1', kind: 'acc', title: 'kor or kór', words: [W('kor', 'an age'), W('kór', 'a disease')] },
    { key: 'acc-2', kind: 'acc', title: 'hat or hát', words: [W('hat', 'six'), W('hát', 'well; the back')] },
    { key: 'acc-3', kind: 'acc', title: 'kerek or kérek', words: [W('kerek', 'round'), W('kérek', 'I’d like')] },
    { key: 'acc-4', kind: 'acc', title: 'szel or szél', words: [W('szel', 'slices, cuts'), W('szél', 'the wind')] },
    { key: 'acc-5', kind: 'acc', title: 'kar or kár', words: [W('kar', 'an arm'), W('kár', 'a pity')] },
    { key: 'acc-6', kind: 'acc', title: 'öt or őt', words: [W('öt', 'five'), W('őt', 'him, her')] },
    { key: 'dbl-1', kind: 'dbl', title: 'megy or meggy', words: [W('megy', 'goes'), W('meggy', 'a sour cherry')] },
    { key: 'dbl-2', kind: 'dbl', title: 'hal or hall', words: [W('hal', 'a fish'), W('hall', 'hears')] },
    { key: 'dbl-3', kind: 'dbl', title: 'épen or éppen', words: [W('épen', 'in one piece'), W('éppen', 'just now')] },
    { key: 'dbl-4', kind: 'dbl', title: 'kasza or kassza', words: [W('kasza', 'a scythe'), W('kassza', 'a till')] },
    { key: 'ssz-1', kind: 'ssz', title: 'só or szó', words: [W('só', 'salt'), W('szó', 'a word')] },
    { key: 'ssz-2', kind: 'ssz', title: 'sál or szál', words: [W('sál', 'a scarf'), W('szál', 'a thread')] },
    { key: 'ssz-3', kind: 'ssz', title: 'kos or kosz', words: [W('kos', 'a ram'), W('kosz', 'dirt')] },
    { key: 'front-1', kind: 'front', title: 'öl or ül', words: [W('öl', 'kills'), W('ül', 'sits')] },
    { key: 'front-2', kind: 'front', title: 'sor or sör', words: [W('sor', 'a row, a line'), W('sör', 'beer')] },
    { key: 'front-3', kind: 'front', title: 'tör or tűr', words: [W('tör', 'breaks'), W('tűr', 'puts up with')] },
    { key: 'front-4', kind: 'front', title: 'bor or bőr', words: [W('bor', 'wine'), W('bőr', 'skin, leather')] },
  ];
  const KINDS = { acc: 'plain or with an accent', dbl: 'one consonant or two', ssz: 's or sz', front: 'o, ö or ü' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
