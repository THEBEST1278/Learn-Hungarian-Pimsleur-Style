// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Hungarian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "hétfő": { en: "Monday", parts: [["hét", null, "a week"], ["fő", null, "a head"]], note: "The head of the week." },
  "kedd": { en: "Tuesday", parts: [["kettő", null, "two"]], note: "The second day." },
  "szerda": { en: "Wednesday", parts: [["sreda", null, "the middle (Slavic)"]], note: "The middle of the week. Hungarian took the word from its Slavic neighbours." },
  "csütörtök": { en: "Thursday", parts: [["četvrtok", null, "the fourth (Slavic)"]], note: "The fourth day." },
  "péntek": { en: "Friday", parts: [["petak", null, "the fifth (Slavic)"]], note: "The fifth day." },
  "szombat": { en: "Saturday", parts: [["sabbat", null, "the day of rest (Hebrew)"]], note: "The Sabbath." },
  "vasárnap": { en: "Sunday", parts: [["vásár", null, "a market, a fair"], ["nap", null, "a day"]], note: "Market day." },
  "holnapután": { en: "the day after tomorrow", parts: [["holnap", null, "tomorrow"], ["után", null, "after"]] },
  "viszlát": { en: "see you", parts: [["viszont", null, "back, again"], ["lát", null, "see"]], note: "Worn down from viszontlátásra: until we see each other again." },
  "magyarországon": { en: "in Hungary", parts: [["magyar", null, "Hungarian"], ["ország", null, "a country"], ["on", null, "in, on"]], note: "The word Hungary comes from another people, the Onogurs. Hungarians never use it." },
  "telefonszáma": { en: "your phone number", parts: [["telefon", null, "a phone"], ["szám", null, "a number"], ["a", null, "your (polite), his, her"]] },
  "vasútállomás": { en: "a railway station", parts: [["vas", null, "iron"], ["út", null, "a road"], ["állomás", null, "a stop, a station"]], note: "An iron road's stopping place." },
  "buszmegálló": { en: "a bus stop", parts: [["busz", null, "a bus"], ["megáll", null, "stops"], ["ó", null, "the one that does it"]] },
  "útlevelem": { en: "my passport", parts: [["út", null, "a road"], ["levél", null, "a letter"], ["em", null, "my"]], note: "A letter for the road." },
  "kijárat": { en: "an exit", parts: [["ki", null, "out"], ["járat", null, "a way to go"]] },
  "bejárat": { en: "an entrance", parts: [["be", null, "in"], ["járat", null, "a way to go"]] },
  "törölközőt": { en: "a towel", parts: [["törölközik", null, "dries oneself"], ["ő", null, "the thing for it"]] },
  "reggeli": { en: "breakfast", parts: [["reggel", null, "morning"], ["i", null, "of the"]] },
  "nagymamám": { en: "my grandmother", parts: [["nagy", null, "big"], ["mama", null, "mum"], ["m", null, "my"]] },
  "nagynéni": { en: "an aunt", parts: [["nagy", null, "big"], ["néni", null, "an older lady"]], note: "Children call any older lady néni, and any older man bácsi." },
  "feleségem": { en: "my wife", parts: [["fele", null, "half"], ["ség", null, "being so"], ["em", null, "my"]], note: "My half-ness." },
  "tizenegy": { en: "eleven", parts: [["tíz", null, "ten"], ["en", null, "on"], ["egy", null, "one"]], note: "One on ten." },
  "tizenkettő": { en: "twelve", parts: [["tíz", null, "ten"], ["en", null, "on"], ["kettő", null, "two"]], note: "Two on ten." },
  "háromnegyed": { en: "three quarters", parts: [["három", null, "three"], ["negyed", null, "a quarter"]] },
  "délután": { en: "the afternoon", parts: [["dél", null, "noon"], ["után", null, "after"]] },
  "esernyőt": { en: "an umbrella", parts: [["eső", null, "rain"], ["ernyő", null, "a screen, a shade"]] },
  "gyógyszertár": { en: "a pharmacy", parts: [["gyógyszer", null, "medicine"], ["tár", null, "a store"]], note: "Medicine is itself two words: gyógy, healing, and szer, a means." },
  "gulyásleves": { en: "goulash soup", parts: [["gulya", null, "a herd of cattle"], ["s", null, "the man of it"], ["leves", null, "soup"]], note: "The herdsmen's soup." },
  "pirospaprika": { en: "red paprika", parts: [["piros", null, "red"], ["paprika", null, "pepper"]], note: "English has the word paprika from Hungarian." },
  "paradicsom": { en: "a tomato", parts: [["paradicsom", null, "paradise"]], note: "From paradicsomalma, the apple of paradise." },
  "étvágyat": { en: "appetite", parts: [["ét", null, "food (old word)"], ["vágy", null, "longing"]] },
  "egészségedre": { en: "cheers", parts: [["egész", null, "whole"], ["ség", null, "being so"], ["ed", null, "your"], ["re", null, "to"]], note: "To your wholeness: your health." },
  "készpénz": { en: "cash", parts: [["kész", null, "ready"], ["pénz", null, "money"]], note: "Ready money, as English used to say." },
  "bankautomata": { en: "a cash machine", parts: [["bank", null, "a bank"], ["automata", null, "an automatic machine"]] },
  "rendőrség": { en: "the police", parts: [["rend", null, "order"], ["őr", null, "a guard"], ["ség", null, "the whole body of them"]], note: "The guards of order." },
  "pénztárcámat": { en: "my wallet", parts: [["pénz", null, "money"], ["tárca", null, "a case"], ["m", null, "my"], ["at", null, "(the thing lost)"]] },
  "számítógépem": { en: "my computer", parts: [["számít", null, "counts"], ["ó", null, "that does it"], ["gép", null, "a machine"], ["em", null, "my"]], note: "A counting machine." },
  "szabadnapom": { en: "my day off", parts: [["szabad", null, "free"], ["nap", null, "a day"], ["om", null, "my"]] },
  "névnapot": { en: "name day", parts: [["név", null, "a name"], ["nap", null, "a day"]] },
  "főnököm": { en: "my boss", parts: [["fő", null, "a head, chief"], ["nök", null, "the person of it"], ["öm", null, "my"]], note: "The same nök is in elnök, a president, and mérnök, an engineer." },
  "megbeszélésem": { en: "my meeting", parts: [["meg", null, "(done fully)"], ["beszél", null, "talks"], ["és", null, "the doing of it"], ["em", null, "my"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "nap", en: "a day; the sun", words: [["napok", null, "days"], ["holnap", null, "tomorrow"], ["tegnap", null, "yesterday"], ["vasárnap", null, "Sunday"], ["névnap", null, "a name day"], ["napszemüveg", null, "sunglasses"]] },
  { root: "ország", en: "a country", words: [["Magyarország", null, "Hungary"], ["Németország", null, "Germany"], ["Olaszország", null, "Italy"], ["Lengyelország", null, "Poland"]] },
  { root: "-ság, -ség", en: "being so", words: [["egészség", null, "health"], ["szabadság", null, "freedom, a holiday"], ["barátság", null, "friendship"], ["szépség", null, "beauty"]] },
  { root: "-ó, -ő", en: "the one that does it", words: [["olvasó", null, "a reader"], ["író", null, "a writer"], ["tanuló", null, "a pupil"], ["szerelő", null, "a mechanic"]] },
  { root: "ház", en: "a house", words: [["ház", null, "a house"], ["kórház", null, "a hospital: an illness house"], ["színház", null, "a theatre: a scene house"], ["áruház", null, "a department store: a goods house"]] },
  { root: "út", en: "a road, a way", words: [["út", null, "a road"], ["vasút", null, "a railway: an iron road"], ["útlevél", null, "a passport"], ["utca", null, "a street"]] },
  { root: "pénz", en: "money", words: [["pénz", null, "money"], ["készpénz", null, "cash"], ["pénztár", null, "a till"], ["pénztárca", null, "a wallet"]] },
  { root: "bolt", en: "a shop", words: [["bolt", null, "a shop"], ["könyvesbolt", null, "a bookshop"], ["élelmiszerbolt", null, "a food shop"]] },
  { root: "beszél", en: "to talk", words: [["beszélek", null, "I speak"], ["beszélgetni", null, "to chat"], ["megbeszélés", null, "a meeting"], ["beszéd", null, "a speech"]] },
  { root: "egy, két", en: "one, two", words: [["egy", null, "one"], ["egyszer", null, "once"], ["egyedül", null, "alone"], ["kétszer", null, "twice"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
