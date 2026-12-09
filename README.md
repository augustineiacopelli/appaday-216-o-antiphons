# O Antiphons Companion (AppADay 216)

A prayer companion for the seven O Antiphons, December 17 to 23. Each evening one card opens: the Latin antiphon, an English rendering, a verse of the hymn O Come, O Come, Emmanuel, the Scripture behind the title, a short reflection and a family prayer. After the seventh evening, a small reveal shows the hidden message the titles spell: ERO CRAS.

**Live:** https://augustineiacopelli.github.io/appaday-216-o-antiphons/

Part of [AppADay](https://augustineiacopelli.github.io/appaday/), one finished app every day.

## What the O Antiphons are

The O Antiphons are seven short texts, each beginning with "O" and a title of Christ taken from the prophets: Wisdom, Adonai, Root of Jesse, Key of David, Dayspring, King of the Nations, Emmanuel. In the Liturgy of the Hours they are the antiphon to the Magnificat at Vespers on December 17 to 23. At Mass on those weekdays they are also the Gospel Acclamation. Each ends with the same cry, "Come."

## ERO CRAS

Medieval commentators noticed that if you take the first letter of each title and read from the last antiphon back to the first, the letters spell ERO CRAS, Latin for "Tomorrow I will be there." The next night is Christmas Eve. Whether the pattern was planned is unknown, so the app presents it as a beloved tradition, not as fact. The reveal unlocks after the seventh evening (or once all seven are marked prayed).

## How it works

The app uses your device's local calendar. Before December 17 it shows a countdown and a locked overview. During the season each card unlocks on its evening and the app opens on today's card. After December 23 (through January 6) every card is open and the ERO CRAS panel shows your prayed count and streak. At other times of year all seven cards are open for reading. "Preview all days" in Settings unlocks everything for looking ahead; marking a day as prayed only works on or after its real date.

Read-aloud mode steps through one section at a time in large type for a family around a candle, with left and right arrow keys, an optional reader name, and a final "Amen, mark as prayed" button. Family mode opens each day in read-aloud automatically. Settings also has text size, Latin on or off, a soft sound on the reveal, backup and restore, and reset.

## Sources and copyright

The Latin antiphons are public domain. The English renderings of the antiphons, the reflections and the family prayers are original to this app. The hymn verses are by John Mason Neale (1861) and Henry Sloane Coffin (1916, for the Wisdom and King of the Nations verses), both US public domain, set to the Latin of the 1710 Cologne Psalteriolum Cantionum Catholicarum where it has a verse. No ICEL, USCCB, NABRE or Liturgy of the Hours English text is used. Scripture is linked, never reproduced: each chip opens the Douay-Rheims text on BibleGateway, using Douay-Rheims numbering where it differs from modern Bibles (for example Malachi 3:20 opens Malachi 4:2).

## Privacy

Everything stays in your browser (localStorage, key appaday-216-oantiphons). Nothing is sent anywhere, there is no sign-in, and no AI is used. Settings has a downloadable backup (appaday-216-oantiphons.json) and a restore from that file.

## Tests

The date logic (phases, unlocking, countdown, streaks, ERO CRAS letters) and the data are tested in Node with no dependencies:

```
node test.js
```

The test reads the region of index.html between the CAL-START and CAL-END markers, runs it in a sandbox, checks the data, the Scripture links, the length of each reflection and prayer, and that the whole file is ASCII.

## Files

index.html (the whole app), test.js, README.md.
