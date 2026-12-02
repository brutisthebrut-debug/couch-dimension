# Couch Dimension: The December Movie Challenge

Daniel vs Keller. 31 Christmas movies, one a night, Dec 1 to Dec 31, 2026.
Watch it, prove it, earn the points. That is the whole game.

Live: https://brutisthebrut-debug.github.io/couch-dimension/

## What is on the page

Screens, not one long scroll. A fixed tab bar sits at the bottom of the
screen, within thumb reach, with five destinations: Tonight, Months,
Diary, Scoreboard, The Game. Buttons, tabs, chips, and check-in controls
are at least 44px tall, text stays readable at phone width, safe-area
insets keep content clear of notches and home indicators, and the page
never scrolls sideways at 390px wide.

- **Tonight.** Opens on tonight's film automatically: Dec 1 shows Dec 1,
  January dates show the January film, other dates show the year hub. Swipe
  left or right (touch, on-screen arrows, or keyboard arrows) to move night
  to night. The poster is big, the ratings are on the card, and under each
  player's name a checkmark shows whether they watched the main film or the
  alternate. Tap the alternate to flip the poster over with a 3D flip: the
  flip is the swap, and swapping still counts as the night.
- **Months.** A month switcher: December 2026 and January 2027 live, each a
  31-card grid with posters, ratings, checkmarks, and check-in. Below the
  grids, the year hub: one poster-forward card per month, every month a
  daily run like December (however many days are in the month, that is how
  many movies you watch that month). February through November land the
  month before, with streaming verified the month before.
- **Diary.** Every check-in, stars, notes, and photo/video reactions, with
  quick emoji reactions on each one.
- **Scoreboard.** Leaderboard (nights, points, average stars, streak; 10
  points per night) and the head to head night-by-night table.
- **The Game.** A short, whimsical explainer of the whole thing: one movie
  a night, all year, 365 movies, you and your couch partner, check in with
  proof, 10 points a night. Also the share, export, and import controls,
  the how-it-works notes, and an About section with the fine print (sync,
  ratings, streaming, posters, deleting). A link at the top of the screen
  jumps straight to it.
- **Comments.** A running thread under each movie on its night view. Short
  comments (280 characters max) sync live so both players see each other's
  as they post. A comment written offline is queued and sent on reconnect.
- **Reactions.** On each check-in, tap a quick emoji reaction: heart, laugh,
  wow, applause. One reaction per player per check-in; tapping a different
  one replaces it, tapping the same one removes it. Reactions sync live
  with the check-in.
- **Save and Share.** Every photo and video reaction has a Save button (a
  download link to the synced Storage file, or the local copy if it has not
  synced yet) and a Share button (your phone's share sheet, with the media
  file attached when the browser can share files, or the media link when it
  cannot). No direct Instagram or Facebook web post: the share sheet is the
  real route on phones.
- **Sound.** Small synthesized sounds: a pop on swipe, a chime on
  check-in, a sparkle on flip. No audio files, never autoplay, only on
  your tap. The speaker button in the header mutes them, and the setting
  sticks in this browser.
- **Remove a player.** Every player chip has a small remove button. Tap
  it and the page asks you to confirm, naming the player and saying
  plainly that this removes them from the game and deletes their
  check-ins, comments, and reactions. On confirm, their player document,
  all their check-in documents, and their comments are deleted from the
  cloud, so the removal syncs to the other device, and their local diary
  entries and saved media are purged here too. If they were the current
  player, the page switches to another player. You cannot remove the last
  player. Their Storage files are left in place, the same as when a
  check-in is deleted.
- **Tonight, up front.** Tonight is full-screen-first: the big poster,
  the film, the ratings, the checkmarks, and a sticky check-in button
  that stays put while you scroll. Under the poster, two big buttons,
  Add photo and Record video, open the check-in sheet with the media
  section at the top and highlighted, so the upload controls are
  impossible to miss.
- **Concessions.** On Tonight, a small concessions row lets each player
  pick their snack for the night: popcorn, candy, or a drink. The pick
  saves with the check-in as a `snack` field, syncs live, shows next to
  your checkmark, and rides along in the diary export. You can change it
  before you check in; once checked in it sticks, and Edit check-in can
  change it. Tapping the popcorn sets off a tiny popcorn burst, and
  tapping the drink three times earns a refill.
- **Sparkle.** When the other player checks in, a small toast says so
  ("Keller just checked in to Die Hard") and fades on its own. A flame
  shows your current streak on Tonight and on the Scoreboard, and seven
  nights in a row earns a confetti burst and a line: "A full week, nice."
  Streaks count only real check-ins, never just opening the app, and
  nothing on the page shames a broken streak. Tonight also shows a small
  progress ring: Day X of 365 for the year. Check-ins and flips give a
  light vibration on phones that support it. Comments and quick reactions
  appear instantly and only roll back with a short note if the save
  actually fails while you are online; offline ones stay queued and send
  later. If your device has reduced motion on, the confetti, sparkles,
  and flip animation are skipped and the swap just happens. The first
  time you open the site, the check-in button gets one short hint ("Tap
  here after you watch") with a Got it button, and it never shows again.
  The camera and microphone are only ever asked for when you tap Record,
  never at launch.
- **The look.** Memphis Group 80s shapes layered on the Pee-wee neon
  shell: dots, stripes, triangles, and zigzag dividers, in Speed Racer
  colors (Mach 5 red, bright yellow, electric blue, crisp white, with the
  hot pink kept as a supporting accent). The Hollywood marquee stays on
  Tonight.

## Ratings

Every film carries the five-score block from Nov 30, 2026: IMDb, Rotten
Tomatoes critics, Rotten Tomatoes audience, Letterboxd, and Metacritic.
Where Metacritic has no score (A Christmas Carol 1951, Eraserhead,
Stalker) the card says "No score". Nothing else is invented.

## Check-in

Stars, one line (140 characters max), a snack pick (popcorn, candy, or a
drink, from the concessions row on Tonight or in the check-in sheet), and
a photo or video reaction if you want the proof to stick. The media section inside the check-in sheet is
big and visual: a large Add photo button and a large Record video button
with camera icons, a clear label, and a preview area. Photo and video
reactions upload to Firebase Storage (`reactions/{playerId}/{set}/{day}/{tsMillis}.jpg` for photos,
`.webm` for videos) and their download URLs land on the check-in as
`photoUrl`/`videoUrl`, so both players see the same reactions on any
device. A copy also stays in this browser (IndexedDB) as the offline
fallback, and a failed upload is queued and retried when you are back
online. Reactions are not included in the diary export file, which
carries stars, notes, timestamps, swaps, and snack picks.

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
page loads the Firebase app, Firestore, and Storage compat libraries
(v10) from Google's CDN. One document per check-in in the `checkins`
collection, id `{playerId}__{set}__{day}` (set is `dec`, `jan`, or a month
id), fields playerId, set, day, title, year, stars, note, swapped, ts,
photoUrl, videoUrl, snack. A `players` collection holds one document per player
id with a name. A `comments` collection holds one document per comment,
fields playerId, set, day, text, ts; live listeners show both players'
comments as they post. Quick reactions live on the check-in document as
a `reactions` map from playerId to one emoji (heart, laugh, wow,
applause) and travel with the existing check-in listener. A roster push
only mirrors a removal once the push itself has finished, so a half-written
roster during startup can never wipe a player, and a player added while
offline is queued as an `add-player` op and retried on reconnect instead of
being dropped. Removing a player on one device deletes their `players`
document, their `checkins` documents, and their `comments` documents, so
the other device mirrors the removal; their Storage files are left in
place. Live listeners
update the leaderboard, head to head, and diary views as the other player
checks in. A new check-in from the other player also shows a small toast
on this device; your own check-ins never toast, and nothing toasts on the
first load. The page renders immediately
from the local cache, then the snapshot replaces it with the merged cloud
data. A check-in written while offline is queued in localStorage
(`cd_pending_sync`) and retried on load and on the browser online event.
Photo and video reactions upload to Firebase Storage (bucket
`couch-dimension.firebasestorage.app`, production mode, us-central1, open
read/write rules: the data is just movie reactions for a two-player
game). If a reaction is recorded while offline, the upload is queued in
`cd_pending_sync` (op `media`) alongside the diary write and retried the
same way; the check-in still saves locally first. When an upload later
succeeds, its URL is written back onto the check-in document, so the
other player sees the reaction as soon as it lands. If a cloud image or
video fails to load, the page falls back to the copy in this browser's
IndexedDB. Deleting a check-in removes the Firestore document and the
local media; the Storage files themselves are not deleted.

## About the game

The fine print used to sit in the page footer. It now lives in an About
section on The Game screen, linked from the top of that screen; the footer
keeps only a one-line credit. The notes below are the same ones on the page.

- Diary entries, stars, and notes sync live through the cloud (Firebase
  Firestore). No account needed. Photo and video reactions sync live
  through the cloud too (Firebase Storage, same project). Export your
  diary now and then as a backup.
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
- `cd_pending_sync` (check-ins and media uploads written while offline,
  waiting to sync; diary items are op `set`/`delete`, media items are op
  `media` with the kinds still to upload, comments are op `comment`,
  player adds are op `add-player`, player removals are op
  `remove-player`)
- `cd_muted` (sound effects on or off)
- `cd_hint_seen` (the first-run check-in hint has been shown and dismissed)
- Media (photos, videos) lives in IndexedDB, database `couch-dimension`,
  store `media`, under the key `playerId:set-day:kind` (for example
  `daniel:dec-5:photo`); an older build used `playerId:day:kind` for
  December, and reads still try that key as a fallback.

## Files

- `index.html` is the whole site: one file, no build step.
- The build scripts live outside this folder, in `~/workspace/christmas-movies/`:
  `slim-template.html` (the page template), `assemble-slim.py` (injects the
  film data verbatim from the previous version plus the poster map),
  `fetch-posters.py` (re-fetches and verifies every poster from Wikipedia),
  `posters.json` (the verified poster map), `validate-slim.js` (DOM-stubbed
  smoke test), `build-redesign.py` (rebuilds the shell and navigation around
  the working core: screens, Tonight swipe and flip, ratings, Save/Share,
  comments, reactions, sounds), `validate-redesign.js` (DOM-stubbed smoke
  test for the redesign), `build-polish.py` (remove player, mobile-first
  bottom tab bar, unmissable photo/video buttons, hotter neon, confetti),
  `build-polish-fix.py` (prevents cloud check-ins from coming back after a
  player is removed), `build-polish-fix2.py` (gates roster removals on the
  push finishing and queues offline player adds), `build-sparkle.py`
  (live check-in toasts, streaks, progress ring, haptics, optimistic
  comments and reactions, reduced motion, first-run hint),
  `validate-polish.js` (DOM-stubbed smoke test for the polish pass and the
  roster sync fixes), `validate-sparkle.js` (DOM-stubbed smoke test for the
  sparkle layer), `build-memphis.py` (footer to About, Memphis and Speed
  Racer styling, concessions picker and Easter eggs),
  `validate-memphis.js` (DOM-stubbed smoke test for the Memphis revision).

## Version 2 (December 2026, four phases, Daniel approved all of it)

Data safety, every phase: the file holds code only. All progress lives in
the cloud (Firestore check-ins, players, comments; Storage photos and
videos). A phase never touches the Firebase project, collections, bucket,
config, rules, storage keys, export v2, import, or the offline queue, and
never deletes a check-in, player, comment, photo, or video. A fresh
backup of index.html and README.md is taken before Phase 1
(`index-pre-v2-backup.html`, `README-pre-v2-backup.md` in
`~/workspace/christmas-movies/`), and every phase starts from the previous
phase's verified file. Films and ratings are verified byte-identical to
that backup after every phase.

### Phase 1: mobile-first pass and left hamburger drawer (live)

- The bottom tab bar is gone. One pink Memphis hamburger button, top
  left, opens a drawer from the left with the five screens (Tonight,
  Months, Diary, Scoreboard, The Game), About, and the Players section
  (switch player, add a player, remove a player with the same confirm,
  sound on/off). The drawer closes when you pick a screen, tap outside
  it, swipe it shut, or press Escape.
- Dots tell you where to go: Tonight shows a dot while tonight has no
  check-in from the current player; Diary shows a dot when the other
  player checks in; Scoreboard shows a badge with the point margin when
  the lead changes hands. A dot clears when you open its screen.
- Mobile fixes: the header is slimmer on phones (the burger needs the
  room), the page no longer reserves space for the tab bar, the sticky
  check-in button and the toast sit just above the safe area, the
  leaderboard table stacks into labeled cards under 600px, the check-in
  sheet fits small screens, and the note field scrolls into view above
  the keyboard. The drawer has no slide animation under reduced motion.
- Build: `build-v2p1.py`. Harness: `validate-v2.js` (grows one section
  per phase; the shared guards at the end run every phase).
  `validate-polish.js` section 7 now checks the drawer instead of the
  tab bar, because the tab bar is gone by design.

Built by Finch for Daniel Marlin and Keller Davis, December 2026.
