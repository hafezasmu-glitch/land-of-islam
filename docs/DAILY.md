# The daily ayah and hadith

`assets/data/daily.js` holds 75 themes from everyday life (anger, parents, neighbours, trade, debt and so on). Each has one ayah, one hadith and one action to keep for life, shown under “আজকে থেকে করণীয়” (from today on). Do not word an action for a single day. The homepage shows one theme a day and starts again after the last. The day changes at midnight where the visitor is.

One row is: `[id, theme [bn, en, ar], [surah, from, to], [book, hadith number, number in the site's library], hadith Arabic, Bangla, English, action [bn, en, ar]]`

- The ayah text is not in the file. It comes from the same source as the Quran page.
- Hadith are only from Sahih al-Bukhari and Sahih Muslim, copied by program from [hadith-api](https://github.com/fawazahmed0/hadith-api), which the site's library also uses. Do not retype them.
- The hadith are shown without the chain of narrators, chapter headings and publishers' notes. Nothing inside the shown part was changed. The reference opens the full hadith on the site.
- Do not pick a verse of prostration, or a verse or hadith that needs its context to be understood rightly.

## What was checked (2 January 2027)
- By program: each Arabic, Bangla and English hadith text is an unchanged part of the cited hadith (in English, a space was added after the narrator's colon where it was missing).
- By Claude, by reading: the ayah, the hadith and its translations are about the theme.

## What still needs a person
- Claude chose the themes and pairs, and wrote the theme names and the actions. No scholar has reviewed them.
