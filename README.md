# Couch Dimension: The December Movie Challenge

Daniel vs Keller. 31 Christmas movies, one a night, Dec 1 to Dec 31, 2026.
Watch it, prove it, earn the points. That is the whole game.

Live: https://brutisthebrut-debug.github.io/couch-dimension/

## What is on the page

- **Tonight hero.** A big poster, the title, the year, where to stream it, the
  alternate pick, a swap button, and the check-in button. Nothing else.
- **The 31 nights.** One card per night: poster, title, year, streaming,
  check-in. Swap in the alternate any night you want. It still counts.
- **January nights: Bleak and Weird.** The same 31-night run for January
  2027, same poster, swap, and check-in flow. Streaming is not listed for
  January nights on this page.
- **The year ahead.** A poster-forward hub for the full year. Every month is
  a daily run like December: however many days are in the month, that is how
  many movies you watch that month. One a night, all year, 365 movies.
  December and January are live now. Each month after that lands the month
  before, with its streaming verified the month before.
- **Leaderboard.** Nights completed, points, average stars, streak.
  10 points per night checked in. That is the whole scoring system.
- **Head to head.** Nights and points per player, plus the night-by-night
  table with stars and notes.
- **Diary, export and import.** Diary entries, stars, and notes sync live
  through the cloud (Firebase Firestore, project couch-dimension), so both
  players see each other's check-ins on any device, as they happen. No
  account needed. Export still works as a backup and now exports every
  player's diary this device knows about. Importing never overwrites your
  own diary; a newer check-in for a night wins. Photos and videos are not
  synced and are not in the export file; they stay on the device where they
  were recorded.

## Check-in

Stars, one line (140 characters max), and a photo or video reaction if you
want the proof to stick. Photo and video reactions are stored in this
browser only (IndexedDB). They are not included in the diary export file,
which carries stars, notes, timestamps, and swaps.

## What was cut

The full-featured version had a Prediction Duel, a For You shelf, a Couch
Passport, Season Finale Awards, Does It Hold Up, The Wheel, Mystery Movie
Night, Wacky Challenges, extra credit, trailer reactions, Alternate Upset,
Reaction of the Month, a guest curator month, and a Season Two vote. All of
it is parked. The page got too unwieldy, and the point is the watching.
That version is safe in git history (commit `2f37e1c`) if anything ever needs
to come back.

## Live sync

Diary data syncs through Firebase Firestore (project `couch-dimension`,
database `(default)`, us-central1, production mode, open read/write rules:
the data is just movie ratings and reactions for a two-player game). The
page loads the Firebase app and Firestore compat libraries (v10) from
Google's CDN. One document per check-in in the `checkins` collection, id
`{playerId}__{set}__{day}` (set is `dec`, `jan`, or a month id), fields
playerId, set, day, title, year, stars, note, swapped, ts. A `players`
collection holds one document per player id with a name. Live listeners
update the leaderboard, head to head, and diary views as the other player
checks in. The page renders immediately from the local cache, then the
snapshot replaces it with the merged cloud data. A check-in written while
offline is queued in localStorage (`cd_pending_sync`) and retried on load
and on the browser online event. Photos and videos are NOT synced: no
Firebase Storage bucket exists yet, so they stay in IndexedDB on the
device where they were recorded.

## Honest fine print

- Diary entries, stars, and notes sync live through the cloud (Firebase
  Firestore). No account needed. Photos and videos still stay in this
  browser only, until cloud storage is set up. Export your diary now and
  then as a backup.
- December streaming was verified live on JustWatch US on Nov 30, 2026.
  Elf has conflicting listings, so check it in the app on Dec 5. A Christmas
  Carol (1951) is listed as "Scrooge" on JustWatch. Tokyo Godfathers has no
  US subscription home: free on Hoopla with a library card, or $3.99 to rent.
  January streaming is not listed on this page.
- Posters come from Wikipedia (film infobox art). Thumbnails are served by
  Wikimedia (upload.wikimedia.org, with some scaled thumbs from
  thumb.wikimedia.org). This ends the site's old zero-external-URL property.
  Every poster URL on the page was verified with a HEAD request.
- Video recording needs a camera and microphone permission, and works best on
  a phone or a laptop with a camera. If recording is not available on your
  device, a photo reaction still counts as proof.

## Storage keys (localStorage, this browser only)

- `cd_players`, `cd_current` (profiles)
- `cd_diary` (December check-ins), `cd_diary_jan` (January check-ins).
  Both now also hold entries synced down from the cloud.
- `cd_swaps`, `cd_swaps_jan` (swaps made before any check-in on that night)
- `cd_imported` (imported player snapshots)
- `cd_pending_sync` (check-ins written while offline, waiting to sync)
- Media (photos, videos) lives in IndexedDB, database `couch-dimension`,
  store `media`.

## Files

- `index.html` is the whole site: one file, no build step.
- The build scripts live outside this folder, in `~/workspace/christmas-movies/`:
  `slim-template.html` (the page template), `assemble-slim.py` (injects the
  film data verbatim from the previous version plus the poster map),
  `fetch-posters.py` (re-fetches and verifies every poster from Wikipedia),
  `posters.json` (the verified poster map), `validate-slim.js` (DOM-stubbed
  smoke test).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.
