# Checking the Hungarian: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Hungarian: *Ön* with strangers, *te* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Köszönöm* → *KEU-seu-neum*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `nice-to-meet` | *Örülök, hogy megismerhetem*: still what people say? |
| `your-name` | *Hogy hívják?* to a stranger: polite enough? |
| `where-from` | *Honnan jött?* for where are you from |
| `keep-change` | *A többi az Öné*: natural to a waiter? |
| `i-can`, `i-cant` | *Meg tudom csinálni*, *Nem tudom megcsinálni* |
| `not-spicy` | *Nem csípősen, kérem* |
| `heating`, `not-working` | *Nem működik*: right for both? |
| `half-past`, `quarter-past`, `quarter-to` | *Fél négy*, *negyed három*, *háromnegyed négy* |
| `late` | *Elkéstem* for being late |
| `at-home` | *Érezd magad otthon!* |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *Ha Isten is úgy akarja*, *Isten áldja!*, *Hála Istennek!* Is it what believers say today? |
| `will-learn` | *Meg fogok tanulni magyarul* |
| `story-over` | *Itt a vége, fuss el véle!*: the usual end of a fairy tale? |
| `nemzeti`, `himnusz` (songs) | Petőfi's and Kölcsey's lines, as schools print them? |
| `zsoltar` | Psalm 23 in the Károli Bible was written from memory: please check it against a printed Bible. |
| `boci` (song) | The words as children sing them? There are several versions. |
