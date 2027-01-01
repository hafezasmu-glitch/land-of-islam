# The duas

`assets/data/duas.js` holds all duas. One row is:

`[id, categories, title bn, title en, Arabic, pronunciation bn, pronunciation Latin, meaning bn, meaning en, sources, other source, times, note bn, note en]`

- Never change or reuse an `id`: saved duas point to it.
- Categories are the slugs in `DUA_SHORTCUTS` (`assets/js/site.js`).
- Sources: `["quran", surah, from, to]`, `["bukhari", n]`, `["muslim", n, number in the site's library]`, or `["abudawud"|"tirmidhi"|"nasai"|"ibnmajah", n, "s"|"h"]` (sahih or hasan, the grade of al-Albani).
- `other source` is `[bn, en]` for a narration outside the six books, otherwise 0.
- `times` is only filled when the narration names a number.

## Where they come from
- Selection, Arabic and first translations: [islamicapi/masnun-dua](https://github.com/islamicapi/masnun-dua), plus a few added by hand.
- Hadith text, numbers and grades: [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api), the same library the site shows.
- Quran duas show the Uthmani text of the verse itself.

## What was checked (1 January 2027)
- By program: the Arabic letters and vowels of each dua against the cited hadith or verse. Differences were corrected to the source, apart from spelling variants.
- Left out: narrations from the Sunan that al-Albani graded weak.
- Marked by name: duas whose source is outside the six books. Their text could not be compared with the library.

## What still needs a person
- The meanings in Bangla and English were edited by Claude, and the pronunciations were made by a program from the vowelled Arabic. No scholar has reviewed them.
- Titles and notes were written by Claude.
