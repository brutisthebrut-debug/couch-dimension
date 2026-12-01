# Couch Dimension: The December Movie Challenge

Daniel Marlin vs Keller Davis. 31 Christmas movies, one a night, Dec 1 to Dec 31, 2026.

A single static site, no backend, no accounts, no spending. Open it, pick your profile, and check in each night after you watch.

## What it does

- 31-night calendar with the films, genres, and where each one streams in the US (verified Nov 30, 2026 on JustWatch, and catalogs rotate, so confirm in the app on the night).
- One alternate pick per night, with a swap rule: swap in the alternate and the night still counts.
- Proof you watched it: a timestamped check-in with stars, a one-line note, a photo reaction (camera or gallery), and a video reaction recorded in the browser. Media stays in your own browser (IndexedDB). Nothing uploads anywhere.
- Leaderboard: nights completed, points, average stars, current streak, best one-line review.
- Extra credit: watch the alternate too (+5), watch with a friend (+5), quote the movie from memory (+5), nominate your one-liner for best line (+3). A checked-in night is worth 10.
- Head-to-head compare view for any two players.
- Wacky challenges: the Grinch Steal, Mystery Night, Trope Bingo, Costume Proof, vetoes, Hot Take, Streak Freeze, and Best One-Liner, all in one section. Challenge points count toward the leaderboard total and live on this device only.
- A "For you" shelf: it looks at the genres you rated highest and suggests unwatched alternate picks. Real scoring, nothing faked. It wakes up after you rate two nights.
- 2027 Monthly Challenge: December 2026 is the 31-night Christmas challenge and January 2027 is the 31-night Bleak and Weird challenge; February through November 2027 are one main pick and one alternate per month, pre-calculated for the year, with themes for each month (February romance, October horror marathon). Each month has three mechanics: Trailer Reaction (record your reaction to the trailer before watching, compare after), Alternate Upset (if more people watch the alternate than the main pick, the alternate wins the month), and Reaction of the Month (nominate the best photo or video reaction; the winner gets a crown on the leaderboard). Monthly picks come from Daniel's watchlist via his taste graph, with streaming verified the month before. Monthly check-ins use the same proof as night check-ins: stars, one line, photo or video reaction.
- Export and import: each player exports their diary as a JSON file, sends it to the other player, and the other player imports it. Importing merges by night, a newer check-in wins, nothing is ever deleted. Photos and videos are not in the export file; they stay on the device where they were recorded.

## Honest limits

- No server sync. Two devices only see each other through the export and import flow above.
- Streaming listings rotate. Elf has conflicting listings, check it in the app on Dec 5.
- Video recording needs camera and microphone permission and works best on a phone or a laptop with a camera.
- Wacky challenge points are stored on this device only and are not included in the diary export. The other player sees your check-in points from an import, not your wacky points.
- Monthly challenge state (monthly check-ins, trailer reactions, crown nominations) is also stored on this device only and is not included in the diary export. Monthly picks have no streaming listed yet; each month's streaming is verified the month before it starts.

## Run it

This repo is published with GitHub Pages from the `main` branch, root folder. The live site is https://brutisthebrut-debug.github.io/couch-dimension/

Built by Finch for Daniel Marlin and Keller Davis, December 2026.
