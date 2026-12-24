// The language this app teaches: Hungarian. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Hungarian is written as it is said, and the first
// syllable is always the strong one (in capitals): köszönöm KEU-seu-neum, jó napot YOHH NO-poht.
//   a is o (as in British hot), á ah, e e, é ay, i i, í ee, o oh, ó ohh, u u, ú oo, ö eu, ő euu, ü ew, ű eww;
//   s is sh, sz s, zs zh, cs ch, c ts, gy dy, ny ny, ty ty, ly and j y; a double letter is held.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words said other than their letters suggest.
  const SAID = { wifi: 'VI-fi', 'egészségedre': 'EG-aysh-shay-ged-reh', budapest: 'BU-do-pesht' };

  const VOW = { a: 'o', 'á': 'ah', e: 'e', 'é': 'ay', i: 'i', 'í': 'ee', o: 'oh', 'ó': 'ohh', u: 'u', 'ú': 'oo', 'ö': 'eu', 'ő': 'euu', 'ü': 'ew', 'ű': 'eww', y: 'i' };
  const CONS = { sz: 's', zs: 'zh', cs: 'ch', gy: 'dy', ny: 'ny', ty: 'ty', ly: 'y', dzs: 'j', dz: 'dz', s: 'sh', c: 'ts', j: 'y', w: 'v', x: 'ks', q: 'k', ch: 'h' };
  const PAIRS = ['dzs', 'sz', 'zs', 'cs', 'gy', 'ny', 'ty', 'ly', 'dz', 'ch'];
  const isV = c => c in VOW;

  // The letters of a word: gy, sz and the other pairs are one letter; ssz is a double sz.
  function tokens(w) {
    const out = [];
    for (let i = 0; i < w.length;) {
      const dbl = PAIRS.find(p => w[i] === w[i + 1] && w.startsWith(p, i + 1));
      if (dbl && !isV(w[i])) { out.push(dbl, dbl); i += dbl.length + 1; continue; }
      const p = PAIRS.find(x => w.startsWith(x, i));
      out.push(p || w[i]); i += (p || w[i]).length;
    }
    // t, d and n melt into a j that follows: barátja, mondják
    for (let i = 0; i < out.length - 1; i++) if (out[i + 1] === 'j' && { t: 1, d: 1, n: 1 }[out[i]]) { const m = { t: 'ty', d: 'gy', n: 'ny' }[out[i]]; out[i + 1] = m; if (i && isV(out[i - 1])) out[i] = m; else out.splice(i, 1); }
    // t or d and s sounds together: tetszik, tudsz
    for (let i = 0; i < out.length - 1; i++) if (out[i] === 'd' && out[i + 1] === 'sz') out[i] = 't';
    return out;
  }
  // Every vowel has its own syllable; one consonant before it goes with it, the rest with the syllable before.
  function split(w) {
    const t = tokens(w), at = t.map((x, i) => (isV(x) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return [t];
    const cut = at.slice(1).map((v, k) => (v - 1 > at[k] ? v - 1 : v));
    return [0, ...cut].map((c, i) => t.slice(c, cut[i]));
  }
  function spell(t) {
    let r = '';
    t.forEach((x, i) => {
      if (isV(x)) r += x === 'e' && i === t.length - 1 ? 'eh' : VOW[x];
      else if (x === 'j' && /y$/.test(r)) r += '';
      else if (x === 'ly' && /y$/.test(r)) r += '';
      else r += CONS[x] || x;
    });
    return r;
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      if (/^[A-Z]{2,}$/.test(p)) return p;
      const s = split(w).map(spell);
      return s.map((x, i) => (s.length > 1 && i === 0 ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/hu.py reads this list too.
  const NAMES = ['gábor', 'eszter', 'péter', 'kati', 'anna', 'annával', 'budapest', 'budapestet', 'budapesten', 'budapestre', 'szeged', 'szegedre', 'szegeden', 'szegedről', 'debrecen', 'debrecenben', 'debrecenbe', 'balaton', 'balatonra', 'balatonról', 'duna', 'lánchíd', 'lánchídhoz', 'magyarország', 'magyarországon', 'magyarországra', 'amerika', 'amerikából', 'london', 'londonban', 'kovács', 'isten', 'istenben', 'istennek', 'jézus', 'krisztus', 'jános', 'úr', 'ön', 'öné', 'németország', 'olaszország', 'lengyelország'];
  const LET = 'A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'hu',
    bcp47: 'hu-HU',
    name: 'Hungarian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Tamás and Noémi, until native
    // recordings replace them).
    speakers: { male: 'Gábor', female: 'Eszter' },
    testPhrase: 'Jó napot! Hogy van?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-hungarian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['sz']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Hungarian sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÁÉÍÓÖŐÚÜŰ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÁÉÍÓÖŐÚÜŰ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Hungarian does not change for a man or a woman, speaking or spoken to. The forms below are kept for
    // the learner's own name in the lessons ({Gábor|Eszter}).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
