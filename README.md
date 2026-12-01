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
- Guest curator month: August 2027 belongs to a guest curator, a friend who picks the main film and the alternate. The pick goes through the normal monthly check-in with proof. No points for curating, just the credit. If nobody claims the month, the house pick stands: Stand by Me, with The Sandlot as the alternate. The curator pick lives on this device only and is not in the diary export.
- Season Two vote: at the end of December, players vote on next season's theme from six options (Horror marathon, Heist season, Musicals, Sci-fi odyssey, Comfort food, Road trip summer). One vote each, live tally, the leading theme called out. No points, only the decision. Votes live on this device only and are not in the diary export.
- Export and import: each player exports their diary as a JSON file, sends it to the other player, and the other player imports it. Importing merges by night, a newer check-in wins, nothing is ever deleted. Photos and videos are not in the export file; they stay on the device where they were recorded.

## Six new mechanics (added Dec 1, 2026)

All six are progressive disclosure: each one surfaces only where and when it matters, never all on one screen. None of them changes the 31 December films, the alternates, the monthly picks, or the existing flows.

- **Prediction Duel:** every pick card (December nights, January nights, monthly picks) shows a predicted star rating before you watch. For Daniel, the prediction comes from his cinema-brain taste graph, computed from his Letterboxd ratings with the repo's own canonical scoring: his taste graph assigns an affinity per trait from the films he rated, each film's hand-assigned traits are scored, and the score maps to stars with `predicted = 2.75 + 2.25 * taste_score`, rounded to half stars. The engine abstains when the evidence is thin (fewer than 2 active traits, trait coverage under 0.50, or confidence under 0.15), so films with no prediction simply show a guess box. Those are labeled "Brain predicts". For Keller, who has no Letterboxd graph yet, the player enters their own predicted rating, labeled "your guess". A prediction only counts if it was filed before the film was rated. After the player rates the film, the card shows how close the prediction was, and the duel point goes to the player whose prediction was closer. Duel points are tallied in the Head to head section and are separate from leaderboard points. (16 Brain predictions shipped, computed Dec 1, 2026 from the Aug 1, 2026 Letterboxd export.)
- **Mystery Movie Night:** one hidden pick per month, January through November (December is covered by the weekly Mystery Night in the wacky challenges). The card shows only three clues, a prop, one real line of dialogue, and the year, plus a guess box. The title reveals after a guess or a tap on "Just reveal it". One guess per player per month; a correct first guess earns +5 challenge points. Wrong guess or reveal-without-guessing: no points.
- **The Wheel:** a spinning wheel widget for nights nobody can decide. It picks at random between the main pick, the alternate, and a wild card drawn from Daniel's real Letterboxd watchlist (12 titles, labeled as from his watchlist). Pure chance, no points. Canvas only, works offline, no external dependencies.
- **Season Finale Awards:** at the end of each month (December and January included), an awards view computed from data the site already tracks: Best Reaction (highest-rated check-in with a photo or video reaction), Worst Take (lowest-rated consensus classic under 3 stars), Most Wrong Prediction (biggest gap between prediction and actual rating), Grinch Award (lowest-rated film of the month). No new data collection.
- **Couch Passport:** a stamp grid that fills as movies are watched. Stamps by genre, country, and decade, derived from the films already on the site (December 31, January 31, monthly picks) using real genre, country, and decade facts for each film. A swapped night stamps the film actually watched; watching the alternate too stamps both.
- **Does It Hold Up:** one rewatch slot per month. The site suggests a film Daniel rated years ago on Letterboxd, shows his real old rating and the date he rated it, and the player rates it again. Verdict is "Held up" (same), "Even better" (higher), or "Didn't hold up" (lower). Just for fun, no points.

## Honest limits

- No server sync. Two devices only see each other through the export and import flow above.
- Streaming listings rotate. Elf has conflicting listings, check it in the app on Dec 5.
- Video recording needs camera and microphone permission and works best on a phone or a laptop with a camera.
- Wacky challenge points are stored on this device only and are not included in the diary export. The other player sees your check-in points from an import, not your wacky points.
- Monthly challenge state (monthly check-ins, trailer reactions, crown nominations) is also stored on this device only and is not included in the diary export. Monthly picks have no streaming listed yet; each month's streaming is verified the month before it starts.
- The August guest curator pick and the Season Two vote are stored on this device only and are not included in the diary export.
- Duel guesses, the Wheel, Season Finale Awards, and the Couch Passport all live on this device only, like the wacky challenges. Duel points are separate from leaderboard points, and a duel only settles when both players have predicted and rated the same film on this device. January check-ins with proof live in the separate January calendar; this site's January section only records the duel rating.

## Run it

This repo is published with GitHub Pages from the `main` branch, root folder. The live site is https://brutisthebrut-debug.github.io/couch-dimension/

Built by Finch for Daniel Marlin and Keller Davis, December 2026.
