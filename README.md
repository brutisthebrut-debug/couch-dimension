# Couch Dimension: The December Movie Challenge

Daniel vs Keller. 31 Christmas movies, one a night, Dec 1 to Dec 31, 2026.
Watch it, prove it, earn the points. That is the whole game.

Live: https://brutisthebrut-debug.github.io/couch-dimension/

## What is on the page

Screens, not one long scroll. A pink Memphis hamburger button, top left,
opens a drawer with the five destinations: Tonight, Months, Diary,
Scoreboard, The Game, plus About and the Players section. Buttons, chips,
and check-in controls are at least 44px tall, text stays readable at
phone width, safe-area insets keep content clear of notches and home
indicators, and the page never scrolls sideways at 390px wide.

- **Tonight.** Opens on tonight's film automatically: Dec 1 shows Dec 1,
  January dates show the January film, other dates show the year hub. Swipe
  left or right (touch, on-screen arrows, or keyboard arrows) to move night
  to night. The poster is big, the ratings are on the card, and under each
  player's name a checkmark shows whether they watched the main film or the
  alternate. Tap the alternate to flip the poster over with a 3D flip: the
  flip is the swap, and swapping still counts as the night.
- **Months.** The year hub sits on top: one poster-forward card per
  month, all twelve months of 2027, each with its theme. December
  (Christmas) and January (Bleak and Weird) are live; the other months
  carry weird themes (Cursed Objects, Liars Cheats and Humbugs, Dream
  Logic, Pride Month, Shark Week But Make It Cinema,
  The Last Summer Ever, Detention Forever, Found Family But Make It
  Weird) as labels only, with no film lists invented, and each lands
  the month before with streaming verified the month before. Below the
  hub, a month strip with all twelve months plus prev/next buttons
  switches months in one tap; tapping a future month opens its landing view instead of switching. A See the whole year switch under the hub opens the Year view: all 365 nights as one mosaic grid, colored by each month's theme, watched nights glowing, tonight ringed, dim squares still ahead. Tap any live night to jump straight to its film page; future months show dim squares and say when their list lands. Zoom in from the mosaic to a month, then to a night, with a pin marking where you are tonight. A catch-up shelf lists nights that slipped by, with no judgment, one tap to check in late. Couch sounds play a little ambience per month, fireplace crackle for December, bleak rain for January, crickets for July. Every month has its own landing view: tap any hub card and you land on that month's theme, vibe, and anchor film, with a jump to the nights for live months and an honest lands date for the rest. The palette went brighter and candy, Nickelodeon bright, and the Memphis shapes sit behind solid backings so the text stays readable. Open Graph tags, a manifest, and a theme color are in the page head. Each live month is a 31-card grid with
  posters, ratings, checkmarks, and check-in, with a row of day
  buttons above it that jumps straight to any night.
- **Now Playing Locally.** A daily check of Austin theater listings against every film on the list, mains and alternates alike. Tonight shows a compact card with each matched film, its next showtime, the theater, and a ticket link, ordered by soonest showtime, plus a line saying when it was last checked and a note to confirm on the theater page. A film on a local screen also gets a See it on the big screen line on Tonight and on its film page; a film with no screening shows nothing. The check covers the five Alamo Drafthouse Austin houses through their public schedule feed and the AFS Cinema screenings page. Violet Crown listings cannot be read automatically yet, so they are not in the check. The check runs as a scheduled job, not in the page, and the baked data on the page refreshes on the next push when a new match appears. Alerts for local screenings wire up once the Phase 16 sender is deployed. The function code is written (functions/ in the build folder); the deploy is still open.
- **Tonight, direct links.** Every night has a link (`#/dec-5`,
  `#/jan-12`). Opening one jumps straight to that night, beating
  today's date. A Share this night button on Tonight and on every
  calendar card copies the night's link, so one player can send the
  other straight to the film. The back button works: it returns to
  the night you came from.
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
  with the check-in. A `pushTokens` collection holds one document per registered device token (doc id is the token, fields playerId, token, active, updatedAt); the Phase 16 sender reads it, the page writes it on opt-in and marks it inactive on opt-out. A `duels` collection holds one document per Saturday duel night, id `{set}__{day}`, with each player's star guess before they
  watch; guesses sync live like check-ins, and the closest guess wins.
  Check-in alerts are per-device opt-in: each player allows them on
  their own device. While the site is open, the other player's
  check-in shows a local notification on this device if opted in;
  that is all alerts do today. A notification while the site is fully
  closed needs two steps that are still open: a VAPID key from the
  Firebase console (Daniel's step, needed before any device can
  register) and the sender deploy. The sender is written as Cloud
  Functions in `functions/` in the build folder (one watches
  check-ins, one watches local-screening alerts) and verified
  against local fixtures, but it is not deployed, so nothing arrives
  while the site is closed. Opting in registers this device's token
  in a new `pushTokens` collection in Firestore (one document per
  token, marked inactive on opt-out); nothing else is stored there.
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
  that stays put while you scroll. Under the poster, two big icons, a camera and a video camera,
  open the check-in sheet with the media section at the top and
  highlighted, so the upload controls are impossible to miss.
- **Snack rain.** The concession stand is gone. Nobody picks a snack
  any more, and new check-ins carry no snack field. Instead, snacks
  rain from the sky: popcorn, candy, drink, film reel, and star emojis
  fall through the screen when anyone checks in (bigger on a 7-night
  streak) and on demand from the snack shelf on Tonight: tap a
  snack icon and that snack rains down. It is joy only, no data and
  no points; the count lives in this browser
  only. Old check-ins that already had a snack keep showing their
  snack pill next to the checkmark and in the Diary, and editing one
  keeps its snack.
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

Stars, one line (140 characters max), and a photo or video reaction if
you want the proof to stick. The media section inside the check-in sheet is
big and visual: a large Add photo button and a large Record video button
with camera icons, a clear label, and a preview area. Photo and video
reactions upload to Firebase Storage (`reactions/{playerId}/{set}/{day}/{tsMillis}.jpg` for photos,
`.webm` for videos) and their download URLs land on the check-in as
`photoUrl`/`videoUrl`, so both players see the same reactions on any
device. A copy also stays in this browser (IndexedDB) as the offline
fallback, and a failed upload is queued and retried when you are back
online. Reactions are not included in the diary export file, which
carries stars, notes, timestamps, and swaps; older check-ins keep their
snack field in the export, new ones have none.

## What was cut

The full-featured version had a Prediction Duel, a For You shelf, a Couch
Passport, Season Finale Awards, Does It Hold Up, The Wheel, Mystery Movie
Night, Wacky Challenges, extra credit, trailer reactions, Alternate Upset,
Reaction of the Month, a guest curator month, and a Season Two vote. Four
of those came back in v2 and are live now: the Prediction Duel and the
season finale awards (Phase 5), The Wheel (Phase 4), and Mystery Movie
Night (Phase 5). The rest is still parked. The page got too unwieldy, and
the point is the watching. That version is safe in git history (commit
`2f37e1c`) if anything ever needs to come back.

## Live sync

Diary data syncs through Firebase Firestore (project `couch-dimension`,
database `(default)`, us-central1, production mode, open read/write rules:
the data is just movie ratings and reactions for a two-player game). The
page loads the Firebase app, Firestore, and Storage compat libraries
(v10) from Google's CDN. One document per check-in in the `checkins`
collection, id `{playerId}__{set}__{day}` (set is `dec`, `jan`, or a month
id), fields playerId, set, day, title, year, stars, note, swapped, ts,
photoUrl, videoUrl (and snack on older check-ins only, from the retired
concession stand). A `players` collection holds one document per player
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
  January main-film streaming was verified live on JustWatch US on Dec 2, 2026; re-check close to Jan 1, since catalogs rotate. The alternates
  for all 62 nights were verified on JustWatch US on Dec 2, 2026, and each
  alternate shows its streaming home on the page; the full record is in
  `streaming-verified.md` in the build folder.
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
- `cd_snack_rain` (snack rain count, per month, this browser only)
- `cd_snackdex` (Snackdex collection: which snacks have rained, this
  browser only; golden stars and mystery masks included)
- `cd_mystery` (Mystery Movie Night reveal state, this browser only)
- `cd_push_optin` (push notifications allowed on this device or not)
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
  `validate-memphis.js` (DOM-stubbed smoke test for the Memphis revision;
  its concessions sections were rewritten in v2 phase 2, when the
  concession stand was retired: they now assert no picker anywhere, no
  snack field on new check-ins, old snack fields still syncing and
  rendering, and snack rain firing and respecting reduced motion).
  `build-v2p4.py` (bigger poster, vibe line, snack counter, photo wall,
  monthly wrap-up, presence dot, sound layer, The Wheel),
  `build-v2p5.py` plus `build-v2p5-fix1.py` and `build-v2p5-fix2.py`
  (badges, titles, the shared Couch, trivia cards, Mystery Movie Night,
  Prediction Duel, canvas share cards, Saturday double features,
  Snackdex, season finale awards, both-watched celebration),
  `build-v2p6.py` (watched early/late labels, push infrastructure with
  `firebase-messaging-sw.js`, month progress on hub cards, Diary filter,
  alternate stream display) and `build-v2p6-stream.py` (bakes the
  verified Dec 2, 2026 alternate streaming homes into the film data),
  `validate-v2.js` (DOM-stubbed smoke test for the whole v2 build).
  `check-now-playing.py` (the daily Now Playing Locally checker, stdlib
  only: reads the 124 titles from the film data, fetches the five Alamo
  Drafthouse Austin schedule feeds and the AFS Cinema screenings page,
  writes `now-playing.json`, and appends a dated line to
  `now-playing-log.md`; Violet Crown is recorded as unavailable, never
  guessed). `build-v2p14.py` (bakes the checker output into the page
  as `NOW_PLAYING` and adds the Now Playing Locally surface).
  `build-v2p15.py` (bakes the verified January main streaming homes
  into the film data and fixes the Tonight stream line). `build-v2p16.py`
  (the push sender phase: token registration, the Alerts rename, the
  service worker tap handling). `functions/` (the Cloud Function sender
  source: `index.js`, `package.json`, `test-local.js`, `README.md`),
  plus `firebase.json` and `.firebaserc` at the build folder root for
  the deploy.

## Version 2 (December 2026, twelve phases, Daniel approved all of it)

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

Brand rule (Daniel, Dec 1): every month gets its own independent crazy
view, and every film page gets its own little world, all under one brand:
over the top, vibrant, wildly vivid colors, Pee-wee's Playhouse goofy 90s
and 80s Memphis. June rainbows and October dark are not exceptions, they
are the pattern. Each month's view is its own world with its own colors,
shapes, and dumb tricks, but every one of them uses the same language:
loud vivid color, thick Memphis shapes, hard shadows, playful 80s and 90s
goofiness, never muted, never minimal, never corporate. A month view
should be recognizable as Couch Dimension at a glance and unmistakable
as its own month at a second glance. Same rule for the per-film pages.
June is Pride Month: the June films are queer-related and the entire
June view is rainbows. October keeps the horror marathon and the
October view goes dark with animated Halloween touches throughout.
This lands with the month-view work in Phase 7.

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

### Phase 2: snack rain, deep links, night picker, year hub (live)

- The concession stand is gone. No snack picker on Tonight or in the
  check-in sheet, and new check-ins carry no snack field. Old
  check-ins keep theirs: the pill still renders next to the checkmark
  and in the Diary, the field still syncs down from the cloud, and
  editing an old check-in keeps its snack.
- Snack rain replaces it: popcorn, candy, drink, film reel, and star
  emojis fall from the sky when anyone checks in (bigger on a
  7-night streak) and on demand from the snack shelf on Tonight:
  tap a snack icon and that snack rains down. Joy only, no data and
  no points; the count lives in this browser
  only, per month. Reduced motion skips the fall with a short note.
- Deep links: every night has a link (`#/dec-5`, `#/jan-12`). Opening
  one jumps straight to that night, beating today's date. Share this
  night buttons on Tonight and on every calendar card copy the link.
  In-app moves keep the address bar current, and the back button
  returns to the night you came from.
- Night picker: a row of day buttons above each month grid jumps
  straight to any night, with done nights and tonight marked.
- Year hub rebuilt: it sits at the top of the Months screen, all
  twelve months poster-forward. February keeps Romance, October keeps
  the horror marathon. The other months carry weird themes (Cursed
  Objects, Liars Cheats and Humbugs, Dream Logic, Pride Month, Shark Week But Make It Cinema, The Last Summer
  Ever, Detention Forever, Found Family But Make It Weird) as labels
  only, with no film lists or streaming invented, and each lands the
  month before. A month strip with all twelve months plus prev/next
  buttons switches months in one tap; tapping a future month opens its landing view instead of switching.
- Build: `build-v2p2.py`. Harness: `validate-v2.js` sections 9 and 10
  (snack rain, deep links, year hub). `validate-memphis.js` sections
  4 to 8 were rewritten for the retired concession stand.
- Player toggle (Phase 2 fix): the drawer hides identity, so Tonight
  has a fixed name button at the top right, "Playing as" plus the
  current player's name, big enough to read at a glance. Every tap
  switches to the next player with a Memphis spin. The check-in sheet
  opens showing "Checking in as [Name]" at the top, with a Switch
  player control right there, and both read the same current-player
  state so they always agree. The per-player checkmarks on the night
  view still name who watched the main or the alternate. Build:
  `build-v2p2-toggle.py`. Harness: `validate-v2.js` section 11.

### Phase 3: camera filters and movie overlays (live)

- Make it goofy, in the check-in sheet: five camera filters (Noir,
  Technicolor, Drive-In Sepia, VHS, Popcorn Glow) and three movie
  overlays (Clapperboard, Film strip, Marquee), picked before you shoot.
  The preview shows what you get, and the saved photo or video keeps it.
- Photos bake the filter and frame into the JPEG at encode time (canvas,
  ctx.filter plus overlay drawing). Changing the filter after picking a
  photo re-encodes it from the original file, so the preview always
  matches the saved photo.
- Video runs the camera through a hidden canvas (720p max) and records
  the canvas stream plus the microphone track, so the filter and frame
  draw onto every frame and can even change mid-recording.
- Honest fallback: on a browser without canvas filter support the preview
  shows the effect with a CSS filter but the saved file comes out plain,
  and the sheet says so. On a browser without canvas.captureStream the
  video records the raw stream and the sheet says so.
- Build: `build-v2p3.py`. Harness: `validate-v2.js` section 13.

### Phase 4: bigger poster, vibe line, snack counter, photo wall, monthly wrap-up, presence dot, sound layer, The Wheel (live)

- Tonight's poster got bigger, with a vibe line under it, and a snack
  counter that counts the snacks that have rained this month.
- A photo wall on the Scoreboard shows every photo and video reaction
  from the month, newest first.
- The Months screen has a monthly wrap-up card: nights checked in,
  average stars, and the best night so far, with a share button that
  makes a picture of it.
- A small green presence dot next to a name means that player has the
  site open right now. It never says what they are doing, only that
  they are here.
- A sound layer: chimes and pops on check-in and streaks, made with
  WebAudio, no audio files, with a mute toggle in the drawer.
- The Wheel on Tonight picks a random night you have not checked in
  yet, for the nights you cannot decide.
- Build: `build-v2p4.py`. Harness: `validate-v2.js` section 14.

### Phase 5: the glorious ideas (live)

- Badges, earned never bought, never punishing: first swap (the Muppet
  rule, for watching a film off schedule), a perfect week, giving five
  stars, checking in after 11 PM, and first photo and video reactions.
- Titles grow with your nights: Couch Potato, Couch Regular, Couch
  Loyalist, Couch Devotee, Couch Royalty, Couch Legend.
- The shared Couch on the Scoreboard fills with pillows, a blanket,
  popcorn, a mug, a cat, a remote, string lights, and a second cat as
  the month's nights get watched by anyone. One couch per month,
  shared by both players.
- Trivia cards unlock on check-in, built only from facts already on
  the page: the year, the ratings, and the notes.
- Mystery Movie Night on the 13th of each month: on Tonight the poster
  stays hidden until you tap it. The calendar still lists the film, so
  do not peek if you want the surprise.
- Prediction Duel on Saturdays: guess the stars you will give before
  you watch, closest guess wins the duel. Guesses sync live in the
  `duels` collection.
- Canvas share cards for check-ins, made for Instagram and Threads.
- Saturday double-feature ribbons: Dec 5 Elf, Dec 12 Carol, Dec 19
  Happiest Season, Dec 26 Tangerine.
- Snackdex: every snack that rains gets collected here, this browser
  only. Golden stars rain on a 7-night streak, mystery masks on a
  Mystery reveal.
- Season finale awards as one month-end card: best reaction, boldest
  take, most on-time, best one-liner, all computed from your own
  check-ins.
- Both-watched celebration: when the second player checks in for a
  night, a toast and confetti celebrate it. Never for your own
  check-in, never on first load, reduced motion safe.
- Build: `build-v2p5.py` plus `build-v2p5-fix1.py` and
  `build-v2p5-fix2.py` (two real harness-caught bugs: the celebration
  never fired because the check-in was closed before it ran, and the
  celebration toast overwrote the check-in confirmation). Harness:
  `validate-v2.js` section 15.

### Phase 6: the six audit gaps (live)

- Alternate streaming homes: all 62 alternates (31 December, 31
  January) verified on JustWatch US on Dec 2, 2026 and baked into the
  film data. Titles with no subscription home say so honestly, with
  the free or rent fallback. Four titles carry a verified JustWatch
  link for a conflicted check. The full record, conflicts included,
  is in `streaming-verified.md` in the build folder.
- Watched early and Watched late labels: a check-in landing on a night
  other than the real date is labeled plainly in the Diary and on the
  night view, next to the checkmark. A fact, never a judgment.
- Push notifications: Firebase Cloud Messaging with a service worker
  (`firebase-messaging-sw.js`) and a per-device opt-in toggle in the
  drawer. Honest limits in About: each person allows on their own
  device, iPhone needs Add to Home Screen, the VAPID key is a Firebase
  console step Daniel does once, and server-side push while fully
  closed needs a Cloud Function, which is not built.
- Month progress on hub cards: live months show how many nights are
  watched so far.
- Diary filter: search by film title and filter by stars, on the Diary
  screen; the player picker still switches whose diary you read.
- Both-watched celebration: built in Phase 5, not rebuilt here.
- Build: `build-v2p6.py` and `build-v2p6-stream.py`. Harness:
  `validate-v2.js` section 16, plus a check that all 62 alternates
  carry a stream string.

### Phase 7: per-movie pages, emoji sets, month themes (live)

- Per-movie detail pages: every one of the 62 films has its own view
  in the same file. Big poster, ratings, commentary (note plus vibe
  line), the alternate with its own emoji set and stream, the trivia
  card, and that film's diary entries for both players (checkmarks
  plus reactions). Deep links `#/film/dec-5` and `#/film/jan-12`
  point at them; the back button returns to where you came from.
  Film page buttons sit on Tonight, every calendar card, every Diary
  entry, and every live hub card.
- Emoji sets: 3 to 5 emojis per film, 2 to 3 per alternate, in the
  film data, each set fitted to its film. They rain through the #fx
  layer on film page open and on check-in, burst on poster tap and
  on flip. Reduced motion respected.
- Dumb features: every film page has one tappable trick tied to its
  genre (lights out for horror, sing along for musicals, boom for
  action, beam me up for sci-fi, kiss for romance, laugh track for
  comedy, shhh for crime and thrillers, yeehaw for westerns, sparkle
  for animated and fantasy, grown-ups only for erotic drama, tissues
  for drama). Every month page has a month toy button that does one
  goofy thing for the current month.
- Month themes: every month view gets its own visual theme matching
  its month theme, under the brand rule above. June is Pride Month
  now (theme and anchor changed, Moonlight 2016, poster HEAD-checked
  200 on Dec 2, 2026). October goes dark with fog and bats, animated
  unless motion is reduced. Hub cards carry their theme class too.
  Themes activate on the months screen as each month goes live.
- Parked, not built: the poster at the very top of Tonight with no
  scroll. Daniel asked for everything else first; it is recorded in
  the plan file and stays parked until he says so.
- Build: `build-v2p7.py`. Harness: `validate-v2.js` section 17.

### Phase 8: channel surf, mood filters, season premiere, holiday easter eggs, VHS rewind strip

- Channel surf: a remote-style button in the month nav flips to the next
  live month behind a burst of TV static (pure CSS). Reduced motion gets
  an instant cut, no flicker.
- Mood filters: "something light", "something scary", "something gay",
  "something weird", "something bleak". Genre drives the mapping; queer
  films are flagged in the film data (queer:true on Carol, Happiest
  Season, Tangerine, Single All the Way, and the alternates Dashing in
  December, The Christmas House, and Thelma). January alternates carry
  no genre in the data, so a swapped January night borrows the main
  film's moods. On Months the mood row dims nights that do not match;
  in the Diary a mood select filters the list. Moods overlap on
  purpose: a film can be light and gay, or scary and weird and bleak.
- Season premiere: when the real date rolls into a new live month, the
  first open of that month shows a ceremony card (theme plus opening
  night). New local key cd_last_month_seen. First ever load just
  records the month, no card. First real premiere: Dec 31 to Jan 1,
  Christmas flips to Bleak and Weird.
- Holiday easter eggs, on the real date, one shot per page load, through
  the fx layer: snow on Christmas Day, fireworks on New Year's Eve and
  July 4th, hearts on Valentine's Day, rainbows all Pride Month, fog and
  bats on Halloween. Reduced motion stays quiet.
- VHS rewind strip: a scrubber at the bottom of the Diary and under the
  year hub that travels back through the nights already watched, showing
  the night's film and check-in as you scrub. One tap goes to that night.
  It wakes up after the first check-in.
- No film, rating, stream, or HUB data changes apart from the seven
  queer flags. No new hosts, no new collections.
- Build: `build-v2p8.py`. Harness: `validate-v2.js` section 18.

### Phase 9: hero stills and official trailers

- Hero stills: one still per film on the film page, under the poster,
  lazy-loaded, with a poster fallback (if the still fails to load the
  still block removes itself). Four films keep verified Wikimedia
  Commons public domain trailer frames: It is a Wonderful Life,
  Miracle on 34th Street (1947), The Shop Around the Corner, White
  Christmas. The other 58 films carry TMDB backdrops (w1280), pulled
  Dec 2, 2026 with Daniel's free TMDB key and HEAD-checked 200 before
  they were baked in. Every film on the list now has a verified still.
  No still URL was invented. Phase 17 added the 58 TMDB backdrops.
  Build: `build-v2p17.py`. Data: `tmdb-stills.json`. Harness:
  `validate-v2.js` section 27.
- Trailers: the official YouTube trailer per film, verified by hand on
  the studio or distributor channel, then re-verified at build time
  through YouTube oEmbed (a bad ID returns Bad Request; a good one
  returns the channel name, recorded as the channel of record).
  Tap-to-play facade on the film page: the film poster as the facade
  art with a play button, so no new image host is needed. The embed
  is youtube-nocookie.com. A Watch the trailer button on Tonight jumps
  to the film page and starts the trailer. Films with no official
  trailer get an honest note, never a fan upload or a re-upload.
  Alternates carry no trailer in this phase.
- Hosts from this phase on: wikimedia, gstatic, image.tmdb.org
  (TMDB backdrops live since Phase 17),
  youtube-nocookie.com (embed only), www.justwatch.com (link host
  only, never image/font/script).
- Build: `build-v2p9.py`. Data: `/tmp/phase9-stills.json` and
  `/tmp/trailers-all.json` (recreate if /tmp is wiped). Harness:
  `validate-v2.js` section 19.

### Phase 10: coming attractions reel, guess the still, share cards on the still

- Coming attractions reel: a pre-show mode on Tonight that plays the
  trailers for the next seven nights (tonight plus six, across the Dec
  to Jan boundary) back to back, like a cinema pre-show. Tap to start,
  never auto-play, tap to skip to the next trailer, ends by landing on
  Tonight. Nights with no official trailer are skipped, never faked.
- Guess the still: one frame, name the film. Four choices per round,
  drawn from the films already in the data. Wrong guesses just show
  the answer with a laugh, never punishing, never a score that shames.
  No score is kept anywhere. Uses the Phase 9 stills; since Phase 17
  every film has a frame, so rounds draw from all 62. Lives on the
  game screen.
- Share cards use the film still as the background: the check-in card
  draws the film's still behind the Memphis frame (cover fit, white
  wash, then the same yellow and white frame and text) when the
  checked-in film is the main film and has a still. Swapped check-ins
  and films with no still keep the plain card. A still that fails to
  load falls back to the plain card, never a broken one.
- Build: `build-v2p10.py`. Harness: `validate-v2.js` section 20.

### Phase 14: Now Playing Locally

- A daily checker (`check-now-playing.py`, stdlib only) reads the 124
  titles from the film data, fetches the five Alamo Drafthouse Austin
  schedule feeds (public JSON, no auth) and the AFS Cinema screenings
  page, and writes `now-playing.json` plus a dated line in
  `now-playing-log.md`. Only ONSALE sessions on or after today count.
  Violet Crown is recorded as unavailable: its listings are a JS app
  on an undocumented GraphQL endpoint and no queries are guessed.
- The page bakes the checker output in as `NOW_PLAYING` and shows it
  on Tonight (a compact card, soonest showtime first, with a checked
  date line and a note to confirm on the theater page) and as a See
  it on the big screen line on Tonight and on a film page when that
  film is playing. A film with no screening shows nothing. If nothing
  matches at all, the card says so plainly.
- The Dec 2, 2026 check found 8 matches across 7 titles: Elf, National
  Lampoon's Christmas Vacation, Batman Returns, The Holiday, Eyes
  Wide Shut, When Harry Met Sally..., and The Shining (twice, as the
  Jan 1 alternate and the Jan 3 main). AFS had 41 entries and zero
  matches. Elf and Christmas Vacation screenings are Movie Party
  screenings and say so.
- The push alert (film, theater, showtime) waits for Phase 16: the
  VAPID key and the sender do not exist yet, so this phase builds no
  sender, no Cloud Function, and no notification code.
- Build: `build-v2p14.py`. Harness: `validate-v2.js` section 24.

### Phase 15: January mains streaming verification

- All 31 January main films verified on JustWatch US on Dec 2, 2026
  and baked into the film data as a `stream` string each, in the same
  style as the December mains. Five have no subscription home and say
  so honestly with the free or rent fallback (The Ice Storm, Under
  the Skin, Synecdoche, New York, Border, Titane); no January main
  is without any legal US home. The Shining has conflicting listings
  and says so in its stream string. Two titles changed homes right
  before the check (The Witch to HBO Max on Dec 2, Prisoners to HBO
  Max on Dec 1) and two left a home just before it (Under the Skin
  left Netflix Oct 31, Annihilation is no longer listed on Paramount+).
  The full record, conflicts included, is in `streaming-verified.md`
  in the build folder. Streaming homes rotate, so re-check close to
  Jan 1; Dec 2 data is a snapshot, not a promise.
- Tonight fix: the stream line was gated to December only, so January
  nights showed no where-to-watch line at all. It now renders whenever
  the night's film has a stream string, December or January. Film
  pages already rendered the line for any film with a stream string,
  so they pick January up with no change.
- Build: `build-v2p15.py`. Harness: `validate-v2.js` section 25.

### Phase 16: the push sender (built, not deployed)

- Investigation outcome: neither a deployed Cloud Function nor a
  scheduled FCM sender can be built and verified from here. The
  Firebase CLI is not installed and there is no logged-in Firebase
  session, so (a) fails on auth, not on billing (Blaze is active).
  A scheduled sender fails safely too: FCM needs a server credential
  (a service account key or the legacy server key), and creating or
  storing one is out of bounds. No credential was created, and
  nothing was deployed in this phase.
- What shipped: the sender code, written and verified offline
  (`functions/index.js`: `notifyCheckin` on `checkins/{docId}` and
  `notifyNowPlaying` on `nowPlayingAlerts/{alertId}`, the Phase 14
  gate; `functions/test-local.js`, 13 fixture checks, all pass;
  `functions/README.md`; `firebase.json` and `.firebaserc` at the
  build folder root). Token registration in the page, additive only:
  opting in saves this device's FCM token to a new `pushTokens`
  collection (one document per token, marked inactive on opt-out);
  the old code called `getToken` and threw the token away. The
  service worker now passes the message data through and a tap on a
  notification focuses or opens the site. `pushNotifyOther()` is
  untouched as the open-app path.
- The honest rename: the toggle, its status line, its toasts, the
  About section, and this README now say "Alerts" and promise only
  the local notification while the site is open. The old "Push"
  wording implied closed-app push would work once the VAPID key
  landed; it would not, because without a deployed sender nothing
  arrives while the site is closed, VAPID key or no VAPID key.
- Still blocked, in order: (1) the VAPID key in the Firebase console
  (Daniel's step), pasted into `FCM_VAPID_KEY` in `index.html`;
  (2) the deploy, from the build folder: `npm install --prefix
  functions`, `firebase login`, `firebase deploy --only functions`;
  (3) the end-to-end test on a real device, app closed, which is
  impossible until (1) and (2) are done. The Now Playing Locally
  alerts additionally need the checker to write `nowPlayingAlerts`
  documents to Firestore; it writes `now-playing.json` only today.
- Build: `build-v2p16.py`. Harness: `validate-v2.js` section 26.

### Phase 18: icon-first Tonight

- The concession shelf replaces the Snack attack button for good: a
  rectangular strip on Tonight with five snack icons (popcorn, candy,
  drink, film reel, star) plus a mystery tile. Touch a snack icon and
  that snack rains down; touch the mystery tile and something
  different happens every tap: an emoji storm, a sound, a quote, a
  snack rain, or a wiggle. No button, no words, just a toy shelf.
- Word buttons on Tonight and in the check-in sheet are chunky icons
  now: check-in, flip, share, film page, trailer, Wheel, coming
  attractions, share card, photo, video, save, cancel, delete, and
  switch player all read as icons with an aria-label for screen
  readers. Each one also fires a small random delight when tapped, a
  tiny snack rain, an emoji pop, a wiggle, or a couch quip. The
  filter and overlay pickers keep their word labels because the words
  are the choices (Noir, Technicolor, Clapperboard). Film page and
  month landing word buttons stay until their screens get their own
  icon pass.
- Reaction photos and videos finally have a real frame: every reaction
  in the Diary and on film pages sits inside a bordered frame that
  cannot be broken out of on mobile, and the check-in sheet previews
  are contained the same way. Reduced motion keeps every new delight
  quiet, a short toast instead of a storm or a wiggle.
- Build: `build-v2p18.py`. Harness: `validate-v2.js` section 28.

### Phase 19: February Romance lands

- February is live: 28 romance films, one per night for February 2027,
  in the same spirit as December and January (classics and surprises,
  no December or January titles). Moonstruck (Feb 1) was already the
  hub anchor, so it opens the month; Titanic lands on Valentine's Day
  (Feb 14), Mystery Movie Night on
  Feb 13, and the Before trilogy bookends the month (Before Sunrise
  Feb 5, Before Sunset Feb 28, Before Midnight as the Feb 5 alternate).
  Queer mains and alternates: Brokeback Mountain, Call Me by Your Name,
  Portrait of a Lady on Fire, God's Own Country, plus Weekend, Maurice,
  Disobedience, and Shelter as alternates, so the "something gay" mood
  filter has February answers.
- The month landing view and month pages work the way December and
  January do: poster, swap, check in with proof, vibe line, Saturday
  double-feature ribbons (Feb 6, 13, 20, 27), deep links #/feb-14 and
  #/film/feb-14, Tonight rollover dec to jan to feb, catch-up shelf,
  Diary, Scoreboard, badges, duels, and the Year view all read February.
- Streaming is NOT invented: every February stream field says plainly
  that streaming gets verified in January 2027 on JustWatch US, the
  same way January mains shipped before Phase 15 verified them.
  Stills also come with the January pass; February films use poster art
  for now, and the film pages show the honest no-trailer note. The
  Guess the Still intro now says the 62 frames are from the December
  and January nights, because "one for every film" stopped being true
  at 90 films.
- The refactor: December and January were hardcoded as two-way branches
  in dozens of places. February turns them into helpers keyed by the
  set id (filmsFor, diarySetFor, saveDiarySetFor, monthShort,
  monthLabel, monthYear, monthDate, monthDays, swappedFor,
  setSwappedFor). New months land by adding data and a HUB entry, not
  by adding branches. The build asserts no two-way branch survives
  outside the helpers.
- New storage keys, additive only, following the cd_diary / cd_diary_jan
  pattern: cd_diary_feb and cd_swaps_feb. Export and import carry a
  febDiary field; removing a player purges the February diary and
  swaps too. No Firebase touch, no storage key renamed, no data
  deleted, no new hosts.
- Two real bugs fixed along the way: ratingFor read RATINGS.dec for any
  set that was not January, so a February night would have shown a
  December film's ratings; and the Now Playing showtime year rule
  (January is 2027, everything else 2026) would have dated February
  showtimes to 2026. The year rule is now December 2026, every other
  month 2027, which covers the whole challenge year.
- The daily Now Playing checker now reads 152 titles (FILMS, JAN_FILMS,
  and FEB_FILMS), so a February film on a local screen shows up the
  same way December and January films do.
- Build: `build-v2p19.py`. Harness: `validate-v2.js` section 29.

### Phase 20: Safety and trust

- The app now treats every delete as a tombstone, never an erasure:
  deleting a check-in or a player marks the cloud copy deleted
  (deleted: true) instead of deleting the document, and the other
  device sees the tombstone and drops its local copy too. No Firestore
  .delete() call is left in the page; the only deletes are local
  IndexedDB media blobs. This also fixes the old gap where a delete on
  one device never reached the other.
- The locked rules are written and verified offline, ready to paste:
  firestore.rules and storage.rules in the build folder, wired into
  firebase.json. Firestore: reads stay open, writes must match the
  exact shape the app writes (check-ins, players, comments, presence,
  duels, push tokens), deletes are denied everywhere, tombstones can
  never be edited or brought back, check-in identity fields can never
  change, player names never change, push token reads are denied.
  Storage: uploads only under reactions/{player}/{month}/{day}/{timestamp}.jpg
  or .webm, under 50 MB, content type matching the extension; deletes
  denied; listing open so the orphan report can run.
- The rules are NOT live yet: they go live when Daniel pastes them into
  the Firebase console (Firestore Database, Rules, and Storage, Rules,
  then Publish), which no agent can do from here. The About section
  says so plainly until then, and the link should stay between the two
  players until the lock is on. The budget alert is the same kind of
  console step: Cloud console, Billing, Budgets and alerts, a budget
  for the couch-dimension project (for example $10 a month) with
  alerts at 50, 90, and 100 percent to brutisthebrut@gmail.com. The
  50 MB per-file cap bounds a single upload, but nothing caps the
  total until the alert is set.
- The orphan report lives in About: Check for orphaned files lists
  every file in cloud storage with no diary entry pointing at it,
  grouped into uploaded but never linked and left over from a deleted
  check-in. Read-only, it deletes nothing and shows the first 50 of
  each group.
- Imported diary entries now warn in the Diary: viewing an imported
  player shows "Imported snapshot: these nights live only on this
  device. They do not sync to the cloud." A player added while offline
  is marked "offline, not synced yet" in the menu until their add
  reaches the cloud.
- Small gap fixed along the way: February comments were written to the
  cloud but dropped on read, because the comment merge only accepted
  December and January. February comments now land.
- Rules verified offline against the local emulators (test-rules.js):
  legit writes from both players pass, attacker writes fail, 46
  checks, all 46 pass. The emulator run needs firebase-tools 15.37.0
  and Java 21 on the machine; neither is installed system-wide, the
  test used a local copy in ~/workspace/.phase20-emu/. On this machine
  the Firestore emulator also needs -Djava.net.preferIPv4Stack=true
  (JAVA_TOOL_OPTIONS) or every document op fails with 503, because
  localhost resolves to IPv6 first and the emulator's internal backend
  is IPv4 only. The first version of the rules failed this test: the
  recursive helpers are not allowed in Firestore rules, so they were
  rewritten as per-index checks.
- Build: `build-v2p20.py`. Harness: `validate-v2.js` section 30.
  Rules: `firestore.rules`, `storage.rules`. Test: `test-rules.js`.

### Phase 21: Tonight feels alive

- Tonight feels alive before you tap anything: a couch pet, a fake
  weather line, a daily fortune, couch wisdom, a growing streak
  flame, a popcorn kernel, a hidden squeaky cushion, a birthday
  party, and the month ring and couch fill right on Tonight.
- The couch pet is a teddy named Couchie. It naps when tonight is
  unwatched and is awake and bobbing once you check in. It bounces
  when a check-in lands. It never scolds.
- The weather line is a fake forecast for the night's film: "Tonight:
  100 percent chance of Die Hard." On a Mystery night it says 100
  percent chance of mystery.
- The daily fortune is a goofy one-line movie horoscope, the same all
  day, a new one tomorrow. Couch wisdom is a random line picked once
  per page load.
- The streak flame grows at 7, 14, and 21 nights: bigger flame, more
  flames, and a funnier line at each step. The 7-night check in the
  sparkle harness still sees "7 night streak" and the flame.
- The popcorn kernel sits on Tonight as a corn kernel until you check
  in, then it pops into popcorn. Tapping it before check-in just says
  to wait; tapping it after rains a little popcorn.
- The hidden cushion is an orange square in the pet row. Tap it and
  it squeaks (a new WebAudio squeak under the same mute toggle) and
  wiggles.
- Birthday mode: on June 24 (Keller) or July 29 (Daniel) Tonight
  shows a birthday banner and throws confetti and cake emojis once
  per page load. Both dates are facts Daniel already shared.
- The month ring: Day X of 31 for the night's month, next to the Day
  X of 365 ring. The couch fill line: the shared couch percentage
  for the night's month, from the same count the Couch section uses.
- Everything new is local and read-only: no new storage keys, no new
  Firebase writes, no data touched. Every new animation is disabled
  under prefers-reduced-motion.
- Build: `build-v2p21.py`. Harness: `validate-v2.js` section 31.

### Phase 22: Check-in becomes a ceremony

- Checking in is a ceremony now. After a new check-in lands, the
  end credits roll for about nine seconds: "THE END... of another
  movie night", starring both players as cast and crew, gag credits
  (Directed by: The Couch, Catering: The Snack Shelf, Music: The
  Fridge Hum), the film and its stars, and the famous line as the
  final line. Tap anywhere to skip. Edits never show credits.
- The quote of the night: one verified famous line per film, all 90
  (31 December, 31 January, 28 February), shown on Tonight after
  check-in and as the final line of the credits. Swapped-in
  alternates have no quote; they get the revenge instead.
- The alternate's revenge: swap to the alternate and it gets a
  grumpy face and a one-liner, one of eight lines, stable per night
  (for example "Oh, so NOW you want me."). It shows on Tonight and
  rides along in the swap toast on the calendar and film page.
- The soundboard: three icon buttons on Tonight under the snack
  shelf, an air horn, a sad trombone, and a record scratch, all
  WebAudio under the same mute toggle.
- The Mystery Night envelope: the 13th is a black envelope with a
  gold wax seal on Tonight. Tap it and the flap opens, then the
  film reveals. The calendar hides the film now, everywhere: the
  calendar card, Tonight checkmarks, the film page and deep links,
  the Wheel, Guess the Still, the coming attractions reel, the
  catch-up shelf, the year view and zoom, the diary, the awards,
  the head-to-head table, the now-playing list, and the trailer
  button. Once the date passes, the secret is over and the film
  shows. The About section says the calendar hides the film now.
- The do-over token: once a month per player, re-roll a night to
  the alternate with a slot-machine flip and the label "Do-over
  night" on Tonight and a pill on the diary entry. Stored locally
  in cd_doover, one per month per player.
- Streak repair: once a month per player, a "life happened" tap
  fills the one missed day that broke the streak, and the streak
  line says so honestly ("one night repaired, life happened").
  Stored locally in cd_streak_repair, one per month per player.
- Couch Confessional: a button in the check-in sheet records a
  60-second vertical hot take with the Memphis frame burned in. It
  reuses the Phase 3 capture path, saves as the check-in's video
  reaction, and Daniel posts it himself from his phone.
- The Eff 2 split: the site source now lives in parts/ (head.html,
  data.js, app.js, tail.html) and assembles into the same single
  file with assemble.py. The split was proved lossless against the
  Phase 21 sha256 before any Phase 22 edit. The harness, the
  now-playing checker, and the nightly nudge all keep reading the
  assembled file unchanged. Each part stays under 400 KB; the
  assembled file passes 400 KB on purpose.
- Everything new is local and read-only except the two new storage
  keys: no new Firebase writes, no data touched, no storage keys
  renamed. Every new animation is disabled under
  prefers-reduced-motion.
- Build: `build-v2p22.py`. Harness: `validate-v2.js` section 32.

### Phase 23: Film pages get deeper

- Movie bingo: every film page gets a 3 by 3 card of tropes for
  that film, drawn from a genre trope pool (horror, romance,
  comedy, drama, action, musical, and a generic movie pool),
  rotated by day so each film's card differs. Tap a square when
  it happens, tap again to unmark. No score. The middle square
  is free because you showed up. Marks are local only, stored
  in cd_bingo, one entry per player per film.
- "Did you cry?" toggle: on the sad ones (drama and romance
  genres), a small optional toggle under the bingo card. Local
  only, stored in cd_cry, one entry per player per film. Other
  genres get no toggle.
- More genre toys: every film page gets a second toy button
  next to the first one. Horror gets a jump scare (a red flash
  on the film page plus a scream sound), romance gets a hearts
  burst, drama gets a group hug, comedy gets one more gag,
  action gets a chase scene, musical and animated and fantasy
  get an encore, everything else gets one more burst. The jump
  scare flash is disabled under prefers-reduced-motion.
- Couch selfie frame: a "Couch selfie" button on the film page
  opens the check-in sheet with a new Couch Selfie overlay
  selected, a hot pink frame with the film title and "COUCH
  DIMENSION" burned into the bottom bar. It uses the existing
  Phase 3 capture path, so the frame is baked into the saved
  photo the same way the clapperboard, film strip, and marquee
  frames are. The overlay is also pickable in the sheet.
- Film page one-tap swap: "Watch the alternate tonight" swaps
  the film in and jumps straight to Tonight for that night. If
  the alternate is already in, the button reads "Back to
  Tonight" and just jumps.
- Stump Keller: a "Stump Keller" button (named for whichever
  other player is on the couch) sends a trivia question about
  the film, "What year was [title] made?", as a toast to the
  sender and a local notification to the other player through
  the existing pushNotifyOther path, which only fires when the
  other player has alerts opted in. The question is built only
  from the film's own year, nothing invented.
- Night notes: one shared notebook line per film. Either player
  can write it from the film page (140 characters max), and the
  page shows who wrote it last and when. Stored in a new
  Firestore collection "nightNotes", one document per film (doc
  id set__day, fields playerId, set, day, text, ts), the same
  pattern comments and duels already set, with the same offline
  queue (op "note") and optimistic render. The Phase 20 rules
  file was NOT touched in this phase, so the nightNotes write
  shape still needs adding to firestore.rules when Daniel
  pastes those rules into the console.
- Fun 15 snack pairing is NOT in this phase: it needs Daniel's
  62 snack picks, so no pairing is invented or shown. It stays
  Needs Daniel in the tracker, and the About section says so.
- Mystery Night secrecy holds: renderFilm already guards hidden
  13ths before any of this runs, so no bingo card, cry toggle,
  note, stump, selfie, or second toy can leak the hidden film.
- Everything new is local except the night notes collection: no
  data touched, no storage keys renamed, two new local keys
  (cd_bingo, cd_cry). Every new animation is disabled under
  prefers-reduced-motion.
- Build: `build-v2p23.py`. Harness: `validate-v2.js` section 33.

### Phase 24: The Games screen earns a daily visit

- Today's game: the top of the Game screen shows one mini-game a
  day, on rotation through Guess the still, the Wheel, tonight's
  trivia, and movie bingo, and Saturdays are duel nights. The
  rotation is date-seeded, so the same date always shows the same
  game. The trivia game shows tonight's trivia line right on the
  card, and its button jumps to tonight's film page, where the
  bingo card lives too.
- The Wheel gets costumes: every month has its own costume, named
  in the spin toast, with a burst of the month's emojis on the
  spin. December is Christmas, January is bleak and weird,
  February is romance, June is Pride, October is Halloween, and
  the rest follow the year hub themes. The Game screen shows this
  month's costume next to the spin buttons.
- Wheel for two: a Spin for both button on the Game screen picks
  one night neither player has watched yet, and names both players
  in the toast. When you two have watched everything, the Wheel
  bows to you instead.
- Duel season score: the Game screen keeps the tally of every
  decided Saturday duel, wins per player, ties, and who leads the
  season, or that it is dead even. It is computed from the duels
  and diaries, never stored.
- Photo booth mode: a Photo booth button on the Game screen opens
  the check-in sheet for tonight's film with a new Photo Booth
  frame picked. Take three shots and they are composed into one
  vertical strip with the film title and COUCH DIMENSION - PHOTO
  BOOTH on the bottom bar, saved as tonight's photo reaction
  through the existing capture path. The first shot is kept as the
  photo if the strip does not come together, and closing the sheet
  ends booth mode. The Photo Booth frame is also pickable in the
  sheet on its own, for a single framed photo.
- Wheel pool fix: the Phase 4 Wheel only spun December and
  January nights, February was never in the pool. Both Wheel spins
  now cover all three live months, and both skip hidden 13ths, so
  Mystery Night secrecy holds.
- Rules carry-over fixed: the local firestore.rules file now
  allows the nightNotes write shape from Phase 23 (collection
  nightNotes, doc id set__day, fields playerId, set, day, text up
  to 140, ts), following the comments pattern. Either player can
  rewrite the shared line, but the set and day never move to
  another film, and tombstones stay tombstoned. The rules file is
  local only and still goes live when Daniel pastes it into the
  Firebase console. test-rules.js gained nine nightNotes checks,
  but the emulator test cannot run in this environment (no
  firebase SDK, no java), the same pre-existing condition Phase 22
  recorded, so the rules change is not claimed as tested.
- Everything new is local except the booth strip, which saves as
  the check-in's photo reaction: no data touched, no storage keys
  renamed, no new storage keys at all. Every new effect uses the
  existing emoji storm and confetti, which respect reduced motion.
- Build: `build-v2p24.py`. Harness: `validate-v2.js` section 34.

## Phase 25: Diary becomes a keepsake (December 2, 2026)

The Diary reads like a yearbook of the year you spent together now, not a log. The Verdict Wall collects every one-liner from the month in big type, and you each vote for the best line with one vote per player per month; the winner gets a badge on the diary entry and a share card. Swap history lists the nights you swapped and what you watched instead. Watched together lists the nights you both checked in, with both star ratings side by side. The streak calendar shows checked-in nights as dots on a tiny month grid. The rewind strip plays the last week's check-ins as a slideshow. The Yearbook button opens a printable page of the whole year, local only, nothing uploaded. Every diary entry has a copy entry link that opens that one check-in straight from the Diary. The check-in sheet has a rewatch checkbox, and a rewatched night wears a small rewatch badge in the diary.

- Fun 24 rewind slideshow: the last 7 watched nights, one slide every 3.5 seconds, with back/next/stop. Stops when you leave the Diary.
- Enh 7 swap history: swapped nights listed as "watched X instead of Y", across all three months.
- Enh 15 share a check-in: deep link `#/diary/{set}-{day}/{playerId}` to one diary entry, routed at boot and on hash change, with a flash on the entry.
- Enh 16 diary yearbook: both players' stats, five-star lists, and month-by-month entries with swap and rewatch markers. Print button, print CSS hides everything but the yearbook.
- Enh 17 rewatch flag: a checkbox in the check-in sheet, stored on the check-in doc, merged from the cloud, shown as a pill.
- Enh 28 both-watched history: nights where two or more players checked in, names and stars side by side.
- Enh 29 check-in streak calendar: a tiny month grid with dots on checked-in days, Dec/Jan/Feb switcher.
- Verdict Wall (branch idea 7): a read view over diary entries that already exist, one vote per player per month in a new Firestore collection verdictVotes, doc id month__playerId, fields playerId/month/entry/ts. Ties return no winner. The winner gets a badge on the diary entry and a VERDICT WALL WINNER line on the share card.
- Rules carry-over (local file only, not tested, emulator unavailable): the local firestore.rules now allows the rewatch flag on check-ins and the verdictVotes write shape. The rules file is local only; the live Firebase project is untouched. The lock is not live until Daniel pastes the rules into the Firebase console, as before.

## Phase 26: Months and Year get smarter (December 2, 2026)

The Year view is dots now, not squares with numbers, and it zooms in the same as before. Filter the mosaic by watched, unwatched, or tonight, with a match count, and a countdown to New Year's Eve sits at the top of the Year view, ticking down to midnight on December 31. The drawer has a film search: type a title and jump straight to its film page, with the Mystery Movie Night on the 13th staying secret until you reveal it. Each month has a calendar view with poster thumbnails, and you can flip back to the night list whenever you like. When tonight's main film is a big one, its alternate gets a spotlight on the Months screen.

- Fun 19 New Year's Eve countdown: on the Year view, ticking every second while the view is open, silent under reduced motion where the harness has no ticker. After midnight it reads Happy New Year through January, then goes quiet.
- Enh 18 search all films from the drawer: type a title, tap a result, jump to its film page. Covers all 90 live films across December, January, and February. Hidden 13ths show as Mystery Movie Night, never the title.
- Enh 19 Year mosaic filters: All 365, Watched, Unwatched, and Tonight, with a match count. Hidden cells keep their class, attributes, and aria-labels, so the zoom path is untouched.
- Enh 26 calendar grid view: a real week grid per month with poster thumbnails, watched and tonight tags, and a swapped tag. The toggle flips all three months at once and remembers the choice while you browse.
- Enh 30 alternate of the day: when tonight's main film is a big one, its alternate gets a spotlight on Months. A big film is the month's anchor, a film rated 8.0 or higher on IMDb, or one with an official trailer. February has no ratings and no trailers, so only its anchor qualifies.
- Eff 3 Year mosaic renders dots: the 365 cells are round dots with a white center, keeping the same classes, data-year-cell attributes, and aria-labels as the old squares. The zoomed month view still shows numbers and titles.
- No new storage keys, no new Firebase writes, no film data changes in this phase.

## Phase 27: Scoreboard, badges, and titles (December 2, 2026)

You always know how close you are to the next badge and title, and what the other player thought. On Tonight, once the other player checks in, their stars and their one-liner show under the checkmarks. A ten-second summary sits on Tonight too, one line built for pasting into a text message, with a copy button.

- Enh 8 What the other player thought: Tonight shows the other player's stars and their one-liner once they check in. Nothing shows before then, and a hidden Mystery Night never leaks its film.
- Enh 12 badge progress bars: every badge you have not earned yet shows a progress bar on the Scoreboard with the next step. The perfect week bar fills with your current streak, the rest are one honest step away.
- Enh 13 title progress: your title shows the nights and points to the next one, Couch Potato to Couch Legend, with the full ladder and your spot on it. At Couch Legend it says plainly there is nothing above it.
- Enh 20 Tonight in ten seconds: one line with the night, the film, the stream, and both players' stars or not yet. The copy button puts it on the clipboard for a text message.
- No new storage keys, no new Firebase writes, no film data changes in this phase. Badge and title progress are computed from the diary, never stored.

## Phase 28: Honest freshness and reminders (December 2, 2026)

The app tells you what is fresh, what is leaving, and nudges you at 7 PM, with no sender needed. Every where-to-watch line carries its checked date: December and January say Checked Dec 2, 2026 on JustWatch US, and February says its streaming is still to be verified in January 2027.

- Enh 4 Verified date on stream lines: a small checked line under every stream line on Tonight, film pages, month cards, and the alternate spotlight.
- Enh 5 Leaving soon flags: the titles one listing says will leave wear a Leaving soon flag with the date it runs out. Christmas Vacation on Hulu through end of 2026, the Dec 1 and Dec 22 films with one offer through Dec 31, 2026, The Night Before free on Tubi through Dec 31, 2026, and the Jan 5 alternate free on Kanopy through Feb 7, 2027.
- Enh 6 Conflict explainer: when the guides disagree, the stream line says so and a Sources disagree button explains why. Elf, The Shining, and Mulholland Drive, each with the real disagreement from the verified streaming notes.
- Enh 21 Local reminder: at 7 PM, while the site is open and tonight is still unwatched, a gentle banner reminds you what is on tonight, with a button to jump straight to Tonight. No sender, no push, just the page itself, and it never reminds you about a night you already checked in. A hidden Mystery Night stays secret in the reminder.
- Eff 23 Add to Home Screen instructions in About: iPhone Safari Share then Add to Home Screen, Android Chrome menu then Add to Home Screen, and why iPhone web alerts need that step first.
- No new storage keys, no new Firebase writes, no film data changes in this phase. The reminder is in-memory only.

## Phase 29: Sound and motion, done properly (December 2, 2026)

The site sounds and moves like a cinema, and never in a way that hurts. After you check in, Tonight shows an intermission card with a countdown to the next night.

- Fun 10 Intermission card: a vintage intermission screen on Tonight once tonight is checked in. "Let's all go to the lobby", plus the next night's film and a countdown to midnight, ticking every second. On Feb 28 it says the next month's list lands soon instead. The next night's film stays a secret when it is a Mystery Night.
- Fun 22 Film grain toggle: a switch in the menu that makes everything look like a rental tape, a static grain speckle over the whole page. It remembers the setting on this device.
- Fun 23 Marquee message board: Daniel types a custom marquee message for the night, right under NOW SHOWING. It scrolls like a theater marquee and is stored only on this device, never shared. It stays hidden on a hidden Mystery Night.
- Fun 28 Snack rain weather: the snack rain changes with the holidays. A popcorn blizzard on Christmas, a candy shower on Halloween, petals on Valentine's Day. Tonight says so on the day itself.
- Eff 17 Reduced-motion audit: a deep pass over every new effect, and the one real gap the audit found in older code. The delight wiggle had no reduced-motion rule, so the consolidated block now covers it. The intermission countdown is plain text, the grain is static, and the marquee scroll turns off under reduced motion.
- Two new local-only keys, cd_grain and cd_marquee. No new Firebase writes, no film data changes in this phase.

## Phase 30: Fast and thumb-friendly (December 2, 2026)

The last phase in the 100-build plan. The site loads fast on a slow connection and every control is reachable with a thumb, even on a small phone.

- Eff 4 Preload only tonight's poster: only Tonight's main poster loads eagerly, with fetchpriority high. The flip-back alternate and the film page hero are lazy now, like every other poster and still.
- Eff 5 Lite mode: one toggle in the menu that turns off emoji storms and sounds for slow connections, remembered on this device.
- Eff 6 Offline banner: a clear line at the top when you are offline, saying check-ins save on this device and will sync later.
- Eff 7 Pending sync count in the drawer: the menu shows how many check-ins are still waiting to sync.
- Eff 11 Image audit: posters carry width 500 and height 750, TMDB stills carry width 1280 and height 720, so the space is reserved before the image loads. The four Wikimedia stills carry no size because their dimensions are not on file.
- Eff 12 The 360px pass: real CSS rules for small phones, tighter type, a smaller hero poster, and a narrower menu.
- Eff 13 One alignment system per screen: Tonight is centered, the other screens are left-aligned, and Tonight's stream, alternate, note, double-feature, ratings, and summary lines are centered now instead of sitting left inside a centered screen.
- Eff 14 Touch target audit: every control is 44 pixels minimum except the Year view dots, which are 28 pixels because 365 dots cannot be 44 pixels on a phone; the zoomed month view uses full-size night cards.
- Eff 15 Keyboard-safe check-in sheet: the viewport says interactive-widget resizes content, and the note field scroll waits for the keyboard to finish opening.
- Eff 16 Safe-area audit: the credits tap line, the lightbox, and the credits overlay now clear the notch and home indicator.
- One new local-only key, cd_lite. No new Firebase writes, no film data changes in this phase.

## Phase 31: Flip overflow fix and text-first check-in buttons (December 3, 2026)

A bug fix from Daniel's screenshot of Tonight on Dec 17, swapped to the alternate You've Got Mail (1998). Keller is coming over that night to watch movies, so this went out the same day.

- The alternate's stream line rendered on top of the flip hint, and the Check JustWatch link rendered on top of the big marquee title. Cause: the flip-back face carried three caption lines (title, stream, JustWatch) while the front face carries one, and the back face is absolutely positioned to the front face's height, so the two extra lines overflowed visibly below the flip. Fix: the back face holds only poster plus title cap, the same shape as the front, and the stream and JustWatch link render in a normal-flow line below the flip, only while swapped, so nothing can overlap at any width. The film page never had this problem (all flow layout, no flip) and is untouched.
- The three icon-only buttons in the check-in cluster are plain text now: Check in / Edit check-in, Flip to the alternate / Flip to the main film, Back to tonight. The do-over dice and the photo and video buttons stay icons. The actions row wraps and the text buttons grow to fill it, so the labels fit at 360 pixels.
- No new storage keys, no new Firebase writes, no film data changes in this phase.

## Phase 32: Reliability gates for tonight (December 3, 2026)

The film-page overlap bug from Phase 31 is what started round 2, so the first round 2 phase makes sure a bug like it can never ship again. Five reliability gates, no pixels changed: the assembled file is byte-identical to Phase 31 (506,622 bytes).

- Overlap guard (Eff 1): validate-v2.js section 42 renders Tonight and the film page at 360px wide in a layout model and fails the build if any two text blocks overlap. The overlap guard checks the flip-back face never carries more caption lines than the front face on any of the 90 nights, and every absolute-positioned text block must fit inside its positioned container. Proven by a scratch test: the Phase 31 overlap reintroduced in a scratch copy was caught by the gate before anything shipped.
- Harness on the assembled file (Eff 22): every harness refuses to run on anything but couch-dimension-site/index.html (assembled backups stay runnable for regression checks), and section 42 verifies the assembled file is exactly head plus data plus middle plus app plus tail, so a part that assembles wrong is caught.
- Pre-push checklist (Eff 23): pre-push-checklist.json names the four enforced items (harness green, film data byte-identical, zero em dashes, hosts allowlisted), and build-v2p32.py reads it and refuses to proceed when any item fails.
- Reduced-motion gate (Eff 13): every animation in the page must ship with a reduced-motion rule covering its selector. All 21 animations are covered today, so the gate passes and any new animation without a rule fails the build.
- Label audit (Eff 12): any button whose visible text is empty or emoji-only must carry a non-empty aria-label. No violations today; the one runtime-filled button, the ambience button, gets its text label from renderAmbienceBtn.
- No new storage keys, no new Firebase writes, no film data changes in this phase.

## Phase 33: Tonight loads fast and offline (December 3, 2026)

Tonight is the screen that has to work on a bad night, so this phase makes it fast and offline-proof, with a first-load budget that fails the build if it ever slips.

- First-load budget (Eff 2): Tonight must render in under 2 seconds, measured in the harness as the assembled file size at a stated 3 Mbps slow-connection reference plus the measured Tonight render time in the harness environment, and the build fails if it does not. Stated plainly: that is a harness-environment proxy, not a device measurement, and on a 1.6 Mbps Slow 4G link the same file would take about 2.5 seconds to transfer alone, so the budget is defined at the 3 Mbps reference.
- Blur-up posters (Eff 3): Tonight's front poster and the film page hero show the same poster at 20 pixels wide from the same Wikimedia host as a soft preview while the full poster loads, so the layout never jumps. Every other poster stays a single request, and the box was already reserved by the width and height attributes plus aspect-ratio.
- Tonight works offline (Eff 4): the page registers the same service worker file separately from the VAPID-gated push registration and posts tonight's poster and still to it; the worker caches them offline-first under a cache named for tonight's date. The worker only serves the cache while its date is still today in America/Chicago and deletes older tonight caches on activate, so yesterday's film can never show after midnight. A hidden Mystery Night is never cached, because its poster URL would name the film.
- Fonts without shift (Eff 20): no webfont is fetched, which would cost the first-load budget on a slow connection. The display face resolves from fonts already on the device through local() with font-display: swap, and the titles carry font-size-adjust matched to that face, so the fallback occupies the same box while the face swaps in.
- Size warning (Eff 14): the build script warns when the assembled file crosses 650KB. The file is under the line today.
- No new storage keys, no new Firebase writes, no film data changes in this phase. The reduced-motion gate still passes: nothing new animates.

## Phase 34: Health, honesty, and how to reach us (December 3, 2026)

The site now says plainly how healthy it is, when it was last checked, and how to reach Daniel when it breaks, and it keeps a plain page standing by for the night the app itself fails to load.

- Static fallback (Eff 21): tonight.html is a separate small static page, generated from the same film data at build time, never hand-written, so it always names the current night: tonight's film and where to watch. A hidden Mystery Night stays secret on it, no title and no stream line. A build date with no film says plainly the next month's list is not built yet and invents nothing. It has no script and no external host, and About links to it.
- Health line (Eff 18): About shows one health line with a plain yes or no for each of rules pasted, budget alert set, and sender deployed. Honest today: all three are still No until Daniel does the console steps, so nothing here claims they are done.
- Last verified line (Eff 15): About carries a last verified line naming the date the whole site was last checked end to end: Dec 3, 2026.
- Report a bug (Eff 5): a button in About opens a pre-addressed email to Daniel, a plain mailto link, with the screen you are on and today's date filled in. The link refreshes on every screen change.
- What is new (Enh 27): About gets a what is new section, updated per push, listing the last three changes in plain words.
- No new storage keys, no new Firebase writes, no film data changes in this phase. The reduced-motion gate still passes: nothing new animates.

## Phase 35: Sync you can trust (December 3, 2026)

The offline queue now says when it is done, errors say plainly what went wrong, deletes ask first, the check-in sheet keeps an unfinished note, slow loads turn Lite mode on once, and the sheet traps focus while it is open.

- All caught up tick (Eff 19): when the offline queue drains from non-empty to empty, the drawer shows a quiet tick: All caught up. Everything is synced. An empty queue on first load shows nothing, so the tick always means something just finished syncing.
- Plain-word errors (Eff 6): error toasts say what happened in plain words instead of failing silently. The photo did not save, try again. The check-in did not save, try again. A failed check-in push, a failed photo or video upload, and a failed photo encode all toast through one plain-word map.
- Confirm before you delete (Eff 7): the delete button in the check-in sheet only asks. The confirm names the player, the night, and the film, and nothing is deleted until it runs. Removing a player already had its confirm and still names the player first.
- Sheet drafts (Eff 8): closing the check-in sheet mid-note saves a draft in cd_checkin_draft, localStorage only, never synced to Firebase, and offers it back the next time the same player opens the same night. Saving the check-in discards the draft. A saved entry wins over a stale draft.
- Auto Lite mode (Eff 9): if the page loads slowly (over 3 seconds, measured at the window load event), Lite mode turns itself on once per device, guarded by cd_lite_auto, and says plainly why. The manual toggle still works after it fires.
- Focus trap (Eff 11): tab order follows the visual order on every screen, no positive tabindex anywhere. The check-in sheet takes focus when it opens, traps Tab while it is open, and returns focus to the element that opened it when it closes.
- Two new storage keys in this phase, both local only: cd_checkin_draft and cd_lite_auto. No new Firebase writes, no film data changes. The reduced-motion gate still passes: nothing new animates.

## Phase 36: Now Playing stays fresh, pushes stay quiet (December 3, 2026)

The daily theater check drops stale showtimes, unchanged days never trigger a push, the build refuses a film list change outside a monthly build, every push is verified live, and the drawer search finds months and screens too.

- Passed showtimes drop off (Eff 16): the Now Playing checker drops a matched showtime once its time has passed in America/Chicago, so a stale showtime never displays. The business-date filter already dropped whole past days; the time filter drops passed times within today. AFS entries carry date ranges only, no times, so they are unaffected. Proven by test-now-playing-p36.py against a fixture.
- No-op pushes stop (Eff 17): the checker bakes its result into the site data (parts/data.js, the NOW_PLAYING literal) only when the matches changed. The comparison is on the matches list only, never on checkedAt, which changes every run. An unchanged match set leaves parts/data.js untouched, so unchanged days never trigger a push. Proven by the same fixture test: an unchanged match set leaves the file byte-identical with its mtime alone.
- Data change guard (Eff 24): the build script compares the film data slice against the previous backup (index-pre-v2p35-backup.html) and refuses to push if it changed without --monthly-list-build. NOW_PLAYING sits outside that slice on purpose, so a checker bake never trips the guard.
- Live verify step (Eff 25): after every push, run python3 build-v2p36.py --verify-live. It fetches the repo file from raw.githubusercontent.com and the live page from GitHub Pages, both fresh, and compares sha256 values against the local pushed files, for index.html and tonight.html. A repo file that differs from the local file fails at once. A live page that differs is retried 6 times, 30 seconds apart, to cover the Pages rebuild lag, then fails loudly rather than passing silently.
- Drawer search finds screens (Eff 10): the drawer search also matches month names and themes (December, Christmas, Bleak and Weird) and screen names (Diary, Wheel, Scoreboard), not just film titles. A month hit opens that month, the landing view for a month whose list has not landed yet. A screen hit opens that screen. The Wheel lives on The Game screen, so a Wheel hit opens The Game; About opens The Game scrolled to About.
- No new storage keys, no new Firebase writes, no film data changes. The reduced-motion gate still passes: nothing new animates.

## Phase 37: Tonight, one tap away (December 3, 2026)

Tonight is one tap away from everywhere: a sticky Tonight button follows you, the reel jumps straight to tonight's trailer, the trailer plays right on Tonight, Months pins tonight at a glance, and the month landing counts the nights left.

- Sticky Tonight button (Enh 1): a Tonight button follows you on every screen except Tonight itself, where it would point at the screen you are already on. It is fixed above the tab bar (96px plus the safe area, 88px at 360px wide), capped at 170px wide, so it never covers the tabs or spans the screen at phone width. It uses the existing data-screen routing, so one tap opens Tonight from anywhere.
- Tonight only shortcut (Enh 15): the coming attractions reel gains a Tonight only button that jumps straight to tonight's trailer, skipping the rest of the week. It only shows when tonight's film has a real official trailer and is not a hidden Mystery Night. Tonight is Dec 3 and The Muppet Christmas Carol has no official trailer, so the shortcut is honestly absent tonight; a night with no trailer never shows it and never fakes one.
- Trailer in place (Enh 16): the trailer button on Tonight plays the trailer in a small inline player right on Tonight, through the same tap-to-play facade the film page uses: poster first, the embed loads only when you tap Play trailer, nothing auto-plays. A night with no trailer shows no player at all. The film page keeps its own facade and its trailerAuto path, untouched, and the check-in cluster keeps Phase 31's text buttons.
- Tonight at a glance (Enh 8): Months pins a card at the top with tonight's film, its stream line, and both players' check-in state, read from each player's own diary. A hidden Mystery Night shows only its name and the check-in states, never the film or the stream line. The card refreshes with every renderAll.
- Nights left card (Enh 24): the month landing shows how many nights are left and the next unwatched night as a big card. Nights left means nights from tonight through the end of the month that the current player has not checked in yet. Hidden Mystery Nights are skipped and never named; once the 13th is revealed it counts like any night. Only live months get the card. On Dec 3 with an empty diary, December shows 28 nights left with Dec 3 next.
- No new storage keys, no new Firebase writes, no film data changes. The reduced-motion gate still passes: nothing new animates.

## Phase 38: The check-in sheet, better (December 3, 2026)

The check-in sheet got better in five small ways: the stars are big at the top so rating takes one tap, the film's poster sits at the top so you never rate the wrong night, swapping shows a preview card first, a swapped night says so plainly on Tonight, and you can attach a photo after you rate.

- One-tap stars (Enh 2): the five stars sit at the top of the check-in sheet, right under the poster and ahead of the note and the media section, at 52px with 2rem stars, so rating takes one tap and no scroll.
- Poster on the sheet (Enh 3): the film's poster shows small (120px) at the top of the sheet, the shown film's real poster, so a swapped night shows the alternate's poster and you never rate the wrong night.
- Swap preview (Enh 4): before you swap, a card shows the film you are swapping into, its poster, its real stream line, and its trailer button when one exists on file. No alternate in the verified data has an official trailer on file, so the card says so honestly instead of faking a button; the button is proven on the flip-back branch, where the target is a main film with a trailer. A hidden Mystery Night never gets a preview, because the preview would name the film. The preview gate lives in the tap path; the Flip button, the film page Swap button, and the Watch the alternate tonight button all show the preview first, and the confirm button runs the same swap as before. Phase 31's text labels are kept everywhere.
- Swapped night label (Enh 5): a swapped night says so plainly at the top of Tonight, before the poster, with the alternate's name and its real stream line from the verified data, never invented and never buried in a toast. The old Swapped in badge stays where it was.
- Attach a late photo (Enh 28): once a night is rated, a row right under the stars offers Add a photo to this check-in, so a late photo still lands on the right night. An already saved check-in with no photo says so plainly; one with a photo says a new one replaces it. The photo still goes through the existing reaction capture path and saves with the check-in, the same as before.
- No new storage keys, no new Firebase writes, no film data changes. The reduced-motion gate still passes: nothing new animates.

## Phase 39: The Diary, deeper (December 3, 2026)

The Diary got deeper in five ways: you can edit your stars and note from a diary entry, tap a month name to jump to that month, search finds words from your notes, every entry shows its genre tag, and any entry has a watch it again shortcut to the film's page.

- Edit from the diary (Enh 6): your own diary entries have an Edit check-in button that opens the same check-in sheet, so you change your stars and note there and save through the same saveCheckin as the sheet, never a second write path. The button only renders on your own diary, and the edit refuses anyone else's entry, so you can never edit the other player's check-in.
- Diary month jump (Enh 9): month names at the top of the Diary jump straight to that month's entries, and the entries are grouped under month headings (December 2026, January 2027, February 2027). The jump row only shows when the diary holds more than one month.
- Diary search finds notes (Enh 10): diary search covers note text and one-liners, not just film titles. The search box says so now: Search titles and notes.
- Genre tags in the diary (Enh 26): every diary entry shows the film's genre tag next to the title, taken from the film data already in the file, main or alternate, never invented. A hidden Mystery Night shows no genre, because it shows no title either.
- Watch it again (Enh 29): any diary entry has a Watch it again shortcut that jumps to that film's page with the stream line ready. For a swapped night that is the film actually watched, the alternate, which is already the hero on that page, and its stream line is the one shown as the stream line, with the page scrolled to it. A hidden Mystery Night never gets the shortcut: it goes to Tonight to be revealed first, like every other hidden film link.
- No new storage keys, no new Firebase writes, no film data changes. The reduced-motion gate still passes: nothing new animates.

## Phase 40: Film pages, deeper (December 3, 2026)

Film pages got deeper in five ways: tomorrow's film waits at the bottom of every film page, both players' verdicts sit side by side once both have checked in, the check-in sheet shows the other player's note, a guessed still opens full screen, and night notes count down from 140 as you type.

- Up next tomorrow (Enh 17): every film page ends with an Up next tomorrow card for the next night's film, with its date and stream line and a tap to its page. A hidden Mystery Night stays secret there: the card says only Mystery Movie Night, never the title, and offers no tap to a page that does not open. The last night of the year says so plainly instead of inventing a next night.
- Verdicts side by side (Enh 30): once both players have checked in for a night, the film page shows both verdicts side by side, each with the player's name, stars, and one-liner, read from the diary entries already on file. Before both have checked in it shows nothing, so nobody's half of the night is shown alone.
- Read their note (Enh 23): the check-in sheet shows the other player's one-liner for that same night once they have checked in, so you can read it while writing yours. Nothing shows before they check in, and never a note from another night.
- Still reveal (Enh 14): after you guess in Guess the Still, the still opens full screen in the existing lightbox, so you can actually look at the frame. The lightbox has a plain Close button, and the result below the frame keeps a button to open it again.
- Note counter (Enh 22): night notes show a 140-character counter that counts down as you type in the night-notes field, so the cap never surprises you.
- No new storage keys, no new Firebase writes, no film data changes. The reduced-motion gate still passes: nothing new animates.

## Phase 41: Both on the couch (December 3, 2026)

Both players can tell when the other one is on the couch now: Tonight shows a both here badge when the other player has the site open, a gentle toast says they are on the couch when they arrive, and a film page with a trailer offers to watch it together. The Scoreboard shows who leads this month, and swapped nights glow orange in the Year mosaic.

- Both on the couch (Enh 7): when both players have the site open at the same time, Tonight shows a both here badge with a green dot, read from the presence heartbeat. It says only that the other player has the site open too, never what they are doing. When nobody else is here, the badge stays hidden.
- Keller is here toast (Enh 21): when the other player opens the site while you have it open, a gentle toast says they are on the couch, with the site open too. It fires at most once per page load, and it stays quiet while sound is muted. It never claims they are watching anything.
- Trailer together cue (Fun 27): when both players are on the same film page and the film has an official trailer, a banner says the other player has the site open too and offers to watch the trailer together, with a tap on Play trailer below. A film with no official trailer shows no banner, and a hidden Mystery Night never gets one. The banner appears when the other player arrives, without needing a re-render, and goes away when they leave.
- Monthly race (Enh 11): the Scoreboard shows who leads this month, next to the season totals, computed from that month's check-ins and never stored. Tonight's month is the race month. A tied month says dead even, and a month with no check-ins yet says plainly the race starts tonight.
- Swap glow (Enh 25): the Year mosaic marks nights you swapped with an orange glow, so swaps are visible at a glance, and the legend names it. The glow reads the existing swap state, a diary entry or cd_swaps, never a new write.
- Size warning line moved (Eff 14): the warning line moved from 550KB to 650KB. It is a warning, not a gate: the build only warns when the assembled file crosses the line, and the real first-load budget (Tonight under 2 seconds) still passes, at 1,513ms with 487ms spare. The file grows about 5.5KB per phase and the seven remaining round 2 phases will reach about 615KB, so 650KB covers the rest of round 2. The 2 second first-load budget stays the hard gate.
- No new storage keys, no new Firebase writes, no film data changes. Presence still writes only the heartbeat it already wrote, and reads only the presence docs it already read. The reduced-motion gate still passes: nothing new animates.

## Phase 42: Scoreboard, badges, and the honest nudge (December 3, 2026)

The Scoreboard now explains itself: tap any badge to see what it is, how it was earned, and the date it was earned. The Wheel remembers its last pick, a stale stream line asks to be checked again, an offline check-in shows a Synced tick once it lands, and the 7 PM reminder gets a second chance at 8 PM.

- Badge gallery (Enh 12): every badge on the Scoreboard is now a tappable button. Tap one and a detail card says what the badge is, how it was earned (the night and the film), and the date it was earned, read from the check-in that earned it. A swap recorded only in the swap list has no date on file, and the card says so plainly instead of guessing one. A hidden Mystery Night never leaks its film in the detail. Close returns to the Scoreboard.
- Last spin (Enh 13): the Wheel shows what it picked last time and when, under the spin buttons on the Game screen, so a re-spin is a choice, not a mystery. Spins for both are labeled as such. No last-spin record existed before this phase, so the Wheel now keeps its last pick in one new local-only key, cd_last_spin, and a Wheel that has never spun on this device says so plainly.
- Stream freshness nudge (Enh 18): when a stream line is more than 30 days old, it gets a check again nudge naming how many days old it is and when it was checked, computed from the checked date already on the line. December and January say Checked Dec 2, 2026, so they are 1 day old today and show no nudge. February has no checked date and already says its streaming is still to be verified, so it gets no nudge either.
- Synced tick (Enh 19): a check-in that was queued offline gets a visible Synced tick on its Diary entry once the queued write lands, tracked in one new local-only key, cd_synced, one tick per check-in. A check-in that went straight to the cloud gets no tick, and the tick never claims anything about the other player's device.
- Second reminder (Enh 20): the 7 PM reminder fires again at 8 PM if tonight is still unwatched and the site is open, on the same rules as the 7 PM one: once per page load, hides after check-in, Mystery Night stays secret. The 8 PM timer is scheduled only when 8 PM is still ahead. A dismiss at 7 PM holds through 8 PM.
- Two new local-only storage keys (cd_last_spin, cd_synced), no new Firebase writes, no film data changes. The synced tick reads the offline queue drain only. No new animation, so the reduced-motion gate still passes.

## Phase 43: Saturday double features (December 3, 2026)

Saturdays get a second act: the alternate gets its own second showing check-in, one Saturday a month the duel becomes the Couch Olympics, the intermission card asks a trivia question and offers a surprise snack, and after the end credits a big clap button plays applause.

- Double feature mode (Fun 17): on Saturdays, Tonight offers the alternate as a second showing with its own check-in card. The second check-in is a record on the same diary entry, saved through the same check-in save path on the same Firestore doc, never a second write shape, and the night still counts once for points and streaks. The second showing is the film not being watched as the main one: the alternate on a normal night, the main film on a swapped night. It needs the main check-in first, and the card says so plainly. A hidden Mystery Night never gets a second showing card, because the card would name the other film. The Diary shows the second showing under the night's entry.
- Couch Olympics (Fun 28): one Saturday a month, the last Saturday (Dec 26, Jan 30, Feb 27), the duel becomes a three-event games night: Guess the Still, the Wheel, and tonight's trivia. The combined tally shows on the Scoreboard, computed from the games and never stored: it lives only in memory while the page is open and resets on reload. Each event is worth one point: a right guess, a spin of the Wheel, a right trivia answer. The duel stays a normal duel on every other Saturday.
- Intermission trivia (Fun 23): during the intermission card, one trivia question from tonight's film, answered by tapping, no score. The question is the shown film's year, the first line of the trivia already on file for the film, never invented; the wrong answers are other films' years from the same list.
- Intermission surprise snack (Fun 8): the intermission card offers one random snack rain while you wait for the next night, picked from the Snackdex entries already logged on this device. If nothing is logged yet, the card says so plainly instead of inventing a snack.
- Applause button (Fun 10): after the end credits roll, a big clap button plays applause and shows both players clapping. The sound is synthesized under the same mute switch, the clapping display is static text with no animation, and tapping the clap button never skips the credits by accident.
- No new local-only storage keys, no new Firebase writes or collections, no film data changes. The second showing rides the existing check-in doc; the local rules file allows the optional second field (local only until Daniel pastes it). No new animation, so the reduced-motion gate still passes.

## Phase 44: Tonight comes alive (December 3, 2026)

Tonight starts like a screening: a 5, 4, 3, 2, 1 countdown with a gong, lights down to near black except the poster, a fake remote, a big pause button, and a reel change between the film page and Tonight.

- Starting soon countdown (Fun 1): tap Start the film on Tonight and the night counts down 5, 4, 3, 2, 1, then a gong sounds and the card says Enjoy the film. The gong is synthesized WebAudio under the same mute switch as every other sound. Under reduced motion there is no ticking: the card jumps straight to Enjoy the film. A hidden Mystery Night gets no countdown and no Start button, because the countdown would name nothing and the night stays secret.
- Lights down mode (Fun 2): one tap dims the whole page to near black except the poster, a second tap brings the lights back up. The dim is an overlay that never takes pointer events, and the poster, the check-in row, the pause button, the remote, and the countdown card all sit above it, so the check-in controls stay bright and reachable while the lights are down.
- The remote control (Fun 4): a fake remote on Tonight with play, pause, and rewind. Play starts the countdown, or resumes if the night is paused; pause freezes the countdowns and silences the sounds; rewind plays the VHS strip backwards, stepping through the nights already watched, newest to oldest, and says so plainly when nothing is watched yet.
- The pause button (Fun 26): a big pause button on Tonight that freezes the countdowns and silences the sounds while somebody goes for more popcorn. It writes the same shared pause state as the remote pause button, never its own flag, so the countdown, the pause, and the remote's pause all freeze the same three timers: the starting soon countdown, the intermission countdown, and the New Year's Eve countdown.
- Reel change (Fun 24): a little reel-change animation between the film page and Tonight, like a projector swapping reels. It is a 600ms overlay on top of the new screen, so the move itself is instant, and a tap on it skips it at once. It never plays at all when motion is reduced.
- No new local-only storage keys, no new Firebase writes or collections, no film data changes. Two new animations (countdown pop, reel spin), both covered by the Phase 32 reduced-motion gate.

## Phase 45: Couchie plays (December 3, 2026)

Couchie gets playful: a pillow fight on Tonight, a once-a-night snack tax, a new trick every week, a goodbye wave when the night is done, and a gentle couch creak while the site sits idle.

- Pillow fight (Fun 5): tap Couchie on Tonight and a pillow flies across the screen; tap again and one flies back. Taps only, no score, no stored state, just one in-memory direction flag that flips every tap. Under reduced motion there is no flying pillow, just a quiet toast that says so.
- Snack tax (Fun 20): once a night, the first snack rain of the night ends with Couchie stealing one snack, eating it with a crunch, and looking innocent. The tax is date-keyed on one local-only key, cd_snack_tax, so it happens at most once per night per device, and it never touches the Snackdex counts: the rain is logged exactly as before, nothing is taken back. After the tax, Couchie's line on Tonight gains a second sentence, "Couchie stole a snack. Who, me?", until the next night. The tax sends no toast of its own, so it never clobbers the check-in toast.
- Couchie learns a trick (Fun 25): once a week Couchie does a new trick on Tonight, a small rotation of three animations: roll over, play dead, shake. The trick rotates by week number, date-seeded, so both players see the same trick all week, and Tonight says plainly which trick it is this week. Under reduced motion the trick is words only, no animation.
- Goodbye wave (Fun 30): when both players have checked in for the night, Couchie waves from the Scoreboard, a small waving animation with the line "Couchie waves goodnight. That is a wrap for tonight." It reads tonight's diary entries for both real players, so it shows only on a night both of them checked in on, and never when only one player is on the couch.
- The couch creak (Fun 18): a random gentle creak sound while the site sits idle, like a real couch settling. A 60-second ticker checks every minute and only sounds after a full minute with no tap, at most once every three minutes, never while a countdown is running, never while a trailer is playing, and always through sfx under the global mute. The creak is synthesized WebAudio, low and gentle, no audio file.
- One new local-only storage key, cd_snack_tax. No new Firebase writes or collections, no film data changes. Four new animations (trick roll, trick dead, trick shake, pillow flight, plus the goodbye wave), all covered by the Phase 32 reduced-motion gate.

## Phase 46: Snacks and tickets (December 3, 2026)

After check-in the night gets a refill, a ticket, and a fuller bucket; Months gets a candy jar and December gets a popcorn garland.

- Popcorn refill (Fun 3): after check-in, a Refill the popcorn button on Tonight rains a second round of snacks through the existing snack-rain path, the same bits as the concession shelf (popcorn, candy, drink, reel, star), twelve at a time, logged in the Snackdex the same way. The button only shows once the current player has checked in, with the line "The first bucket never survives the opening scene."
- Popcorn bucket meter (Fun 14): a bucket on Tonight fills as snacks rain, reading the existing all-time snack counter (cd_snack_rain), so the fill is the total mod 100. At 100 it overflows with a party, confetti plus an emoji storm plus a fanfare, then starts again from the remainder. The overflow is detected by the floor crossing inside snackRain, so it fires once per crossing, and the party sends no toast of its own, the same lesson as the Phase 45 snack tax, so it can never clobber the check-in toast. The meter line says plainly it overflows with a party at 100 and then starts again. Under reduced motion the overflow still resets the fill but creates no fx element, and the fill transition is stilled.
- Movie night ticket (Fun 6): after check-in, Tonight shows a movie night ticket stub for the night with the film actually watched (the alternate on a swapped night), the real date, and both players' real names, read from the diary entry and the player list, never invented. Save ticket keeps it through the existing canvas share-card path, local only: a yellow ticket with a dashed perforation line, the film, the date, both names, and ADMIT TWO. No check-in means no ticket, and a hidden Mystery Night never gets one.
- The candy jar (Fun 7): the month landing on Months shows a jar with one candy per checked-in night in the month, counted from the diaries (distinct nights with at least one real player's entry), never invented, with a line saying how many of the month's nights so far.
- Popcorn string garland (Fun 29): in December only, a garland of popcorn sits across the top of Tonight and grows one kernel per checked-in December night, counted from the diaries the same way. Other months get no garland.
- No new storage key, no new Firebase writes or collections, no film data changes. No new animation, so the Phase 32 reduced-motion gate still passes untouched.

## Phase 47: The screening room (December 3, 2026)

The couch becomes a screening room: a blanket fort with fairy lights, a projector flicker while the trailer plays, an usher who greets you once a night, a poster glow in the film's genre color, and a blanket mode for late nights.

- Couch fort mode (Fun 9): a Couch fort switch in the menu wraps the page in a blanket-fort frame with fairy lights across the top, CSS and emoji only, no new assets. The toggle is remembered on this device under a new local-only key cd_fort, like the film grain and Lite toggles.
- Projector flicker (Fun 11): while the Tonight trailer plays, a subtle projector flicker runs over the poster, a white overlay with a stepped opacity animation. It starts the moment the trailer embed loads and stops the moment the trailer closes: showing the facade again removes it, and every Tonight re-render removes it too, which is exactly when the embed leaves the page. Under reduced motion the overlay never animates, covered by the Phase 32 reduced-motion gate.
- The usher (Fun 12): on first open of a night, a little usher greets you with one line tied to the shown film's genre, then steps aside. The greeting is a normal-flow card at the top of Tonight with a Step aside button, never an overlay, so it can never block a control. The seen nights live in one new local-only key cd_usher. A hidden Mystery Night gets the plain greeting, which names no film and no genre, and a swapped night greets with the alternate's genre.
- Genre glow (Fun 19): Tonight's poster glow takes the shown film's genre color, so horror nights glow red and romance nights glow pink, action orange, musical magenta, animated cyan, comedy yellow, fantasy and gothic purple, drama blue. A film with no mapped genre keeps the default blue glow, never an invented color. A hidden Mystery Night has no flip at all, so it never gets a glow.
- The blanket (Fun 16): a late-night switch in the menu that softens the colors and lowers the sounds for the second film of the night. It is a manual toggle, not automatic by time. The colors soften through CSS variable overrides and the sounds lower through a 0.5 multiplier inside sfx, so check-in sounds stay audible and are never muted entirely. It lives in one new local-only key cd_blanket.
- Three new local-only storage keys (cd_fort, cd_blanket, cd_usher), no new Firebase writes or collections, no film data changes. One new animation (projector flicker), covered by the Phase 32 reduced-motion gate.

## Phase 48: The after-show (December 4, 2026)

The after-show: a Marvel-style stinger after the end credits, a gag director credit picked in the check-in sheet, a 10-second singalong on musical nights, and a confetti cannon for a 7-night streak.

- The after-credits scene (Fun 15): after the end credits roll and the applause card shows, one more gag line appears, like a Marvel stinger, for anyone who stays to the end. The line is stable per night, picked from eight couch gags by the night itself, so both players see the same one. The credits roll itself never carries it, and under reduced motion it appears at once with no animation and no sound. Closing the credits clears the timer, so a skipped night never gets a late stinger.
- Director for a night (Fun 22): the check-in sheet lets you pick a gag director credit, The Couch, The Popcorn Kernel, The Fridge Hum, The Remote Control, The Blanket Fort, The Snack Shelf, or The Couch Cushions, and it shows on the end credits as Directed by. It lives only in memory: it resets every time the sheet opens, no storage key and no check-in field ever carries it, and the picker hides on a second showing, which never rolls credits.
- Singalong mode (Fun 13): on musical nights, the check-in sheet offers a 10-second singalong, for singing the chorus. It records through the existing capture path, the same recorder and the same video reaction save as the Confessional, with the cap set to 10 seconds and the take saved as the check-in's video reaction. A non-musical night never sees the offer, and stopping resets the cap to 30 seconds.
- Confetti cannon (Fun 21): on a 7-night streak, a confetti cannon button appears on Tonight under the streak line. One tap fires the existing confetti and an emoji storm with a fanfare, one glorious mess. Below 7 nights there is no button at all. Under reduced motion it fires a quiet toast instead of a mess, and the fanfare travels through sfx, so the mute switch silences it.
- No new local-only storage keys, no new Firebase writes or collections, no film data changes. No new animation, so the Phase 32 reduced-motion gate still passes untouched.

## Phase 49: Bonus Watch (December 4, 2026)

Bonus Watch: log an off-list film for any live night, found through a keyless Wikidata search. A bonus watch never replaces the night's film and never counts for points, streaks, badges, duels, or the verdict wall. The curated list stays the product: same film, same night.

- Search: type a title, pick a result, log it. The search runs against Wikidata's API, which needs no key, and the title and year come from the result, never typed freehand. A song or a book with the same name never passes: the result must be a film, checked against its Wikidata type, and must carry a release year. No artwork: Wikidata has no poster for most films.
- Storage: a new Firestore collection bonusWatches, doc id set__day__playerId__millis, with the same offline queue and optimistic render as night notes. The local firestore.rules file gains the bonusWatches shape; it is not emulator-tested yet, same as the Phase 24 nightNotes update. Removing your own bonus watch writes a tombstone, like a deleted check-in.
- Diary: bonus entries render under their night, clearly marked as a bonus watch, off-list. A night with a bonus watch but no check-in still appears in the Diary, and the text filter finds a bonus title. Bonus watches never enter points, streaks, badges, duels, or the verdict wall, and never change the night's film anywhere.
- Mystery Night stays secret: the bonus box never names the night's film, and a hidden night's film page shows no bonus button at all. The bonus button on Tonight shows on a hidden night too, because logging a bonus reveals nothing about the night's film.
- No new local-only storage keys, no film data changes. The TMDB key stays in the vault and never enters the site.
- **Phase 49 follow-on (genre tags, theme check, stars and photo), live Dec 6.** Before the first push, Daniel asked for three additions, all in this file: (1) the search shows the film's genre tags, fetched from the same Wikidata lookup (P136, resolved with one batched label call, never one call per film); a pick whose genres do not fit the month's theme asks "This does not look like it fits the theme. Log it as a bonus watch anyway?" and only logs on confirm. (2) After picking, a small form requires 1-5 stars and a photo before the Log button works; the photo is re-encoded plain to JPEG (max 1200px, quality 0.85, no filter or frame) and uploads to the existing reactions/{player}/{month}/{day}/{timestamp}.jpg path; the bonusWatches doc carries the stars and the photo URL, and stars and a photo thumbnail show in the bonus box and on the Diary bonus line. (3) The counting rule stays as approved: a bonus watch logs and never moves points, streaks, badges, duels, or the verdict wall. The offline queue keeps working: a queued bonus entry carries the stars and genres, and the photo waits as its own bonusPhoto queue item. The local firestore.rules bonusWatches shape gains the optional stars (int 1-5), photoUrl (firebasestorage.googleapis.com URL), and genres (list, max 5) fields. No new hosts, no new storage keys, no change to the night's film, points, streaks, badges, duels, or the verdict wall. This is not Phase 50: Phase 50 is player profiles, built after this went live. Photo picker fix, live Dec 6: the photo button is now a label for the file input, so the picker opens on iPhone with a real tap instead of a scripted click; the input keeps the file-hidden class.

## Phase 50: Player profiles

A read-only profile per player, approved Dec 4 at Keller's ask: nights watched, points, title, badges (earned ones open the same Phase 42 detail), five-star films, and recent check-ins. Entry points: the player name on the Scoreboard, a Profile button next to each name in the menu, and a View profile button in the Diary header; a Back button returns to where you came from, and an Open full diary button opens that player's diary. Everything is computed from data already in the app. No logins, no accounts, no new Firebase writes, no new collections, no new storage keys. A hidden Mystery Night never leaks its title in someone else's profile, the same rule as the Diary. No change to the night's film, points, streaks, badges, duels, the verdict wall, or Bonus Watch. The file-size warning line moved from 650KB to 700KB (Eff 14, moved in Phase 41 from 550KB to 650KB); the first-load budget check still passes. This is a view, not the gated v3 logins/profiles system.

## Phase 51: Bonus Watch counts

Daniel's rule change, Dec 6, 9:47 PM, corrected 9:50 PM: a bonus watch whose genre tag fits the current month's theme counts as watched for that night, counts toward the streak, and counts for exactly 10 points, the same as one check-in. A night with both a check-in and a theme-fitting bonus watch is 10 points, not 20. An off-theme bonus watch (logged through the mismatch confirm) only logs, with no watched night, no streak, and no points. This supersedes the Phase 49 follow-on note (3), which said a bonus watch logs and never moves points or streaks; that note is kept as the Phase 49 record and not rewritten. A theme-fitting bonus watch saves to the Diary as a full entry, with its poster, stars, and a 10 points pill. Bonus watches get their own view, the Bonus shelf, with photos, stars, and posters. Posters come from the Wikidata P18 image where one exists, as a Commons thumbnail built from the file's MD5, keyless, on upload.wikimedia.org; most films have no P18, and then the view and the Diary say so honestly. The poster travels as a full thumb URL on the bonusWatches doc, and the local firestore.rules shape gains the optional poster field (a wikimedia commons thumb URL). Badges, duels, and the verdict wall stay check-in only. The one badge a fitting bonus watch can earn is Perfect week, through the streak; titles advance with the counted nights, because titles are nights. The monthly race, the Couch fill, the streak calendar dots, the Year mosaic glow, the both-watched list, and the five-star films list stay check-in only, by design. Mystery Night secrecy holds in the bonus view and the Diary. Eff 6: the harness fails the build if a Firestore collection the code writes has no matching block in the local rules file, and if the bonusWatches shape there does not match the fields the code writes. Eff 7, rewritten: the points guard fails the build only if an off-theme bonus watch can add points. Verified by validate-v2.js section 62. The assembled file is 687491 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

## Phase 52: Bonus flow, hardened

Eff 1: the bonus search shows the top five film matches instead of eight, so the pick list stays scannable; an intentional tightening from the approved list (the Phase 49 follow-on search used limit 8). Eff 2: bonus photos shrink to 1080px before upload, so Storage stays small; an intentional tightening (the follow-on re-encoded to max 1200px). Eff 3: genre labels cache in localStorage under cd_bonus_genres, so a genre fetched once never fetches again; only ids the cache does not know are fetched, and a failed labels fetch still returns the films with the labels the cache already knows. Eff 4: the harness tests the bonus flow end to end with mocked Wikidata, covering search, pick, confirm, stars, photo, and save. Eff 13: a failed Wikidata search says so plainly and offers a Try again button that re-runs the same search, instead of a blank box. Eff 17: the reduced-motion gate extends to the bonus confirm dialog and photo capture; the bonus flow ships no animation of its own, and the reduced-motion block names its selectors. The counting rule is unchanged: a theme-fitting bonus watch counts as watched, toward the streak, and for exactly 10 points; off-theme logs only. Mystery Night secrecy holds. Verified by validate-v2.js section 63. The assembled file is 689698 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

## Phase 53: Sync you can see

Eff 11: a bonus photo taken offline shows a Photo pending pill until it lands, in the Diary bonus line, the bonus box, the bonus-only Diary entry, and the Bonus shelf, because all of them render through bonusThumbHtml; the queue already exists from the Phase 49 follow-on, this phase adds the visible pill and proves the reconnect path in the harness. Eff 12: the drawer shows the last successful sync time in plain words (today, yesterday, or a short date), stamped in localStorage under cd_last_sync whenever a cloud write lands or a snapshot applies; the stamp never leaves the device. Eff 18: a build check verifies the month keyword lists match the live month themes, so a theme rename cannot silently break the fit check; the check pins BONUS_THEME_WORDS to the live themes and fails on a mismatched list. Eff 22: the pre-push checklist check that the bonus rules block matches the bonus code was already added in Phase 51 (Eff 6); this phase verifies it is present and enforced, it does not add it twice. Eff 23: the Bonus Watch explainer paragraph below. The counting rule is unchanged: a theme-fitting bonus watch counts as watched, toward the streak, and for exactly 10 points; off-theme logs only. Mystery Night secrecy holds. Verified by validate-v2.js section 64. The assembled file is 691759 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Bonus Watch today: log an off-list film for any live night from the bonus box on Tonight or a film page. The search is a keyless Wikidata lookup; the title and year come from the result, never typed freehand, and the pick must be a film with a release year. The search shows the film's genre tags, and a pick whose genres do not fit the month's theme asks first and only logs on confirm. Logging needs 1-5 stars and a photo; the photo is re-encoded to JPEG at 1080px and uploads to the reactions path. A bonus watch that fits the month's theme counts as watched, toward the streak, and for exactly 10 points, the same as a check-in; a night with both a check-in and a fitting bonus watch is 10 points, not 20. One that does not fit just logs. Fitting bonus watches save to the Diary as full entries with poster, stars, and a 10 points pill, and all bonus watches collect on the Bonus shelf with photos, stars, and posters from Wikidata P18 where one exists. A bonus photo taken offline waits on the device and uploads on reconnect, showing a Photo pending pill until it lands. Genre labels cache in localStorage under cd_bonus_genres. The code lives in parts/app.js (bonusSearch, bonusFitsTheme, BONUS_THEME_WORDS, bonusLogFromResult, bonusUploadPhoto, syncFlushBonusPhoto, bonusViewHtml) and the shape lives in firestore.rules as bonusWatches. No TMDB key anywhere; Mystery Night stays secret.

## Phase 54: Size discipline

Eff 5: the harness budgets size per screen, not just the whole file, so one heavy screen cannot hide inside the total. A screen is measured as its static shell plus the file regions of its render functions (a region runs from the function declaration line to the next top-level function declaration). Measured Dec 7, 2026: tonight 16,155 bytes, months 15,996, diary 10,941, board 6,337, profile 2,854, bonus 1,623, game 39,257, film 8,902, against budgets of 20,000, 20,000, 15,000, 10,000, 5,000, 5,000, 50,000, and 12,000. The mapping must cover every top-level render/show function, so a new renderer fails the build until it is assigned to a screen or to shared. Eff 8: the build script warns when one phase adds more than 15KB, so growth stays visible. Eff 9: the assembled file carries a build stamp comment naming the phase number and build date, for debugging live issues. Eff 25: the size report below breaks the file down by section, per push. Correction to the round 3 plan: the plan says this tooling lands after the first crossing in Phase 51, but no crossing has happened yet. Phase 51 landed at 687,491 bytes and Phase 53 at 691,759, both under the 700KB warning line. The counting rule is unchanged. Verified by validate-v2.js section 65. The assembled file is 691819 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 126,141 (18.2%), data 87,373 (12.6%), middle 1 byte, app 478,253 (69.1%), tail 17 bytes, script tags 34 bytes. Total 691,819 bytes, under the 700KB warning line by 24,981 bytes. Phase 54 adds 60 bytes over the previous live file (691,759 bytes).

## Phase 55: Faster everywhere

Eff 10: the service worker caches bonus search results for 24 hours, so a repeat search for the same title is instant. Freshness is judged from the cached response's Date header, and a failed refetch still serves the stale copy rather than an error. Eff 14: the service worker serves Wikimedia posters from an offline cache first, so the check-in sheet poster, the Diary thumbs, and the film page hero appear instantly on a repeat view; tonight's poster still goes through the date-aware tonight cache first. Eff 15: the Year mosaic renders only the visible months on open (the live months: December, January, February) and renders the rest on scroll or on the Show the rest of the year button; a filter other than All renders the whole year so the count stays honest. Eff 16: the Diary renders one month at a time, newest first, with the jump row as the pager; a filter that matches only another month moves the page there. Eff 24: the app detects a stale service worker and offers a one-tap refresh instead of serving old code (the Dec 6 lesson, when an open tab kept running pre-fix code after a push). The counting rule is unchanged. Verified by validate-v2.js section 66. The assembled file is 699529 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 127,018 (18.2%), data 87,373 (12.5%), middle 1 byte, app 485,086 (69.3%), tail 17 bytes, script tags 34 bytes. Total 699,529 bytes, under the 700KB warning line by 17,271 bytes. Phase 55 adds 7,710 bytes over the previous live file (691,819 bytes).

## Phase 56: Now Playing, honest

Eff 19: the Now Playing checker retries Violet Crown once a week and logs whether the endpoint changed shape. The first retry ran Dec 7, 2026: HTTP 200, 9,884 bytes, one script, no GraphQL mention, no previous fingerprint to compare, and still no stable feed, so Violet Crown stays honestly unavailable and no GraphQL queries are guessed. The next retry is due Dec 14, 2026. Eff 20: the checker records which Alamo houses were checked, so a missing house is visible in the log and in now-playing.json; the Dec 7 run checked all five houses, 5 of 5. Eff 21: the static fallback page lists the last three nights in case tonight's data is stale. Enh 27: the Now Playing card shows the nearest Alamo house by default with a house switcher for the other four; the default before any location is South Lamar, the house closest to South 1st Street, and a picked house is remembered on the device in cd_np_house. Enh 28: the card flags limited runs that play this weekend only, meaning every screening falls on the Saturday and Sunday of the current week. The counting rule is unchanged. Verified by validate-v2.js section 67. The assembled file is 705872 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 127,050 (18.0%), data 87,373 (12.4%), middle 1 byte, app 491,397 (69.6%), tail 17 bytes, script tags 34 bytes. Total 705,872 bytes, under the 700KB warning line by 10,928 bytes. Phase 56 adds 6,343 bytes over the previous live file (699,529 bytes).

## Phase 57: Profiles, deeper

Enh 4: each player's profile names their highest-rated film of the month, computed from check-ins; the month follows the current live month and falls back to the month of the latest check-in, and a tie breaks to the most recent night. Enh 5: the profile shows their longest streak of the year so far, counting consecutive calendar nights from the same dates the current streak uses. Enh 6: the profile names their most-watched genre, computed from the films they rated, ties broken alphabetically. Enh 22: Tonight counts the nights until the next Mystery Night, the 13th of a live month, without naming the film; once the last known 13th has passed, the line says so plainly. Enh 23: each month landing carries one line explaining why its films fit the theme, copy not data, true of the list for the live months and of the theme's rule for the months still to land. A hidden Mystery Night never leaks through any of the three: the favorite line uses the profile's hidden label, and a hidden film never counts toward another player's favorite genre. No new writes of any kind, no new storage key. The counting rule is unchanged. Verified by validate-v2.js section 68. The assembled file is 712140 bytes against the 700KB warning line; the line does not move in this phase (the round 3 plan recommends 800KB, Daniel has not chosen). Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 127,122 (17.9%), data 87,373 (12.3%), middle 1 byte, app 497,593 (69.9%), tail 17 bytes, script tags 34 bytes. Total 712,140 bytes, under the 700KB warning line by 4,660 bytes. Phase 57 adds 6,268 bytes over the previous live file (705,872 bytes).

## Phase 58: Bonus shelves everywhere

Enh 1: bonus watch photos join the Diary photo wall beside the check-in photos, so off-list nights show up in the wall too. Enh 3: the Scoreboard gains a separate tally of bonus watches per player that never mixes with points. Enh 7: Tonight shows how many bonus watches are logged for the night, next to the bonus box. Enh 11: the month landing shows a row of the month's bonus watches with their photos. Enh 12: the diary yearbook gains a bonus shelf page with the year's off-list films. Enh 13: the Verdict Wall names the month's highest-rated bonus watch beside the winning one-liner. A hidden Mystery Night never appears on any shelf: a bonus watch is an off-list film the player chose, and its night is named through bonusNightLabel, which says Mystery Movie Night while the 13th stays hidden. The yearbook itself had a pre-existing leak: its month list and five-star list printed the hidden 13th film title with no mystery check, so one player's check-in could expose the title to the other player before they revealed it on their own phone. This phase masks the list film title as Mystery Movie Night in the yearbook month list, the five-star list, and the swapped parenthetical, while swapped-in and alternate titles stay. Verified by validate-v2.js section 70. The Diary photo wall had the same pre-existing leak: its captions printed the hidden 13th film title with no mystery check, so one player's Dec 13 check-in with a photo could expose the title in the other player's Diary wall caption and alt text. This phase masks the caption as Mystery Movie Night for a hidden, unswapped night. Verified by validate-v2.js section 71. A report-only secrecy sweep after the photo wall fix found six more pre-existing leaks of the same class, and this phase closes all six. The Year mosaic cell label carried the raw title in its aria-label and title attributes, so hovering the Dec 13 dot showed the hidden film with no check-in needed. The film search masked the display label but matched against the raw title, so typing the hidden title returned a Dec 13 result and confirmed the guess. Both-watched history, swap history, the Verdict Wall entry title, and the diary filter haystack all used the raw list film title too. This phase masks the title as Mystery Movie Night wherever these six sites would print or match it for a hidden night, while swapped-in and alternate titles stay. The year zoom already masked a hidden 13th, so it needs no fix. Verified by validate-v2.js section 72. No new writes of any kind, no new storage key. The counting rule is unchanged: the tally counts watches, points still come from the nights count. Verified by validate-v2.js sections 69, 70, 71, and 72. The assembled file is 717484 bytes against the new 800KB warning line; the line moves from 700KB to 800KB in this phase on Daniel's decision, Dec 7, 2026, as the round 3 plan recommended. Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 127,193 (17.7%), data 87,373 (12.2%), middle 1 byte, app 502,866 (70.1%), tail 17 bytes, script tags 34 bytes. Total 717,484 bytes, under the 800KB warning line by 101,716 bytes. Phase 58 adds 5,344 bytes over the previous live file (712,140 bytes).

## Phase 59: Diary conversations

Enh 2: after you log a bonus watch, a ten-second undo toast lets you take it back before it syncs; undo pulls the watch out of the cache and the queue, and when the watch already landed online it writes the deleted tombstone so it cannot come back. Enh 14: the other player can reply once to a night note, so the notebook becomes a conversation; the reply rides on the shared night note doc, and the local rules gain the reply field (the deployed rules only change when Daniel pastes them). Enh 15: each player can star one night note per film, local only, and the starred note pins to the top of the Verdict Wall. Enh 18: the Diary pins a card at the top naming the month's highest-rated film so far; most stars wins, ties go to the most recent night, and a hidden 13th always reads Mystery Movie Night. Enh 19: the Diary gains a Bonus only filter that shows only nights with bonus watches, including bonus-only nights with no check-in. A reply thread on a hidden night never names the film, and a starred hidden note pins masked. No new writes except the reply and the undo tombstone; the star is local only. One new storage key: cd_note_stars. The counting rule is unchanged: an undone watch never counts. Verified by validate-v2.js section 73. The assembled file is 726738 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 127,494 (17.5%), data 87,373 (12.0%), middle 1 byte, app 511,819 (70.4%), tail 17 bytes, script tags 34 bytes. Total 726,738 bytes, under the 800KB warning line by 92,462 bytes. Phase 59 adds 9,254 bytes over the previous live file (717,484 bytes).

## Phase 60: Film pages, richer

Enh 8: a film page shows every night it was logged as a bonus watch, so a beloved film collects its own history; the night is labeled Mystery Movie Night when the watch was logged on a hidden night. Enh 24 and Enh 25: film pages show the runtime and the director's name from the TMDB details, never invented, and a film with neither on file says nothing rather than guessing. The TMDB details map is baked in this build: runtime and director for all 90 films, fetched Dec 7, 2026 from TMDB with Daniel's key (see fetch-tmdb-details.py); every title and year was checked against the film, so every film page shows both lines. Enh 26: every main film page links its JustWatch page; every URL was fetched Dec 7, 2026 and its page title and year checked against the film, and a film whose page could not be verified gets no link. The four hand-verified alt links stay as they were. Enh 29: the trailer button shows the trailer length, read off the public YouTube watch pages Dec 7, 2026 with each page title checked against the film; a trailer with no fetchable length shows the button with no duration. Enh 30: Guess the Still offers the film's year as a hint after one wrong guess, and a wrong guess no longer ends the round. The distractor titles never name a hidden film: that was a live leak the hint work exposed, fixed in this phase. No new writes, no new storage key, no film data changes. Verified by validate-v2.js section 74. The assembled file is 743820 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 127,518 (17.1%), data 99,899 (13.4%), middle 1 byte, app 516,351 (69.4%), tail 17 bytes, script tags 34 bytes. Total 743,820 bytes, under the 800KB warning line by 75,380 bytes. Phase 60 adds 17,082 bytes over the previous live file (726,738 bytes).

## Phase 61: Finding bonus watches, and the race

Enh 9: the drawer search covers bonus-watch titles too, not just the list films. A bonus result names the night it was logged on and opens that night's film page. A bonus watch logged on a hidden night reads Mystery Movie Night in search results, never the list-film title, and a bonus title that matches a hidden film's title is masked the same way, so the search never acts as an oracle for the hidden title: the raw hidden title is never a haystack. Enh 10: the Wheel gains a bonus spin that picks an unwatched night and suggests logging a bonus watch there: it opens the picked night's film page with the bonus log open. The pool is nights the current player has neither checked in on nor logged a bonus watch on, and it never contains a hidden night. The record reuses cd_last_spin, the only Wheel key on file. Enh 16: the check-in sheet shows your last three ratings in the film's genre, most recent first, so you can rate consistently; a swapped entry counts under its alternate's genre, and a hidden night's rating never counts. Enh 17: the sheet shows the other player's average stars this month while you rate; a hidden night's rating never counts toward it either. Enh 20: the Scoreboard shows a closest race line when the point margin is under five, naming the gap plainly. Points come in 10s (one counted night is 10 points), so a margin under five can only ever be a tie unless points ever stop being multiples of 10; the line therefore names a dead heat on a tie and stays hidden otherwise. Enh 21: the Scoreboard names the player who checked in first most often this month, computed from check-in times on nights where both players checked in; a tie goes to whoever checked in first on the most recent contested night. No new writes, no new storage key, no film data changes. Verified by validate-v2.js section 75. The assembled file is 749155 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Size by section: head 126,937 (16.9%), data 99,899 (13.3%), middle 1 byte, app 522,267 (69.7%), tail 17 bytes, script tags 34 bytes. Total 749,155 bytes, under the 800KB warning line by 70,045 bytes. Phase 61 adds 5,335 bytes over the previous live file (743,820 bytes).

## Phase 62a: Couchie, dressed and dreaming, part 1

Fun 1: Couchie gets a monthly outfit, drawn from the month theme: a Santa hat in December, a raincoat in January, a rose in February. The outfit is read off the month and changes on the first, never stored, and never reads a film, so it cannot encode the hidden one. Fun 11: Couchie's dream. Open the site after midnight and Couchie is dreaming, with a thought bubble showing a random still from a film already watched. The pool is check-ins only: a hidden night never counts, so a hidden film's still can never appear, and a swapped night does not count either, because the player watched the alternate, not the main film. With nothing watched, or only hidden nights watched, there is no bubble at all, never a fallback still. No new writes, no new storage key, no film data changes. Verified by validate-v2.js section 76. The assembled file is 749115 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1998ms at 3 Mbps, render 1ms, total 1999ms of 2000ms.

Trims: 2125 bytes in all, six over-long comments shortened to their load-bearing rules (Phases 44, 49, 35, 39, 47, 48), three dead .poster-wrap CSS rules removed (no element uses the class), and the whatsNew list shortened.

Size by section: head 126,947 (16.9%), data 99,899 (13.3%), middle 1 byte, app 522,217 (69.7%), tail 17 bytes, script tags 34 bytes. Total 749,115 bytes, under the 800KB warning line by 70,085 bytes. Phase 62a removes 40 bytes from the previous live file (749,155 bytes).
## Phase 62b: Couchie, dressed and dreaming, part 2

Fun 27: Couchie's nap timer. Tonight shows how long Couchie has napped today, counting from local midnight, and the timer resets with a stretch when you check in. The stretch is local only, in cd_nap; nothing about the nap syncs. Fun 30: Couchie's fan mail. Once a month a tiny letter appears in the drawer from a fictional fan of the couch, with a one-line joke tied to the month theme only, never to a specific film, plainly labeled made up. Fun 14: Couchie versus the vacuum. Once a week, when the site sits idle on Tonight, a little robot vacuum chases Couchie across the screen and he hides behind the poster. The week key is the Monday of the week, local only in cd_vacuum, so the chase fires at most once a week. Reduced motion means no chase at all. The vacuum shows no film info, the nap timer never names a film, and the fan mail joke is month theme only, so none of the three can leak the hidden 13th. No new Firebase write, no film data changes. Verified by validate-v2.js section 77. The assembled file is 747391 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1993ms at 3 Mbps, render 1ms, total 1994ms of 2000ms.

The Dec 8 Now Playing refresh is carried in: checkedAt 2026-12-08T08:45:52-06:00, checkedDate Dec 8, 9 matches (Romeo + Juliet dropped), NOW_PLAYING_CHECKED "Dec 8", +693 bytes, paid for by the trims below.

Trims: 6379 bytes in all, twenty-nine over-long comments shortened to their load-bearing rules (Phases 38, 23, 46, 24, 9, 33 offline, 43, 51, 59 Enh 14, 10, 31, 58, 6, 57, 11, media upload, 33 blur-up, live sync, 49, 39, 48, 35, 47, 44, 45, 56, 36, 22, 40), plus the whatsNew list shortened.

Size by section: head 127,449 (17.1%), data 100,592 (13.5%), middle 1 byte, app 519,298 (69.5%), tail 17 bytes, script tags 34 bytes. Total 747,391 bytes, under the 800KB warning line by 71,809 bytes. Phase 62b removes 1,724 bytes from the previous live file (749,115 bytes).
## Phase 63: Snacks, voted and reviewed

Fun 15: the concession menu board, a chalkboard on Tonight listing tonight's snacks with prices in popcorn kernels. Prices are playful copy derived deterministically from the existing snack data and the month theme (December rush, January bleak discount, February romance markup), with one half-price special a night; no real-world prices and no new snack data. Fun 2: the menu board is the ballot. Each player taps one snack before check-in; when everyone has voted the winning snack rains, a tie rains both, and a lone vote rains at check-in. A vote can change until the rain, and a per-device guard keeps the rain to once a night. Votes sync in a new snackVotes collection, doc id set__day, one field per player {snack, duelSnack, ts}, on the same per-night picks sync and offline queue as duel predictions; the duel sync factored onto shared helpers in this phase, behavior unchanged. Fun 5: the crumb trail. After a snack rains, tiny crumbs linger on the menu board until the next check-in clears them. Fun 18: Couchie's snack review, one word after a rain (crunchy, sweet, suspicious). Crumbs and the review are local only, like the nap timer, and they land before the reduced-motion gate so they still show when the rain falls quietly. Fun 28: the Saturday duel gains a snack round; each player picks a snack and the Snackdex crowns the one that has rained least on this couch. The snack round does not touch duel wins, badges, or points, and it sits out the Olympics Saturday, when the duel panel is the Olympics panel. Nothing in the snack code reads film data, so the menu board, the vote, the crumbs, the review, and the snack round show snacks and prices only, including on a hidden 13th. Verified by validate-v2.js section 78. The assembled file is 748444 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1996ms at 3 Mbps, render 1ms, total 1997ms of 2000ms.

The local firestore.rules gains the snackVotes shape (isSnackVoteEntry, isSnackVoteEntries, match /snackVotes/{snackId}, snack ids validated against the eight Snackdex snacks, create is one entry, update touches at most one player key, delete denied) and test-rules.js gains its tests. Deployed rules change only when Daniel pastes the file in the Firebase console; until then vote writes queue offline and the feature degrades to on-device only, the same way the Phase 59 reply did. No live Firebase data, config, or deployed rules were touched. No Now Playing drift this phase: the Dec 11 refresh (checkedAt 2026-12-11T08:45:54-06:00, 10 matches, NOW_PLAYING_CHECKED "Dec 11") was already in the live file.

Trims: 9691 bytes in all. Sixty over-long comments shortened to their load-bearing rules (headers and pinned sentences kept; the full record stays here and in the v2 plan), the SNACKS map retired into the Snackdex types, the whatsNew list shortened, and a duplicate build stamp retired.

Size by section: head 126,708 (16.9%), data 100,009 (13.4%), middle 1 byte, app 521,675 (69.7%), tail 17 bytes, script tags 34 bytes. Total 748,444 bytes, under the 800KB warning line by 70,756 bytes. Phase 63 adds 1,639 bytes over the previous live file (746,805 bytes).
## Phase 64: Tonight, the theater

Fun 3: the curtain call. When the second check-in lands, a red velvet curtain closes over Tonight, the film page loads behind it, and the curtain reopens on the film. It fires once per night per device (cd_curtain) from both check-in save paths, in place of the credits that one time; the first check-in still gets the credits, and an edit never fires it. Under reduced motion there is no curtain and no auto-navigation: the credits roll exactly as before. If the other player checks in from their own device, the curtain fires on that device only. Fun 9: the midnight premiere. On the last night of a month (Dec 31, Jan 31, Feb 28) Tonight gains a red carpet strip with a flashbulb glow; the strip names no film and reads only the month length. Fun 17: marquee chase lights. On Friday nights the marquee message board gains chasing bulbs around its frame, pure CSS, static under reduced motion. Dec 11, 2026 is a Friday. Fun 25: the snow globe. December nights gain a toggle under the poster; on, snow falls over the poster, and turning it on shakes a snowstorm through the fx layer. The toggle persists on the device (cd_globe); January and February never show it. Fun 26: the usher's flashlight. In lights-down mode on Tonight, a warm circle follows finger or pointer, never takes a tap, and goes away when the lights come up; it has no animation, so it follows the pointer directly under reduced motion too. All five are local only: no Firebase collection, no rules change, nothing syncs. Nothing in the theater code reads a film title, so a hidden 13th gets the same dressing and no tell. Verified by validate-v2.js section 79. The assembled file is 748303 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1995ms at 3 Mbps, render 1ms, total 1996ms of 2000ms.

No Now Playing drift this phase: the Dec 11 refresh (checkedAt 2026-12-11T08:45:54-06:00, 10 matches, NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No live Firebase data, config, or deployed rules were touched; the Phase 59 reply and Phase 63 snackVotes rule shapes still wait on Daniel's Firebase console paste.

Trims: 7437 bytes in all. Fifty-five over-long comments shortened to their load-bearing rules (headers and pinned sentences kept; the full record stays here and in the v2 plan); the whatsNew list rolled.

Size by section: head 129,528 (17.3%), data 100,009 (13.4%), middle 1 byte, app 518,714 (69.3%), tail 17 bytes, script tags 34 bytes. Total 748,303 bytes, under the 800KB warning line by 70,897 bytes. Phase 64 removes 141 bytes from the previous live file (748,444 bytes).
## Phase 65: The couch itself

Fun 4: claim your cushion. Tonight gains a tiny four-cushion couch diagram under Couchie; tapping a cushion claims it for the current player for that night only (cd_cushions, keyed by night then player), so claims reset nightly and both players' claims coexist on one device through the Playing as toggle. Sharing a cushion shows both initials instead of stealing it. Fun 21: cushion lottery. One cushion hides a bonus snack rain each week, chosen deterministically from the Monday week key so it is stable within the week and not farmable by reloading; cd_lottery stores the week after payout, so it pays once a week per device through the existing snack rain path and motion gate. A wrong cushion still claims, with a gentle toast and a wiggle. Fun 7: the usher's lost and found. Live month landings gain one small dashed line naming this week's goofy lost item (one umbrella, one left shoe, one rubber chicken, and friends, all clearly fictional copy), rotating deterministically by week. Fun 16: the Saturday after-party card. Duel topics are new machinery this phase: duelTopicFor picks a playful topic name deterministically by week, the Saturday duel and Couch Olympics panels name their topic, and after both players check in on a Saturday the after-party card names next Saturday's topic from the same helper, so it always matches what that Saturday actually uses. After the last Saturday of the season the card says so plainly. The star-guess mechanic is unchanged; topics are flavor, never a rules claim. Fun 24: fort password. Entering couch fort mode asks for the month's theme word once (December: christmas, xmas, or december; January: bleak, weird, bleak and weird, or january; February: romance, romantic, love, or february; case-insensitive and forgiving of spaces), then remembers it per device (cd_fort_pass), so a new month asks again. A wrong guess is gentle with no lockout, turning the fort off never asks, and anyone already in fort mode keeps it. All five are local only: no Firebase collection, no rules change, nothing syncs. Nothing in the couch code reads a film title, so a hidden 13th gets the same cushions, lottery, lost item, after-party, and fort password with no tell. Verified by validate-v2.js section 80. The assembled file is 748633 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1996ms at 3 Mbps, render 1-2ms, total 1997-1998ms of 2000ms.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No live Firebase data, config, or deployed rules were touched; the Phase 59 reply and Phase 63 snackVotes rule shapes still wait on Daniel's Firebase console paste.

Trims: 6321 bytes in all. Thirty over-long comments shortened to their load-bearing rules (headers and pinned sentences kept; the full record stays here and in the v2 plan) and the whatsNew list shortened.

Size by section: head 130,455 (17.4%), data 100,009 (13.4%), middle 1 byte, app 518,117 (69.2%), tail 17 bytes, script tags 34 bytes. Total 748,633 bytes, under the 800KB warning line by 70,567 bytes. Phase 65 adds 10 bytes over the previous live file (748,623 bytes).
## Phase 66: Games and gags

Fun 12: genre charades on the Games screen. The current player acts out tonight's genre, the other guesses from four choices drawn from the real genre vocabulary in the data, 60 seconds on the clock, no score anywhere and nothing stored. The genre is revealed to the actor alone, then hidden again for the guess. On a hidden Mystery Night charades sits out entirely, because tonight's genre could narrow the film. Fun 13: the alternate's fan club. An alternate swapped in three times gets a tiny badge in the alternate box on its film page saying this alternate has fans. Existing records hold one swapped flag per player per night, so the count is the larger of current swapped records across players and swap-in moments counted on this device (cd_alt_fans, incremented at every swap-in site, never on a swap back). Fun 19: film-strip photo frame. The capture path already had a side-bar strip overlay; Phase 66 names it Film-strip border in the picker, apart from the Couch Selfie frame, and draws sprocket holes on all four sides. Existing photos and the capture flow are untouched when it is not chosen. Fun 22: director's commentary toggle. One goofy fake line per film, 90 lines written in the build and stored pipe-joined per month, marked as goofy fakes in source and labeled Fake commentary (made up) in the UI, never attributed to a real person and never a real quote. Off by default, remembered per device (cd_commentary). Fun 29: the film's birthday. The data carries release years only, so no release date is invented: within seven days of the film's scheduled night the film page says happy birthday week and the age the film turns this year, from the year on file. Commentary, birthday, and fan club render only behind the film page mystery guard and each helper refuses a hidden night, so December's alternate never oracles the hidden film. Verified by validate-v2.js section 81. The assembled file is 748649 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1996ms at 3 Mbps, render 1ms, total 1997ms of 2000ms.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No live Firebase data, config, or deployed rules were touched; the Phase 59 reply and Phase 63 snackVotes rule shapes still wait on Daniel's Firebase console paste.

Trims: 12663 bytes in all. Over-long comments shortened to their headers, pinned rule sentences kept; the full record stays here and in the v2 plan. Commentary copy is about 3.6KB of the feature cost.

Size by section: head 129,406 (17.3%), data 100,009 (13.4%), middle 1 byte, app 519,182 (69.3%), tail 17 bytes, script tags 34 bytes. Total 748,649 bytes, under the 800KB warning line by 70,551 bytes. Phase 66 adds 16 bytes over the previous live file (748,633 bytes).
## Phase 67: Little delights

Fun 6: applause meter. The applause card after the credits gains a meter rating the night from a polite golf clap to a standing ovation, from the stars given that night: both players' check-in stars averaged when both are in, otherwise the check-in player's. Five stars average is a standing ovation, four-plus a rousing ovation, three-plus hearty applause, two-plus a warm round, below that a polite golf clap. The bar is a role=meter; reduced motion stills its transition. Nothing is stored. Fun 8: sneak preview Sundays. On a Sunday night Tonight shows next week's seven nights as blurred posters that sharpen on tap, the title appearing only once sharpened, per visit and in memory only. A hidden Mystery Night in the strip is a question tile with no poster, no title, and no naming alt or aria text, and tapping it sharpens nothing. The strip crosses month ends inside the December to February season. Fun 10: the remote runs out of batteries. Once a month, on a deterministic day per month or the first Tonight visit after it, the fake remote dies: its buttons answer with a dead toast and a battery meter appears under it. Shaking the phone where devicemotion is available, or tapping the recharge button, fills the meter, so nobody is trapped behind a sensor. Full charge stores the month in cd_remote_batt and the remote never dies twice in a month. Fun 20: monthly superlative. In the month's final week the wrap-up card gains superlatives computed from that month's check-ins only, both players: biggest heart (highest average stars), boldest swap (most swapped check-ins), best snack (most-logged check-in snack, credited to whoever logged it most), and night owl (latest average check-in time). Ties name both players. No film titles are named, so a hidden-night check-in cannot leak. Most likely to cry was a plan example, but cry data lives outside check-ins, so biggest heart takes that slot from stars alone. Fun 23: Kernel's journey. The popcorn kernel from Tonight sits on the latest Diary entry as a tiny floated mascot, bonus-only latest included, in flow so it never covers entry content or controls. Verified by validate-v2.js section 82. The assembled file is 748855 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1997ms at 3 Mbps, render 1ms, total 1998ms of 2000ms.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No live Firebase data, config, or deployed rules were touched; the Phase 59 reply and Phase 63 snackVotes rule shapes still wait on Daniel's Firebase console paste.

Trims: 11056 bytes in all. Over-long comments shortened to their headers, pinned rule sentences kept; the full record stays here and in the v2 plan.

Size by section: head 129,909 (17.3%), data 100,009 (13.4%), middle 1 byte, app 518,885 (69.3%), tail 17 bytes, script tags 34 bytes. Total 748,855 bytes, under the 800KB warning line by 70,345 bytes. Phase 67 adds 206 bytes over the previous live file (748,649 bytes).
## Phase 68: The tightening

Daniel's organization pass. About and Games merge into one coherent Game screen: welcome, About the players (Daniel Marlin and Keller Davis, plus a play-along call to action that is honest about the two-player shape and no accounts yet), share and compare, How this works, and the fine print. What the game is gets a first-visit pop-up; existing players are recognized by their check-ins and never see it, a brand-new visitor sees it once and cd_welcome remembers the dismissal, and the permanent How this works section carries the full explanation. The outlandish games move to a new Playhouse nav area: today's game, Snackdex, genre charades, Guess the still, the Wheel, duel season, and the photo booth, state and storage keys intact. A theme banner re-dresses the room per month: December is bingo season with tonight's bingo card one tap away, January bleak and weird, February romance. Profiles gain a season-so-far line (duel wins, swaps, bonus watches) so accomplishments persist in one place. The duplicated feature prose in Share and compare condensed to its load-bearing facts to pay for the new structure; the phase is size-neutral or smaller. Push notifications verified wired (service worker, opt-in toggle, token save, foreground toast, sender code in functions/) but the VAPID key is still empty and the sender is not deployed; both remain Daniel's console steps. Verified by validate-v2.js section 83, including a before/after reachability inventory and hidden Dec 13 cleanliness on the reorganized screens. The assembled file is 747163 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1992ms at 3 Mbps, render 1ms, total 1993ms of 2000ms.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No live Firebase data, config, or deployed rules were touched; the Phase 59 reply and Phase 63 snackVotes rule shapes still wait on Daniel's Firebase console paste.

Trims: 792 bytes in all (condensed duplicated prose, minus the new structure added back).

Size by section: head 125,592 (16.8%), data 100,009 (13.4%), middle 1 byte, app 521,510 (69.8%), tail 17 bytes, script tags 34 bytes. Total 747,163 bytes, under the 800KB warning line by 72,037 bytes. Phase 68 removes 1,692 bytes from the previous live file (748,855 bytes).
## Phase 69: Scroll, spacing, first viewport

Daniel approved the Dec 11 audit route. Display-only mobile UX pass, zero data risk, no feature shelved or demoted. showScreen resets scroll to the top on every screen switch, so arriving mid-page is over. A reveal helper scrolls in-place quirky effects into view: the Start the film countdown card, the poster for lights-down and the snow globe, the concession shelf wiggle, the Guess the Still card. Silent paths now toast: Lite-mode emoji storm, reduced-motion snack rain, duel pick, snack vote status while waiting, wrong Guess the Still guess. Delight on primary-action buttons stays visual-only, so its toast never overwrites the action's toast. Scroll padding and section scroll margin clear the fixed burger and player toggle; the toast rises above the sticky check-in CTA with a capped width. One .actions rule spaces all 72 button rows (flex, 10px gap, wrap); the gap scale floors at 10px with stars at 8px; section padding floors at 16px on small phones; kernel, cushion, badge pills, bonus stars, and Couchie's button reach 44px; year cells keep 28px density with an 8px gap. Tonight's poster and title render before the progress rings and marquee board, the mobile header compacts, and the poster stage caps at min(300px, 72vw) so the poster leads the first phone viewport. Dead tab bar CSS trimmed to pay for the new rules; the hidden guard and markup stay. Verified by validate-v2.js section 84. The assembled file is 748551 bytes against the 800KB warning line. Eff 2 first-load budget: transfer 1996ms at 3 Mbps, render 1ms, total 1997ms of 2000ms.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No Firebase data, config, rules, storage keys, export format, or offline queue were touched.

Trims: 788 bytes in all (dead tab bar CSS).

Size by section: head 125,530 (16.8%), data 100,009 (13.4%), middle 1 byte, app 522,960 (69.9%), tail 17 bytes, script tags 34 bytes. Total 748,551 bytes, under the 800KB warning line by 70,649 bytes. Phase 69 adds 1,388 bytes over the previous live file (747,163 bytes).


## Phase 70: Thumb-first tune-up

Daniel approved the UX pass Dec 11, 2026, bottom nav first, from the study brief. The six rooms now sit in a visible bottom bar (Tonight, Months, Diary, Board, Playhouse, Game), yellow and black bordered like a sticker, safe-area padded, aria-current following the screen; the drawer keeps search, players, modes, and About, now grouped Navigate, Find, Players, Modes, Sync with a sticky Close. The sticky Tonight floater is removed because the bar keeps Tonight one tap away everywhere. Every tap answers: a black and yellow focus ring, pressed feedback with a reduced-motion guard, the toast as a polite live region, and the refill outcome spoken even when motion is reduced. White-on-neon small text swaps to ink on pink and red, same loud colors, better pairing. Tonight compresses on phones so poster, title, and next action share the first viewport, 240px poster and no subtitle on short screens. Bonus search gets a real label, search keyboard, and status announcements. An old last-synced line says it may be stale. Verified by validate-v2.js section 85. The assembled file is 748,479 bytes against the 800KB warning line. The first-load budget check still passes.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No Firebase data, config, rules, storage keys, or film data were touched.

Trims: 1,476 bytes in all (sticky Tonight button removed, comment trims, oldest whatsNew line dropped).

Size by section: head 128,163, data 100,009, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,479 bytes, under the 800KB warning line. Phase 70 net -96 bytes over the previous live file (748,575 bytes).


## Phase 71: Tonight's food run

Daniel approved full steam ahead Dec 11, 2026. First finish-line item from the gathering-platform plan: a manual themed-food tracking card plus memory habits, prototyped in-product for Daniel and Keller, no APIs, no partnerships, no money handling. Tonight gains a ticket-stub food run card under the concession stand: three runner taps (Ordered, Picked up, Home), reversible, each answered by a toast, whoever taps Ordered first is the runner, named and thanked in advance, and a pairing line derived from the snack vote or a generic runner's-call line. No order-link slot this phase; bytes are tight and no link is invented. Home earns a thank-you stamp on the card and a food-runs-handled count in the profile season line. After check-in, one optional Would repeat tap feeds the memory bank. Per-player food notes live in the drawer and show on the card for whoever runs; they are user-authored and never read as allergen safety. All local: cd_food_run keyed by night, cd_repeat, cd_restrictions. The card never reads a film title or genre in any state, so Mystery Night stays generic. Verified by validate-v2.js section 86. The assembled file is 748,588 bytes against the 800KB warning line. The first-load budget check still passes.

No Now Playing drift this phase: the Dec 11 refresh (NOW_PLAYING_CHECKED "Dec 11") was already in the live file. No Firebase data, config, rules, existing storage keys, or film data were touched.

Trims: 4,739 bytes in all (comment trims keeping first lines, oldest whatsNew line dropped).

Size by section: head 128,163, data 100,009, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,588 bytes, under the 800KB warning line. Phase 71 net +109 bytes over the previous live file (748,479 bytes).


## Phase 72: Correctness and calm

Daniel authorized continuing the 100 improvements Dec 12, 2026. Phase 72 lands items 1, 2, 3, 4, 11, 12, 13, 23, 24, and 27 from the round-4 list, the correctness and calm wave. The four bonus rules referenced an undefined --border token and now use --line, so their borders render. --teal is defined in the root and blanket palettes, so the trailer facade and frame borders render. The dead .hero .poster-wrap rules at 600px and 360px are deleted; no such markup exists. Repeated header, h1, .sub, and section rules are consolidated preserving cascade outcomes: the winning h1 text-shadow and the .sub pill declarations fold into single rules, the exact duplicate header position rule goes, section scroll-margin folds into the base section rule, and three rules a later or wider rule already overrode go with them. No computed style changes from the consolidation. Animations pause inside inactive screens, long titles, comments, diary text, and links wrap anywhere instead of hiding behind overflow clipping, and the 200px, 230px, and 150px card grids use minmax(min(Npx,100%),1fr) so fixed minimum tracks cannot overflow narrow or zoomed screens. toast() clears its previous timeout, so rapid taps cannot let an older timer hide a newer message early. Background scroll locks while a drawer or modal is open and both contain their overscroll. One --tab-h token at 68px, the tab bar height, now drives wrap padding, sticky action and reminder offsets, toast offset, and scroll padding at the same computed values the 104px, 84px, and 110px magic numbers gave. Verified by validate-v2.js section 87. The assembled file is 748,236 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 12 from the same film list, and the last verified and bug report dates roll to Dec 12. Now Playing drift carried: the Dec 12 checker refresh (NOW_PLAYING_CHECKED "Dec 12", checked Dec 12, 08:46 CST) was already in parts/data.js while the live file carried Dec 11; assembling carries it, 77 bytes smaller, and the harness pins roll to the Dec 12 evidence. No Firebase data, config, rules, existing storage keys, or film data were touched.

Trims: 742 bytes in all (dead CSS and duplicate rules, comment trims keeping first lines, oldest whatsNew line dropped).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,236 bytes, under the 800KB warning line. Phase 72 net -352 bytes over the previous live file (748,588 bytes), including the carried Now Playing refresh.


## Phase 73: Laptop manners

Daniel approved continuing the Round 4 improvements Dec 12, 2026. Phase 73 lands items 39, 41, 42, 46, 59, 61, 65, 75, 78, and 89 from the round-4 list, the experience wave. The tab bar, burger, and player toggle now respect left and right safe areas in landscape. Hover states exist under (hover:hover) and (pointer:fine) for buttons, cards, tabs, and drawer rows, a sticker lift with shadow grow; touch devices are unaffected. On wide screens the bottom tab bar constrains to the 1060px content width instead of stretching edge to edge. Prose in The Game, where About and How this works live, caps near 68ch. Diary entries and month hub cards use content-visibility auto with contain-intrinsic-size auto 180px, so long screens skip off-screen layout while the auto keyword remembers rendered sizes. Poster, bonus, sneak, still, and dream images decode async, bonus poster and thumb carry explicit dimensions, and fetch priority stays only on tonight's poster; hidden nights still render the envelope, so no poster fetch leaks. Screen and tab NodeLists are cached in showScreen instead of queried on every switch, with empty results left uncached. A main landmark wraps the nine screens and each screen region is labelled from its room name at first switch, because profile, bonus, and film headings render dynamically. Forced-colors rules give active tabs, on-toggles, and stars the Highlight treatment, with the meter fill and focus ring following. The manifest gains 192 and 512 icons plus a maskable icon, and the head gains a favicon and Apple touch icon; no brand asset existed, so the icons were generated programmatically as Memphis shapes on the brand yellow and live as separate files beside the site. Verified by validate-v2.js section 88. The assembled file is 748,474 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 12 from the same film list. No Now Playing drift: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12". No Firebase data, config, rules, existing storage keys, or film data were touched. Whether the new icon files ship is Daniel's call at push time; the five-path push manifest does not include them yet.

Trims: 1,329 bytes in all (banner-comment dash rules shortened with descriptive text kept, unused --magenta token deleted from both palettes, oldest whatsNew line dropped).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,474 bytes, under the 800KB warning line. Phase 73 net +238 bytes over the previous live file (748,236 bytes).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## SVG icons patch (Dec 12, 2026)

The Phase 73 PNG icons could not ship through the UTF-8-only snapshot push, so the mark was recreated as hand-written SVG: icon.svg and icon-maskable.svg, referenced from manifest.json and the favicon link. The apple-touch-icon link was removed because iOS Safari does not use SVG for it; iOS home-screen falls back until PNGs can ship. The PNG files remain local as source.

## Phase 74: Tidy couch, same loud cushions

Daniel tapped "Build Phase 74, the next Round 4 wave" Dec 13, 2026, just after midnight. Phase 74 lands items 5, 7, 8, 9, 10, 14, 15, 16, 17, and 18 from the round-4 list, the second CSS hygiene wave. The duplicate audit found the exact duplicate section rule already gone in Phase 72 and 10 same-context duplicate selector groups left; only provably dead declarations were deleted, the .flip max-width that a later rule overrides and the first .flip poster shadow that a later shadow overrides, while safe-area fallbacks and late target-size rules keep their cascade position on purpose. The color token audit counted #ffe600 at 24 uses, #141414 at 15, and #0057ff at 9, and made no replacements: var(--yellow) and var(--line) are longer than the hex values, #0057ff has no token, and several hard-coded pairs are deliberate dark surfaces blanket mode should not soften. The z-index ladder is normalized with stacking order preserved, toast and update bar at 100 and credits at 300, with the bands documented in one comment; the tab bar and usher flashlight tie at 45 stays because the flashlight is pointer-events none. Pressed feedback is scoped away from the burger, player toggle, and trailer play button, and trailer play keeps its centering transform while pressed, including under reduced motion. Lite mode now sets a body.lite state that turns off animation, transitions, and shadows except the focus ring. Calendar and streak tables shrink safely with fixed table layout and wrapping cells, chosen over a scroll region because seven equal columns fit small screens without hiding days. The rank tag and snack price wrap or shrink instead of forcing nowrap, while the trailer pill and marquee keep theirs. The focus ring gains scroll margin so sticky chrome and the tab bar do not clip it. Six sticker shadow tokens on body replace 67 literal box-shadow values, defined on body so blanket mode still softens the line color inside them; radius values stay because a radius token is longer than the literal and flattening singleton radii would risk the look for no saving. Heading sizes move to three clamp tokens with rem terms, replacing the h1 and h2 breakpoint jumps. Verified by validate-v2.js section 90. The assembled file is 748,445 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night, and the last verified and bug report dates roll to Dec 13. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys, or film data were touched.

Trims: 1,042 bytes in all (1,004 from shadow token replacements, the rest dead declarations, breakpoint jumps, and the dropped oldest whatsNew line).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,445 bytes, under the 800KB warning line. Phase 74 net +28 bytes over the previous live file (748,417 bytes).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 75: Thumb room

Daniel said keep going Dec 13, 2026, after midnight, Mystery Night. Phase 75 lands items 25, 26, 28, 29, 30, 32, 34, 35, 37, and 38 from the round-4 list, the mobile wave. Six-tab labels and gaps tighten at 360px and below while the 52px target height stays. Landscape phones get a compaction rule: shorter header, smaller poster stage, and a 56px tab bar height token with 44px tab targets, so chrome stops eating the short screen. The month strip and sneak strip gain scroll snap, an edge fade that shows they scroll, and overscroll containment; the sneak strip hidden tile stays a plain question tile and the fade reveals nothing. Year cells rise to a 44px hit area on coarse pointers; bonus stars, small buttons, and icon buttons already met the 44px floor in late rules, audited and left alone. Search, note, comment, reply, marquee, and food-note fields gain the enterkeyhint and autocomplete that match their task; bonus search already had its hint from Phase 70 and only gains autocomplete. Textareas cap growth at 40dvh so the keyboard cannot bury the sheet, and modals gain bottom scroll padding plus input scroll margin so focused fields clear the tab bar and keyboard; sticky sheet actions stay with deferred item 33. Overscroll containment already covered drawer and modal and now covers the horizontal strips too, while the main page keeps native pull behavior. Film stills reserve 16/9 and reaction and comment media reserve 4/3 with contain fitting, so late media stops shifting Diary content and nothing gets cropped; posters, diary thumbs, and wall items already reserved space. Diary reaction videos preload metadata only, enough for a poster frame without pulling the file on cellular, and the local recording preview and playback preload none because their source is on-device. Verified by validate-v2.js section 91. The assembled file is 746,881 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys, or film data were touched.

Trims: 2,805 bytes in all (the dropped oldest whatsNew line and any banner trims).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 746,881 bytes, under the 800KB warning line. Phase 75 net -1564 bytes over the previous live file (748,445 bytes).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Secrecy patch: envelope stays shut

Daniel chose Dec 13, 2026, after midnight, Mystery Night: push Phase 75, then build the secrecy patch from the readiness audit. Three gaps close. The film emoji helper now returns a generic ticket, popcorn, soda, clapper, and star rain while a Mystery Night is hidden on this device, so the mystery snack tile, the sealed film page, film hash links, swap bursts, and every other caller rain the envelope, never the film. The alternate title stops printing on cross-player surfaces while the night is hidden, swapped or not, because the December alternate contains the hidden title as a substring and showing it would show most of the answer: yearbook month list, yearbook five-star list, and the diary filter haystack mask it, and the sibling sweep masks the same shape in the photo wall caption, Verdict Wall title helper, highest-rated card, swap history, daily-game trivia, wrap-up best night, and rewind titles. The envelope opens by keyboard: Enter and Space activate it, with a generic aria label. Revealed state restores every normal title and emoji. Own-view unmasking and the check-in auto-reveal ceremony are Daniel decisions and stay untouched. Verified by validate-v2.js section 92. The assembled file is 747,763 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys, or film data were touched. Stamp and whatsNew stay Phase 75; this is a patch, not a phase.

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 747,763 bytes, under the 800KB warning line. Secrecy patch net +882 bytes over the previous live file (746,881 bytes).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.





## Phase 76: Leaner couch, same loud cushions

Daniel tapped Build Phase 76 on Dec 13, 2026, after midnight, Mystery Night. Phase 76 lands items 60, 62, 63, 64, 66, 67, 68, 69, 70, 71, 72, and 74 from the round-4 list, the efficiency wave, finishing that category except item 73, which stays held for isolated verification of service-worker update behavior. Infinite animations pause when their element leaves the viewport: one IntersectionObserver watches the deco stars, bulb strip, poster flip, presence dot, marquee scroll, snow layer, premiere strip, and Couchie wave, toggling an offview class that pauses animation, refreshed on every screen switch. Startup measures its boot time and defers non-Tonight initialization to idle time: the Months render, the creak and vacuum watchers, and the reminder scheduler wait for requestIdleCallback, while Tonight renders first and wins the first interaction. Recurring timers nap while the document is hidden: the charades clock, screening countdown, creak ticker, vacuum watch, New Year countdown, and intermission countdown all check document.hidden and skip their work, and a visibilitychange listener refreshes the countdowns the moment the tab returns. Small state changes stop rerendering every room: a snack vote updates the concession card and duel panel in place, and a food-run tap updates the ticket stub in place, runner naming and the thank-you stamp identical, with a full Tonight render only as fallback when the card is not on screen. Parsed settings cache in the localStorage wrapper, keyed by the raw stored string, so hot paths stop re-parsing JSON while any outside write still reads fresh; only primitive settings cache, because object values are mutated in place by their owners and a shared reference would leak unsaved changes, so diaries and maps still parse fresh. CSS comments that pin no behavior are trimmed, keeping the z-band comment that documents the stacking ladder. Repeated inline margin styles move into five utility classes. Duplicate keyframes consolidate: the couch pet shares the poster bob, and the reel-change spinner shares the trick roll, timing per element preserved. Scrolling lists carry a smaller shadow token, and Lite mode drops button and card glow entirely. The body background pattern moves to a fixed pseudo-element, same Memphis layers, smaller repaint area while scrolling. The display font switches to optional display with tuned fallback metrics, so headings stop shifting on first load. Bonus search debounces typing by 350 milliseconds, aborts the previous request when a new one starts, and a sequence guard means a slow stale result can never overwrite a newer one; the forgiving variants, the full-text fallback, and secrecy masking are untouched. Verified by validate-v2.js section 93. The assembled file is 748,664 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched.

Trims: 2,463 bytes in all (CSS comments, inline styles into classes, duplicate keyframes, the dropped oldest whatsNew line).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,664 bytes, under the 800KB warning line. Phase 76 net +901 bytes over the previous live file (747,763 bytes).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.



## Phase 77: Laptop living room

Daniel finish-the-list mandate on Dec 13, 2026, after midnight, Mystery Night. Phase 77 lands items 43, 44, 45, 47, 48, 49, 50, 52, 53, and 54 from the round-4 list, the desktop wave. At laptop widths (1024px and up) the same six-destination tab DOM becomes a left rail: a yellow column with a black edge, content padded to match, and the bottom-bar height token drops to zero so toasts, sticky actions, and scroll padding stop reserving room for a bar that is no longer at the bottom. The mobile bottom bar is unchanged below that width. Tonight gets a two-column desktop layout: the poster stage holds the left column, sticky while the right column carries state, pairing, food run, and actions; the night navigation, marquee label, and bulb strip span both columns. On a hidden Mystery Night the left column is the sealed envelope, generic as ever, and nothing in the layout reads a title, genre, or poster. Months hub cards flow three across, Diary entries flow two across, and Scoreboard sections flow two across under a full-width leaderboard. Keyboard shortcuts: keys 1 to 6 hop to Tonight, Months, Diary, Board, Playhouse, and Game, ignored while typing in any field and ignored with modifier keys, with a visible hint in the drawer. Arrow keys rove focus across the tab bar and rail, wrapping at both ends, and take precedence over night-stepping while focus is in the tabs. A skip link jumps straight to the main content and shows itself on focus. The drawer widens on desktop and its mode buttons group into two columns. Pointer affordances: poster flip, hub cards, night cards, and the lightbox image carry a pointer cursor for fine pointers. Desktop scrollbars for the drawer and the month and sneak strips are thin and pink, still visible enough to signal scrollability. Native controls take the palette: accent color, text caret, and selection colors come from the brand tokens. Daniel spotted the Playhouse tab label overflowing its button at phone widths; that one label now shrinks fluidly with the viewport and tightens its letter spacing, target height preserved, the other five labels untouched. The same visual audit caught three overlaps, fixed here: modal sheets clear the fixed burger and player pill, the drawer sticky Close no longer sits on the player rows, and the yearbook overlay opens fixed at the top instead of mid-page. Verified by validate-v2.js section 94. The assembled file is 748,765 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched.

Trims: 2,947 bytes in all (old phase banner comments in app.js, words in the README phase records, and the dropped oldest whatsNew line).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 748,765 bytes, under the 800KB warning line. Phase 77 net +101 bytes over the previous file (748,664 bytes, Phase 76 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 78: Every seat reachable

Daniel finish-the-list mandate on Dec 13, 2026, Mystery Night. Phase 78 lands items 76, 77, 79, 80, 81, 82, 83, 84, 85, and 87 from the round-4 list, the accessibility wave, plus the crew-review February contrast finding inside item 79. One overlay manager now watches every sheet: the drawer, the six modals, the lightbox, the credits, and the yearbook. Opening any of them moves focus inside, marks the page behind inert, and traps Tab within the top sheet; closing returns focus where it came from, and the drawer returns it to the burger. Escape closes every sheet, including the reel, credits, and yearbook, which it missed before. Contrast pairs fixed: the player-remove pink deepens to pass on white, blanket-mode muted darkens, and January and February carry accent-ink tokens so year cells and February muted text read on their grounds; February pink on pink no longer carries small text. Color-only signals gain words: drawer dots read Open and New, presence carries a screen-reader Here now, snack votes and reactions say Your vote and your reaction with a check mark. Coarse pointers get 44px hit areas on small buttons, stars, year cells, icon controls, player-remove, and reactions. Heading order audited per screen: one h1, screen h2s, section h3s, no skipped levels in the static outline. Toggles announce state: mode buttons, alerts, media filters and frames, duel and snack picks, stars, and reactions carry aria-pressed, and the year and calendar views carry aria-expanded. Toasts queue instead of overwriting, and each message clears then sets so identical repeats announce again. One global reduced-motion kill switch stills decorative animation and transitions, with the progress meter exempted. External links name their destination and new-tab behavior in accessible names; hidden-night surfaces stay generic and no link names the hidden film. Verified by validate-v2.js section 95. The assembled file is 747,639 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched.

Trims: about 6,200 bytes in all (old anchored block comments in app.js whose words live in the README phase records, keeping harness-pinned comments, and the dropped oldest whatsNew line).

Size by section: head 128,163, data 99,932, middle 1, app 519,492, tail 17, script tags 34 bytes. Total 747,639 bytes, under the 800KB warning line. Phase 78 net -1,126 bytes over the previous file (748,765 bytes, Phase 77 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 79: Tonight at a glance

Daniel finish-the-list mandate on Dec 13, 2026, Mystery Night. Phase 79 lands items 90 to 94 from the round-4 list, the product wave. Items 95 to 99 split to the final cleanup phase with item 100, plainly: the ten items estimate about 5,800 bytes against about 1,361 bytes of Eff 2 headroom, and honest trims fund five, not ten. Share copy is season-neutral now, One Movie a Night, with the Memphis icon as the absolute OG image, which never names a hidden film. Tonight gains a state dock and progress strip in one glance: film state in generic words on a hidden night, both check-ins, a kind streak line that never frames a break as loss, snack votes, the next action, recent-night dots, next milestone, race margin in words, and both-here state. One-line first-use hints teach Playhouse, bonus search, snack vote, Diary filters, and the food run in context, each dismissible and remembered on this device under cd_hints, no tour wall. Check-in reads Save as enough, stars optional, with note, rewatch, director, and photo or video labelled optional. Verified by validate-v2.js section 96. The assembled file is 748,953 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched. One new local key, cd_hints, remembers dismissed hints.

Trims: 1,870 bytes in all (border tokens --b3 and --b2 replacing 93 repeated border declarations, defined on body so blanket mode still softens them, color tokens --yellow and --muted shortened to --y and --m, the bonus context reset helper, the numeric attribute helper, and welcome copy aligned to the shortest path).

Size by section: head 127,237, data 99,932, middle 1, app 521,732, tail 17, script tags 34 bytes. Total 748,953 bytes, under the 800KB warning line. Phase 79 net +1314 bytes over the previous file (747,639 bytes, Phase 78 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 80: Room in the couch

Daniel finish-the-list mandate on Dec 13, 2026, Mystery Night. Phase 80 is the trim hunt plus the product remainder, round-4 items 95 to 100, all six funded. Bonus search results carry type, year, and genre chips, and a result matching the hidden film on a sealed night renders generic with no chips, no year, and no log button. The Playhouse gains a room map by time and energy: two-minute, big energy, Saturday, photo and snack shelves, each button scrolling to its room. The drawer gains a sync confidence card with queued count, last synced time, connection state, and a retry button; copy stays honest that items are saved on this device first and queued items send when connection returns, with no claim that console steps are done. The food-run card completes with a runner-set ETA window and an order-link slot the players set themselves; only http or https links save, nothing is invented, and the card stays generic on a hidden night. Profiles gain a runner trophy shelf of thank-you stamps, trophy public and money silent. Months gains a season wrap with a copyable and downloadable summary across December, January, and February; best-night naming reuses the masked wrap-up stats, so hidden nights stay secret in the export. Verified by validate-v2.js section 97. The assembled file is 748,934 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched. No new local keys: ETA and order link live as new fields inside the existing cd_food_run record.

Trims: 7,784 bytes in all, itemized in the build script. The muted-small utility pair becomes one ms class everywhere, with every contextual muted color rule extended to follow it, so October, February, and lights-out keep their colors. The btn ghost small trio becomes one gs class, currentPlayerId reads share a meId alias, copy paths share one copyText helper, and the click router gains local has and attr helpers for its 270 attribute reads. Border tokens --b4 and --b1 and a shared gradient token --grad replace the last repeated declarations. No feature was cut and no copy was shortened.

Size by section: head 126,656, data 99,932, middle 1, app 522,294, tail 17, script tags 34 bytes. Total 748,934 bytes, under the 800KB warning line. Phase 80 net -19 bytes over the previous file (748,953 bytes, Phase 79 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 81: Foundations, quietly

Daniel finish-the-list mandate on Dec 13, 2026, Mystery Night. Phase 81 takes the first eight deferred round-4 items: 19, 20, 21, 22, 31, 33, 36, 40. Width breakpoints move from px to rem equivalents (360 is 22.5rem, 400 is 25rem, 600 is 37.5rem, 700 is 43.75rem, 1024 is 64rem, 1100 is 68.75rem at the 16px root), so larger user font settings get the layout that fits and default rendering is unchanged. One container query pilot lets grid and hub-grid cards tighten padding when their column is narrow, with the viewport rules intact as fallback where container queries are unsupported. Cascade layers pilot for new overrides only: the layer order is declared once and the sticky check-in actions and chosen-file weight live in the overrides layer, while the existing unlayered cascade is untouched. Print CSS extends beyond the yearbook: Diary and Scoreboard print without tabs, burger, player toggle, toast, drawer, or skip link, inactive screens stay off paper, and the yearbook still prints alone when open; hidden-night print stays generic because the sealed surfaces already mask. File inputs get clearer guidance and a visible chosen-file state: the check-in sheet says pick a photo from your library or record video here and names the picked file, and the bonus form names its chosen photo on the change button. Check-in actions stick to the sheet bottom on small screens and optional enrichment groups under an Optional extras heading below stars, with Save is enough copy intact. Swipe-night and poster-flip each get one dismissible hint remembered locally through the existing hint store, generic on a hidden night. Player switching in the drawer is labelled as the primary route, tap a name to switch, and the top-corner toggle shrinks after first use, remembered in the new local key cd_pt_used; own-view unmasking behavior is unchanged. Verified by validate-v2.js section 98. The assembled file is 748,983 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched. One new local key: cd_pt_used remembers that player switching has been used so the corner toggle can shrink. Hint dismissal reuses the existing cd_hints store.

Trims: 1,828 bytes in all, itemized in the build script. Call sites share short aliases filmOf, pById, tSet, mShort, starTxt, rTonight, playable, sqAdd, sqRemove, and rDiary, with original definitions kept. No feature was cut and no copy was shortened.

Size by section: head 127,418, data 99,932, middle 1, app 521,581, tail 17, script tags 34 bytes. Total 748,983 bytes, under the 800KB warning line. Phase 81 net +49 bytes over the previous file (748,934 bytes, Phase 80 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.



## Phase 82: The whole list

Daniel finish-the-list mandate on Dec 13, 2026, Mystery Night. Phase 82 is the Round 4 finale, the last eight items: 51, 55, 56, 57, 58, 73, 86, 88. Round 4 is 100 of 100 built locally once this phase lands, queued for Daniel's push tap with Phases 76 to 81. Film and check-in sheets widen on desktop to 880px and the check-in sheet splits into two columns at laptop widths, poster left and stars, extras, and media right, so laptop check-in needs less scrolling; a hidden night sheet stays generic. The manifest declares display_override window-controls-overlay ahead of standalone and the page pads for the titlebar area only inside that display mode, which is Chromium desktop only and flagged as such; other browsers ignore it. Install affordance appears only when the browser offers it: beforeinstallprompt is captured, the drawer Install button unhides, and tapping it calls the browser prompt; iPhone gets the honest manual path in the drawer, Share then Add to Home Screen, and no fake prompt is ever shown. Diary and yearbook print becomes a designed keepsake: white ground, no shadows, entries kept whole across pages, reaction media capped, yearbook padding tight, chrome already hidden by Phase 81; hidden-night print stays generic because the sealed surfaces mask. Very wide screens raise the wrap cap to 1240px at 110rem so the Memphis stage frames the app instead of floating it. Service-worker caches are versioned by build stamp: search and poster caches carry the p82 stamp, activate deletes older cd caches except tonight's date cache and the current stamp, and update readiness still surfaces through the existing update bar with no surprise reload, reload only after the Refresh tap. The push worker wiring is untouched and the sender is still not deployed, so nothing here claims closed-app alerts work. Zoom reflow at 200 and 400 percent is handled by effective-width rules: sheets go full width with tighter modal padding and smaller tables under 43.75rem, and under 25rem tab labels shrink with viewport, grids go single column, and sheets tighten; this is code-evidenced at equivalent CSS widths, not device-lab verified at literal browser zoom. Form errors and hints connect with aria-describedby: note and food-note hints, bonus search status, and the food-link error, which also sets aria-invalid and keeps the entered text after failure. Verified by validate-v2.js section 99. The assembled file is 748,954 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. No Now Playing drift and no fabricated refresh: parts/data.js and the live file both carry NOW_PLAYING_CHECKED "Dec 12", so the section keeps its honest Dec 12 label until the checker runs. No Firebase data, config, rules, existing storage keys or formats, or film data were touched. No new local keys. Manifest display_override is the only manifest change.

Trims: 3,123 bytes in all, itemized in the build script. Call sites share short var aliases mHidden, allP, entriesFor, mediaKey, reactN, dJanFor, dFebFor, loadJan, loadFeb, syncStat, swapFor, storm, rAll, showScr, loadPend, isSat, posterH, rBonusWatch, fitsTheme, pStats, rTon, sqRm, mOK, playP, nightD, rewindTxt, curP, and otherP, each the same function object as its original, with original definitions kept. No feature was cut and no copy was shortened.

Size by section: head 128,659, data 99,932, middle 1, app 520,311, tail 17, script tags 34 bytes. Total 748,954 bytes, under the 800KB warning line. Phase 82 net -29 bytes over the previous file (748,983 bytes, Phase 81 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 83: Kind commitment

Daniel course-correction mandate on Dec 13, 2026, Mystery Night, legal parked. Phase 83 is kind commitment plus verification debt, queued for Daniel's push tap. Streak surfaces were audited end to end: no break is displayed as loss anywhere. The monthly repair is now the Emergency Reserve, offered with no questions and nobody chasing anybody, the streak line names a reserve honestly, the dock pill names whose streak it is and a zero streak reads as a fresh start with a monthly reserve, the milestone line says next milestone and names the streak it counts toward, the Scoreboard zero reads fresh start, and the profile longest streak reads fresh start ahead. The About copy drops Keller keeps him honest and the streak survives, and zero excuses becomes zero homework everywhere, partner never enforcer. Food-run and trophy surfaces are split-pay ready in copy only: the home-safe stamp and trophy shelf say the runner is covered tonight, shares round kindly, nobody invoiced, trophy public and money silent, and the food hint says the first to tap Ordered runs and gets covered. No amounts, links, or payment plumbing were added. Hint dismissal no longer drops focus: the hint node removes in place and focus returns to the first control in its container, the first-hint dismissal returns focus to Check in, and hint keys match exactly instead of by substring. The drawer sticky Close footer is delineated with a yellow shadow band and the drawer gains scroll padding so scrolled and focused content clears it instead of sliding underneath unread. Behavioral harness tests in validate-v2.js section 100 drive the overlay manager with fake elements: drawer open inerts header, main, footer, tabs, burger, player toggle, and skip link while the wrap that contains the drawer stays live, focus moves in, Tab wraps inside, a modal over the drawer inerts the wrap, Escape closes only the top sheet, and closing the drawer returns focus to the burger. That wrap assertion is the Phase 78 drawer-inert bug class, proven by mutation during the build. Verified by validate-v2.js section 100. The assembled file is 748,986 bytes against the 800KB warning line. The first-load budget check still passes.

The fallback tonight.html is rebuilt for Dec 13 from the same film list and stays sealed for Mystery Night. Now Playing drift was carried in honestly: the scheduled checker refreshed parts/data.js to Dec 13 after Phase 82 shipped with Dec 12, and this build assembles the Dec 13 lines, saving 137 bytes, with pins rolled on that evidence. No Firebase data, config, rules, existing storage keys or formats, or film data were touched. No new local keys. The service-worker cache stamp rolls to p83; push wiring untouched, sender still not deployed.

Trims: 976 bytes in all, itemized in the build script. Call sites share short var aliases dFor, vNight, sType, mById, fEmoji, mLabel, fDate, conf, aTone, loadAll, nAttr, ndISO, sHash, dKey, iDel, iGet, iPut, eBurst, cNights, svFor, bNight, frAll, oHere, and wNights, each the same function object as its original, with original definitions kept. No feature was cut and no copy was shortened into worse copy.

Size by section: head 128,705, data 99,795, middle 1, app 520,434, tail 17, script tags 34 bytes. Total 748,986 bytes, under the 800KB warning line. Phase 83 net +32 bytes over the previous file (748,954 bytes, Phase 82 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.




## Phase 84: Menus on Tonight

Daniel decided the dual load gate on Dec 13, 2026, about 10:28 AM CT, and Phase 84 is built locally for his push tap. The old Eff 2 gate charged raw file size as if GitHub Pages sent it uncompressed: 748,986 bytes at 3 Mbps is about 1,997 ms of transfer, which left 14 bytes of headroom under the old 749,000 byte practical ceiling and made every phase a trim hunt. Pages actually sends gzip. The dual gate measures what is real on both sides: wire time is gzip bytes (zlib level 6) times 8 divided by 3 Mbps, parse allowance is raw megabytes times 150 ms per MB, the top of the 90 to 150 ms per MB mid-range phone estimate, stated plainly, and combined wire plus parse plus measured Tonight render stays under 2,000 ms in the harness. Ceilings were set at adoption with stated headroom over Phase 83: raw ceiling 900,000 bytes, about 20 percent over 748,986; gzip ceiling 262,144 bytes, about 34 percent over 196,067 measured with Node zlib level 6, the same implementation the harness gate uses. Crossing either ceiling fails the build and the harness. Raising a ceiling is Daniel's decision, never a silent edit, and the 800KB warning line still warns. The old Eff 2 number is still reported in the harness, labelled retired, for continuity. This file is 759,548 raw bytes and 199,732 gzip bytes: wire about 533 ms, parse allowance about 114 ms, combined before render about 647 ms against the 2,000 ms budget. Gate verified in validate-v2.js section 43, menus and on-my-way in section 101.

December gets its menus on Tonight. Every December film carries a short-form menu card above the concession stand: hero, drink, zero-proof twin in the same glass, sweet, timing cue, dietary swap, and a leftovers line with a day inside the safety window. The eleven Dec 11 pairing cards are short-formed, Arthur Christmas rides as the Dec 6 alternate menu, and twenty new December menus were written this phase following the pairing rules: food quotes the film, one bag or one tap, twin always, swap named, leftovers planned. A swapped night without a written alternate menu says so honestly and leaves the menu as the runner's call instead of showing the main film menu. Mystery Night stays sealed: the Dec 13 menu entry is null on purpose, the sealed card is generic, and no menu data is read while the envelope is shut. The snack vote winner meets the menu in one harmony-or-chaos line when votes exist. Recipe and timing-cue clip links have a surfacing slot in the menu data, rendered only when a real curated https link exists; none are curated yet, so none render, and no link, restaurant, or price was invented to fill the slot.

On my way is consent-ladder rung one only: a self-chosen 15, 30, or 45 minute window, named person, zero location collected, stored locally inside the existing food-run record, expiring by itself fifteen minutes after the window, tap again to clear, kind copy, no tracking and no chasing. No backend, no sync change, no new storage key.

The fallback tonight.html is rebuilt for Dec 13 and stays sealed for Mystery Night. No Now Playing drift: parts/data.js and the Phase 83 file both carry NOW_PLAYING_CHECKED "Dec 13" with identical Now Playing lines, so nothing was refreshed or fabricated. No Firebase data, config, rules, existing storage keys or formats, or film data were touched; the on-my-way window is an additive field inside the existing cd_food_run record. The service-worker cache stamp rolls to p84; push wiring untouched, sender still not deployed.

Size by section: head 129,068, data 99,795, middle 1, app 530,633, tail 17, script tags 34 bytes. Total 759,548 bytes raw, 199,732 bytes gzip. Phase 84 net +10562 bytes over the previous file (748,986 bytes, Phase 83 live). No trims were needed under the dual gate and none were faked.

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 85: Hardening

Daniel tapped build on Dec 13, 2026, about 11:00 AM CT, from the hardening audit of the same morning. This phase is the audit's phase-one bugs plus the cheap mediums; folds, the landing reorder, and language cuts stay deferred to later phases exactly as the audit plan split them. The welcome and premiere dialogs finally have a card: .modal-card is styled like the sheet it always pretended to be, loud yellow top stripe, pink offset shadow, focus and Escape behavior untouched. The burger and Playing-as pill hide while any modal or the drawer is open, so the check-in heading is never covered by fixed chrome again, and the sheet opens scrolled to its heading instead of wherever focus landed; the chrome was already inert under the overlay, now it is honest about it. The drawer Close button moves to the drawer header and sticks there, instead of floating over the film search field mid-scroll. The Tonight date label says Tonight once. Outbound Tickets, JustWatch, theater, and menu links clear a 44px tap target, and the fallback page link does too. Camera, video, stop, save, and cancel carry visible words next to their glyphs. The diary and drawer search placeholders fit, the Highest rated card gets padding and a border so long titles stop clipping at the card edge, a poster that fails to load swaps itself for the designed title-card fallback instead of raw alt text on pink, and an invalid deep link lands on Tonight with a one-line toast instead of silence.

America/Chicago is now the canonical couch timezone, documented here as the choice: film-of-day is the Austin night on every device. One chicagoToday() helper feeds tonightSet, yearToday, missedNights, gameDayNumber, the Tonight label, the Months tonight marks, the mystery countdown, mysteryHiddenFor, the alternate spotlight live gate, nightsLeftFor, entryIsOnTime, the offline cache date, and the bug report date. A traveling device in Tokyo or UTC shows the Austin night, envelope sealed on the correct night, instead of rolling a night early. The seal itself is Chicago: a device east of Chicago whose local date has already rolled to the 14th cannot passively unseal Mystery Night while Chicago is still on the 13th, and once Chicago passes the 13th the existing unsealed-after semantics apply. The alternate spotlight and the nights-left count follow the canonical night for the same reason, and an entry counts on time by the Chicago date of its timestamp, so the shared scoreboard gives the same verdict on every device. None of the reviewed sibling gates stays device-local; raw check-in timestamps, their displayed local time, and reminders still use the device clock, and only canonical film-of-day and secrecy decisions moved. An open page now rolls over at Chicago midnight: a 30-second timer plus a visibilitychange check re-render everything when the Chicago date flips, advancing the view only if you were sitting on the old tonight, so browsing another night is never yanked away. Rollover never reveals anything; rolling into the 13th lands sealed, and rolling out of it just renders the next night. No Firebase data, config, rules, storage keys or formats, film data, hosts, or login behavior were touched.

The fallback tonight.html is rebuilt for Dec 13 and stays sealed for Mystery Night. No Now Playing drift: parts/data.js and the Phase 84 file both carry NOW_PLAYING_CHECKED "Dec 13" with identical Now Playing lines, so nothing was refreshed or fabricated. The service-worker cache stamp rolls to p85; push wiring untouched, sender still not deployed. This file is 762,483 raw bytes and 200,656 gzip bytes: wire about 535 ms, parse allowance about 114 ms, combined before render about 649 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 102, gate in section 43.

Size by section: head 130,300, data 99,795, middle 1, app 532,336, tail 17, script tags 34 bytes. Total 762,483 bytes raw, 200,656 bytes gzip. Phase 85 net +2935 bytes over the previous file (759,548 bytes, Phase 84 live). No trims were needed under the dual gate and none were faked.

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 86: Film first

Daniel tapped build on Dec 13, 2026, about 11:48 AM CT, from the hardening audit of the same morning. This phase is the audit's phase two, landing and folds; the polish batch stays deferred exactly as the audit plan split it. Tonight now opens with the film: compact header with the tagline kept on Tonight only, the date stepper, NOW SHOWING, then the poster or the sealed envelope, the title, the watch line, and the dock pills, in that order. The garland, the swipe hint, the usher greeting, and the red tap-here banner all move below the film instead of standing in front of it, and the red banner leaves the sticky check-in bar, which compacts to two rows so Check in, Log a bonus watch, Photo, and Video stay in reach without covering the envelope. On Mystery Night the sealed envelope sits fully inside the first phone viewport at 320, 360, and 390 wide, measured headlessly, and on a laptop the dock no longer clips NOW SHOWING and the short envelope column fills with the title and garland under it instead of empty white. A guest still gets the welcome card with To the couch and How it works, and the Playing as pill stays up top; players get the envelope and Check in first. Nothing about the seal changed: the envelope is higher, still shut, and no hidden film is named anywhere in this phase.

Months tames its scroll without deleting a thing: The year ahead, hub cards, whole-year mosaic toggle, wrap-up, season awards, and rewind fold behind one loud bar, the alternate spotlight stays out where it can be seen, a Jump to a month strip sits right under the glance card, and Months opens on tonight's month instead of always December. The Game room folds by section, About the players, Share and compare with export and import inside, How this works, and the About fine print, each one tap from open, and the welcome shrinks to one short paragraph plus How it works and fine print buttons that open their folds. Profile stats say it once: title line, stat tiles, highlights. The bonus rule lives once on the Bonus shelf in its short form; Tonight and the Game room point at the shelf instead of restating it. The drawer Tonight row keeps its Open pill and drops the second signal dot, and the drawer tagline duplicate goes. Language cuts land at the audit's exact after text where the audit gave one: garland, Months essay, Bonus shelf, Board intro, header tagline on Tonight only, Game welcome one paragraph. Voice stays goofy and loud; the Memphis identity is untouched. Rendered words per surface, seeded headless before and after: Tonight 732 to 703, Months 2,840 to 2,592, Diary 698 to 698, Board 426 to 412, Playhouse 350 to 350, Game 4,627 to 65 on first paint with every word still one tap away in its fold, Bonus 46 to 26, Profile 201 to 194. Months and Diary counts are floors because offscreen entries stay out of rendered text. No Firebase data, config, rules, storage keys or formats, film data, hosts, or login behavior were touched, and every feature and deep link stays reachable.

The fallback tonight.html is rebuilt for Dec 13 and stays sealed for Mystery Night. No Now Playing drift: parts/data.js and the Phase 85 file both carry NOW_PLAYING_CHECKED "Dec 13" with identical Now Playing lines, so nothing was refreshed or fabricated. The service-worker cache stamp rolls to p86; push wiring untouched, sender still not deployed. This file is 763,417 raw bytes and 200,872 gzip bytes: wire about 536 ms, parse allowance about 115 ms, combined before render about 650 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 103, gate in section 43.

Size by section: head 131,331, data 99,795, middle 1, app 532,239, tail 17, script tags 34 bytes. Total 763,417 bytes raw, 200,872 bytes gzip. Phase 86 net +934 bytes over the previous file (762,483 bytes, Phase 85 live). No trims were needed under the dual gate and none were faked.

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 87: Five tabs

Daniel tapped build on Dec 13, 2026, about 12:40 PM CT, from the reorganization and elimination audit of the same day. This phase is subtraction only: duplicates out, the tab bar down to five, toys to the toy room, Now Playing folded. The tab bar is Tonight, Months, Diary, Board, and Playhouse. The Game demotes to one drawer row under More couch, still reachable from the welcome card How it works button, drawer search, key 6, and the #game and #about deep links, which now route to the Game screen and open the About fold instead of landing nowhere. No tab is active on the Game screen, which is honest: it is a room off the menu, not a tab. The Open, New, and score-margin badges move from the deleted drawer rows onto the Tonight, Diary, and Board tabs themselves, one signal each, same storage keys and clearing rules. The drawer loses five duplicate room rows and the separate About row, and the keyboard paragraph hides on coarse pointers and narrow screens, where there is no keyboard to hop with. Returning players lose the header tagline once the welcome is seen; a first visit and a guest still get the pitch. The Game room loses its repeated landing pitch and the scoring repeat in How this works. The Board scoring line stays exactly one line, verified, and the bonus rule stays stated once on the Bonus shelf with pointers elsewhere, verified by count.

Months loses the Tonight at a glance card and its functions outright, because Tonight has a tab, and loses the Prev month, Channel surf, Next month row, because the Jump to a month strip already does that job; Channel surf survives as a Playhouse toy and lands on Months. Hints stop stacking: when several hints would paint, one contextual hint shows, food first, then snack, bonus, flip, swipe, and the rest stay quiet until their turn. The food-run card stops repeating the pairing statement when the menu card already carries the snack-vote line; on nights with no menu card the pairing line stays, so there is still exactly one pairing statement per night. Profile highlights finish at two, favorite of the month and favorite genre, with the season line and trophy shelf below; the longest-streak line goes, because the streak tile already carries the streak story. Tonight loses its toys to the Playhouse Couch toys section: snow globe toggle, cushion claim for tonight, snack rain shelf, popcorn bucket, refill, snack count, and soundboard, all working there, with the snow layer still falling on the Tonight poster when the globe is on. Now Playing locally folds behind one labelled bar, ticket links and house picker inside, data unchanged. Nothing about the seal changed: Mystery Night stays sealed on every surface this phase touched, and no hidden film is named anywhere in this phase.

The fallback tonight.html is rebuilt for Dec 13 and stays sealed for Mystery Night. No Now Playing drift: parts/data.js and the Phase 86 file both carry NOW_PLAYING_CHECKED "Dec 13" with identical Now Playing lines, so nothing was refreshed or fabricated. The service-worker cache stamp rolls to p87; push wiring untouched, sender still not deployed. This file is 762,344 raw bytes and 201,101 gzip bytes: wire about 536 ms, parse allowance about 114 ms, combined before render about 651 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 104, gate in section 43.

Size by section: head 129,981, data 99,795, middle 1, app 532,516, tail 17, script tags 34 bytes. Total 762,344 bytes raw, 201,101 bytes gzip. Phase 87 net -1073 bytes over the previous file (763,417 bytes, Phase 86 live). Subtraction paid for the folds and badges; no trims were faked.

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 88: Burger back

Daniel reported on Dec 13, 2026, about 1:37 PM CT, that the hamburger button no longer works. He was right, and the bug was ours. Phase 86 put a data-screen attribute on the body element so the header tagline could show on Tonight only. The global click handler finds what a tap means by walking up from the tapped element looking for data attributes, data-screen among them. A tap on the burger opened the drawer, then the same tap kept bubbling up to the document handler, matched the body element itself, re-showed the current screen, and showing a screen closes the drawer. Open and shut inside one tap, every time, on every screen. The tabs kept working because a tab button matches before the walk reaches the body. This phase renames the body attribute to data-current-screen, so the walk finds nothing on the body, and teaches the global handler to ignore a match on the body itself, so no future body attribute can eat a tap again. The tagline rule reads the renamed attribute and behaves exactly as before. One sibling found while checking the burger neighborhood: the offline banner sat across the top of the screen over the burger and the player toggle and swallowed taps while offline. It is a status line with nothing to tap, so it no longer takes pointer events at all. Nothing else changed: drawer, backdrop, Escape, focus trap, badges, and tabs behave as Phase 87 left them, and Mystery Night stays sealed on every surface, the drawer included.

The fallback tonight.html is rebuilt for Dec 13 and stays sealed for Mystery Night. No Now Playing drift: parts/data.js and the Phase 87 file both carry NOW_PLAYING_CHECKED "Dec 13" with identical Now Playing lines, so nothing was refreshed or fabricated. The service-worker cache stamp rolls to p88; push wiring untouched, sender still not deployed. This file is 762,421 raw bytes and 201,123 gzip bytes: wire about 536 ms, parse allowance about 114 ms, combined before render about 651 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 105, gate in section 43.

Size by section: head 130,027, data 99,795, middle 1, app 532,547, tail 17, script tags 34 bytes. Total 762,421 bytes raw, 201,123 bytes gzip. Phase 88 net +77 bytes over the previous file (762,344 bytes, Phase 87 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 89: Months fold

Daniel tapped build on Dec 14, 2026, about 8:09 PM CT, from the Dec 13 reorganization and elimination audit. Months and Diary fold up. The three month sections are now native details folds: the current month opens, the other two sit as labelled bars, and the Jump to a month strip stays the one canonical way to move between months, opening the month it lands on. The year mosaic stays behind the See the whole year button inside The year ahead fold, where Phase 86 put it, and the alternate spotlight stays visible above it. Every night card loses its Swap alternate and Share buttons, because the film page already carries both, Swap in the alternate beside the alternate and Share this night in its actions; the card keeps Check in and Film page, the frequent actions, and rare actions live one tap in, which is the audit progressive disclosure rule. Nothing was deleted: swap and share work exactly as before, from the film page.

The Diary folds its browsing rooms. The Verdict Wall, rewind strip, and slideshow move behind one Memories fold below the entries, the photo wall folds at the top of the list when there are photos, and Swap history, Watched together, and the Streak calendar share one More diary fold instead of three stacked sections. The Diary job is read and write tonight entry first; walls are one tap open. Filters tidy into one labelled row of chips: search, stars, mood, and Bonus only, same controls, same stacking behavior, mood select finally styled like its siblings. The search placeholder already read Search diary and fits; the Highest rated card wraps long titles instead of clipping. Measured seeded headless before and after, same method both sides: at 390px Months went 43,394px tall with 179 visible controls and 1,981 visible words to 42,036px, 120 controls, 1,958 words; Diary went 7,461px, 173 controls, 835 words to 3,429px, 120 controls, 331 words. The audit control targets (Months under 100, Diary under 90) are not met yet; December cards and the night picker still carry most of the count. Review caught one pre-existing leak and it is fixed here: the night picker aria-label now masks hidden 13ths like the calendar grid always did. Mystery secrecy otherwise unchanged: hidden 13ths stay masked on cards, picker, walls, and folds, and no hidden film is named in this phase.

The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line, and the last verified and bug report dates roll to Dec 14. Now Playing drift carried honestly: the Dec 14 checker refresh was already in parts/data.js (NOW_PLAYING_CHECKED Dec 14) while the Phase 88 file carried Dec 13; assembling carries it, and the harness pins roll to the Dec 14 evidence. No Firebase data, config, rules, existing storage keys, or film data were touched. The service-worker cache stamp rolls to p89; push wiring untouched, sender still not deployed. This file is 762,790 raw bytes and 201,354 gzip bytes: wire about 537 ms, parse allowance about 114 ms, combined before render about 651 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 106, gate in section 43.

Size by section: head 131,041, data 99,664, middle 1, app 532,033, tail 17, script tags 34 bytes. Total 762,790 bytes raw, 201,354 bytes gzip. Phase 89 net +369 bytes over the previous file (762,421 bytes, Phase 88 live), including the Dec 14 Now Playing refresh.

Built by Finch for Daniel Marlin and Keller Davis, December 2026.



## Phase 90: Toy room tidy

Daniel said keep the review-change cycle going on Dec 14, 2026, about 8:38 PM CT, and Phase 90 is the Dec 13 reorganization audit Playhouse and Board consolidation, with the check-in more fold and media entry merge the audit assigned to the same phase. The Playhouse first paint is now the room theme and map, today game, and three labelled doors: More games (charades, Guess the still, the Wheel), Snackdex and photo booth, and More toys (duel season, couch toys, toy tally). Every game and toy is still there, one tap open, native details folds, and the room map doors now open the fold they land in instead of scrolling to a closed bar. Nothing was eliminated: the audit low-confidence candidates stay until counts exist. To get counts, a local-only toy tally now increments on play taps and lists every toy including zeros, stored as one new additive local key, cd_play_tally, counts only, no names, no dates, never synced and never exported. January decides zero-play questions with that tally, not vibes.

The Board consolidates into one Race card fold: monthly race, closest race, first to the couch, and head to head share one labelled door, who is ahead and how close. The scoring line stays exactly once: 10 points a night. That is the whole scoring system. Board player cards drop the nights and points line the leaderboard already shows, badge progress folds per player, and duel wins plus bonus watches share one Season tallies fold. Badges, titles, the Couch, and the leaderboard stay visible. The check-in sheet folds rewatch, director credit, and the photo or video entry behind More in this sheet, so stars, note, and Save carry the thirty-second job; Tonight Photo and Video still open the sheet with the fold open and the media section flashed, and second-showing mode hides the fold with the extras it already hid. Measured seeded, same rendered-string census both sides, visible outside closed folds: Board went 9 controls and 401 words to 10 controls and 142 words; Playhouse went 30 controls and 420 words to 15 controls and 109 words; check-in went 26 controls and 242 words to 8 controls and 42 words. The sandbox renderer still fails in this environment, so no new screenshots; layout is code and census evidenced and wants a phone glance, especially fold bars at 320px. Mystery secrecy unchanged: folds and tally name no hidden film, and whatsNew stays clean.

The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 89 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, or film data were touched; the one new storage key is the local tally above. The service-worker cache stamp rolls to p90; push wiring untouched, sender still not deployed. This file is 766,542 raw bytes and 202,509 gzip bytes: wire about 540 ms, parse allowance about 115 ms, combined before render about 655 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 107, gate in section 43.

Size by section: head 132,073, data 99,664, middle 1, app 534,753, tail 17, script tags 34 bytes. Total 766,542 bytes raw, 202,509 bytes gzip. Phase 90 net +3752 bytes over the previous file (762,790 bytes, Phase 89 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.



## Phase 91: Money lane

Daniel approved the money lane on Dec 14, 2026, about 8:41 PM CT. December menus got robust and the menu and food-run ticket merged into one Tonight food card. Every December menu now shows hero, drink, zero-proof twin in the same glass, sweet, and timing cue up front, with swap, leftovers, price band, servings and scaling, prep time, a grocery list of five items or fewer, three-state allergen codes (Contains, May contain, Unknown, never a promise), and an order-path slot folded behind one labelled Menu details disclosure. Price bands are labelled estimate bands in words and dollar signs, never a specific invented price, and the order path is the player-saved order link or the grocery list; no restaurant, link, or price is invented. Robust fields live in a parallel data array so the seven-field menu rows stay untouched, the December alternate with a written menu got robust fields too, other alternate nights stay honest runner call with generic folded fields, and January and February still render no menu card rather than fifty-nine invented menus. The hidden 13th returns the sealed generic menu before any menu data is read, and the invitation on a hidden night is generic too: no title, no hero, no address. Curation estimate, honestly labelled: robust fields for thirty-one rows at the Dec 13 audit rate of three to five minutes per film is about 93 to 155 minutes of drafting; that rate is still unmeasured with a stopwatch, and Daniel taste edits are still owed.

The one food card carries the menu, the snack-vote pairing exactly once per night in every shape (vote, no vote, alternate, January, hidden), runner Ordered, Picked up, and Home taps, ETA window, on-my-way window, restriction notes, repeat rating, and the runner trophy shelf, stamps only, money silent. Storage keys and formats are preserved; the split-pay draft is one additive field inside the existing food-run record. Two new folds live in the card. Invitation demo builds exact text on the device: theme, menu hero, timing cue, runner named, dietary swap, one-tap reply RSVP, and the own-night footer, previewed word for word before share or copy, shared only through the device share sheet or clipboard; the app sends nothing and no address ever enters the text. Split-pay draft is a local rounded-shares calculator: total and headcount in, runner fully covered by default so the card copy and the draft agree, runner share halved or plain equal split only by payer override, shares rounded kindly down, whole dollars at a dollar or more and floored to the cent below a dollar, with the rounded sum and the payer absorbing the difference disclosed in the exact-text preview; exact cents is the payer choice and discloses the rounded-to-cent sum and whether it lands over or under the total and who keeps or absorbs the cents. Unsaved split typing survives food taps, saves, and snack votes, and Share and Copy first save and validate what is typed, refusing with a toast instead of sharing stale or invalid text. Headcount must be a whole number from 2 to 50, totals carry at most two decimals and display normalized, and handles need a plausible shape before any link or Zelle line is made. Venmo and Cash App links are built on the device only from handles the player types, charset checked, carrying the everyone-else share; Zelle is clipboard text for a plausible email or phone shape. No handle, no link. The app never holds or transmits money, sends nothing, and the card says Daniel approves the exact text before anyone sends it outside the app. Nobody invoiced.

The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 90 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, or login surface were touched. The service-worker cache stamp rolls to p91; push wiring untouched, sender still not deployed. This file is 792,250 raw bytes and 209,018 gzip bytes: wire about 557 ms, parse allowance about 119 ms, combined before render about 676 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 108, gate in section 43.

Size by section: head 132,902, data 99,664, middle 1, app 559,632, tail 17, script tags 34 bytes. Total 792,250 bytes raw, 209,018 bytes gzip. Phase 91 net +25708 bytes over the previous file (766,542 bytes, Phase 90 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 92: Every button

Daniel full autonomy snake cycle, Dec 14, 2026. Every button got poked. The coordinate-click census (round 5 item 53) ran DOM-level because headless Chrome in this workspace refuses to start (Hatch WebGL domain policy, exit 13), so real coordinates and elementFromPoint hit testing were unavailable and are not claimed; the census tool is census-clicks-p92.js and its limits are written at the top of that file. Seeded Dec 14 with Daniel checked in Dec 1 to 13 and Keller Dec 1 to 5, with Profile, Bonus, and Film renders forced so those surfaces were actually parsed and the food card counted once inside Tonight, it parsed 726 controls across Tonight, Months, Diary, Board, Profile, Bonus, Game, Playhouse, Film plus the modal sheets that follow it in the markup, drawer, tabs, and header. Of 321 visible controls, links, summaries, and disabled controls were classified by wiring and the rest were dispatched through the real global click handler. It found zero dead controls visible or folded, zero handler throws, and zero potentially blocking fixed overlays, and exits 1 on any dead control, handler throw, or blocking overlay. Run against the Phase 91 backup it exits 1: one genuinely dead control was hiding in a fold, a bonus photo still pending rendered as a button with no handler at all. It is now a plain labelled tile, because a button that does nothing is a lie. About a hundred dispatched controls were quiet, meaning wired but no effect observed in the stub, and the exact quiet count moves a little between runs. Quiet is not verified working: a quiet tap may be visual-only, async, state-dependent, stub-limited, or a real no-op in the seeded state. The census is a seeded DOM proxy, not a rendered page: it cannot see layout, overlap, or paint order, visibility is a markup proxy where a summary counts as the visible door of its own fold, and direct-listener and field controls are classified by wiring rather than executed through their own listeners. Screenshot library refresh (item 54) was attempted into screenshots-dec14-phase92 and failed the same renderer way; the attempt log is in that folder and no screenshot is claimed.

Control-count follow-up (items 20 and 25), same corrected seeded DOM proxy method before and after, surface-local counts with drawer, tabs, and header counted separately: Months went 120 visible controls to 90, Diary 131 to 77, against audit targets under 100 and under 90. The night picker now folds behind one Jump to a night summary in each month: December and January hold 31 night buttons each and February holds 28, all still there one tap in. The Diary shows the seven most recent entries and folds the rest behind Older nights with the count in the label; any active filter unfolds everything so search results are never hidden, and an entry link opens the fold before flashing its night. Nothing was deleted: picker, reactions, share, copy link, edit, and watch again all work exactly as before, one labelled tap deeper where the audit said rare actions belong.

Small reliability items landed because the census was clean: a pageshow handler refreshes and re-renders on back-forward cache restore so a restored page re-masks and rolls the Chicago date instead of showing stale DOM (item 52), storage.persist is requested at check-in so local data resists eviction where the browser supports it (item 48), and count-only app badging shows 1 while tonight is unchecked and clears on check-in, never a title (item 83). All three are feature-detected and wrapped so unsupported browsers see no change, and the badge and persist promises carry catch guards so a rejected promise cannot surface as an unhandled rejection. The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 91 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, or login surface were touched. The service-worker cache stamp rolls to p92; push wiring untouched, sender still not deployed. This file is 794,154 raw bytes and 209,314 gzip bytes: wire about 558 ms, parse allowance about 119 ms, combined before render about 677 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 109, gate in section 43.

Size by section: head 133,398, data 99,664, middle 1, app 561,040, tail 17, script tags 34 bytes. Total 794,154 bytes raw, 209,314 bytes gzip. Phase 92 net +1904 bytes over the previous file (792,250 bytes, Phase 91 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 93: January menus

Daniel snake cycle, Dec 14, 2026. January got its menus before January. All 30 written January Bleak and Weird nights now carry a robust menu in the same schema December proved in Phase 91: visible hero, drink, zero-proof twin in the same glass, sweet, and timing cue, with price band labelled as an estimate band, servings and scaling, prep time, a grocery list of five or fewer, three-state allergen codes that never claim a dish is safe, dietary swap, leftovers line, and a generic order path that invents no restaurant, price, or link, all folded behind the one Menu details disclosure. Bleak food for bleak films, with Austin January citrus running through the month as echo and contrast: grapefruit slaw against canned stew, blood orange against snow, lemon against hotel carpet, Texas grapefruit with whole pie at the end. One written alternate follows the December pattern: the Jan 31 alternate carries a medieval feast menu, and every other swapped January night stays honest runner call copy instead of borrowing the main menu. The Jan 13 entry is null in both arrays on purpose, and the sealed card returns before any menu data access, so the hidden night stays sealed in menu, invitation, and food card alike. February still renders no menu card. Curation is a labelled estimate, not a stopwatch: 31 robust rows at about 6 to 10 minutes each is roughly 186 to 310 minutes, batched before the month instead of nightly, and Daniel taste edits are still owed. The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 92 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, or login surface were touched. The service-worker cache stamp rolls to p93; push wiring untouched, sender still not deployed. This file is 807,398 raw bytes and 212,973 gzip bytes: wire about 568 ms, parse allowance about 121 ms, combined before render about 689 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Verified by validate-v2.js section 110, gate in section 43.

Size by section: head 133,401, data 99,664, middle 1, app 574,281, tail 17, script tags 34 bytes. Total 807,398 bytes raw, 212,973 bytes gzip. Phase 93 net +13244 bytes over the previous file (794,154 bytes, Phase 92 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 94: February menus

Daniel snake cycle, Dec 14, 2026. February got its menus before February, completing the season. All 27 written February Romance nights now carry a robust menu in the same schema December proved in Phase 91 and January followed in Phase 93: visible hero, drink, zero-proof twin in the same glass, sweet, and timing cue, with price band labelled as an estimate band, servings and scaling, prep time, a grocery list of five or fewer, three-state allergen codes that never claim a dish is safe, dietary swap, leftovers line, and a generic order path that invents no restaurant, price, or link, all folded behind the one Menu details disclosure. Romance food for couples framing, sized for two as written, with Austin February first strawberries running through the month as echo and contrast: strawberry basil against eggs in toast on Moonstruck night, strawberry slaw against a mutton sandwich, strawberry spritz in the same coupe as the champagne, strawberry tart under cabaret lights at the end. One written alternate follows the December and January pattern: the Feb 1 alternate carries a Mystic slice pizza menu with strawberry hot honey, and every other swapped February night stays honest runner call copy instead of borrowing the main menu. The Feb 13 entry is null in both arrays on purpose, and the sealed card returns before any menu data access, so the hidden night stays sealed in menu, invitation, and food card alike. Curation is a labelled estimate, not a stopwatch: 28 robust rows at about 6 to 10 minutes each is roughly 168 to 280 minutes, batched before the month instead of nightly, and Daniel taste edits are still owed. The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 93 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, streaming claims, or login surface were touched. The service-worker cache stamp rolls to p94; push wiring untouched, sender still not deployed. This file is 819,132 raw bytes and 215,856 gzip bytes: wire about 576 ms, parse allowance about 123 ms, combined before render about 698 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Menu copy was trimmed about 971 bytes to stay under the 800KB warning line. Verified by validate-v2.js section 111, gate in section 43.

Size by section: head 133,398, data 99,664, middle 1, app 586,018, tail 17, script tags 34 bytes. Total 819,132 bytes raw, 215,856 bytes gzip. Phase 94 net +11734 bytes over the previous file (807,398 bytes, Phase 93 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 95: Room to breathe

Daniel snake cycle, Dec 14, 2026. A byte diet, then some of the savings spent on accessibility. The diet is structural, not editorial: all 90 written menus and 90 robust rows are stored packed in source form and expanded back to the exact Phase 94 copy before anything renders, so no hero, drink, twin, sweet, timing cue, swap, leftovers line, grocery item, or allergen code reads one letter different. Allergen rows code the three states with pipes and one letter per allergen (wheat, milk, egg, soy, sesame, peanut, tree nuts, fish, crustacean shellfish, shellfish), grocery lists join with a bare semicolon and mark bits and makings, the twin and swap lines mark the same-glass phrase, leftovers mark tomorrow lunch and breakfast, and February rows drop the spaces after commas that December and January never had. A comment at the decoder spells the packing out for the next editor, and menuExpand returns fresh copies so the stored rows are never mutated and a curated recipe link in the eighth slot still rides along. The one dead CSS rule, .flip-hint, named nowhere in markup or script, is gone. No feature was deleted: the dead-function hunt found every candidate still wired through data.js helpers or the harness, so they stay, and the 800KB warning line and both dual-gate ceilings are untouched, because moving either is Daniel's decision. Itemized, measured by the build: menu packing reclaimed 8,198 bytes, dead CSS 30 bytes, the decoder cost 1,392 bytes, accessibility cost 834 bytes, stamp and whatsNew 14 bytes, net -5988 bytes. The accessibility spend: switching rooms by tab tap, drawer row, search result, or number key now lands focus on the room region, which already carries its spoken name, while boot and programmatic switches leave focus alone; small red and pink text darkens to shades that clear 4.5 to 1 on the surfaces they sit on without touching the candy palette itself; year cells pick ink or white by month so the check mark clears 4.5 to 1 in December, June, August, October, and May as well as January and February, and watched nights carry a check mark shape instead of glow alone, legend included; the comment, night note, and note reply inputs get spoken labels instead of placeholder-only names; and four month scrolls that always glided now honor reduced motion like the rest. Tap targets were audited and already floor at 44px including coarse-pointer year cells, the toast is already one polite live region with an important queue, and the reduced-motion block already stills animation globally, so those bytes stayed saved. The fallback tonight.html is rebuilt for Dec 14 and names tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 94 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, streaming claims, or login surface were touched. The service-worker cache stamp rolls to p95; push wiring untouched, sender still not deployed. This file is 813,144 raw bytes and 216,024 gzip bytes: wire about 576 ms, parse allowance about 122 ms, combined before render about 698 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Honest wire note: gzip is +168 bytes against Phase 94, because packed rows give the compressor less redundancy to exploit and the decoder and accessibility code are new; the raw and parse diet is real, the wire is essentially flat, and the combined gate did not move. Verified by validate-v2.js section 112, gate in section 43.

Size by section: head 133,564, data 99,664, middle 1, app 579,864, tail 17, script tags 34 bytes. Total 813,144 bytes raw, 216,024 bytes gzip. Phase 95 net -5988 bytes over the previous file (819,132 bytes, Phase 94 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 96: Recipe links

Daniel snake cycle, Dec 14 to 15, 2026. The menu card recipe slot has rendered only real curated https links since Phase 84 and sat empty until now; this phase fills it for December. All 30 written December nights carry one verified recipe link in the eighth menu slot, hero first: roast chicken, shrimp cocktail, mince tarts, fried chicken, the Elf spaghetti from Food Network Kitchen, gingerbread loaf, pork lo mein, cheese ball, a cheese board guide, pumpkin soup, turkey sliders, chicken salad tea sandwiches, roasted root vegetables, ambrosia salad, a roast beef deli sandwich, beef goulash, black and white cookies, brunch casserole, tomato soup, onigiri, pot roast, grilled cheese, sage stuffing, buttermilk pancakes, yeast doughnuts, ham sliders, soft pretzel, lasagna, a Reuben, and a pastrami sandwich. Every page was found by search and opened and checked on Dec 15, 2026 to confirm it actually is that dish; the curation record with publisher, verified page title, and URL per night is recipe-links-december-dec15.md beside the build scripts. URLs are verbatim from search results or the opened page, with one stated exception: the shrimp cocktail social-sharing query parameter was dropped and the clean URL opened and verified as the same recipe, so no tracking parameter ships. No affiliate links, no shortened URLs, no invented URLs, no paywalled pages. Composite heroes link the main component and the label says so plainly, so the Gotham tray links its black and white cookies and says cookies, the late-night deli sandwich links a Reuben and says Reuben, and the Cratchit goose links sage stuffing from a stable canonical page rather than an AMP-format goose page. The King Arthur mince tarts link is their print-format page, the only URL search returned, and it is the full recipe. Dec 13 stays hidden with no link: the sealed card returns before any menu data is read, exactly as before. January, February, and the written alternate menus keep empty slots this phase rather than weak matches. Eight new hosts join the allowlist as link-only hosts, Allrecipes, Food Network, King Arthur Baking, Sally's Baking Addiction, Serious Eats, Taste of Home, Budget Bytes, and The Kitchn: plain outbound anchors opening in a new tab with rel noopener and a spoken opens-in-new-tab label, never fetched, embedded, imaged, or scripted by the page, and the harness pins that. The date rolls honestly to Dec 15: build stamp, last verified line, bug link date, and the fallback tonight.html rebuilt for Dec 15 naming tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 95 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, streaming claims, or login surface were touched. The service-worker cache stamp rolls to p96; push wiring untouched, sender still not deployed. This file is 815,984 raw bytes and 216,915 gzip bytes: wire about 578 ms, parse allowance about 122 ms, combined before render about 701 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144, 800KB warning line untouched. Verified by validate-v2.js section 113, gate in section 43.

Size by section: head 133,567, data 99,664, middle 1, app 582,701, tail 17, script tags 34 bytes. Total 815,984 bytes raw, 216,915 bytes gzip. Phase 96 net +2840 bytes over the previous file (813,144 bytes, Phase 95 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 97: More recipe links

Daniel snake cycle, Dec 15, 2026. December got verified recipe links in Phase 96; this phase finishes the season. All 30 written January nights and all 27 written February nights now carry one verified recipe link in the eighth menu slot, hero first, so every written night in all three months has a tap, cook, brag path. January runs beef stew, tater tot hot dish, club sandwich, cornbread, Swedish meatballs, roasted roots, cheese fondue, currywurst, herb roasted Cornish hens, gravlax, grilled sausage and peppers, fish and chips, lemon parsley pasta, spaghetti aglio e olio, creamy shrimp bisque, chicken and dumplings, fresh tomato soup, mushroom risotto, an Italian sub, an ice cream sundae guide, Irish stew with soda bread on the same page, campfire stew, mushrooms on toast, classic beef chili, cranberry sauce, homemade beef jerky labelled beef plainly because the hero says bison and the page does not, steamed lobsters, sesame noodles, skillet meatloaf, and a real grapefruit pie for whole pie night. February runs eggs in a basket, cucumber tea sandwiches, a BLT labelled bacon plainly because mutton stays a menu joke, spatchcocked roast chicken, Wiener schnitzel, strawberry pancakes, chicken tagine, coleslaw for the slaw component, homemade tomato soup, strawberry cobbler, summer pasta, crispy fried chicken, strawberry tart, fluffy pancakes, tacos al pastor, a classic French omelette, tamagoyaki for the bento, buttermilk biscuits, pork jiaozi, oysters with lime and ginger mignonette labelled as the page makes it, skillet roasted lamb chops, a malted strawberry milkshake, strawberry gelato, a multigrain sourdough boule with its seed topping, spaghetti and meatballs, bistro steak frites, and a croque monsieur. Every page was found by search and opened and checked on Dec 15, 2026 to confirm it actually is that dish; the curation record with publisher, verified page title, and URL per night is recipe-links-january-february-dec15.md beside the build scripts. URLs are verbatim from search results or the opened page, with one stated form exception: the tater tot hot dish search first returned an http, non-www Taste of Home URL, a fresh search returned the https www URL for the same recipe, and that page was opened and verified, so the https form ships. February 22 to 28 first hit browser rate limits during batch curation and each page was reopened and verified before filing, not claimed on search snippets. No affiliate links, no shortened URLs, no invented URLs, no paywalled pages, no tracking parameters. Composite heroes link the main component and the label says so plainly. Jan 13 and Feb 13 stay hidden with no link: the sealed card returns before any menu data is read, exactly as before. The written alternate menus keep empty slots rather than weak matches. No new hosts: all 57 links sit on the eight Phase 96 recipe link-only hosts, Allrecipes, Food Network, King Arthur Baking, Sally's Baking Addiction, Serious Eats, Taste of Home, Budget Bytes, and The Kitchn, plain outbound anchors opening in a new tab with rel noopener and a spoken opens-in-new-tab label, never fetched, embedded, imaged, or scripted by the page, and the harness pins that. The build stamp rolls to Phase 97 built Dec 15; last verified and bug link dates already read Dec 15 from Phase 96, and the fallback tonight.html is rebuilt for Dec 15 naming tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 96 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, streaming claims, or login surface were touched. The service-worker cache stamp rolls to p97; push wiring untouched, sender still not deployed. This file is 821,531 raw bytes and 218,399 gzip bytes: wire about 582 ms, parse allowance about 123 ms, combined before render about 706 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. Warning line, stated plainly: this phase crosses the 800KB warning line, by 2,331 bytes. The warning line is a warning, not a ceiling; both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. One harness regression pin did move, named plainly: the Phase 95 byte-diet size pin rolled from under 819,132 bytes to at most 821,531, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 114, gate in section 43.

Size by section: head 133,562, data 99,664, middle 1, app 588,253, tail 17, script tags 34 bytes. Total 821,531 bytes raw, 218,399 bytes gzip. Phase 97 net +5547 bytes over the previous file (815,984 bytes, Phase 96 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 98: Next night locked

Daniel snake cycle, Dec 15, 2026. The activation brief said a purchase is not activation, held nights and next dates are the metric, next date before goodnight is the retention hinge, and the runner rotates or is re-confirmed. This phase builds that loop into Tonight, kind commitment throughout, no shame and no streak talk. After check-in, when the next night is today or later, a yellow card asks before goodnight: lock the next night? It names the date and film, or Mystery Movie Night generic when the next night is a hidden 13th, gives a runner rotation idea from local food-run history, states the food plan from the menu hero or the sealed menu, and carries the invitation draft in a fold with the exact text preview before Share or Copy once a runner is actually named; before that the fold says plainly that the draft waits, so it never names the wrong person while the card recommends someone else. Locking names the suggested runner, or keeps a runner already named in the checklist, sets the food plan, and refreshes the draft so it names that runner. Not tonight dismisses the prompt for that night with no hard feelings, and unlocking keeps every pick. The last night of the season gets a closing line instead of a prompt, because there is no next date to lock. On every Tonight view, a Host checklist fold counts handled pieces out of five: date locked, runner named, menu food plan picked, invitation draft ready once the runner is named, split draft ready. Past nights show the checklist read-only, no retroactive naming. Inside the fold the host can lock or unlock the night, name either player runner with the rotation counts shown plainly, and pick the food plan: menu hero, runner's call, or order in. The exact invitation and split previews stay in the food card above the fold, one preview each, no duplicates. Rotation counts only food runs that actually started, step one or more, on earlier nights in season order; split-only records and future assignments do not count as runs, ties prefer whoever did not run last, and re-confirming the same runner is named as fine in the copy. A run that already started keeps its runner; naming buttons step aside and the checklist says the runner stands. Storage is local and additive only: one new key, cd_activation, holding locked, dismissed, and food plan per night, plus the runner name written into the existing cd_food_run record so the invitation, split draft, trophy, and food card all name the same person, with every existing field in that record preserved. Nothing syncs, nothing is sent, no address enters any draft, and Share or Copy still only hand the exact previewed text to the person tapping. Hidden 13ths stay generic everywhere in the new surfaces: no title, no menu hero, no recipe host, sealed lines only, and the invitation draft for a hidden next night is the existing sealed invitation. Surfaces stay small: one fold on Tonight, one card only after check-in, loud yellow card and white folds in the existing Memphis language. The build stamp rolls to Phase 98 built Dec 15; last verified and bug link dates already read Dec 15, and the fallback tonight.html is rebuilt for Dec 15 naming tonight film and stream line. Now Playing shows no drift: parts/data.js and the Phase 97 file both carry NOW_PLAYING_CHECKED Dec 14, and assembling changes no Now Playing line. No Firebase data, config, rules, existing storage formats, film data, streaming claims, hosts, or login surface were touched. The service-worker cache stamp rolls to p98; push wiring untouched, sender still not deployed. This file is 836,180 raw bytes and 221,695 gzip bytes: wire about 591 ms, parse allowance about 125 ms, combined before render about 717 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 16,980 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. One harness regression pin moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 821,531 bytes to at most 836,180, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 115, gate in section 43.

Size by section: head 133,670, data 99,664, middle 1, app 602,794, tail 17, script tags 34 bytes. Total 836,180 bytes raw, 221,695 bytes gzip. Phase 98 net +14649 bytes over the previous file (821,531 bytes, Phase 97 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 99: Proof tally

Daniel snake cycle, Dec 15, 2026. The activation brief measurement section said counts with denominators, never naked percentages, privacy-preserving host tally, never per-guest tracking, and round 5 item 64 asked for a local usage tally so later cuts run on counts, not vibes. This phase puts a Proof tally fold on Tonight, under the host checklist, loud cyan with a pink shadow in the existing Memphis language. It shows plain counts only: nights checked in, a night counted once whoever checked in; nights locked ahead, today or later; runner counts by name, the same runner counts the checklist already showed; food runs started and home; invitation shares and copies; split shares and copies; menu recipe taps. Checked-in, locked, runner, and food-run counts read the local records already on the device, diary, cd_activation, and cd_food_run, so history counts from the start and nothing is double counted. Share, copy, and recipe taps were never recorded before, so they count from Phase 99 forward in one new additive local key, cd_proof_tally, counts only, and the fold says so plainly instead of pretending the couch always counted. Invitation taps count when Share or Copy is tapped, split taps count only after the draft passes its total and headcount checks, and a recipe tap counts when the recipe link is tapped, with the link still opening in its new tab exactly as before. The copy is plain and honest: these counts live on this device only, nothing here syncs, nothing is exported, the app sends nothing, no per-guest tracking, no names beyond the existing runner counts. A hidden 13th counts like any other night in the tally, with no title, menu hero, or recipe host named, on screen or to a screen reader. The tally fold stays open across activation rerenders, same as the other Tonight folds. The build stamp rolls to Phase 99 built Dec 15; last verified and bug link dates already read Dec 15, and the fallback tonight.html is rebuilt for Dec 15 naming tonight film and stream line. Now Playing drift carried honestly: parts/data.js already held the Dec 15 checker refresh, checked 2026-12-15, while the Phase 98 file still showed Dec 14; assembling carries the Dec 15 lines in, -517 bytes against the Phase 98 data slice, and nothing else in data.js moved. No Firebase data, config, rules, existing storage formats, film data, streaming claims, hosts, or login surface were touched. The service-worker cache stamp rolls to p99; push wiring untouched, sender still not deployed. This file is 839,462 raw bytes and 222,615 gzip bytes: wire about 594 ms, parse allowance about 126 ms, combined before render about 720 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 20,262 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. One harness regression pin moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 836,180 bytes to at most 839,462, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 116, gate in section 43.

Size by section: head 133,745, data 99,147, middle 1, app 606,518, tail 17, script tags 34 bytes. Total 839,462 bytes raw, 222,615 bytes gzip. Phase 99 net +3282 bytes over the previous file (836,180 bytes, Phase 98 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 100: Hundred

Daniel snake cycle, Dec 15, 2026. One hundred phases in, this phase reviewed the whole couch first and fixed only what the evidence supported, then celebrated small and loud. The Playhouse gains a Phase 100: Hundred fold above Today's game, yellow with a pink shadow and a big pink 100 in the existing Memphis language, no new tab and no new room. Its copy is kind and plain, no shame and no scorekeeping, and it names no film at all: the 13th still keeps its secret and the envelope still gets the last word, on screen and to a screen reader, because the fold reads no film data before or after it renders. The Throw the confetti button fires the existing confetti, which already respects reduced motion, and one toast. Three substantiated fixes ride along. First, announcements queue politely: the toast was the polite live region, so every rapid toast interrupted the announcement before it and screen-reader announcements were lost, while the visual toast correctly answered the latest tap at once. Now the visual toast still answers the latest tap immediately, and a separate visually hidden announcer, reusing the existing sr helper class, speaks the same words first in, first out, consecutive duplicates in its queue collapse, and its queue caps at four so a burst cannot talk for a minute; the clear then set repeat behavior is unchanged in both places. Second, Ctrl or Command plus K opens the drawer and focuses film search, round 5 item 24, and the keyboard hint in the drawer says so; it stays out of the way while check-in or any overlay other than the drawer itself is open, even if the drawer is already open underneath that overlay, while drawer-only open may still refocus search, and search masking of hidden nights is inherited unchanged. Third, headings use text-wrap balance and paragraphs and list items use text-wrap pretty, round 5 item 81, a graceful one-line polish with no fallback cost. The build stamp rolls to Phase 100 built Dec 15; last verified and bug link dates already read Dec 15, and the fallback tonight.html is rebuilt for Dec 15 naming tonight film and stream line. Now Playing drift: none. parts/data.js and the Phase 99 file already agree line for line, checked Dec 15, so assembling carries the same lines in at +0 bytes and nothing in data.js moved. No Firebase data, config, rules, storage formats or keys, film data, streaming claims, hosts, or login surface were touched. The service-worker cache stamp rolls to p100; push wiring untouched, sender still not deployed. This file is 841,466 raw bytes and 223,185 gzip bytes: wire about 595 ms, parse allowance about 126 ms, combined before render about 721 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 22,266 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Three harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 839,462 bytes to at most 841,466, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose; the Phase 95 toast pin now pins the announcer queue line instead of the important-only line and the toast live-region pin now pins the announcer, same strength; and the keyboard hint pin now includes the Ctrl or Command plus K sentence, same strength. Verified by validate-v2.js section 117, gate in section 43.

Size by section: head 134,850, data 99,147, middle 1, app 607,417, tail 17, script tags 34 bytes. Total 841,466 bytes raw, 223,185 bytes gzip. Phase 100 net +2004 bytes over the previous file (839,462 bytes, Phase 99 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 101: Cleanup

Daniel snake cycle, Dec 15, 2026, late: cleanup deep layer, capped cycles, gates intact, built locally only. Phase 100 was not pushed, Daniel declined that push Dec 15, and this phase is not pushed either; the remote still carries Phase 99. Nothing here adds a room, a tab, a storage key, or a film claim. It removes what the evidence says is dead and fixes two small correctness edges. First, the dead toast queue: Phase 100 split the visual toast from the polite announcer, which left toastQueue, toastBusy, and the important parameter with no job. A grep of parts/app.js, parts/data.js, and parts/head.html found toastQueue and toastBusy only in their declaration and inside toastShow, and no toast caller anywhere passing a second argument, so the declaration, the wiring, and the parameter are gone; the visual toast still answers the latest tap at once and the announcer still speaks first in, first out at the same cadence. Second, swappedFor was defined twice with identical logic, once in parts/data.js and once in parts/app.js; the app.js copy is removed, the identical data.js definition stays, and every caller and the swapFor alias resolve to it. Its neighbours were checked and kept on evidence: setJanSwapped and setFebSwapped are called by setSwappedFor in parts/data.js, and screeningPausedNow is exercised by the harness, so neither was deleted on vibes. Third, profileLongestStreak compared noon timestamps for an exact 86,400,000 ms gap, which breaks across a daylight saving transition where noon to noon is 23 or 25 hours; it now converts each calendar date to a UTC day ordinal and counts a gap of exactly one day, so spring forward and fall back cannot break a streak, verified behaviorally in validate-v2 section 118 across both 2026 transitions; the same exact-millisecond pattern in the week badge streak in badgeEarnedEntry got the same calendar ordinal fix. Fourth, announcer overflow: the queue caps at four, and before this phase a fifth queued announcement was silently dropped, which meant the newest words, usually the ones answering the latest tap, were the ones lost. Now overflow drops the oldest queued line and always queues the newest; consecutive duplicates still collapse against the last queued line, the cap stays four, and the visual toast is unchanged. The build stamp rolls to Phase 101 built Dec 15; last verified and bug link dates already read Dec 15, and the fallback tonight.html is rebuilt for Dec 15 naming tonight film and stream line. Now Playing drift: none. parts/data.js and the Phase 100 file already agree line for line, checked Dec 15, so assembling carries the same lines in at +0 bytes and nothing in data.js moved. No Firebase data, config, rules, storage formats or keys, film data, streaming claims, hosts, or login surface were touched, and no hidden 13th title is named on any surface, announcer included, because no new copy reads film data. The service-worker cache stamp rolls to p101; push wiring untouched, sender still not deployed. This file is 841,275 raw bytes and 223,170 gzip bytes: wire about 595 ms, parse allowance about 126 ms, combined before render about 721 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 22,075 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 841,466 bytes to at most 841,275, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose; the Phase 95 toast pin now pins the announcer overflow line and the absence of the dead toast queue instead of the old queue lines, same strength; and the Phase 100 announcer behavior pin now expects the overflow rule above, queue holding the newest four, same strength. Verified by validate-v2.js section 118, gate in section 43.

Size by section: head 134,866, data 99,147, middle 1, app 607,210, tail 17, script tags 34 bytes. Total 841,275 bytes raw, 223,170 bytes gzip. Phase 101 net -191 bytes over the previous file (841,466 bytes, Phase 100 local, not pushed).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 102: Fresh date

Dec 16, 2026, America/Chicago: date refresh plus the next cleanup layer, built locally only, nothing pushed. Daniel approved pushing Phase 101 on Dec 16, but independent validate that day showed 7 fails, so this phase fixes them honestly and a later Daniel push tap ships Phases 100, 101, and 102 together; the remote still carries Phase 99, and Phases 100 and 101 remain local and not live. The 7 fails were all date and drift: the fallback tonight.html still named Tuesday, December 15 and that night's film, the About last verified line and the static bug link still named Dec 15, 2026, and the assembled file no longer matched the parts because the Now Playing checker had refreshed parts/data.js to Dec 16 after Phase 101 was built. Now Playing drift was carried in honestly: the Dec 16 checker lines in parts/data.js, checkedDate 2026-12-16 and NOW_PLAYING_CHECKED Dec 16, assemble in at +102 bytes over the Phase 101 lines, nothing in data.js was reverted or hand-edited here, and the rest of data.js is byte-identical to the Phase 101 backup apart from those two lines. The fallback tonight.html is rebuilt for Wednesday, December 16, 2026 naming tonight film and stream line, the last verified line and static bug link roll to Dec 16, 2026, and the build stamp rolls to Phase 102 built Dec 16. The one cleanup improvement is the east-of-UTC-plus-12 streak edge queued in the Phase 101 review: streakGap and streakIncludesRepair built a noon-local date and read it back through toISOString, which names the previous UTC day anywhere east of UTC plus 12, so the repair window opened a day too wide there and streakGap only landed on the right day by accident of its shifted walk; writing the pin surfaced the same pattern in the playerStats streak loop, where it undercounted a three-night streak as two east of the date line, and that sibling got the same fix in this phase rather than queueing a known bug. All three now count calendar days by UTC ordinal through two small helpers, dayOrdinal and isoFromOrdinal, the same calendar math Phase 101 gave the longest-streak helpers, verified behaviorally in validate-v2 section 119 with ordinal round trips across month and year boundaries, a seeded gap and repair window, and a pin that the noon-local toISOString pattern is gone from all three sites. No Firebase data, config, rules, storage formats or keys, film data, streaming claims, hosts, or login surface were touched, and no hidden 13th title is named on any surface, whatsNew and fallback included, because no new copy reads film data. The service-worker cache stamp rolls to p102; push wiring untouched, sender still not deployed. This file is 841,358 raw bytes and 223,204 gzip bytes: wire about 595 ms, parse allowance about 126 ms, combined before render about 721 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 22,158 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 841,275 bytes to at most 841,358, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose; and the Now Playing pins that named the Dec 15 checker data rolled to the Dec 16 data at the same strength, Elf at Lakeline from 6 showtimes to 4, the Mueller house pick from Dec 15, 7:00 PM to Dec 22, 4:30 PM, the no-South-Lamar fallback from Dec 15, 10:45 PM at Lakeline to Dec 16, 7:45 PM at Slaughter Lane, and the checked label from Dec 15 to Dec 16 wherever a pin named it. Verified by validate-v2.js section 119, gate in section 43.

Size by section: head 134,883, data 99,249, middle 1, app 607,174, tail 17, script tags 34 bytes. Total 841,358 bytes raw, 223,204 bytes gzip. Phase 102 net +83 bytes over the previous file (841,275 bytes, Phase 101 local, not pushed).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 103: Safe links, safe backup

Dec 16, 2026, America/Chicago: next snake layer, built locally only, nothing pushed. Phase 102 is live at commit 620ba120. Round 5 item 29, deep-link audit, found a real boot-order bug: a film deep link opened the film room, then the unconditional final showScr tonight overwrote it, so the shared link landed on Tonight instead of the film. A diary entry link changed after boot also highlighted without setting the diary viewer, so the other player's entry could miss. Now openFilm reports whether it opened, a still-hidden film still routes to Tonight for the reveal, the final boot screen respects a routed film, game and about links still land in The Game, entry links set the viewer on boot and on hashchange, and film hash changes use the same openFilm path as a tap without duplicating history or losing the film back target, and entry links resolve imported ids with underscores. Round 5 item 51, local backup and restore, had an export and import already, but the export copied diary entries verbatim, so a synced check-in for a still-hidden 13th exported its film title and media links to a file even while this device had not revealed it. Exports now rebuild every entry from a known-field whitelist and, only while that 13th is hidden on this device, name it Mystery Movie Night, mask the second-showing title the same way, and omit photo and video links, so no stray field can carry the secret out; the diary itself now masks the second-showing title and media slots the same way while hidden; notes are the player's own words and stay, and the stored diary is never mutated by exporting. Imports used to merge player by player with no confirmation and almost no validation, so a malformed later player could leave an earlier merge already written. The whole file is now validated before anything merges: player ids are safe and unique, diaries are objects, every night key is an in-range integer matching its entry day, and every entry is normalized to known fields with strict types: stars are numbers 0 to 5, notes are bounded text, dates parse and are not from the future, media links are https only, reactions use the four known keys, and unknown fields are dropped. Player count and file size are capped. Then one confirmation names the night count and players, warns when an imported id already lives on this couch and how many nights would update, and says nothing is deleted and a newer check-in wins; cancelling, or having no confirmation available, changes nothing. Install prompt settlement is hardened too: prompt and userChoice rejections are caught, and appinstalled hides the install button and note. Now Playing drift: none, parts/data.js and the Phase 102 file agree line for line on both Now Playing lines, checked Dec 16, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Wednesday, December 16, 2026, and the last verified and bug link dates already read Dec 16. No Firebase data, config, rules, storage formats or keys, film data, streaming claims, hosts, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew, export, import confirmation, and fallback included. The service-worker cache stamp rolls to p103; push wiring untouched, sender still not deployed. This file is 849,179 raw bytes and 225,262 gzip bytes: wire about 601 ms, parse allowance about 127 ms, combined before render about 728 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 29,979 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 841,358 bytes to at most 849,179, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 120, gate in section 43.

Size by section: head 134,919, data 99,249, middle 1, app 614,959, tail 17, script tags 34 bytes. Total 849,179 bytes raw, 225,262 bytes gzip. Phase 103 net +7821 bytes over the previous file (841,358 bytes, Phase 102 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 104: Steady screen

Dec 16, 2026, America/Chicago: next snake layer, built locally only, nothing pushed. Phase 103 is live at commit d2a6afea. Round 5 item 36, focus landing after screen switches, was only half done: tab taps and number keys passed focusIt, but the other screen switches left keyboard and screen-reader focus sitting on a control inside the room that just hid, or inside the drawer that just closed, so the next Tab started from nowhere. A screen switch now captures where focus actually is before any room hides and before the drawer closes and refocuses the burger, and, only when that captured focus is stranded in a hidden room or the closed drawer, lands it on the new room region, which already carries a label and tabindex. Capturing first matters: hiding the old room can blur its control to the body and closing the drawer moves focus to the burger, so reading focus after either step would miss the stranded control it meant to rescue. Focus already inside the target room, on the tab bar, or nowhere is left exactly where it is, so pointer taps and programmatic renders steal nothing. The tab title now names the room too, Tonight, Diary, Film page, and friends, from the same display-name map the regions use; that map is a whitelist and any unknown name falls back to Tonight instead of echoing its input, so it never names a film, hidden or revealed, and a shared tab strip or history list carries no secret. Round 5 item 82, movie mode wake lock, rides the existing Lights down button instead of adding a control: lights down requests a screen wake lock so the phone stays awake for the film, lights up releases it, and a pending flag plus a generation token guard the request itself: no second request starts while one is still pending, toggling lights up invalidates the pending generation, a stale request that resolves after lights up, or after a down-up-down toggle, releases its own sentinel instead of orphaning it and then re-syncs so exactly one current lock is held while lights are down and none while they are up, rejections clear the pending flag and are caught, and returning to the tab re-acquires it while lights are still down, without duplicating a pending request, because browsers drop the lock when the tab hides. Browsers without the Wake Lock API keep the old behavior exactly. The button also reports aria-pressed now, so its state is not carried by label text alone. Round 5 item 58, error surfaces, found the bonus-watch search parsing any HTTP response body as JSON without checking the status: a Wikidata 500 with a JSON error body parsed to zero candidates and told the player no films were found, even with looser spellings tried, which is the wrong story and sends them retyping a good title. All three bonus fetches now check the status first; a failed search or entity lookup lands in the existing error state with its Try again button, and a failed genre-label lookup still degrades quietly to unlabeled genres, as before. Now Playing drift: none, parts/data.js and the Phase 103 file agree line for line on both Now Playing lines, checked Dec 16, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Wednesday, December 16, 2026, and the last verified and bug link dates already read Dec 16. No Firebase data, config, rules, storage formats or keys, film data, streaming claims, hosts, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew, tab title, toast, and fallback included. The service-worker cache stamp rolls to p104; push wiring untouched, sender still not deployed. This file is 851,251 raw bytes and 225,772 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 602 ms, parse allowance about 128 ms, combined before render about 730 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 32,051 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 849,179 bytes to at most 851,251, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. One further harness pin moved for a stated reason: the rollover visibilitychange pin now includes the wakeLockSync() call the handler gained, same strength, nothing dropped. Verified by validate-v2.js section 121, gate in section 43.

Size by section: head 134,947, data 99,249, middle 1, app 617,003, tail 17, script tags 34 bytes. Total 851,251 bytes raw, 225,772 bytes gzip. Phase 104 net +2072 bytes over the previous file (849,179 bytes, Phase 103 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 105: Honest couch

Dec 16, 2026, America/Chicago: next snake layer, built locally only, nothing pushed. Phase 104 is live at commit 5987b100. Round 5 item 58, error surfaces, went one layer deeper and found the quietest failure on the couch: lsSet caught every localStorage write failure, quota, private browsing, or a value that would not stringify, kept the value in memory for the visit, and said nothing, so a check-in could toast success and vanish on reload; worse, that memory copy was only read back when reading also threw, so a quota failure with a working read hid the newest value behind the old stored one for the rest of the visit. A failed save now warns once per visit, deferred a tick so the warning lands after any synchronous success toast instead of under it, and points at the Diary export that Phase 103 hardened; the in-memory copy now reads back first while it holds the newest value and a later successful save clears it, later failures in the same visit do not nag, and lsSet now reports true or false for any future caller that wants it, though no caller changes behavior on it yet. Round 5 items 52 and 55, back-forward cache restore and offline honesty: a persisted pageshow re-ran the rollover check and renderAll, but the offline banner, the pending-sync line, and the Phase 104 wake lock were left as they were when the page froze, so coming back could show a stale offline state, a stale queued count, or lights still down with no lock held. A persisted restore now refreshes all three before rendering; a normal first load is untouched, because the handler still only runs when e.persisted is true. Round 5 items 58 and 84, share honesty: shareMedia fetched the reaction file and shared whatever blob came back without checking the status, so a 404 or 500 error page could be shared as a file named like the photo. The fetch now checks the status first, an HTTP error falls back to sharing the link exactly as a network failure already did, and a response with no ok field still shares, as the harness stub shape does. Now Playing drift: none, parts/data.js and the Phase 104 file agree line for line on both Now Playing lines, checked Dec 16, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Wednesday, December 16, 2026, and the last verified and bug link dates already read Dec 16. No Firebase data, config, rules, storage formats or keys, film data, streaming claims, hosts, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew, toast, and fallback included, because no new copy reads film data. The service-worker cache stamp rolls to p105; push wiring untouched, sender still not deployed. This file is 851,751 raw bytes and 225,956 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 603 ms, parse allowance about 128 ms, combined before render about 730 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 32,551 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 851,251 bytes to at most 851,751, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 122, gate in section 43.

Size by section: head 134,969, data 99,249, middle 1, app 617,481, tail 17, script tags 34 bytes. Total 851,751 bytes raw, 225,956 bytes gzip. Phase 105 net +500 bytes over the previous file (851,251 bytes, Phase 104 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 106: Careful couch

Dec 17, 2026, America/Chicago: date refresh plus next snake layer, built locally only, nothing pushed. Phase 105 is local and not live, Phase 104 is live at commit 5987b100, so a later Daniel push tap ships Phases 105 and 106 together. Daniel approved pushing Phase 105 on Dec 17, and independent validate that day showed exactly 7 fails, all date roll and Now Playing drift: assembled parts match, fallback date, fallback built today, fallback film and year, fallback stream line, About last verified, and the static bug link date. This phase fixes them honestly and weakens no check: the Dec 17 checker lines in parts/data.js are carried in honestly, checked Dec 17, drift -201 bytes, totalMatches 11, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Thursday, December 17, 2026, and the last verified and bug link dates roll to Dec 17. Two queued items from the Phase 105 review land with it. Corrupt stored JSON: lsGet treated an unparseable stored value as empty and the next save would overwrite it silently. A corrupt value now warns once per visit, deferred a tick like the Phase 105 save warning, returns the same fallback as before so no caller changes behavior, and the unreadable raw text is kept aside in memory; the first later save to that key first writes the raw text to an additive backup key, the same key plus a _corrupt_backup suffix, before overwriting, and if that backup write itself fails but the save succeeds the save still proceeds because the warning already told the truth, while a save that itself fails keeps the raw text aside so a retry tries the backup again instead of silently overwriting it. No existing storage key, format, or value changes. Diary photo loading: the photo wall diary and bonus images and the diary reaction image loaded eagerly with no lazy or async decoding, unlike posters and stills; all three now carry loading lazy and decoding async, while just-picked photo previews stay eager because the person is looking at them. No Firebase data, config, rules, film data, streaming claims, hosts, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew, toast, and fallback included, because no new copy reads film data and the photo wall caption masking is unchanged. The service-worker cache stamp rolls to p106; push wiring untouched, sender still not deployed. This file is 852,118 raw bytes and 226,106 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 603 ms, parse allowance about 128 ms, combined before render about 731 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 32,918 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 851,751 bytes to at most 852,118, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose; the Dec 16 Now Playing, last verified, and bug link pins rolled to their Dec 17 values at the same strength, and four Now Playing showtime pins rolled to the Dec 17 checker data at the same strength: Elf now matches at 4 Alamos with no South Lamar screening, so the default card falls back to its Dec 19 Lakeline showtime, and the Christmas Vacation fallback is its Dec 21 Mueller showtime. Verified by validate-v2.js section 123, gate in section 43.

Size by section: head 134,986, data 99,048, middle 1, app 618,032, tail 17, script tags 34 bytes. Total 852,118 bytes raw, 226,106 bytes gzip. Phase 106 net +367 bytes over the previous file (851,751 bytes, Phase 105 local).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 107: Light couch

Dec 17, 2026, America/Chicago, evening: next snake layer, built locally only, nothing pushed. Phase 106 is live at commit 12089822, and the baseline suite on that file the same evening was clean with 0 FAIL, so no date roll was owed: the Dec 17 checker lines in parts/data.js match the live Phase 106 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Thursday, December 17, 2026, unchanged in date. Three queued clean items land. Poster right-sizing, round 5 item 49, queued since Phase 104 behind a dimension audit because a guessed smaller thumb can fail for a small original: every poster is Wikimedia, so posterHtml now offers 250w and 500w thumbs through srcset with a 400px sizes ceiling, and the one-time error retry loads the full poster before the fallback tile can appear, which is what makes the guess safe without recorded dimensions. The Sunday sneak-preview tiles, 72px wide, were loading the full poster each; they now load a 160px thumb with the same one-time full-poster retry, and a still-hidden night renders no image at all, exactly as before. Share manners, round 5 items 58 and 84: cancelling a reaction file share used to open a second share sheet for the link, and cancelling or failing the invitation, wrap-up, and card shares landed in silence with no fallback. A cancel now stays cancelled everywhere, and a real share failure falls back to the copy, download, or link path that a missing share sheet already took. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew and fallback included, because no new copy reads film data and the poster and sneak markup only ever renders for a film the caller already chose to show. The service-worker cache stamp rolls to p107; push wiring untouched, sender still not deployed. This file is 853,169 raw bytes and 226,537 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 604 ms, parse allowance about 128 ms, combined before render about 732 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 33,969 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 852,118 bytes to at most 853,169, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 124, gate in section 43.

Size by section: head 134,986, data 99,048, middle 1, app 619,083, tail 17, script tags 34 bytes. Total 853,169 bytes raw, 226,537 bytes gzip. Phase 107 net +1051 bytes over the previous file (852,118 bytes, Phase 106 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 108: Snug couch

Dec 17, 2026, America/Chicago, evening: next snake layer, built locally only, nothing pushed. Phase 107 is live at commit c31efa87, and the baseline suite on that file the same evening was clean with 0 FAIL, so no date roll was owed: the Dec 17 checker lines in parts/data.js match the live Phase 107 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Thursday, December 17, 2026, unchanged in date. Three queued clean items land, all from the Phase 107 review queue. Per-slot poster sizes: Phase 107 gave every poster a 250w and 500w srcset under a 400px sizes ceiling, which is right for the hero and wasteful for the small slots, so posterHtml now takes a slot size and the diary and rewind 64px thumbs, the calendar cells, the 180px landing anchor, the hub anchors, and the 140px alternate and swap preview posters offer 160w and 250w candidates under their own sizes, with the same one-time full-poster retry before the fallback tile and the hero ceiling untouched for every slot that does not name one. Bonus poster sizing: bonus posters are stored as a 300px Wikimedia thumb and shown at 96px on the shelf, so they now load a 192px thumb, double density for the shelf, and retry the stored poster once if that thumb cannot be served; a stored poster that is not a Wikimedia URL loads exactly as before. Still sizing: TMDB stills were served at w1280 to every frame, film page, guess game, and the 240px Couchie dream alike, so stills now offer w780 beside w1280 through srcset under a 560px sizes ceiling, 240px for the dream frame, and the error handler retries the w1280 still once before the figure is removed, which is what makes the smaller candidate safe without a live size audit. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew and fallback included, because no new copy reads film data and the poster, bonus, and still markup only ever renders for a film the caller already chose to show, with the calendar and diary hidden-night branches untouched. The service-worker cache stamp rolls to p108; push wiring untouched, sender still not deployed. This file is 853,986 raw bytes and 226,916 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 605 ms, parse allowance about 128 ms, combined before render about 733 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 34,786 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 853,169 bytes to at most 853,986, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 125, gate in section 43.

Size by section: head 134,985, data 99,048, middle 1, app 619,901, tail 17, script tags 34 bytes. Total 853,986 bytes raw, 226,916 bytes gzip. Phase 108 net +817 bytes over the previous file (853,169 bytes, Phase 107 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 109: Fresh couch

Dec 18, 2026, America/Chicago: date refresh layer, built locally only, nothing pushed. Phase 107 is live at commit c31efa87 and Phase 108 is built locally and not pushed, so a later Daniel push tap ships Phase 108 plus Phase 109 together. The baseline suite on the Phase 108 file on Dec 18 showed exactly 6 date fails in validate-v2, the fallback date, built today, tonight film, stream line, last verified line, and static bug link checks, with all seven sibling harnesses passing, so this phase rolls those dates honestly: the Dec 17 checker lines in parts/data.js match the Phase 108 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and the static bug link name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. One small hardening lands with it. Phase 108 gave posterHtml and stillImgAttrs a slot size and interpolated that slot into the sizes attribute raw; every call site passes an internal literal today, so nothing was exploitable, but both slots now pass through esc() like every other attribute value in the file, and every legitimate sizes value renders byte for byte as before because none of them contains a character esc() changes. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, or login surface were touched, and no hidden 13th title is named on any new surface, whatsNew and fallback included, because no new copy reads film data and the fallback builder keeps its mystery branch. The service-worker cache stamp rolls to p109; push wiring untouched, sender still not deployed. This file is 853,969 raw bytes and 226,884 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 605 ms, parse allowance about 128 ms, combined before render about 733 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 34,769 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 853,986 bytes to at most 853,969, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 126, gate in section 43.

Size by section: head 134,960, data 99,048, middle 1, app 619,909, tail 17, script tags 34 bytes. Total 853,969 bytes raw, 226,884 bytes gzip. Phase 109 net -17 bytes over the previous file (853,986 bytes, Phase 108 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 110: Sealed couch

Dec 18, 2026, America/Chicago: secrecy scrub layer, built locally only, nothing pushed. Phase 107 is live at commit c31efa87 and Phases 108 and 109 are built locally and not pushed, so a later Daniel push tap ships Phase 108 plus Phase 109 plus Phase 110 together. The Phase 109 reviewer found a pre-existing explicit naming of a future hidden 13th title in this pushed README, in an old Version 2 section written before the secrecy sweeps, and the audit for this phase found exactly two spots to scrub in the whole pushed set: that explicit future naming, now generic Mystery Movie Night wording, and one substring oracle where a different film title named in an old leaving-soon note contains a hidden title inside it, now named by its night and alternate slot instead of by title. The secret strings were derived from the film data at build time, never written into the build script, the harness, or this record. The boundary, stated plainly: the app data inside index.html necessarily carries the film list, because the couch has to know what to reveal, and every app surface masks a still-hidden night; that is the existing secrecy model and this phase does not break the data. What this phase closes is explicit naming in pushed paperwork beyond the app data, and validate-v2 section 127 now pins the whole README, tonight.html, the service worker, the manifest, and both icons free of every hidden 13th title and every day-13 alternate title, so the paperwork cannot quietly regrow a spoiler. the Dec 17 checker lines in parts/data.js match the Phase 109 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, or login surface were touched. The service-worker cache stamp rolls to p110; push wiring untouched, sender still not deployed. This file is 853,966 raw bytes and 226,881 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 605 ms, parse allowance about 128 ms, combined before render about 733 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 34,766 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 853,969 bytes to at most 853,966, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 127, gate in section 43.

Size by section: head 134,957, data 99,048, middle 1, app 619,909, tail 17, script tags 34 bytes. Total 853,966 bytes raw, 226,881 bytes gzip. Phase 110 net -3 bytes over the previous file (853,969 bytes, Phase 109 built locally).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 111: Patient couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 110 is live at commit 9bc46073. The Phase 110 queue is Daniel console taps, proof nights, and named architecture decisions, so this phase is a fresh review pass over the app code, and it found three substantiated hang and race spots in the handled-night paths. First, the reaction share fetch had no timeout: a hung request for the photo or video file left the Share tap dead, with the existing link fallback unreachable because the promise never settled. The fetch now aborts on a timeout and falls into that same link fallback, and a fast fetch clears its timer so nothing fires late. Second, the bonus search could abort a superseded search but had no timeout of its own: a hung Wikidata request left Searching on screen forever with no error surface. It now aborts on a timeout and lands on the existing search error line with its Try again button, while a superseded or closed search still stays quiet, because the timeout abort is told apart from the stale abort. Third, closing or reopening the bonus panel did not abort or invalidate an in-flight search, so a late answer could write results onto a closed or freshly opened panel. Open and close now invalidate the stale search the same way a newer search does. the Dec 17 checker lines in parts/data.js match the Phase 110 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p111; push wiring untouched, sender still not deployed. This file is 854,655 raw bytes and 227,048 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 605 ms, parse allowance about 128 ms, combined before render about 734 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 35,455 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolled from at most 853,966 bytes to at most 854,655, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 128, gate in section 43.

Size by section: head 134,951, data 99,048, middle 1, app 620,604, tail 17, script tags 34 bytes. Total 854,655 bytes raw, 227,048 bytes gzip. Phase 111 net +689 bytes over the previous file (853,966 bytes, Phase 110 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 112: Trusty couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 111 is live at commit 52ecf992. This phase takes the one clean queued item from the Phase 111 review, because the rest of that queue is Daniel console taps, proof nights, and named architecture decisions. Both halves live in the service worker. First, the notification click target came from the push payload unchecked, so a payload naming some other address would have opened that address when the notification was tapped. The sender is still not deployed, so nothing could fire today, but the tap now parses the target and only opens it when the normalized URL stays inside the worker scope, so dot-segment, encoded, and backslash traversals that resolve outside the scope fall back to the scope itself, as does anything unparseable, not a string, or carrying whitespace or control characters, while a legitimate in-scope target with an uppercase scheme or host opens in its normalized form. Second, the bonus search, poster, and tonight cache writes were fired and forgotten: the response went back to the page while the write was still in flight, so the worker could be put to sleep before the write landed, a rejected write surfaced as an unhandled rejection, and on the tonight path a write that threw would have broken the very image being served. Every cache write now goes through one helper that hands the write to event.waitUntil so the worker stays awake until it lands, swallows its failure, and never delays or breaks the response. the Dec 17 checker lines in parts/data.js match the Phase 111 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p112; push sender still not deployed. This file is 854,655 raw bytes and 227,046 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 605 ms, parse allowance about 128 ms, combined before render about 734 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 35,455 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: none for size, because the whatsNew rotation is byte-neutral and the file is still exactly 854,655 bytes, so the Phase 95 byte-diet size pin stays at at most 854,655, the exact current size, and silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 129, gate in section 43.

Size by section: head 134,951, data 99,048, middle 1, app 620,604, tail 17, script tags 34 bytes. Total 854,655 bytes raw, 227,046 bytes gzip. Phase 112 net +0 bytes over the previous file (854,655 bytes, Phase 111 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 113: Unstuck couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 112 is live at commit a8dbc4f7. This phase takes queue item 5 from the Phase 112 review, the IndexedDB hang spots in the photo paths, proven behaviorally with a stubbed IndexedDB before any fix: a blocked open never settled, a rejected open stayed cached so every later call failed the same way without even retrying, and put, delete, and get transactions that aborted without an error event left their promises pending forever. That last one mattered most on the check-in path, where the photo and video saves feed one Promise.all, so a hung save meant the check-in itself never saved and never said why. The fix keeps every existing fallback and adds no new surface: a blocked open now rejects into those same fallbacks, and if the blocked connection ever lands late it is closed on arrival instead of holding the database; a rejected open clears the cached promise so the next photo action retries from scratch, and an unexpected database close clears the cache the same way; and each media transaction now settles on abort with exactly the behavior it already had on error, put and get rejecting into their callers and delete resolving quietly as it always did. One honest nuance: many real aborts also fire an error event first and would have settled before this phase, so the hang was the abort-only path, not every abort. the Dec 17 checker lines in parts/data.js match the Phase 112 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p113; push sender still not deployed. This file is 855,196 raw bytes and 227,160 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 606 ms, parse allowance about 128 ms, combined before render about 734 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 35,996 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 854,655 to at most 855,196, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 130, gate in section 43.

Size by section: head 134,951, data 99,048, middle 1, app 621,145, tail 17, script tags 34 bytes. Total 855,196 bytes raw, 227,160 bytes gzip. Phase 113 net +541 bytes over the previous file (854,655 bytes, Phase 112 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 114: Thorough couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 113 is live at commit 1a9dd286. This phase takes queue items 5 and 6 from the Phase 113 review, the two remaining IndexedDB hygiene spots, both proven behaviorally with a stubbed IndexedDB before any fix. First, removing a player could silently leave their local photos behind: the cleanup key scan had no error handler, so a failed scan, an aborted scan transaction, a missing getAllKeys, or one transient open failure each skipped every delete with no retry and no sign. The cleanup now retries exactly once on any of those failures, walks a cursor when getAllKeys is missing, and gives up quietly only after the second failure, still fire-and-forget with no new surface, because a removed player photos lingering on the device is a privacy wart, not a reason to block the removal itself. A duplicate error plus abort pair for one failure still retries only once, guarded per attempt. Second, the cached database connection had no onversionchange handler, so this tab would hold the database open against a future version bump or a delete from another tab, and that other tab would block and fall back. The connection now closes and clears its cache on versionchange, the other tab proceeds, and the next photo action here reopens cleanly; no database version changed in this phase. the Dec 17 checker lines in parts/data.js match the Phase 113 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p114; push sender still not deployed. This file is 856,031 raw bytes and 227,392 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 606 ms, parse allowance about 128 ms, combined before render about 735 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 36,831 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 855,196 to at most 856,031, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 131, gate in section 43.

Size by section: head 134,966, data 99,048, middle 1, app 621,965, tail 17, script tags 34 bytes. Total 856,031 bytes raw, 227,392 bytes gzip. Phase 114 net +835 bytes over the previous file (855,196 bytes, Phase 113 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

## Phase 115: Precise couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 114 is live at commit 62e976ce. A fresh audit of the Phase 111 to 114 reviewer notes found three substantiated leftovers, each proven against the pre-fix code before any edit. First, a bonus search whose genre-label fetch aborted, including the Phase 111 search timeout landing during that fetch, was swallowed by the label degrade catch, so the search returned results with no genres at all and a theme-fitting bonus could read as logs only instead of counts. Genre-label aborts now propagate to the existing timeout error surface, while ordinary label failures still degrade to label-less results exactly as before. Second, the 350 ms bonus typing debounce timer was not cleared when the panel opened, closed, or a manual search ran, so stale typing could fire a search into a reopened panel for a different night or duplicate a manual search. The timer now retires on open, close, and manual search. Third, a synchronous delete throw or cursor continue throw inside the removed-player photo cleanup was swallowed, so cleanup could report complete while that player keys remained on the device. Those throws now take the existing bounded retry path from Phase 114, still fire-and-forget, still giving up quietly only after the second failure. the Dec 17 checker lines in parts/data.js match the Phase 114 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p115; push sender still not deployed. This file is 856,412 raw bytes and 227,467 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 607 ms, parse allowance about 128 ms, combined before render about 735 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 37,212 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 856,031 to at most 856,412, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 132, gate in section 43.

Size by section: head 135,009, data 99,048, middle 1, app 622,303, tail 17, script tags 34 bytes. Total 856,412 bytes raw, 227,467 bytes gzip. Phase 115 net +381 bytes over the previous file (856,031 bytes, Phase 114 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 116: Surefooted couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 115 is live at commit 54646f15. A fresh audit for substantiated bugs needing no Daniel tap, no real night, and no new surface found three, each proven against the pre-fix code by stub drive before any edit. First, a screening countdown whose card left the page, for example when the viewed night changed mid-count, stopped its timer but kept a positive count, so every later countdown start and remote Play refused as already running until reload, and the film-playing check stayed true with it. Stopping the countdown now resets its count to zero, so a fresh start works; a paused or hidden-tab countdown still holds its count exactly as before, because those steps return before the missing-card check. Second, a poster flip read the viewed night and current player 450 ms after the tap, when its animation timer fired, so stepping to another night or switching player inside that window swapped the wrong night for the wrong player. The flip now captures the night and player at tap time and lands there. Third, the number-key room shortcuts and the Tonight arrow-key night stepping still fired while an overlay such as the welcome, remove, or credits dialog was open, moving the screen and the night behind an inert modal. Those shortcuts now stand down while any overlay is open; Escape, Tab trapping, and the command-K drawer shortcut keep their existing behavior, and the shortcuts work again the moment the overlay closes. the Dec 17 checker lines in parts/data.js match the Phase 115 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p116; push sender still not deployed. This file is 856,482 raw bytes and 227,482 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 607 ms, parse allowance about 128 ms, combined before render about 735 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 37,282 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 856,412 to at most 856,482, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 133, gate in section 43.

Size by section: head 135,037, data 99,048, middle 1, app 622,345, tail 17, script tags 34 bytes. Total 856,482 bytes raw, 227,482 bytes gzip. Phase 116 net +70 bytes over the previous file (856,412 bytes, Phase 115 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 117: Guarded couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 116 is live at commit f1cdf84a. The Phase 116 queue is Daniel console taps, visual debt, proof nights, and named decisions, so a fresh audit of pending async work found three substantiated bugs needing no Daniel tap, no real night, and no new surface, each proven against the pre-fix code by stub drive before any edit. First, a recording start had no pending guard: the start button stayed live while camera permission was pending, so a double tap asked for the camera twice and the second stream overwrote the first, orphaning a live stream nothing would stop, and closing the check-in sheet while permission was pending still started recording after the sheet closed. A recording start is now guarded so only one camera request runs at a time, stopping or closing invalidates a pending start, and a stream that arrives late has its tracks stopped instead of recording into a closed sheet; a fresh start after that still works. Second, check-in and bonus photo encodes resolved into whatever sheet or bonus context was current when they finished, so picking a photo, closing, and opening another night before the encode landed attached the stale photo to the wrong night, and the same held for a bonus photo across bonus contexts and for a filter re-encode overtaken by a newer one. Photo encodes now carry a sequence guard and stand down when superseded, closed, or reopened, while a photo that finishes in the sheet it was picked in still lands exactly as before. Third, restarting charades while a guess clock was running, for example after the date rolled to a new night, left the old one-second timer running forever as a no-op interval. Starting charades now retires any old guess timer first, and the new game clock still runs and stops on a guess. the Dec 17 checker lines in parts/data.js match the Phase 116 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p117; push sender still not deployed. This file is 857,503 raw bytes and 227,737 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 607 ms, parse allowance about 129 ms, combined before render about 736 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 38,303 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 856,482 to at most 857,503, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 134, gate in section 43.

Size by section: head 135,052, data 99,048, middle 1, app 623,351, tail 17, script tags 34 bytes. Total 857,503 bytes raw, 227,737 bytes gzip. Phase 117 net +1021 bytes over the previous file (856,482 bytes, Phase 116 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 118: Untangled couch

Dec 18, 2026, America/Chicago: reliability layer, built locally only, nothing pushed. Phase 117 is live at commit f74e022c. The Phase 117 queue is mostly Daniel console taps, visual debt, proof nights, and named decisions, and its two clean polish items both turned out to be shared state tangles with clean fixes, joined by one sibling found in the same audit, each proven against the pre-fix code by stub drive before any edit. First, the photo booth cleared the shared frame overlay while a shot encoded and restored it after, so a second pick during the first encode captured the cleared value and the frame was lost for later shots, and closing the check-in sheet mid-encode lost it the same way; a booth shot encode now takes a blank overlay as an argument and never touches the shared frame, so the booth frame survives a second pick, a close, and a frame change made while a shot encodes, while an ordinary photo still bakes in the chosen frame exactly as before. Second, four effects share one effects box and each cleared the whole box on its own timer, so confetti landing before a snack rain wiped the rain bits when its shorter timer fired, and a second snack rain inside the first rain window was cleared early by the first timer; each effect now sweeps only its own bits when its timer fires, in either order, with every duration unchanged. Third, a photo booth strip that finished composing after the sheet closed and another night opened landed as the pending photo on the wrong night, because the strip path carried no sequence guard; the strip now carries the photo encode sequence and stands down when stale, while a strip that finishes in its own sheet still lands exactly as before. the Dec 17 checker lines in parts/data.js match the Phase 117 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p118; push sender still not deployed. This file is 857,849 raw bytes and 227,861 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 608 ms, parse allowance about 129 ms, combined before render about 736 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 38,649 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 857,503 to at most 857,849, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 135, gate in section 43.

Size by section: head 135,056, data 99,048, middle 1, app 623,693, tail 17, script tags 34 bytes. Total 857,849 bytes raw, 227,861 bytes gzip. Phase 118 net +346 bytes over the previous file (857,503 bytes, Phase 117 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 119: Encore couch

Dec 18, 2026, America/Chicago: polish layer, built locally only, nothing pushed. Phase 118 is live at commit 5833aeb3. This phase takes the one clean queued item from the Phase 118 review, one-shot class removals on retrigger, proven against the pre-fix code by stub drive before any edit: a second delight wiggle, concession shelf wiggle, jump scare, or diary flash inside the first animation added a class that was already present, so the CSS animation never restarted, and the first removal timer then took the class away early, cutting the second tap short; the player switch spin already restarted through a remove and reflow, but its first timer still cut a second spin short; and the media section flash in the check-in sheet carried the same add-and-timer pattern. One pulseClass helper now handles all of them: it removes the class, forces reflow, re-adds it so the animation restarts, and retires the prior removal timer for that element and class, so every retrigger gets its full animation at the same duration as before. The vacuum chase joins the same helper; its weekly gate makes a retrigger rare, possible at the week boundary, and it now restarts cleanly there too. The harness also pins three Phase 118 behaviors the reviewer found correct but not directly pinned: the normal snack rain and the emoji storm each sweep only their own bits when confetti lands first, and a booth strip whose shot images finish loading after the sheet closed and another night opened stands down at the compose stage, before any strip is drawn, revoking its object URLs. the Dec 17 checker lines in parts/data.js match the Phase 118 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p119; push sender still not deployed. This file is 857,764 raw bytes and 227,951 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 608 ms, parse allowance about 129 ms, combined before render about 737 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 38,564 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 857,849 to at most 857,764, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 136, gate in section 43.

Size by section: head 135,039, data 99,048, middle 1, app 623,625, tail 17, script tags 34 bytes. Total 857,764 bytes raw, 227,951 bytes gzip. Phase 119 net -85 bytes over the previous file (857,849 bytes, Phase 118 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 120: Uncrossed couch

Dec 18, 2026, America/Chicago: polish layer, built locally only, nothing pushed. Phase 119 is live at commit 59fab246. The Phase 119 queue is mostly gated items and behavior choices, so this phase audits pending timers and shared state fresh and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, the plain toast and the bonus watch undo toast shared one element with crossed timers: a plain toast shown just before logging a bonus watch hid the undo toast when its own 2.6 second timer fired, and a plain toast shown after the undo wiped the Undo button while the undo bid stayed live, so the stale 10 second undo timer could hide a later plain toast early; showing the undo with no toast element also left a dangling bid with no timer. A plain toast now retires any live bonus undo before it shows, showing the undo retires the plain toast timer, and the undo bid is set only when the toast element exists, with both durations unchanged. Second, a manual Back or Next tap on the diary rewind slideshow left the 3.5 second auto interval running from the previous slide, so the next slide could advance almost at once; every rewind step now restarts the slide interval when one is running, and reduced motion still runs no interval. Third, bonus photo preview object URLs were dropped without revoking when the bonus form closed, reopened, picked another film, backed out of the form, or logged the watch, so each abandoned preview held its blob until the page went away; one bonusRevokePreview helper now revokes the preview at every reset or clear site, while picking a replacement photo already revoked the previous preview and still does. the Dec 17 checker lines in parts/data.js match the Phase 119 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p120; push sender still not deployed. This file is 858,390 raw bytes and 228,054 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 608 ms, parse allowance about 129 ms, combined before render about 737 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 39,190 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 857,764 to at most 858,390, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 137, gate in section 43.

Size by section: head 135,088, data 99,048, middle 1, app 624,202, tail 17, script tags 34 bytes. Total 858,390 bytes raw, 228,054 bytes gzip. Phase 120 net +626 bytes over the previous file (857,764 bytes, Phase 119 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 121: Neat couch

Dec 18, 2026, America/Chicago: polish layer, built locally only, nothing pushed. Phase 120 is live at commit c20f4845. The Phase 120 queue is mostly gated items and behavior choices, so this phase audits shared state fresh and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, the screen reader announcer queue could strand messages out of order: if the announcer element vanished while a message was showing, the queued messages stayed queued with the busy flag cleared, so the next announcement jumped ahead of them and the stranded ones never spoke. A missing announcer now drops its queue honestly, so announcements stay in order or not at all. Second, the season summary download created an object URL and never revoked it, unlike every sibling download, so each download held its text blob until the page went away; it now revokes five seconds after the click, the same pattern as the diary export. Third, photo wall slots and media slots hydrated twice when hydration ran twice before the stored blob arrived, appending duplicate photos and action rows and minting duplicate object URLs; one WeakSet now guards each slot while its read is pending, and an empty or failed read releases the guard so a later call can retry. the Dec 17 checker lines in parts/data.js match the Phase 120 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p121; push sender still not deployed. This file is 859,087 raw bytes and 228,187 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 608 ms, parse allowance about 129 ms, combined before render about 737 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 39,887 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 858,390 to at most 859,087, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 138, gate in section 43.

Size by section: head 135,087, data 99,048, middle 1, app 624,900, tail 17, script tags 34 bytes. Total 859,087 bytes raw, 228,187 bytes gzip. Phase 121 net +697 bytes over the previous file (858,390 bytes, Phase 120 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 122: Settled couch

Dec 18, 2026, America/Chicago: polish layer, built locally only, nothing pushed. Phase 121 is live at commit dd6e89ec. The Phase 121 queue is mostly gated items and behavior choices, so this phase audits shared state, pending timers, and duplicate-call guards fresh and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, closing the coming attractions reel only hid its modal and left the trailer iframe inside it, so a playing trailer could keep its audio going behind the Tonight screen; the reel box now empties on close, which removes the iframe. Second, the New Year countdown ticker stops itself when its line leaves the page, which zooming into a month does, and zooming back out restored the line without restarting the ticker, so the countdown sat frozen; zooming back out now restarts the ticker while the year view is open. Third, the observer that pauses offscreen decorations watched every new set of decorations on each screen switch without letting go of the old ones, so detached elements from earlier renders stayed held for the whole session; it now disconnects before watching the current decorations. the Dec 17 checker lines in parts/data.js match the Phase 121 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p122; push sender still not deployed. This file is 859,292 raw bytes and 228,233 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 609 ms, parse allowance about 129 ms, combined before render about 738 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 40,092 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 859,087 to at most 859,292, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 139, gate in section 43.

Size by section: head 135,131, data 99,048, middle 1, app 625,061, tail 17, script tags 34 bytes. Total 859,292 bytes raw, 228,233 bytes gzip. Phase 122 net +205 bytes over the previous file (859,087 bytes, Phase 121 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 123: Hushed couch

Dec 18, 2026, America/Chicago: polish layer, built locally only, nothing pushed. Phase 122 is live at commit 1f478da6. The Phase 122 queue is mostly gated items and behavior choices, so this phase audits leaving-screen media fresh, in the same bounded area as the Phase 122 reel fix, and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, a playing Tonight trailer stayed in its iframe when the viewer switched screens, because switching only toggled which screen was active, so its audio could keep going behind another screen and the projector flicker stayed on; leaving Tonight now restores the trailer facade, which removes the iframe, and stops the flicker. Second, a playing film page trailer likewise survived leaving the film page, including opening a film while the Tonight trailer was still playing, so two trailers could run at once; leaving the film page now restores its trailer facade too. Third, playing reaction videos kept going after a screen switch, and a recorded check-in playback kept going after the sheet closed; a screen switch now pauses reaction videos on the screens left behind, and closing the sheet pauses its recorded playback, without touching any preview object URL. the Dec 17 checker lines in parts/data.js match the Phase 122 file exactly, drift +0 bytes, and nothing in data.js moved. The fallback tonight.html is rebuilt for Friday, December 18, 2026, the last verified line and static bug link still name Dec 18, 2026, and no Dec 18 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p123; push sender still not deployed. This file is 860,251 raw bytes and 228,482 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 609 ms, parse allowance about 129 ms, combined before render about 738 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 41,051 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 859,292 to at most 860,251, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 140, gate in section 43.

Size by section: head 135,141, data 99,048, middle 1, app 626,010, tail 17, script tags 34 bytes. Total 860,251 bytes raw, 228,482 bytes gzip. Phase 123 net +959 bytes over the previous file (859,292 bytes, Phase 122 live).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 124: New day couch

Dec 19, 2026, America/Chicago: date refresh layer, built locally only, nothing pushed. Phase 122 is live at commit 1f478da6 and Phase 123 is built locally and not pushed, so a later Daniel push tap ships Phase 123 plus Phase 124 together. Daniel tapped push on Phase 123 on Dec 19 and independent validate that day showed exactly 6 date fails, the fallback page date, built-today, film, and stream checks, the last verified line, and the static bug link, all still naming Dec 18, 2026; no check was weakened. The fallback tonight.html is rebuilt for Saturday, December 19, 2026 from the same film data, with recent nights rolled forward, and the last verified line and static bug link roll to Dec 19, 2026. The top clean item from the Phase 123 reviewer notes rides along, proven against the pre-fix code by stub drive before any edit: one reaction video whose pause throws aborted the leaving-screen pause loop inside its whole-function guard, so every later reaction video kept playing behind the new screen; each pause is now contained on its own, so a stubborn video cannot stop the others from pausing, and the destination screen video still stays unpaused. The harness also restores the exact total selector query count on a screen switch, the pin the Phase 123 reviewer flagged as reshaped, so an extra selector query per switch fails again instead of passing silently. the Dec 17 checker lines in parts/data.js match the Phase 123 file exactly, drift +0 bytes, and nothing in data.js moved. No Dec 19 Now Playing checker claim is invented, because the checker lines on file are still the Dec 17 lines. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p124; push sender still not deployed. This file is 860,260 raw bytes and 228,487 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 609 ms, parse allowance about 129 ms, combined before render about 738 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 41,060 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 860,251 to at most 860,260, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 141, gate in section 43.

Size by section: head 135,125, data 99,048, middle 1, app 626,035, tail 17, script tags 34 bytes. Total 860,260 bytes raw, 228,487 bytes gzip. Phase 124 net +9 bytes over the previous file (860,251 bytes, Phase 123 built locally, not pushed).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 125: Next day couch

Dec 19, 2026, America/Chicago: fresh shared-state and async audit layer, built locally only, nothing pushed. Phases 123 and 124 shipped together Dec 19, 2026 at commit f5451ba0, so Phase 125 is the one Building phase and a later Daniel push tap ships it alone. The Phase 124 queue is gated items and behavior choices, so this phase audits fresh and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, a page left open past midnight rolled the viewed night forward but kept yesterday reminder dismissal and never rescheduled the evening reminder, so the next night got no 7 PM or 8 PM reminder until a reload; rollover now clears the dismissal, hides any stale banner, and reschedules. Second, every new check-in photo preview, picked, re-encoded on a filter or frame change, or finished booth strip, dropped the object URL it replaced without revoking it, so each replacement pinned its blob for the life of the page; one preview helper now revokes the picture it replaces and clears on sheet open, sheet close, and each booth shot. Third, a photo booth strip that failed to come together, no first shot or no canvas, dropped its shot object URLs without revoking them while the success path already revoked them; both failure paths now revoke too. the Dec 19 checker lines in parts/data.js replace the Dec 17 lines in the Phase 124 file, drift -19 bytes, and nothing else in data.js moved. Now Playing drift was carried in honestly: the Dec 19 checker lines were already in parts/data.js and not in the live Phase 124 file, baseline validate showed exactly that one assembled-file fail, and no checker claim is invented beyond the lines on file. The fallback tonight.html is rebuilt for Saturday, December 19, 2026 from the same film data. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p125; push sender still not deployed. This file is 860,730 raw bytes and 228,568 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 610 ms, parse allowance about 129 ms, combined before render about 739 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 41,530 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 860,260 to at most 860,730, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 142, gate in section 43.

Size by section: head 135,110, data 99,029, middle 1, app 626,539, tail 17, script tags 34 bytes. Total 860,730 bytes raw, 228,568 bytes gzip. Phase 125 net +470 bytes over the previous file (860,260 bytes, Phase 124 live at commit f5451ba0).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 126: Loose ends couch

Dec 19, 2026, America/Chicago: fresh shared-state and async audit layer, built locally only, nothing pushed. Phase 125 shipped Dec 19, 2026 at commit 4ff140e9, so Phase 126 is the one Building phase and a later Daniel push tap ships it alone. The Phase 125 queue is gated items and behavior choices, so this phase audits fresh and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, each recorded playback dropped the object URL of the take it replaced without revoking it, and closing or reopening the check-in sheet only hid and paused the player, so every take pinned its blob for the life of the page; one playback helper now revokes the take it replaces and clears on sheet open and sheet close, with the pending video blob itself untouched. Second, photo wall slots, media slots, and fallback pictures that had already left the page when their stored blob arrived still minted an object URL and loaded into a detached element nobody could see; each now stands down before minting, and the slot guard releases so a later connected render can retry. Third, one ambience node whose stop threw aborted the whole ambience stop, leaving the source, oscillators, and gain running while the handle was cleared anyway, so the hum could never be stopped; each node now stops on its own and the handle clears first. the Dec 19 checker lines in parts/data.js match the live Phase 125 file exactly, drift +0 bytes, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Saturday, December 19, 2026 from the same film data. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p126; push sender still not deployed. This file is 861,328 raw bytes and 228,717 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 610 ms, parse allowance about 129 ms, combined before render about 739 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 42,128 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 860,730 to at most 861,328, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 143, gate in section 43.

Size by section: head 135,097, data 99,029, middle 1, app 627,150, tail 17, script tags 34 bytes. Total 861,328 bytes raw, 228,717 bytes gzip. Phase 126 net +598 bytes over the previous file (860,730 bytes, Phase 125 live at commit 4ff140e9).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 127: No stranded couch

Dec 19, 2026, America/Chicago: fresh shared-state and async audit layer, built locally only, nothing pushed. Phase 126 shipped Dec 19, 2026 at commit 83156b71, so Phase 127 is the one Building phase and a later Daniel push tap ships it alone. The Phase 126 queue is gated items and behavior choices, so this phase audits fresh and takes three substantiated tangles, each proven against the pre-fix code by stub drive before any edit. First, an ambience start that failed partway, after a node had already started, returned false with the ambience handle still null, so the started hum kept running and no stop could ever reach it; the handle now takes the nodes before anything starts and a failed start stops what it started. Second, a recording start that threw after the camera stream was granted, including a preview play call that returns nothing on older browsers, was caught by the permission handler, which misreported it as permission denied, left the stream live, and left the start guard wedged so recording could never be tried again; the preview play result is now guarded and a failed start stops its stream, restores the buttons, and says recording could not start. Third, both photo encodes did their canvas work inside the image load handler with no guard, so a canvas throw there never settled the promise, no error reached the sheet or the bonus form, and the check-in encode also kept its object URL; both encodes now reject on a canvas throw so the existing error path runs, and the check-in encode revokes its URL on that path. the Dec 19 checker lines in parts/data.js match the live Phase 126 file exactly, drift +0 bytes, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Saturday, December 19, 2026 from the same film data. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p127; push sender still not deployed. This file is 861,828 raw bytes and 228,871 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 610 ms, parse allowance about 129 ms, combined before render about 740 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 42,628 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 861,328 to at most 861,828, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 144, gate in section 43.

Size by section: head 135,161, data 99,029, middle 1, app 627,586, tail 17, script tags 34 bytes. Total 861,828 bytes raw, 228,871 bytes gzip. Phase 127 net +500 bytes over the previous file (861,328 bytes, Phase 126 live at commit 83156b71).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 128: Clean exit couch

Dec 19, 2026, America/Chicago: takes the top clean queued items from the Phase 127 review, built locally only, nothing pushed. Phase 127 shipped Dec 19, 2026 at commit 45518da4, so Phase 128 is the one Building phase and a later Daniel push tap ships it alone. Each finding was proven against the pre-fix code by stub drive before any edit. First, a booth strip finish that threw while drawing the strip, inside the image load handler, left its shot object URLs unrevoked, left booth mode stranded on, and showed no toast, so later photo picks kept being treated as booth shots; the strip finish now contains a drawing or encode throw with the same revoke, toast, and booth exit as its existing failure paths, and the first shot stays saved as the photo. Second, the booth strip load stage that threw creating an image stranded the same way before the finish ever ran; a failed image now counts as loaded so the finish can fail kindly and revoke every shot URL. Third, one recording track whose stop threw aborted the rest of stopRecording, so later tracks stayed live, the stream handle stayed set, and the preview and buttons were never restored; each recording track now stops on its own, and the canvas stream teardown is contained the same way so it cannot abort the stop either. the Dec 19 checker lines in parts/data.js match the live Phase 127 file exactly, drift +0 bytes, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Saturday, December 19, 2026 from the same film data. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p128; push sender still not deployed. This file is 862,191 raw bytes and 228,905 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 610 ms, parse allowance about 129 ms, combined before render about 740 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 42,991 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 861,828 to at most 862,191, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 145, gate in section 43.

Size by section: head 135,153, data 99,029, middle 1, app 627,957, tail 17, script tags 34 bytes. Total 862,191 bytes raw, 228,905 bytes gzip. Phase 128 net +363 bytes over the previous file (861,828 bytes, Phase 127 live at commit 45518da4).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 129: Soft landing couch

Dec 20, 2026, America/Chicago: Daniel tapped push on Phase 128 Dec 20, 2026, and independent validate-v2 that day gave exactly 5 date-roll fails, so Phase 129 is a fresh Dec 20 build, built locally only, nothing pushed. The fallback tonight.html, the last verified line, the static bug link, and the stamps roll honestly to Sunday, December 20, 2026, fixing those 5 fails without weakening any check, and Phases 128 and 129 are both Building and ship together on a later Daniel push tap. On top of the date roll, this phase takes the top clean queued item from the Phase 128 review, the toBlob throw paths, each finding proven against the pre-fix code by stub drive before any edit. First, a booth strip toBlob callback whose preview show threw, running after the strip finish try had already exited, left booth mode stranded on with the strip already saved as the pending photo and no toast, so later photo picks kept being treated as booth shots; the callback now contains a preview or toast throw, still says the strip is ready when it is saved, and always exits booth mode. Second, a synchronous canvas toBlob throw in the share card, ticket card, and wrap-up image paths surfaced uncaught with no toast; each encode throw now lands on the same could-not-be-made toast as the missing-encode path. the Dec 19 checker lines in parts/data.js match the Phase 128 file exactly, drift +0 bytes, carried unchanged with no new checker claim for Dec 20, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Sunday, December 20, 2026 from the same film data. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p129; push sender still not deployed. This file is 862,631 raw bytes and 228,943 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 611 ms, parse allowance about 129 ms, combined before render about 740 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 43,431 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 862,191 to at most 862,631, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 146, gate in section 43.

Size by section: head 135,155, data 99,029, middle 1, app 628,395, tail 17, script tags 34 bytes. Total 862,631 bytes raw, 228,943 bytes gzip. Phase 129 net +440 bytes over the previous file (862,191 bytes, Phase 128 built locally Dec 19, 2026, not pushed; Phase 127 live at commit 45518da4).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 130: Steady share couch

Dec 20, 2026, America/Chicago: Phase 129 shipped Dec 20, 2026 at commit 9aea6239, and Phase 130 is built locally only, nothing pushed. This phase takes the top clean queued item from the Phase 129 review, the share and wrap-up done callback throws, each finding proven against the pre-fix code by stub drive before any edit, invoking captured canvas callbacks after the encode call returned, the way a real browser delivers them. First, navigator.canShare throwing in the wrap-up, share card, and ticket card done callbacks surfaced uncaught with no toast and no save fallback, even though each path already knew how to save the image when sharing was unavailable; the share check now lives in one contained helper, so a throwing check reads as sharing unavailable and the image saves instead. Second, URL.createObjectURL throwing inside that save fallback surfaced uncaught with no toast; each save now lands on a could-not-be-saved toast. The sibling reaction share had the same unguarded check, where a throw escaped as an unhandled rejection with no toast; it now uses the same helper and falls back to the link path or its existing sharing toast. the Dec 19 checker lines in parts/data.js match the Phase 129 file exactly, drift +0 bytes, carried unchanged with no new checker claim for Dec 20, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Sunday, December 20, 2026 from the same film data, byte-identical to Phase 129. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p130; push sender still not deployed. This file is 862,736 raw bytes and 228,957 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 611 ms, parse allowance about 129 ms, combined before render about 740 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 43,536 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 862,631 to at most 862,736, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 147, gate in section 43.

Size by section: head 135,128, data 99,029, middle 1, app 628,527, tail 17, script tags 34 bytes. Total 862,736 bytes raw, 228,957 bytes gzip. Phase 130 net +105 bytes over the previous file (862,631 bytes, Phase 129 live at commit 9aea6239).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 131: Patient clock couch

Dec 20, 2026, America/Chicago: Phase 130 shipped Dec 20, 2026 at commit 5d4fe96b, and Phase 131 is built locally only, nothing pushed. This phase takes the top clean queued item from the Phase 130 review, the screening countdown, charades clock, and VHS rewind timers keeping running when their screen is left, each finding proven against the pre-fix code by stub drive before any edit, extracting the real step functions with the user on another screen. First, the screening countdown reached zero off the Tonight screen and landed its gong and Enjoy the film toast on whatever screen was showing; it now waits off-screen, the same freeze it already had for the pause switch and a hidden tab, and picks up where it left off on return. Second, the charades clock ran out off the Playhouse screen and ended the game with time up while nobody was looking at it; it now waits off-screen the same way, so the guess still has its seconds when the room comes back. Third, the tape rewind finished off the Tonight screen and landed its start-of-the-tape toast elsewhere, and it also kept advancing in a hidden tab while its sibling timers froze there; it now waits in both cases and resumes on return. the Dec 19 checker lines in parts/data.js match the Phase 130 file exactly, drift +0 bytes, carried unchanged with no new checker claim for Dec 20, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Sunday, December 20, 2026 from the same film data, byte-identical to Phase 130. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p131; push sender still not deployed. This file is 862,943 raw bytes and 229,008 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 611 ms, parse allowance about 129 ms, combined before render about 740 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 43,743 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 862,736 to at most 862,943, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Two older charades pins now drive the clock on its Playhouse screen with the same assertions, because off that screen the clock now waits on purpose. Verified by validate-v2.js section 148, gate in section 43.

Size by section: head 135,171, data 99,029, middle 1, app 628,691, tail 17, script tags 34 bytes. Total 862,943 bytes raw, 229,008 bytes gzip. Phase 131 net +207 bytes over the previous file (862,736 bytes, Phase 130 live at commit 5d4fe96b).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 132: Curtain courtesy couch

Dec 20, 2026, America/Chicago: Phase 131 shipped Dec 20, 2026 at commit bf3c19df, and Phase 132 is built locally only, nothing pushed. This phase takes queued item 9 from the Phase 131 review, the curtain call opening the film page 800 ms after both check-ins even if the user navigates away inside that window, proven against the pre-fix code by stub drive before any edit, extracting the real curtainCall with captured timers. Staying put opened the film page as built, and moving to Diary, moving to Scoreboard, or opening another film inside the window all still got pulled back to the curtain film page, and the curtain overlay is pointer-events none, so navigation under it is real, not theoretical. The curtain now remembers the screen and film page it started from and only opens its film page if both are unchanged when the timer lands, so leaving inside the window is respected and staying keeps the show exactly as before. Sibling one-shot timers were audited in the same pass: the credits, applause, and stinger timers land inside a global overlay the user can tap away, the mystery reveal timer commits a reveal the user tapped for and only toasts, the bonus undo timer only hides its toast, the reminder timer only shows its banner, and the update reload follows a tap; none of them navigates, so none of them changes. the Dec 19 checker lines in parts/data.js match the Phase 131 file exactly, drift +0 bytes, carried unchanged with no new checker claim for Dec 20, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Sunday, December 20, 2026 from the same film data, byte-identical to Phase 131. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p132; push sender still not deployed. This file is 863,079 raw bytes and 229,065 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 611 ms, parse allowance about 129 ms, combined before render about 740 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 43,879 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 862,943 to at most 863,079, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 149, gate in section 43.

Size by section: head 135,158, data 99,029, middle 1, app 628,840, tail 17, script tags 34 bytes. Total 863,079 bytes raw, 229,065 bytes gzip. Phase 132 net +136 bytes over the previous file (862,943 bytes, Phase 131 live at commit bf3c19df).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 133: Right night couch

Dec 20, 2026, America/Chicago: Phase 132 shipped Dec 20, 2026 at commit 9c3a4094, and Phase 133 is built locally only, nothing pushed. This phase takes queued item 9 from the Phase 132 review, a check-in whose photo or video store is still finishing when the user navigates away starting the curtain on the new screen, proven against the pre-fix code by stub drive before any edit, extracting the real saveCheckin with a deferred media store. Staying put landed the entry on its own night, but closing the sheet and moving to Diary while the store was pending wrote the entry under a null night key and synced that null night, opening another check-in wrote the entry under that other night and synced it, opening another film did the null-night write too, and the store-failure branch did the same wrong-night write, with the curtain starting on the new screen in every leaving case and the completion closing whatever sheet was open by then. Cancel, backdrop tap, and Escape all close the sheet while a store is pending, so leaving is a real path, not a theoretical one. A reviewer fix-first pass then proved two more holes in the first Phase 133 build by stub drive against that build: completion wrote the diary snapshot captured before the media store, so another night saved during the store, an inbound sync entry, and newer same-night fields such as a second showing, reactions, media URLs, or a snack were erased in both the success and failure branches, and opening another check-in sheet on the same screen still got the curtain and credits in both branches while that sheet stayed open. The save now captures the screen and film page it started from alongside the set and day it already captured, both completion branches re-read the diary at completion and preserve any fields on the fresh saved-night entry that the saving entry does not carry, then write and sync the captured night into that fresh diary, only close the sheet if it is still that night's sheet, and only start the curtain or credits if the user is still where the save started with no check-in sheet open, so a finished check-in always lands on its own night, nothing written during the store is erased, and leaving is respected. Fields the saving entry does carry, including a cleared note or zero stars, win as written and are never resurrected from the fresh entry. Sibling async paths were audited in the same pass: the second-showing save is synchronous, the photo encode is sequence guarded, and bonus saves capture their set, day, and bonus id in locals; none of them reads the check-in globals after an await, so none of them changes. the Dec 19 checker lines in parts/data.js match the Phase 132 file exactly, drift +0 bytes, carried unchanged with no new checker claim for Dec 20, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Sunday, December 20, 2026 from the same film data, byte-identical to Phase 132. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p133; push sender still not deployed. This file is 863,838 raw bytes and 229,194 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 611 ms, parse allowance about 130 ms, combined before render about 741 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 44,638 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 863,079 to at most 863,838, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 150, gate in section 43.

Size by section: head 135,189, data 99,029, middle 1, app 629,568, tail 17, script tags 34 bytes. Total 863,838 bytes raw, 229,194 bytes gzip. Phase 133 net +759 bytes over the previous file (863,079 bytes, Phase 132 live at commit 9c3a4094).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 134: Tidy reel couch

Dec 20, 2026, America/Chicago: Phase 133 shipped Dec 20, 2026 at commit 4fc0eecc, and Phase 134 is built locally only, nothing pushed. This phase takes queued item 7 from the Phase 133 review, the connected media slot and photo wall slot object URLs that had no lifecycle, proven against the pre-fix code by stub drive before any edit, extracting the real hydrateWallSlots, hydrateMediaSlots, and mediaUrlFallback. Five renders of the same photo and video minted 15 object URLs and revoked none, because every render rebuilds the slots and each rebuild minted a fresh URL for the same stored blob, pinning another copy of it in memory until the page unloads, and the photo wall, the media slot, and the cloud-fallback path each minted their own URL for the same photo inside a single render too. On a phone left open through a movie night, every check-in, sync arrival, and player switch re-renders and piles up another set of photo and video copies that nothing ever releases. There is now one cached object URL per player, night, and kind, shared by the photo wall, the media slot, the fallback path, and the lightbox and save link that already reuse the slot URL, so browsing reuses the one copy instead of minting new ones. Storing a replacement photo or video, or deleting the media, forgets the cached URL once the store settles and revokes it five seconds later, the same grace the download paths already use, so a lightbox or save link still holding the old URL is not cut off mid-tap, and the next render mints one fresh URL for the new blob. A failed store keeps the cached URL, because the old blob is still what is stored. Purging a player, which deletes that player media keys directly outside the single-item delete path, forgets every cached URL for that player only when the purge transaction completes successfully, through the same five second grace, and forgets nothing on an abort or error before the existing one retry, so a failed purge attempt does not release URLs for media that is still stored. Deleting a single media item still forgets its cached URL even if that delete settles through its error path, which is acceptable because the next render mints a fresh URL from whatever blob is actually stored and no stale URL is served. Sibling object URL paths were audited in the same pass: downloads already revoke on a five second timer, the check-in photo preview, recorded playback, and bonus preview already revoke the copy they replace, the booth strip already revokes its shot URLs on every exit, and the photo encodes already revoke their read URLs, so none of them changes. the Dec 19 checker lines in parts/data.js match the Phase 133 file exactly, drift +0 bytes, carried unchanged with no new checker claim for Dec 20, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Sunday, December 20, 2026 from the same film data, byte-identical to Phase 133. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p134; push sender still not deployed. This file is 864,507 raw bytes and 229,361 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 612 ms, parse allowance about 130 ms, combined before render about 741 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 45,307 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 863,838 to at most 864,507, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 151, gate in section 43.

Size by section: head 135,165, data 99,029, middle 1, app 630,261, tail 17, script tags 34 bytes. Total 864,507 bytes raw, 229,361 bytes gzip. Phase 134 net +669 bytes over the previous file (863,838 bytes, Phase 133 live at commit 4fc0eecc).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 135: No encore couch

Dec 21, 2026, America/Chicago: Daniel tapped Dec 21, 2026, and parent validate that day on the Phase 134 file gave 3,021 PASS and 7 FAIL, all date, fallback stream, and retry recency fails, so Phase 135 is a fresh Dec 21 build, built locally only, nothing pushed, and Phases 134 and 135 are both Building and ship together on a later Daniel push tap. The fallback tonight.html, the last verified line, the static bug link, and the stamps roll honestly to Monday, December 21, 2026. The retry recency check now judges the Violet Crown retry age on the real clock, the same way the fallback and last verified checks already do, with the same age bounds, because the pinned app clock sits at Dec 13 and a Dec 21 retry read as eight days in the future there while a stale retry would have kept passing; that is a stronger check, not a weaker one. On top of the date roll, this phase takes a fresh audit slice, because every item in the Phase 134 queue is gated on Daniel, a real night, or a named behavior decision. The audit found a bonus watch removed or undone while it is still sending could come back, proven against the pre-fix code by stub drive before any edit, extracting the real bonusRemove, bonusUndo, and syncApplyBonusWatches. Removing a pending bonus watch while online sent no deleted marker, so the snapshot echo put it back in the cache; undoing one whose deleted write rejected queued no retry, so the echo put it back too; and a deleted write that threw synchronously escaped bonusUndo with no toast and no retry queued. Pending only meant the snapshot echo or photo upload had not landed yet, not that the doc had never been sent, which is the assumption the old early return made. A pending remove now only stands down when there is no sync database, where pulling the queued write before the flush is the designed path, and otherwise sends the same deleted marker a settled remove sends, so the echo honors the removal instead of resurrecting the watch. Undo now queues the same remove retry a settled remove queues when its deleted write rejects or throws, unless the log write itself was still queued and pulled before the flush, in which case the watch never reaches the cloud and no tombstone is queued, and undo still says so plainly either way. Sibling delete paths were audited in the same pass: a settled bonus remove already sends or queues the marker, the queued remove flush keeps its queue item until the marker lands, check-in delete and player delete queue on failure, and offline undo pulling the queued write before the flush stays as pinned, so none of them changes. the Dec 21 checker run at 08:46 CST found the same 11 matches as the Dec 19 baked lines, so the checker left parts/data.js untouched by design, the Dec 19 checker lines match the Phase 134 file exactly with drift +0 bytes and are carried unchanged with no new checker claim, the Dec 21 Violet Crown retry found the endpoint shape unchanged and stays on file in the checker records, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Monday, December 21, 2026 from the same film data. No Firebase data, config, rules, film data, streaming claims, hosts, storage keys, storage format, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p135; push sender still not deployed. This file is 864,833 raw bytes and 229,443 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 612 ms, parse allowance about 130 ms, combined before render about 742 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 45,633 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 864,507 to at most 864,833, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose. Verified by validate-v2.js section 152, gate in section 43.

Size by section: head 135,152, data 99,029, middle 1, app 630,600, tail 17, script tags 34 bytes. Total 864,833 bytes raw, 229,443 bytes gzip. Phase 135 net +326 bytes over the previous file (864,507 bytes, Phase 134 built locally Dec 20, 2026, not pushed; Phase 133 live at commit 4fc0eecc).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 136: Channel guide couch

Dec 21, 2026, America/Chicago: Phases 134 and 135 are live at commit 60ac7c6b, and this phase takes queue item 13 from the Phase 135 review, now actionable and time-sensitive, because the Dec 21 streaming record lists gains for the Dec 22 and Dec 23 nights that were not in the app film data. The parent authorized film and stream data only from that verified record, streaming-verified.md, and every change below comes from it and nothing else. For Dec 22, the Dec 21 JustWatch US check lists Prime Video, Paramount+ Premium and Essential, Philo, AMC+ channels, AMC, and Prime Video with Ads, free with ads on The Roku Channel and Fawesome, and free on Hoopla, while the app line named only Prime Video, Paramount+, and free Hoopla; the line now names Philo, AMC+ channels, AMC, and the free Roku Channel and Fawesome homes too, compactly in the existing style, with plain Paramount+ covering both tiers, Prime Video with Ads not named twice because it is the same app as Prime Video, and the AMC+ channels qualifier kept exactly, and the existing note that one listing showed it available only until Dec 31, 2026 stays. For Dec 23, Hulu was added, listed by multiple sources including the Dec 21 JustWatch-derived read, which also keeps Disney+ against one source claiming it left, so Disney+ stays and the note now says to verify Disney+ in the app; the same source claimed the Criterion Channel, which is uncorroborated, so Criterion is not added; fuboTV stays on the TMDB and JustWatch feed listing the record carries. No verified home was dropped and none was invented. The December STREAM_CHECKED date stays Dec 2, 2026 on purpose, because only these two nights were refreshed and claiming a whole-month recheck would be false. One more small substantiated fix rides along, proven against the pre-fix code by stub drive before any edit, extracting the real bonusLogFromResult and bonusRemove with deferred writes: a bonus log write that rejects late, after the watch was removed and its deleted marker also rejected and queued a remove retry, deleted that queued remove retry and queued the log instead, so the next flush would resurrect the removed watch; the log retry now only queues while the watch is still in the cache, and once it is removed or undone the marker path owns the outcome, while a log reject with the watch still present still queues the log retry exactly as before. the Dec 21 checker run at 08:46 CST found the same 11 matches as the Dec 19 baked lines, so the checker left parts/data.js untouched by design, the Dec 19 checker lines match the Phase 135 file exactly with drift +0 bytes and are carried unchanged with no new checker claim, the Dec 21 Violet Crown retry found the endpoint shape unchanged and stays on file in the checker records, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Monday, December 21, 2026 from the same film data, and tonight's film and stream line are unchanged. No Firebase data, config, rules, hosts, storage keys, storage format, database version, or login surface were touched, film data changes are exactly the two stream lines and the Dec 23 note, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p136; push sender still not deployed. Built locally only, nothing pushed. This file is 864,966 raw bytes and 229,479 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 612 ms, parse allowance about 130 ms, combined before render about 742 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 45,766 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 864,833 to at most 864,966, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, the Dec film array identity checks now normalize exactly the Dec 22 and Dec 23 stream fields and the Dec 23 note, and the Phase 36 film data guard test normalizes exactly those same three strings while asserting the new ones are present once and the old ones absent, which section 153 pins to their exact new strings against the verified record, so the combined strength is unchanged. Verified by validate-v2.js section 153, gate in section 43.

Size by section: head 135,149, data 99,130, middle 1, app 630,635, tail 17, script tags 34 bytes. Total 864,966 bytes raw, 229,479 bytes gzip. Phase 136 net +133 bytes over the previous file (864,833 bytes, Phase 135 live at commit 60ac7c6b with Phase 134).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 137: Rental plan couch

Dec 21, 2026, America/Chicago: Phase 136 is live at commit 37019160, Daniel tapped keep cycling, and this phase takes queue item 3 from the Phase 136 review, the time-sensitive streaming lag, because other nights still lag corrections already in the verified record, most urgently Dec 31, whose record correction says it left its subscription home in mid-December while the app line still named the old homes. Film and stream data come only from that verified record, streaming-verified.md, and every change below comes from it and nothing else. Scope is the three upcoming December nights whose app lines lag the record, because the denominator is the nights still ahead: Dec 24 gains the Dove Amazon Channel and free Fawesome homes the record lists beside fuboTV, free with ads on Plex and Tubi, and free Kanopy; Dec 26 gains the Magnolia Selects Amazon Channel and the free Philo, Fandango at Home Free, and Xumo Play homes the record lists beside fuboTV, free with ads on Tubi and Roku Channel, and free Kanopy and Hoopla; and Dec 31 drops the stale Paramount+ and fuboTV subscription claim entirely, because the Dec 18, 2026 correction in the record says it left Paramount+ in mid-December and the JustWatch US check that day lists no subscription or free option, rent on the Apple TV Store only, so the line now says no subscription home, rent about $3.99 on the Apple TV Store, buy on Fandango at Home, Amazon Video, and the Apple TV Store, and the note says it left Paramount+ in mid-December, so plan a rental for Dec 31. No verified home was dropped and none was invented, and past nights whose lines also lag the record stay queued rather than widening this phase. The December STREAM_CHECKED date stays Dec 2, 2026 on purpose, because only these three nights were refreshed and claiming a whole-month recheck would be false. the Dec 21 checker run at 08:46 CST found the same 11 matches as the Dec 19 baked lines, so the checker left parts/data.js untouched by design, the Dec 19 checker lines match the Phase 136 file exactly with drift +0 bytes and are carried unchanged with no new checker claim, the Dec 21 Violet Crown retry found the endpoint shape unchanged and stays on file in the checker records, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Monday, December 21, 2026 from the same film data, and tonight's film and stream line are unchanged. No Firebase data, config, rules, hosts, storage keys, storage format, database version, or login surface were touched, film data changes are exactly the three stream lines and the Dec 31 note, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p137; push sender still not deployed. Built locally only, nothing pushed. This file is 865,298 raw bytes and 229,575 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 612 ms, parse allowance about 130 ms, combined before render about 742 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 46,098 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 864,966 to at most 865,298, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, the Dec film array identity checks now normalize exactly the Dec 24, Dec 26, and Dec 31 stream fields and the Dec 31 note on top of the Phase 136 Dec 22 and Dec 23 fields, and the Phase 36 film data guard test normalizes exactly those same new strings while asserting the new ones are present once and the old ones absent, which section 154 pins to their exact new strings against the verified record, so the combined strength is unchanged. Verified by validate-v2.js section 154, gate in section 43.

Size by section: head 135,222, data 99,389, middle 1, app 630,635, tail 17, script tags 34 bytes. Total 865,298 bytes raw, 229,575 bytes gzip. Phase 137 net +332 bytes over the previous file (864,966 bytes, Phase 136 live at commit 37019160).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 138: Rewatch shelf couch

Dec 21, 2026, America/Chicago: Phase 137 is live at commit 169f40ae, and this phase takes queue item 3 from the Phase 137 review, the past December nights whose where-to-watch lines still lag corrections already in the verified record, a deliberate honesty pass for the rewatch shelf, because a stale line sends a rewatch to an app that no longer has the film or hides a free home that does. Film and stream data come only from that verified record, streaming-verified.md, and every change below comes from it and nothing else. Scope is exactly the three named nights: Dec 15 predated confirmed Dec 1 arrivals, so its line now names Disney+, Hulu, YouTube TV, Netflix, and Peacock, free with ads on Tubi, where it used to say it also joins Netflix Dec 1 and named neither Peacock nor the free Tubi home; Dec 16 still named a free YouTube option the Dec 15, 2026 check removed, so its line now names Prime Video, Paramount+, Philo, AMC+ channels, and AMC with no free claim, and its note says no free on-demand option was listed Dec 15 and Pluto TV Live is the live channel, not free on demand, which is the record clarification of Dec 16, 2026; and Dec 17 predated a Dec 1 arrival the record confirms, so its line now names HBO Max, Criterion Channel, and TCM where it used to name Max alone. Plain Paramount+ covers both tiers and plain Prime Video covers the with-ads tier, the same compact style Phase 136 used for Dec 22, so no verified home was dropped and none was invented. The December STREAM_CHECKED date stays Dec 2, 2026 on purpose, because only these three nights were refreshed and claiming a whole-month recheck would be false, and the January lines stay the Dec 2 snapshot queued for the late-December recheck the record itself calls for before Jan 1. the Dec 21 checker run at 08:46 CST found the same 11 matches as the Dec 19 baked lines, so the checker left parts/data.js untouched by design, the Dec 19 checker lines match the Phase 137 file exactly with drift +0 bytes and are carried unchanged with no new checker claim, the Dec 21 Violet Crown retry found the endpoint shape unchanged and stays on file in the checker records, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Monday, December 21, 2026 from the same film data, and tonight's film and stream line are unchanged. No Firebase data, config, rules, hosts, storage keys, storage format, database version, or login surface were touched, film data changes are exactly the three stream lines and the Dec 16 note, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p138; push sender still not deployed. Built locally only, nothing pushed. This file is 865,487 raw bytes and 229,650 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 612 ms, parse allowance about 130 ms, combined before render about 742 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 46,287 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 865,298 to at most 865,487, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, the Dec film array identity checks now normalize exactly the Dec 15, Dec 16, and Dec 17 stream fields and the Dec 16 note on top of the Phase 136 and 137 fields, and the Phase 36 film data guard test normalizes exactly those same new strings while asserting the new ones are present once and the old ones absent, which section 155 pins to their exact new strings against the verified record, so the combined strength is unchanged. Verified by validate-v2.js section 155, gate in section 43.

Size by section: head 135,269, data 99,531, middle 1, app 630,635, tail 17, script tags 34 bytes. Total 865,487 bytes raw, 229,650 bytes gzip. Phase 138 net +189 bytes over the previous file (865,298 bytes, Phase 137 live at commit 169f40ae).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 139: Alternate honesty couch

Dec 21, 2026, America/Chicago: Phase 138 is live at commit 47a9699c, and this phase takes queue item 3 from the Phase 138 review, the alternates honesty pass against the verified record. Comparing all 62 December and January alternate where-to-watch lines in the app against the record table in streaming-verified.md found exactly one lag, and the other 61 alternate lines already match the record exactly, so scope is that one line plus its missing leaving flag and nothing wider. The Dec 6 alternate line still said no subscription home, rent only, while the record correction of Dec 13, 2026 says it joined Peacock Dec 1, 2026, remains free with ads on Roku Channel, and is flagged leaving Peacock Dec 31, 2026; a stale rent-only line hides two no-extra-cost homes and would send a swap night to a rental it does not need. Its line now names Peacock, free with ads on The Roku Channel, and rent about $3.99 on Amazon, Apple TV, and Fandango at Home, in the record wording, and LEAVING_SOON gains the dec-6-alt flag that Peacock runs through Dec 31, 2026 and free with ads on The Roku Channel remains, drawn from the same correction, so no verified home was dropped and none was invented. The December STREAM_CHECKED date stays Dec 2, 2026 on purpose, because only this one alternate line was refreshed and claiming a whole-month recheck would be false, and the January lines stay the Dec 2 snapshot queued for the late-December recheck the record itself calls for before Jan 1. the Dec 21 checker run at 08:46 CST found the same 11 matches as the Dec 19 baked lines, so the checker left parts/data.js untouched by design, the Dec 19 checker lines match the Phase 138 file exactly with drift +0 bytes and are carried unchanged with no new checker claim, the Dec 21 Violet Crown retry found the endpoint shape unchanged and stays on file in the checker records, and nothing else in data.js moved. The fallback tonight.html is rebuilt for Monday, December 21, 2026 from the same film data, and tonight's film and stream line are unchanged. No Firebase data, config, rules, hosts, storage keys, storage format, database version, or login surface were touched, film data changes are exactly the Dec 6 alternate stream line and the dec-6-alt leaving flag, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding. The service-worker cache stamp rolls to p139; push sender still not deployed. Built locally only, nothing pushed. This file is 865,625 raw bytes and 229,693 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 613 ms, parse allowance about 130 ms, combined before render about 742 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 46,425 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 865,487 to at most 865,625, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, the Dec film array identity checks already strip alternate stream fields and section 156 pins the exact new Dec 6 alternate stream line and leaving flag against the verified record, and the Phase 36 film data guard test normalizes exactly that same new alternate stream string while asserting the new one is present once and the old one absent, so the combined strength is unchanged. Verified by validate-v2.js section 156, gate in section 43.

Size by section: head 135,289, data 99,649, middle 1, app 630,635, tail 17, script tags 34 bytes. Total 865,625 bytes raw, 229,693 bytes gzip. Phase 139 net +138 bytes over the previous file (865,487 bytes, Phase 138 live at commit 47a9699c).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 140: Remove retry couch

Dec 22, 2026, America/Chicago: Daniel tapped push Dec 22, and the parent validate that day on the local Phase 139 file gave 3,049 PASS and 6 FAIL, all date roll fails with the sibling harnesses clean, so this phase is the honest Dec 22 date roll plus the top clean queued item from the Phase 139 review, item 14, the bonus queue ordering residuals from the Phase 136 sibling audit; Phases 139 and 140 are both Building and ship together on the combined push. The fallback tonight.html is rebuilt for Tuesday, December 22, 2026 from the same film data, the last verified line and the static bug link name Dec 22, 2026, and the stamp, whatsNew rotation, service-worker cache stamp p140, and checklist roll to Phase 140. Proven against the Phase 139 backup code by stub drive before any edit, extracting the real syncFlushBonus, bonusRemove, bonusUploadPhoto, and queue helpers with deferred writes: a queued bonus log flush in flight, a remove whose deleted marker rejected and queued a remove retry, then the log flush succeeding late deleted that remove retry through the shared queue-remove helper, which did not distinguish remove items, so the removal would never retry and the watch would stay; the photo upload retry also queued for a watch removed while the upload was in flight, queue hygiene whose flush could not resurrect it. The queue-remove helper now takes an optional remove flag and only clears items of that kind when it is given, the bonus log flush clears only log items and the remove flush clears only remove items, every other caller keeps the old broad behavior, and the photo upload retry only queues while the watch is still in the cache, the same still-present guard the Phase 136 log retry uses. No storage format change: queued items keep their exact shape, and the remove flag already on remove items is what the helper now reads. no Dec 22 checker refresh is on file, the Dec 21 checker run at 08:46 CST found the same 11 matches as the Dec 19 baked lines, so the checker left parts/data.js untouched by design, the Dec 19 checker lines match the Phase 139 file exactly with drift +0 bytes and are carried unchanged with no new checker claim, the Dec 21 Violet Crown retry found the endpoint shape unchanged and stays on file in the checker records, and nothing in data.js moved. No Firebase data, config, rules, hosts, storage keys, storage format, database version, film data, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding; push sender still not deployed. Built locally only, nothing pushed. This file is 865,707 raw bytes and 229,697 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 613 ms, parse allowance about 130 ms, combined before render about 742 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 46,507 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 865,625 to at most 865,707, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, and the date pins roll Dec 21 to Dec 22, 2026 at exact counts with the fallback stream pins moving from the Dec 21 film to the Dec 22 film, same strength, no pin weakened. Verified by validate-v2.js section 157, gate in section 43.

Size by section: head 135,244, data 99,649, middle 1, app 630,762, tail 17, script tags 34 bytes. Total 865,707 bytes raw, 229,697 bytes gzip. Phase 140 net +82 bytes over the previous file (865,625 bytes, Phase 139 built locally Dec 21, 2026, not pushed).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 141: Newer retry couch

Dec 22, 2026, America/Chicago: Phase 140 is live at commit bd9db6f3, Phases 139 and 140 shipped together, and every queued item in the Phase 140 review is gated, Daniel console taps, renderer debt, a checker run, a secrecy-boundary decision, behavior choices, pin decisions, or real-night gates, so this phase takes the top clean sibling residual from the Phase 140 queue ordering audit, the same class Phase 140 closed for bonus watches: a late success of an older write cleared a newer queued retry for the same night. The fallback tonight.html is rebuilt for Tuesday, December 22, 2026 from the same film data, the last verified line and the static bug link already name Dec 22, 2026 and do not move, and the stamp, whatsNew rotation, service-worker cache stamp p141, and checklist roll to Phase 141. Proven against the Phase 140 backup code by stub drive before any edit, extracting the real syncPush, syncDelete, syncFlushNote, syncPushVerdictVote, syncFlushVerdict, syncFlushDuel, and syncFlushSnackVote with deferred writes: in every ordering the newer queued retry was cleared when the older write finished, so the newer check-in, note, verdict vote, duel pick, or snack vote would never retry, a newer queued delete was cleared by an older delete success, and a queued delete flushed while a fresh check-in was present again sent its tombstone anyway; reviewer fix-first probed the first build of this phase and found the late failure twin in three paths, where an older note, verdict vote, or duel pick failing after a newer one had already queued replaced that newer queued retry with the older value, proven again here by stub drive against the first build extracting the real postNightNote, syncPushVerdictVote, and syncPushDuel. The queue-remove helper now takes an optional match field and value and only clears a queued item whose field matches when it is given, so the note, verdict, duel, and delete paths clear only the retry they actually sent; the check-in push success only clears the queued set while the local entry is still the one it sent, judged by timestamp; the snack flush only clears while the current vote is still the one it sent, judged by timestamp; and a queued delete retry stands down and clears its queue item when a local check-in is present again, so a stale delete retry cannot tombstone a fresh check-in, while a direct delete still tombstones. Those three catch paths now only replace the queued item when no newer item is queued, judged by timestamp, so an older queued item is still replaced by a newer failure and an empty queue still queues, while the check-in, snack, and delete late failure paths were probed safe and did not change. Delete, verdict, and duel queue items gain an additive ts field so a newer retry can be told from an older one, and older queued items without ts clear or replace exactly as before; no other storage format change, and every other queue caller keeps the old broad behavior because the match arguments default to undefined. Concurrent drift landed mid-review Dec 22, 2026 and is carried honestly in this phase: the Dec 22 checker refresh is on file, the Dec 22 checker run at 08:45 CST found 11 matches identical to the baked Dec 22 lines, the Now Playing lines in parts/data.js drift +30 bytes from the Phase 140 file and are carried honestly and never reverted, no Violet Crown retry was due and the Dec 21 retry stays on file in the checker records, and nothing else in data.js moved before the Dec 23 and Dec 24 stream line edits below, and the same refresh updated the verified streaming record, whose Dec 22, 2026 corrections confirm the Dec 23 Criterion Channel, Philo, and AMC homes alongside Prime Video, Disney+, and Hulu, with fuboTV no longer listed in the record column, and confirm fuboTV no longer lists the Dec 24 film, so the Dec 23 line now names Prime Video, Disney+, Hulu, Criterion Channel, Philo, and AMC and the Dec 24 line now names Dove Amazon Channel with free with ads on Plex, Tubi, and Fawesome and free on Kanopy, only verified-record facts and nothing invented; the December STREAM_CHECKED date stays Dec 2, 2026 because only those two lines were refreshed against the record, and the Dec 23 note still says to verify Disney+ in the app because the record notes one contradicted Disney+ claim against Dec 21 and 22 reads still listing it. No Firebase data, config, rules, hosts, storage keys, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding; push sender still not deployed. Built locally only, nothing pushed. This file is 867,073 raw bytes and 230,084 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 614 ms, parse allowance about 130 ms, combined before render about 744 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 47,873 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 865,707 to at most 867,073, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, same strength, no pin weakened, the Dec 22, 2026 date pins do not move because this phase builds the same day, and the Now Playing checker pins roll Dec 19 to Dec 22 with the Dec 23 and Dec 24 stream pins rolling to the verified record lines, same strength. Verified by validate-v2.js section 158, gate in section 43.

Size by section: head 135,275, data 99,694, middle 1, app 632,052, tail 17, script tags 34 bytes. Total 867,073 bytes raw, 230,084 bytes gzip. Phase 141 net +1366 bytes over the previous file (865,707 bytes, Phase 140 live at commit bd9db6f3).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 142: Compact bar couch

Dec 22, 2026, America/Chicago: Phase 141 is live at commit 46f20568, and Daniel said he likes the quick check-in at the bottom but it inhibits reviewing the site on his phone, with his screenshot showing the sticky six-button card covering about 27 percent of the screen before the tab bar and only a strip of tonight's poster visible, so this phase follows the mobile compact brief written under his full control grant: the card compacts into one sticky two-row bar, always visible and never hidden on scroll, because the real problem is size, not presence. Row one keeps Check in as the big primary button with Photo and Video as compact labelled buttons beside it in the same pink and blue; row two carries Bonus watch, Start film, and Flip alternate or Flip main film as small text buttons whose aria-labels keep the full Log a bonus watch, Start the film, and Flip to the alternate or main film meaning, and the conditional do-over token and back-to-tonight buttons keep their places in row two when they already appear, the back button reading Tonight with its full aria-label. The bar computes to about 120 to 124 CSS px tall including padding and border on phones, 48 for row one, 44 to 48 for row two, a 6 gap, and 22 of padding and border, sitting above the tab bar with safe-area respected exactly as before, every tap target at least 44 CSS px, and tonight's poster is the hero again; the loud tidy Memphis and Pee-wee identity is preserved, same colors, borders, and shadows, nothing muted or corporate. No handler, storage-format, sync, secrecy, host, login, or tab change: same data attributes, same aria-labels, and the hidden-night omissions are unchanged, so Start film and Flip stay absent while a night is hidden and every hidden surface stays generic. The fallback tonight.html is rebuilt for Tuesday, December 22, 2026 from the same film data, the last verified line and the static bug link already name Dec 22, 2026 and do not move, and the stamp, whatsNew rotation leading with Compact bar couch, service-worker cache stamp p142, and checklist roll to Phase 142. Now Playing drift: the Dec 22 checker lines are already in the Phase 141 file, parts/data.js is byte-identical to the assembled data segment with drift +0 bytes, and no newer checker refresh is on file, so no checker claim is invented and no film or stream data moves in this phase. No Firebase data, config, rules, hosts, storage keys, database version, or login surface were touched, and every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding; push sender still not deployed. Built locally only, nothing pushed. This file is 867,311 raw bytes and 230,134 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 614 ms, parse allowance about 130 ms, combined before render about 744 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 48,111 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 867,073 to at most 867,311, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, same strength, no pin weakened, the Dec 22, 2026 date pins do not move because this phase builds the same day, and the older sticky-bar pins roll from the wrapping actions row and full visible labels to the two-row bar structure and shortened visible labels with full aria-labels, same strength. Verified by validate-v2.js section 159, gate in section 43.

Size by section: head 135,507, data 99,694, middle 1, app 632,058, tail 17, script tags 34 bytes. Total 867,311 bytes raw, 230,134 bytes gzip. Phase 142 net +238 bytes over the previous file (867,073 bytes, Phase 141 live at commit 46f20568).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 143: Tell Finch couch

Dec 23, 2026, America/Chicago: Phase 141 is live at commit 46f20568, Phase 142 is built locally Dec 22 and not pushed, Daniel tapped Dec 23, and the parent validate that day on the local Phase 142 file gave 3,072 PASS and 6 FAIL, all date roll fails, so this phase is the fresh Dec 23 build carrying Phase 142 plus the Tell Finch dock version one from the Dec 22 brief, for a combined Phase 142 and 143 push later on Daniel's plain say. A compact Tell Finch button sits in the menu drawer, so the Phase 142 compact bar and tonight's poster keep their screen, and it opens a small sheet in Finch's actual voice, direct and witty with no corporate host and no fake live chat pretending to be Finch. The sheet layers above the drawer it opens from at z-index 80, over the drawer at 71 and under the lightbox at 120, because the shared modal layer at 50 would leave it behind the drawer with focus in an invisible textarea; a reviewer caught that before push and section 160 pins the rule. Feedback captures the screen, night, player, and phase, and never a film title, so a hidden 13th night carries only the generic Mystery Movie Night label with its month and day, no title and no alternate. Saving writes one additive local key, cd_finch_feedback, counts and text local only, nothing exported except the exact text the user copies or shares from the preview, which shows the exact wording before either happens; a queue status fold shows plain received and queued counts and says plainly that Finch sees the notes only when the exact text is copied or shared over. Empty feedback is refused kindly, a browser that will not save says so plainly and keeps the words in the box and the preview for copy or share, share cancel stays quiet and share failure falls back to copy, exactly the manners the app already had. No sync, no new host, no login, no auto-deploy, and no Firebase data, config, rules, database version, or login surface were touched; the dock is a local queue and a copy or share handoff, not a live agent in the page, and push still needs Daniel's tap while watching, so rollback stays revert to the prior commit and verify. The fallback tonight.html is rebuilt for Wednesday, December 23, 2026 from the same film data, the last verified line and the static bug link roll to Dec 23, 2026, and the stamp, whatsNew rotation leading with Tell Finch couch, service-worker cache stamp p143, and checklist roll to Phase 143. Now Playing drift: the Dec 22 checker lines are already in the Phase 142 file, parts/data.js is byte-identical to the assembled data segment with drift +0 bytes, and no newer checker refresh is on file, so no checker claim is invented and no film or stream data moves in this phase. Every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding; push sender still not deployed. Built locally only, nothing pushed. This file is 874,184 raw bytes and 232,122 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 619 ms, parse allowance about 131 ms, combined before render about 750 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 54,984 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 867,311 to at most 874,184, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, same strength, no pin weakened, the Dec 22, 2026 date pins roll to Dec 23, 2026 at exact counts with the fallback stream pins moving from the Dec 22 film to the Dec 23 film, the Now Playing checker pins stay on Dec 22 because the checker lines did not move, and the storage key allowlists gain the one named additive key cd_finch_feedback in all 48 lists, so any other new key still fails. Verified by validate-v2.js section 160, gate in section 43.

Size by section: head 137,529, data 99,694, middle 1, app 636,909, tail 17, script tags 34 bytes. Total 874,184 bytes raw, 232,122 bytes gzip. Phase 143 net +6873 bytes over the previous file (867,311 bytes, Phase 142 built locally Dec 22, 2026, not pushed).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 144: Second note couch

Dec 23, 2026, America/Chicago: Phases 142 and 143 are live at commit ba502813, the live file is 874,184 bytes, and the baseline suite that day is 3,396 PASS and 0 FAIL across the eight harnesses with TZ=America/Chicago, same day, so no date surface moves in this phase. This phase takes the top clean denominator from the Phase 143 review queue item 17, the two Tell Finch residuals a reviewer named and deliberately did not widen into the layer fix: with no player picked, the sheet context line and the exact text carried a blank player, and saving the identical note again after closing and reopening the sheet filed a second queue item, because opening the sheet resets the saved-text guard. Both are fixed in the dock logic only. The player fallback now reads nobody yet, so the context line, the exact text preview, and the stored queue item all name the missing player plainly instead of leaving a blank, and a session guard remembers the last exact text that actually saved, so the identical note typed again after close and reopen is refused as already saved and queued, the box clears, the preview keeps showing that exact text, and copy or share still hands it over without filing a second copy. A note whose save failed because the browser would not store it is never marked filed, so closing, reopening, and retyping that note still retries the save instead of being blocked as a duplicate, the queue tail match persists the visit-only copy once instead of filing it twice, and the words are never trapped behind the guard. A different screen, night, player, or wording makes a different exact text and still files normally, because the guard matches the whole exact text, context included. No new storage key: the existing additive cd_finch_feedback key is still read and written in exactly two places, counts and text stay local only, and no Firebase data, config, rules, database version, host, login, tab, or storage-format surface was touched. The 320 CSS px compact bar residual from Phase 142 stays queued on purpose: at that width the bar inner width computes to about 228 CSS px, the do-over icon holds 44 and the four row-two gaps hold 32, leaving about 38 CSS px per text button when both the do-over token and back-to-tonight are present, under the 44 tap width; wrapping row two at small widths would add a row and heighten the bar in exactly the squeezed case the compact bar fixed, and a gap and font squeeze still lands under 44 with label overflow risk, so neither is clean without device evidence, and the roughly 393 CSS px layout and tonight's poster are untouched either way. The fallback tonight.html is rebuilt for Wednesday, December 23, 2026 from the same film data, the last verified line and static bug link already name Dec 23, 2026 and do not move, and the stamp, whatsNew rotation leading with Second note couch, service-worker cache stamp p144, and checklist roll to Phase 144. Now Playing drift: the Dec 22 checker lines are already in the Phase 143 file, parts/data.js is byte-identical to the assembled data segment with drift +0 bytes, and no newer checker refresh is on file, so no checker claim is invented and no film or stream data moves in this phase. Every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding; push sender still not deployed. Built locally only, nothing pushed. This file is 874,458 raw bytes and 232,156 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 619 ms, parse allowance about 131 ms, combined before render about 750 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 55,258 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 874,184 to at most 874,458, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, same strength, no pin weakened, the whatsNew copy pins shift one position at exact counts with Newer retry couch dropping out, the stamp, service-worker, cache, checklist, and host allowlist name pins roll to Phase 144 at exact counts, the section 160 finch context, preview, and queue phase pins roll from 143 to 144 because the dock now stamps Phase 144, and the Dec 23, 2026 date pins, fallback stream pins, Now Playing checker pins, and storage key allowlists do not move, because this phase builds the same day with drift 0 and adds no key. Verified by validate-v2.js section 161, gate in section 43.

Size by section: head 137,523, data 99,694, middle 1, app 637,189, tail 17, script tags 34 bytes. Total 874,458 bytes raw, 232,156 bytes gzip. Phase 144 net +274 bytes over the previous file (874,184 bytes, Phase 143 live at commit ba502813).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.


## Phase 145: Second home couch

Dec 23, 2026, America/Chicago: Phase 144 is live at commit 5260fdd7, the live file is 874,458 bytes, and the baseline suite that day is 3,401 PASS with exactly 1 FAIL across the eight harnesses with TZ=America/Chicago, the assembled parts equality check, because the scheduled checker refreshed parts/data.js at 08:45 CST Dec 23, 2026 after Phase 144 shipped, so the parts no longer assembled to the live file. Every Phase 144 queued item is gated on Daniel console taps, renderer or device evidence, a checker run, a secrecy-boundary or behavior decision, or real nights, except the checker item itself, and the Dec 23 checker run landed, so this phase carries it honestly and takes the one stream lag its record update proves. The Dec 23, 2026 update in the verified streaming record corroborates fuboTV alongside Disney+ for Dec 25, by Reelgood updated Dec 22, 2026 and a JustWatch and TMDB read Dec 23, 2026, while the app still named Disney+ only, so the Dec 25 where-to-watch line now names Disney+ and fuboTV, its second subscription home, in the record wording, two days before Christmas Day instead of on it. The Dec 24 and Dec 26 to Dec 31 lines were checked against the record and already match, so scope stays at that one line, and December STREAM_CHECKED stays Dec 2, 2026, pinned honest for a one-line refresh rather than claiming a full recheck. The Tell Finch dock phase stamp rolls to 145 with the build stamp, so feedback filed from this build names the build it came from. No Firebase data, config, rules, database version, host, login, tab, CSS, or storage-format surface was touched, and no new storage key exists. The fallback tonight.html is rebuilt for Wednesday, December 23, 2026 from the same film data, the last verified line and static bug link already name Dec 23, 2026 and do not move, and the stamp, whatsNew rotation leading with Second home couch, service-worker cache stamp p145, and checklist roll to Phase 145. Now Playing drift: the scheduled checker refreshed parts/data.js at 08:45 CST Dec 23, 2026 after Phase 144 shipped, drift -95 bytes, the Dec 23 checker lines with 11 matches equal to now-playing.json are carried in honestly and never reverted, and no checker claim beyond that record is invented. Every still-hidden Mystery Night stays masked on every surface, with the pushed paperwork pin from Phase 110 still holding; push sender still not deployed. Built locally only, nothing pushed. This file is 874,409 raw bytes and 232,124 gzip bytes (gzip measured with node zlib gzipSync at level 6): wire about 619 ms, parse allowance about 131 ms, combined before render about 750 ms against the 2,000 ms dual-gate budget, raw ceiling 900,000 and gzip ceiling 262,144. The 800KB warning line was crossed in Phase 97 and stays crossed, by 55,209 bytes now; the warning line is a warning, not a ceiling, both dual-gate ceilings hold with room, and neither line was moved, because moving either is Daniel's decision. Harness regression pins moved, named plainly: the Phase 95 byte-diet size pin rolls from at most 874,458 to at most 874,409, the exact current size, so silent growth past this phase still fails until a later phase rolls it on purpose, same strength, no pin weakened, the whatsNew copy pins shift one position at exact counts with Compact bar couch dropping out, the stamp, service-worker, cache, checklist, and host allowlist name pins roll to Phase 145 at exact counts, the Now Playing checked pins roll from Dec 22 to Dec 23 at exact counts because the checker refresh is carried in, the section 160 and 161 finch context, preview, and queue phase pins roll from 144 to 145 because the dock now stamps Phase 145, the film array identical check gains one normalized field, the Dec 25 stream line, with section 162 pinning its exact new string, and the Dec 23, 2026 date pins, fallback stream pins, and storage key allowlists do not move, because this phase builds the same day and adds no key. Verified by validate-v2.js section 162, gate in section 43.

Size by section: head 137,561, data 99,607, middle 1, app 637,189, tail 17, script tags 34 bytes. Total 874,409 bytes raw, 232,124 bytes gzip. Phase 145 net -49 bytes over the previous file (874,458 bytes, Phase 144 live at commit 5260fdd7).

Built by Finch for Daniel Marlin and Keller Davis, December 2026.

