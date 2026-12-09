# Sci-fi Book Club handoff

Updated: 2026-12-09 (America/Los_Angeles)

## Publication confirmation — December 9, 2026

The reviewed book-club update was published to `main` in commit `8d02562f2d92722d74698bdc579caca7197bca86`. It includes the backlog reconciliation, Tuf Voyaging record, no-active-poll context, and the Current Poll label color refinement. The live Current Poll page returned HTTP 200 and contains the released Next poll panel with Length, Starts, and For rows. No further user action is needed for this release.

Task-specific Signal pin request: provide a simple message containing the public Meetup Group, Reading List, Current Poll, and Book Backlog links, and omit the unlinked admin page.

## December 9, 2026 — Backlog reconciliation and next-update automation

The user identified a workflow defect: books selected in a closed poll and moved to the Reading List must leave the public Book Backlog, while their canonical/admin records, poll history, covers, links, and Reading List entries remain preserved. This recurring rule is now saved in AGENTS.md and docs/book-club-data-workflow.md. B22 The Employees and B26 The Machine Stops are now `Excluded` for public backlog filtering, with their January 15, 2027 Reading List records unchanged.

The user requested a recurring automation for the Sunday immediately after each third-Friday meetup, beginning December 20, 2026: update the Reading List locally in preview-only mode, do not publish, and prompt for a new Signal transcript so suggestions from during or after the meetup can be reconciled into the next poll and backlog. This is separate from the recurring second-Friday poll-start reminder. The automation must stay in this existing Local chat and must not create a new chat or publish changes. Because the Sunday after a third-Friday meetup can be the third or fourth Sunday, the scheduler checks both monthly candidate Sundays and stays quiet unless the previous Friday was the club's third-Friday meetup. The scheduler card was prepared with a 9:00 AM America/Los_Angeles start and still requires the app's confirmation step to become active.

## December 9, 2026 — Current Poll placeholder redesign

Task-specific design instruction: keep the no-active-poll heading and the two existing Signal/backlog panels, but present the three explanatory data points in their own compact framed panel with labeled rows for poll length, meetup date, and start timing. This is a local preview-only website change and does not authorize publication.

The user's exact preferred row order and wording are now: Next poll; Length: Medium books (200–399 pages); Starts: After December 18th, 2026; For: February 19th, 2027 meetup. The local preview has been updated accordingly and remains unpublished.

The three summary labels, Length, Starts, and For, use the same white as the panel title; links remain light blue. This is a local preview-only styling adjustment and does not authorize publication.

The user then explicitly authorized publication without another preview pass. This is a one-off release instruction for the already-reviewed Current Poll refinement; it does not change the recurring preview-before-publication rule.

## Publication and Signal handoff (December 9, 2026)

The user approved publication of the reviewed Current Poll no-active-poll update. The January 15, 2027 poll was closed on Friday, December 4, 2026. The Employees is the primary read and The Machine Stops is the optional companion, with 5 votes each. The user expects to miss the December 18, 2026 meetup because of holiday travel; this is one-off messaging context, not public site data or a recurring workflow rule.

Published to `main` in commit `6af00a6c8a0134ad8451b7dec0317c1361222996` on December 9, 2026. The live Current Poll, Reading List, Book Backlog, and Admin routes returned HTTP 200 and the live Current Poll content was verified.

The closing results message and a separate optional travel note are saved in `docs/book-club-signal-options.md`. The user will post them in Signal; the assistant does not send messages.

## Current Poll no-active-poll context mockup (December 9, 2026)

Task-specific unpublished page refinement: the no-active-poll Current Poll state now presents one concise message instead of a redundant date banner. It says the next poll is a Medium poll for 200–399-page books, will choose one book for the February 19, 2027 meetup, and will start after the December 18, 2026 meetup so that discussion suggestions can still be included. It invites suggestions in the Signal chat and links to the Book Backlog for previous suggestions. The Medium label is a task-specific planning assumption, not a new recurring rule. No canonical book data or publication state changed. Preview review is required before publishing.

## January Short poll closure and Tuf Voyaging intake (December 4, 2026)

The January 15, 2027 Short poll is closed. The Employees and The Machine Stops tied with 5 votes each. The Employees is recorded as the primary January read; The Machine Stops is recorded as the optional companion. Both are grouped under the same January 15 meetup in the Reading List, and the Current Poll page now uses the next third-Friday placeholder, February 19, 2027, with no books selected yet.

The supplied Signal transcript's latest message checkpoint is November 30, 2026 at 12:20 PM; timezone was not provided. This is distinct from the processing date of December 4, 2026, America/Los_Angeles. The displayed January poll counts were 5, 2, 3, 4, 5, 2, 3, and 1 in the website's existing order; after the user's closure confirmation, all eight counts are recorded as final poll history. The Ice Owl is a duplicate of B25. Tuf Voyaging is the one genuinely new suggestion, added as B27 by George R. R. Martin. Discussion of the expanded Beggars in Spain novel and The Hemingway Hoax is reading-status chatter, and Balefire is venue logistics, not book data.

B27 is a Long eligible backlog record using the Gollancz paperback ISBN 9780575118676 at 448 pages, with a repository-hosted publisher cover, Wikipedia, Goodreads, and a specific Publisher Site link. Current eligible planning counts are Short 8, Medium 10, and Long 3; no band exceeds Signal's 10-entry limit. No contributor names or raw transcript text are public.

The copyable closing message is saved in `docs/book-club-signal-options.md`. The local update is unpublished and still requires the user's preview review before any push, merge, deployment, or publication.

## Meetup planning by length band (saved November 22, 2026)

The page-count bands now describe the meetup plan as well as the poll grouping: a Short plan may select two or three books to reach roughly 200 combined pages for one meetup; a Medium plan selects one book for one meetup; and a Long plan selects one book across multiple explicit third-Friday meetup dates. Future poll reconciliation must support multiple Short selections and multi-date Long reading spans. The current January Short poll remains unchanged by this planning clarification.

## Signal poll size guardrail (saved November 21, 2026)

Signal polls support at most 10 entries. For poll planning, count currently eligible records by page-count band: Short is under 200 pages, Medium is 200–399 pages, and Long is 400 pages or more. The current canonical counts are Short 8, Medium 10, and Long 2. No category currently exceeds the limit. If a category exceeds 10, warn the user and decide the solution together for that poll rather than silently trimming or splitting it.

## Short Current Poll publication (November 23, 2026)

The January 15, 2027 Current Poll contains the eight currently eligible Short books in ascending page-count order, with title A–Z as the tie-breaker: B26, B25, B01, B02, B22, B21, B05, and B06. The shared formatter generated eight complete Signal options in the same order, plus a poll title and follow-up message in `docs/book-club-signal-options.md`. The reviewed update was published to `main` in commit `5d149256ffa538c91661a39796628c28f0d63af0` and verified live at `https://mike-vais.pages.dev/book-club/` on November 23, 2026. No poll results or votes have been recorded.

## Signal transcript import checkpoint (received November 21, 2026)

The user pasted the next Signal export in this Local chat. The latest section is labeled “Yesterday”; its date is resolved as **2026-11-20** from the export’s explicit “Friday, November 20, 2026” meetup heading and the surrounding message sequence. The final message time is not shown, and the transcript provides no timezone. Processing date is separately **2026-11-21, America/Los_Angeles**. Use the November 20 date as the next checkpoint, with a small overlap if the next export begins near that date; do not invent a time or timezone.

### Extraction and reconciliation

- New suggestions requiring source research before canonical records are added: *January Fifteenth* by Rachel Swirsky; *On the Calculation of Volume* by Solvej Balle; *The Employees* by Olga Ravn; *The Devourers* by Indra Das; *Childhood’s End* by Arthur C. Clarke; and *The Ice Owl*, whose author and exact work are not identified.
- The earlier unresolved *The Machine Stops* by E. M. Forster remains pending from the prior checkpoint. No contributor identities or raw chat text are being added to public data.
- Existing or non-suggestion references were deduplicated: *Beggars in Spain*, *The Hemingway Hoax*, and *We* already have records; *The Peripheral* and *Pluribus* were discussion about screen/book media, not nominations in this excerpt. Venue planning and meetup logistics were not imported as book data.
- The November 20 meetup occurred. B03 *Beggars in Spain* remains the discussed novella, with the expanded novel optional; B04 *The Hemingway Hoax* remains the optional companion. Both are now moved from current reading to Reading List history for November 2026. B10 *There Is No Antimemetics Division* is promoted to current reading for the December 18, 2026 meetup.
- No new poll was posted or closed in this transcript. The verified December result remains *There Is No Antimemetics Division* with 5 votes, and the January 15, 2027 Current Poll placeholder remains bookless until options are selected.
- The transcript includes a short-read suggestion cluster but does not establish a January poll selection, vote counts, or a new meetup date. Exact metadata, edition counts, covers, and verified links remain unresolved for the new suggestions.

The six new suggestions and the carried-over *The Machine Stops* record have now been researched and added canonically as B20–B26. Each has a source-backed synopsis, single-number edition page count, form, cover, and verified links where available. The *On the Calculation of Volume* suggestion is normalized to the English Book I volume because that is the separately published English edition researched. *The Machine Stops* is recorded as a Short Story, a deliberate extension of the controlled form vocabulary for a genuinely different structure.

### Research and canonical admin update (completed November 21, 2026)

- B20 *January Fifteenth* — Rachel Swirsky; Macmillan paperback ISBN 9781250198945; 240 pages; Novella; 2022; publisher page retained.
- B21 *On the Calculation of Volume (Book I)* — Solvej Balle; New Directions paperback ISBN 9780811237253; 160 pages; Novel; original Danish publication 2020; English Book I normalization and translation context recorded.
- B22 *The Employees* — Olga Ravn; New Directions paperback ISBN 9780811234825; 144 pages; Novel; original Danish publication 2018; translated-by and award-shortlist context recorded.
- B23 *The Devourers* — Indra Das; Penguin Random House paperback ISBN 9781101967539; 320 pages; Novel; 2015; Lambda Literary Award context recorded.
- B24 *Childhood’s End* — Arthur C. Clarke; Del Rey paperback ISBN 9780345444059; 256 pages; Novel; 1953; the edition note records the 2001 paperback context.
- B25 *The Ice Owl* — Carolyn Ives Gilman; Phoenix Pick paperback ISBN 9781612421100; 44 pages; Novella; 2011; official author and award-source context resolves the previously unknown author.
- B26 *The Machine Stops* — E. M. Forster; Start Classics ebook ISBN 9781681460277; 34 pages; Short Story; 1909; the edition note records that collected and illustrated editions vary.
- Covers were cached into repository assets with source URLs, rights notes, retrieval metadata, and checksums. B20, B21, and B23–B25 use ISBN-matched Open Library covers; B22 and B26 use verified publisher-hosted source images because the corresponding Open Library ISBN cover endpoints were unavailable.
- The exact Signal descriptions were checked against the individual 40-character description budgets and the 100-character complete-option limit. No current poll books were selected, so the January 15, 2027 Current Poll page remains a bookless placeholder.

### Local preview and checks

The unpublished preview is running at `http://127.0.0.1:4196/book-club/` with Reading List at `/book-club/reading/`, Backlog at `/book-club/backlog/`, and Admin at `/book-club/backlog/admin/`. Build and static checks passed with 0 current-poll cards, 20 eligible backlog cards, and 26 admin records. Link tests (6/6), image verification (26/26), and cover-workflow tests (4/4) passed. Responsive Chromium checks had already passed for the four book-club routes before this data-only expansion; the new records are included in the same generated routes. No push, merge, deployment, or publication occurred.

## Exact poll-closing Signal template (saved 2026-10-23)

The user revised and approved the exact recurring template, including line breaks, quoted winner title, and rocket emoji:

Our poll for {MEETUP DATE} meetup is closed. The winner, with {VOTES} votes:
"{WINNING BOOK}"

I'll start the next poll for {NEXT MEETUP DATE} meetup in a few weeks. Drop your book suggestions here in the chat 🚀

This supersedes the earlier no-emoji wording for poll-closing messages.

## Poll-closing message and poll-start reminder update (saved 2026-10-23)

The user clarified that poll-closing Signal messages should not recap suggestions, to avoid confusion or errors. They should remain plain and casual and include only the closed-poll result, winner and vote count, meetup date, and when the next poll will start if known. A separate active heartbeat reminder now runs in this existing Local chat on the second Friday of each month, one week before the third-Friday meetup, prompting the user to start the next poll. It does not create extra chats or publish anything.

## Approved poll-closing Signal format (saved 2026-10-23)

The user approved this style and structure for future poll-closing messages: plain, extremely casual, short sentences, no em dashes, no unsolicited emojis, no filler, and no AI-style sign-off. State that the poll is closed, name the winner and vote count, give the meetup date, and mention next-poll timing when known. Add a suggestions sentence only when new suggestions were actually recognized and added. The user's approved example is preserved in the conversation; future drafts should follow its tone and structure.

## Poll-closing Signal message requirement (saved 2026-10-23)

For every future processed poll or batch update, prepare a separate copyable Signal closing message. It must include the winning book and vote count, its meetup date, and genuinely new suggestions recognized and added. When relevant, include optional companion reading and the next poll's expected date/status. The assistant prepares the message; the user posts it. This recurring requirement is saved in `AGENTS.md` and `docs/book-club-data-workflow.md`.

## Unpublished-change reminder runs in this chat (saved 2026-10-23)

The user requested that the daily Book Club Unpublished reminder not run as a standalone task that creates extra chats. Automation `book-club-unpublished-changes` is now an active daily heartbeat attached to this existing local chat, with the same quiet-unless-actionable behavior. It does not create new chats, modify files, or publish changes.

## Publication completed

The reviewed Reading List refinements were published to `main` in commit `e4cf6712fd90ca195dc6f6b81bb2029811ceffe8`. The live page was verified at https://mike-vais.pages.dev/book-club/reading/ and shows the updated full-width cards, metadata columns, section hierarchy, and date treatment.

## Reading List visual hierarchy review (unpublished)

Completed a full visual pass. Section headers now have stronger size, color, and divider treatment; dates remain prominent but no longer overpower the section labels; the Reading Timeline heading has a clearer boundary; and long titles/metadata wrap safely to prevent crowding. No publication occurred.

## Reading List consistent identity column (unpublished)

Normalized all three Reading List sections so each card begins with the meetup date and optional badge above the cover, followed by title, author, and page count. This removes crowded date/title/page-count relationships and keeps the left column consistent across current, up-next, and history cards. No publication occurred.

## Reading List three-column card hierarchy (unpublished)

Reworked every Reading List card into three visual columns: the left column contains cover, meetup date, title, author, and page count; the middle contains Form, Published, and Synopsis; the right contains Themes, Vibe, and Awards. Section borders and spacing were strengthened, and meetup dates were made more prominent across featured and history cards. No publication occurred.

## Reading List metadata columns and larger history covers (unpublished)

Removed publication year from the author line. Every Reading List card now uses the same two-column metadata structure: Form, Published, and Synopsis on the left; Themes, Vibe, and Awards on the right. Reading-history covers are enlarged to use the full-width layout, with responsive reductions on smaller screens. No publication occurred.

## Reading List full-width card sequence (unpublished)

The Reading List now uses one full-width vertical sequence instead of placing Current Reading and Up Next panels side by side. Reading cards retain the shared public metadata, use larger cover images, and keep the smaller title treatment requested by the user. No publication occurred.

## Shared public metadata on Reading List (unpublished)

Added the same public book information used on poll/backlog cards to every Reading List card: form, publication year, spoiler-free synopsis, themes, vibe, and awards when present. Existing date, status/note, author, page count, covers, and link-free Reading List design remain intact. The details use the existing compact field styling and responsive layout. No publication occurred; local preview review is still required.

## December poll reconciliation and January placeholder (unpublished)

Using the final October 13 poll results recorded in the October 22 transcript checkpoint, There Is No Antimemetics Division won with 5 votes. It is now the December 18, 2026 Reading List Up Next book. All seven December poll books have their final October 13 counts recorded in canonical history, and the current-poll flags are cleared. The Current Poll page now shows the next scheduled meetup, January 15, 2027, with no book cards until the January options are selected. The recurring closed-poll reconciliation and no-books-yet placeholder procedure is saved in `AGENTS.md` and `docs/book-club-data-workflow.md`. No publication occurred.

The daily unpublished-changes monitor was resumed on October 22 after the requested pause interval ended; it remains read-only and does not publish anything.

## Signal transcript import checkpoint (received October 22, 2026)

The pasted transcript's latest message date is October 20, 2026; its time and timezone are not shown. Processing date is October 22, 2026, America/Los_Angeles. The final December poll results are explicit: There Is No Antimemetics Division — 5; A Wizard's Guide to Defensive Baking — 4; The Ministry of Time — 4; The Black Cloud — 3; The Divine Gardener's Handbook — 3; Infernal Desire Machines of Dr. Hoffman — 1; The Windup Girl — 0. The poll was posted as final results after the user announced it would close the following evening; the website reconciliation is recorded in the section above.

The transcript confirms the October 16 Left Hand of Darkness discussion occurred, the November 20 meetup is Beggars in Spain with optional reading of The Hemingway Hoax, and the longer Beggars novel is optional after Book 1 / the novella. A new suggestion, The Machine Stops by E. M. Forster, was made during the October 16 discussion; it is not yet reconciled into canonical data. The earlier “Beggars in Space” message was corrected in chat as an autocorrect error, not a new work. Additional status notes include members already having read The Ministry of Time and a member choosing optional Beggars material; these do not change poll selection by themselves. No new cover, metadata, or page-count research was authorized in this intake.

## Daily unpublished-changes monitor pause and resumption (current task)

On October 19, 2026, the user asked to pause the daily unpublished-changes reminder while the November poll closed and results were collected. The automation was paused through Wednesday morning, October 21, then resumed on October 22 after the poll reconciliation. No publication is authorized by this monitor.

## November reading grouping correction (unpublished)

The user clarified that Beggars in Spain and The Hemingway Hoax are both November selections. The Hemingway Hoax now shares the `current` Reading List state with Beggars in Spain, while retaining its `Optional` label. The Reading List renders both November books together under Currently reading; Up Next shows a concise not-yet-selected state because the December poll is unfinished. This supersedes the earlier single-primary/one-up-next arrangement recorded below. This task-specific correction also establishes the recurring grouping rule saved in `AGENTS.md` and `docs/book-club-data-workflow.md`. No publication occurred.

## Reading List schedule transition (unpublished)

On October 19, 2026, the October 16 meetup is past. The Left Hand of Darkness (B18) moved from current to read/history, and Beggars in Spain (B03) became the current primary read for the November 20 meetup. Its card is labeled `Full Novel Optional` to clarify that the voted novella is the planned discussion read while the expanded novel is optional. The Hemingway Hoax (B04) remains the optional companion card and now uses the shorter `Optional` label. This transition and the date-aware promotion rule are saved as recurring book-club workflow guidance; no publication occurred.

## Daily unpublished-changes monitor

The user requested a daily local monitor so unpublished project changes are not forgotten. Automation `book-club-unpublished-changes` is active and runs daily at 9:00 AM local time. It stays silent when no actual unpublished source, data, documentation, or website changes are detected; when changes exist, it sends a brief reminder with the relevant scope. It ignores transient preview screenshots/caches and is not authorized to modify, push, merge, deploy, or publish anything.

## Beggars in Spain novella page-count inquiry (current task; no site changes)

The user explained that the first section of the expanded novel is the original novella and that the remainder should be treated as an optional read. They reported 78 e-reader pages for that first section and asked whether the site’s 100-page novella count is accurate. No site or canonical dataset changes are authorized in this task. Research indicates that 100 pages is a valid edition-specific count for the standalone novella, while the original 1991 Axolotl/Pulphouse edition is cataloged at 104 pages and other digital editions at 91 pages. The current 100-page display remains unchanged pending any later decision.

## Current poll wording and optional-read badge (unpublished)

The user requested two task-specific visual refinements: change the Current Poll banner from “Polling for December 18, 2026 meetup” to “VOTING FOR December 18th, 2026”, and make “Optional Read” more noticeable for The Hemingway Hoax. The generated poll banner now uses the requested wording, and the Hemingway Hoax card places `Optional Read` in a bordered badge beside its November 20, 2026 date. This is saved as current-task scope, not a new project-wide rule. The changes remain local and unpublished pending review.

## Explicit meetup dates (unpublished)

The user requested actual meetup dates instead of month-only labels. The recurring schedule is the third Friday of each month. Canonical data now stores `currentPollDate` as `2026-12-18` and `readingFeed.meetupDates` for every Reading List record: June 19, July 17 and August 21 for the July–August historical span, September 18, October 16, and November 20 for both upcoming reads. The public Current Poll page now shows `December 18, 2026 meetup`; Reading List featured cards and history rows show their explicit date or date span. The July–August pair is a documented derivation from the saved month span and the recurring third-Friday rule.

This is local and unpublished. The live admin route was unreachable from this environment during the task, so the canonical local dataset and generated admin output were used. Build/static checks pass for 7 current cards, 13 eligible backlog books, and 19 admin records; link checks, 19/19 image checks, four cover-workflow tests, cover-loader recovery, and responsive Chromium checks all pass. The visible preview is `http://127.0.0.1:4194/book-club/reading/` with the Current Poll page at `http://127.0.0.1:4194/book-club/`. User review is required before any push, merge, deployment, or publication.

## Reading List publication approval (current task)

The user reviewed the local Reading List visual refinement and explicitly approved publication with “Looks good, go ahead.” This is one-time approval for the scoped Reading List route, schedule/navigation changes, visual CSS fix, generated outputs, and the saved instruction/documentation updates described below. It does not authorize unrelated website changes. Final checks and live verification are required before handing the task back.

## Reading List visual refinement (unpublished)

The user requested a final visual pass based on the attached preview: make the Currently Reading card use its full left-column space with a larger cover, and prevent Up Next text from being obscured by cover images. Updated the Reading List CSS so the current card vertically uses its stretched panel and scales its cover up on larger screens, while retaining compact mobile sizing. Scoped the larger-cover rules to the current card so the two Up Next covers stay within their grid columns and their text remains fully readable. Existing content, data, covers, links, navigation, and unrelated pages are preserved. Build, static, link, image, cover-workflow, and responsive browser checks pass, including a specific Up Next cover/text-overlap assertion. The change remains unpublished and requires preview review.

## Reading-list schedule correction (unpublished)

The latest instruction supersedes the earlier December up-next assumption: the December poll is not finished, so The Ministry of Time no longer has `readingFeed` metadata and does not appear on the Reading List. Beggars in Spain and The Hemingway Hoax are now the two November 2026 Up Next books, with Hemingway retained as the optional read. The generated layout now supports one to four Up Next cards, with the current book on the left and the Up Next panel on the right; the historical timeline excludes all featured books.

Simplified the shared tab labels on Reading List, Current Poll, Book Backlog, and Admin to exactly `Reading List`, `Current Poll`, and `Book Backlog`. Preserved existing book records, covers, external links, IDs, unrelated pages, and the unpublished preview workflow. Local preview remains available at `http://127.0.0.1:4192/book-club/reading/`. Build, static checks, image/link checks, cover-workflow checks, and responsive browser checks all pass after this correction. No push, merge, deployment, or publication occurred.

## Reading-feed implementation prompt draft

On 2026-10-13, the user approved the visual direction for a future reading-feed page and requested standalone prompts for implementing it. This is prompt-drafting scope only; no website files were changed by that request. The approved layout is: Currently Reading on the left and Up Next on the right, with a descending history list below. Featured cards must use the same information pattern as history rows: status label, prominent reading month/year, book title, author plus publication year, and a discrete positive page count. History rows show the same core metadata, with optional-read notes where applicable. Keep navigation centered with Meetup and Signal links at upper right; omit fluff copy, discussion/meetup card labels, and book-detail links. Preserve existing data, covers, links, IDs, design system, unrelated pages, and preview-before-publication workflow. Future implementation requires local preview and review before any push, merge, or deployment.

## Reading-feed implementation (unpublished)

The user authorized implementation of the approved reading-feed mockup on 2026-10-13. Added a generated `/book-club/reading/` route driven by canonical `readingFeed` metadata: The Left Hand of Darkness is currently reading for October 2026; The Ministry of Time is up next for December 2026; Beggars in Spain and The Hemingway Hoax are scheduled for November 2026, with Hemingway marked optional; and We, Children of Time, and Automatic Noodle remain in the descending historical timeline using their saved months. Featured cards and timeline rows consistently show reading month, title, author plus publication year, and single-number page count. Existing local covers are reused; cards have no book-detail links or discussion/meetup labels.

Updated the shared book-club navigation to three centered tabs—Reading Feed, Current Poll, Complete Backlog—with Meetup Group and Vote in Signal actions in the upper-right desktop zone. Mobile navigation is a three-option full-width control. Existing poll, backlog, admin, public JSON, resource links, images, IDs, data, unrelated pages, and admin column positions are preserved.

Generated local preview: `http://127.0.0.1:4192/book-club/reading/` (current poll, backlog, and admin routes remain available on the same port). Static build, static verification, link/form tests, image checks, cover-workflow tests, and full responsive Chromium checks pass. The first cover-workflow run hit an environment-only EPERM in the restricted temp directory; the same four tests passed when rerun outside that restriction. No push, merge, deployment, or publication occurred. User review is still required before remote changes.

## Urgent spoiler-safe synopsis correction

The user reported that the public Divine Gardener synopsis revealed that the protagonist cheated in a contest and asked for an urgent correction before sharing spreads further. Reviewed the seven current-poll synopses and tightened them to setup-level descriptions, removing avoidable outcomes, deaths, hidden identities, and later revelations. Saved this as a recurring public-card quality standard in AGENTS.md and the workflow. Published with the page-count update as `a68d758e1e95b0b05c9c849337cefe4daa09c808`; live current poll, backlog, and public JSON verification returned HTTP 200.

## Page-count correction

The user asked to correct Children of Ruin and The Science Fiction Hall of Fame, Volume One. Both now use 576 pages from identified publisher editions: Pan Macmillan ISBN 9781509865857 and Macmillan ISBN 9780765305374. The former 600 values were representative placeholders inherited from 600+ records, not exact claims. Page-count guidance now requires exact edition verification whenever a reliable source provides it. This is unpublished local work awaiting preview review.

## Unpublished poll-copy revision

The user supplied the poll title `Vote for Dec 18th meetup! These are medium-length books (200-399 pages)` and requested a follow-up explaining that the poll page has fuller book information because the Signal options must be short. The saved follow-up draft is in docs/book-club-signal-options.md. The user also requested a more informative B07 description without the unexplained character name; the local draft now uses `Machines distort a city’s reality`. This revision is unpublished and requires a new preview/review before any publication.

## Current-poll publication approval

The user explicitly authorized publication of the reviewed current-poll update on 2026-10-13: “Go ahead and publish the Current Poll page.” This is one-time approval for the reviewed October 13 Medium-poll release and its saved handoff/documentation changes, not standing permission for future work. Publish through the existing GitHub/Cloudflare history, then verify the live current poll page and preserve unrelated pages.

## Current-poll release published

Published the reviewed release to GitHub main on 2026-10-13 as merge commit `01a216a7e0cb10310712a3733b23b733049ed1e1`, preserving the newer Local-chat routing commit `c2cfa937a0715885899b001ce3f0992635aca9d2`. The live current poll page and public JSON both returned HTTP 200 and showed the reviewed seven-book Medium poll, including The Divine Gardener’s Handbook and The Windup Girl. The live page is https://mike-vais.pages.dev/book-club/.

## Signal copy-button delivery preference

The user liked the preview and requested the Signal options directly in the reply, each ready to copy without manually highlighting a line. Saved this recurring preference in AGENTS.md and the workflow: one complete option per standalone fenced text code block, with labels/counts outside, and no file-link-only handoff. The seven already verified options are unchanged and are being delivered in-chat. This is a presentation-only follow-up; no website/data changes are required. No assistant work remains after delivery; the user can copy each option with its block's Copy button. Website publication still needs explicit approval; positive preview feedback plus this formatting request is not an instruction to publish.

## Current task: Medium-length poll and transcript intake

Routing update: the user moved the transcript to Sci-fi Voting (Local), where processing is working. For future workflow reminders, the first step must be to start in that Local chat and paste/attach the transcript there. The failed cloud intake is superseded; do not ask the user to retry it here.

The user selected all eligible Medium books for the next poll on 2026-10-13. This is current-poll-only scope, not a recurring instruction to make every future poll Medium. Use representative numeric counts of 200–399 pages and existing eligibility logic; exclude read/currently-reading/retired records. Before transcript reconciliation, existing eligible candidates are B07, B08, B09, B10, B11, and B12. Re-evaluate after extracting any new suggestions or status changes.

Recurring instructions saved in AGENTS.md and the workflow: record the latest Signal message date/time as an import checkpoint, summarize extracted changes for quick user review, and proceed with routine work without extra approval. Obtain approval before substantial work involving significant time/usage. Publication still requires a reviewed preview.

Current local draft is based on verified GitHub main 20f41dff79a3e60fb0bc773db491f670d0f42214 in tmp/book-club-release, on local branch codex/book-club-medium-poll. No remote writes are authorized before preview review. The root project originally has an empty/untracked Git checkout; do not reset it or publish a replacement root commit.

Transcript source: the user pasted the actual excerpt after download_file proved unavailable in this runtime; no local upload copy was found. The inaccessible upload ID is file_00000000f2d88230aab8a625a2d1c2a2. Use the pasted evidence, not a guessed attachment preview. **Import checkpoint: October 13, 2026 (date only), confirmed explicitly by the user for the final Today header. Time and timezone are unknown.** Processing date is separately October 13, 2026. Include that date's messages with a small overlap for the next import. The sanitized extraction, poll-event key, tallies, date basis, and deduplication rules are saved in docs/book-club-imports.md; no raw chat or contributor identities are saved.

Reconciliation: one new B19, The Divine Gardener’s Handbook by Eli Snow (corrected the supplied Devine spelling using official author/publisher pages). Macmillan's 368-page edition makes it Medium, bringing the poll to seven eligible books: B07, B08, B10, B09, B11, B19, B12 in increasing-page order with title tie-break. B03/B04 are reserved/excluded for the November 20 main/optional reads, not marked completed or retired. B18 remains currently reading for the October 16 discussion. The next poll is for one December 18 read; no voting-mode restriction is invented.

Recorded the October 1 poll's displayed B01–B06 tallies (5, 1, 8, 7, 6, 1) and its October 9 outcome announcement as one verified event. Incremented each prior zero appearance exactly once and added its displayed tally; previous Medium-book history is unchanged. The new poll is not treated as already posted, and B19's unknown prior history remains null. Existing 18 records, representative page counts, covers/link destinations, form labels, metadata, styles, and unrelated pages are preserved except the requested poll/status/history fields. The new verified publisher cover was cached and visually matched; no existing cover was downloaded again.

Task status: transcript extraction, checkpoint, reconciliation, research, cover hosting, generation, copyable Signal options, checks, preview, publication, and live verification are complete and saved. The user's remaining step is to post the prepared poll and follow-up message in Signal; no further assistant work is required for this release.

Unpublished preview: http://127.0.0.1:4191/book-club/ (backlog /book-club/backlog/, admin /book-club/backlog/admin/). Server is running from the history-backed draft checkout (local session 31789). The final draft is also mirrored into the root project after verifying its instruction/history files had no newer edits and its canonical data matched the current-main baseline; future work must not publish that root's empty Git history. The previous sandbox-local server on 4190 is not the review URL.

Copyable poll question, all seven individual options, character counts (94, 99, 98, 97, 82, 91, 89), and an optional post-publication posting message are in docs/book-club-signal-options.md. Every option comes from scripts/book-club-signal.mjs; descriptions have no trailing period and all options fit 100 characters without changing titles/surnames/counts. No voting-mode restriction is assumed from the statement that one book will be selected.

Verification passed: generation/static checks (7 current / 13 eligible / 19 admin), six link/form regression tests, four cover-workflow regression tests, all 19 real local image format/checksum checks, the targeted October 13 preservation/selection/tally assertions, and git diff --check. All original 18 records' unrequested bibliographic fields, existing covers/provenance/links, numeric counts, and earlier history are unchanged; only requested status/history/poll fields differ. Existing code, style, navigation, other website pages, and original assets are unchanged. Offline real Chromium checks passed for current/backlog/admin, 390/900/1440px layouts, all selected resources on separate lines, image/icon decoding, every sorting mode, Jump To anchors, accessible safe links, admin alignment/Signal status, privacy, and mobile overflow. Cover-recovery checks passed. Inspected the desktop preview and new cover; screenshots are ignored under tmp/book-club-release/tmp/book-club-qa/oct13-rendered/.

Sandbox notes: a cover-fixture atomic rename and Chromium's sandbox-local network access were denied. Reran the existing tests and local-only preview/browser checks with scoped execution approval; they passed without changing application code, lowering browser security, or reopening cloud internet configuration. The new cover was rendered locally for visual inspection; only the single new image was fetched.

## Published and verified

On 2026-10-02 the user reviewed the final local preview and explicitly said: "This looks great. you can publish it". This is one-off approval to publish the reviewed combined book-club changes and saved project instructions, not blanket permission for future unreviewed changes. Preserve unrelated pages and remote history. No additional review prompt is required for this already approved release unless reconciliation reveals a material conflict or scope change.

Published the complete reviewed release through https://github.com/MLV415/mike-vais-website/pull/11 (merged), with release commit 670e92be8839b444ca38d0e255b2508751d9095c and merge commit 2e2432fa5b088851a116fdd458515b72268c0559. Reconciled against main df63b000e8e949c2c4923681a3d5d759755e90ef without resetting the original local checkout. The separate history-backed checkout at tmp/book-club-release now tracks main. All generated outputs match the reviewed preview after line-ending normalization; unrelated-path Git diff is empty. PR verification https://github.com/MLV415/mike-vais-website/actions/runs/37045957077 and post-merge verification https://github.com/MLV415/mike-vais-website/actions/runs/37047254719 completed successfully.

Production is https://mike-vais.pages.dev/book-club/ (backlog /book-club/backlog/, unlinked admin /book-club/backlog/admin/, public data /book-club/data/books.json). HTTP 200 responses and normalized bytes match all reviewed pages, JSON, stylesheet, and browser script. All 18 live covers and both icons match their SHA-256 checksums and image MIME types. Unrelated home/about/personal/professional reference pages match unchanged repository content. Real Chromium live checks pass for poll/backlog/admin, covers/icons, separate resource/site rows at mobile/intermediate/desktop widths, canonical forms, all sorting modes, Jump To anchors, navigation, safe accessible links, public/admin separation, and no mobile overflow. Live screenshots are ignored under tmp/book-club-release/tmp/book-club-qa/live/.

New preferences and one-off publication approval are saved in project files and included in the GitHub release; the published AGENTS.md persistence/communication/form/link rules were read back from the exact merge commit. This final publication record is included in a documentation-only follow-up; no reviewed website/data/asset bytes change. Task complete: no remaining authorized assistant work and no required user action. Future changes still require their own preview/review; this is not standing publication approval. The sections below preserve the earlier draft's history and must not override this current published status.

## Latest follow-up: two-line resources and standardized forms

The user's newest recurring preferences are saved in AGENTS.md and docs/book-club-data-workflow.md: Wikipedia then Goodreads on the first line; other resources on a separate line below labeled Author Site and Publisher Site (Book Site reserved for a distinct official book website); standardized structural Form options rather than audience/genre qualifiers or slash variants. This supersedes the previous single-row/short-label presentation, while preserving every saved URL, cover, verification note, and unrelated page.

At that earlier point, the form vocabulary was Novel, Novella, Short Story Collection, Anthology, enforced by scripts/book-club-forms.mjs during generation/static verification. That vocabulary is superseded by the November 21 addition of Short Story for B26. The earlier changes were B04 to Novella, B09 to Novel, and B05's casing to Short Story Collection. The meaningful single-author collection versus edited multi-author anthology distinction and all existing edition/award nuance remain intact. Forms were not inferred from page counts. Source evidence is logged in the changelog.

Task status: implementation, validation, and desktop/mobile inspection complete; no authorized assistant work remains for this follow-up. All new instructions and final results are saved locally. The user's only remaining step is preview review and explicit publication approval if desired. Preview stays at port 4183; nothing committed, pushed, merged, or published.

Confirmed checks: build/static verification; all six public-link/form regression tests; all 18 real local cover checksums/formats; full offline Chromium current/backlog/admin checks including safe links, exact destinations, canonical forms, sorting, navigation/anchors, and no horizontal mobile overflow. Resource/site rows are checked for separate-line placement at 390, 900, and 1440px widths. Inspected focused B03/B05 screenshots at mobile/intermediate/desktop widths. Snapshot comparisons confirm every canonical field except the three intended form labels and selected publicLabel values is unchanged; every asset and unrelated page is byte-for-byte preserved. URLs, cover provenance, page counts, history, and edition/award notes are unchanged. Generated all views from canonical data; admin column order is unchanged. Saved-file readback confirms superseded one-row guidance is absent from current instructions.

## Previous follow-up: author/book links and instruction persistence

The user approved including relevant author or book-specific webpages on cards, explicitly Nancy Kress's saved page, and prohibited generic publisher homepages. Added 13 selected resources across 12 eligible books to the existing compact row, with short Author/Publisher labels and unchanged Wikipedia/Goodreads icons. Both public views and JSON share scripts/book-club-links.mjs; only labels and URLs are exported, not canonical selection flags/research notes. Original references remain in admin data. Binti's old publisher series URL now redirects to the generic Tor homepage and stays admin-only; duplicate regional/author references are not displayed on cards. Nancy's page concerns the related expanded novel, documented in its canonical link note; the original novella record, cover, Goodreads link, and page count are unchanged.

Saved the user's new project-wide recurring instruction in AGENTS.md and the workflow: save every new instruction during the task and confirm it in the reply. Record task-specific scope in HANDOFF.md/history; ask about future repetition if an apparent one-off is ambiguous without silently making it recurring. These instructions are saved locally, not yet published or verified transferred to another device. Earlier optional-author/publisher-admin-only display instructions are superseded by this follow-up; historical changelog entries remain intact.

Task status: implementation, validation, and desktop/mobile visual review complete. Instructions and final handoff are saved locally. No authorized assistant work remains for this follow-up; the user's only remaining step is preview review and explicit approval if publication is wanted. Publication remains unauthorized; the user's positive preview feedback is not an instruction to publish.

Follow-up verification: generation and static checks pass (6 current / 14 eligible / 18 admin); all four public-link regression tests and four cover-workflow tests pass; all 18 real cover formats/checksums pass. Offline Chromium checks confirm both public views and admin, every selected link by record/label/URL, 390/900/1440px layouts, image/icon decoding, navigation/anchors, all five sorting modes, safe accessible links, and no mobile overflow. Cover-recovery regressions pass. Inspected desktop/mobile screenshots and a focused Nancy card screenshot; the Author link has a 32px-high target and visible solid keyboard-focus outline.

Compared SHA-256 hashes against the start-of-task snapshot: all assets, stylesheet, unrelated pages, and generated admin HTML remain byte-for-byte unchanged (81 existing project files unchanged). Canonical data comparison confirms every field outside externalLinks is unchanged, and all original link labels/URLs are preserved. Only verified public-selection metadata was added to 13 saved links. Saved-file readback confirms the persistence rule, relevant-page requirement, and supersession of older display guidance in AGENTS.md/the workflow, with history preserved. QA reports/screenshots are ignored under tmp/book-club-qa/. No commit, push, merge, PR, or deployment occurred.

## Scope

This local project continued the work from the `Sci-fi Voting` chat (`hostId: durable`, `threadId: 01a0f8d1-be04-7662-a4ff-06e92448d01d`). The reviewed release is now published as recorded above; the local preview remains available. Do not push, merge, publish, or change the live site for future changes before their review.

## Saved project instructions reconciled

Loaded the three requested files from `MLV415/mike-vais-website` commit `df63b000e8e949c2c4923681a3d5d759755e90ef` through exact-ref GitHub reads. Reconciled `AGENTS.md` and `docs/book-club-data-workflow.md` into the existing local documents, preserved newer completed-cover/link instructions, and incorporated the source changelog's **Persistent workflow and project communication** decision without replacing any local history.

The project-wide rules now explicitly require completed/remaining/user-action status for every task, completion of authorized remaining work before handoff, and every supplied prompt in a complete standalone fenced code block. They also preserve the single-local-chat workflow, non-invented historical values, responsive presentation, and preview before any push, remote PR, merge, or deployment. The later follow-up above supersedes the reconciliation's optional-author/publisher-admin-only display rule; the approved trailing book-links column remains intact.

This reconciliation is documentation-only and saved locally. The source commit is already a remote shared record, but these reconciled files and the newer website implementation are still unpublished local drafts; they have not been verified as transferred to any other checkout/device. Do not reset, overwrite, or replace the local checkout with the remote commit. Include the reconciled instructions/history in the next separately approved repository update.

Task status: documentation reconciliation complete after saved-file and preservation checks; no remaining authorized implementation for this request; no user action required for the documentation. The combined website preview remains ready for review, and publication still requires explicit approval.

Reconciliation verification: read back all four saved documents, confirmed the imported documentation decision and all pre-existing local changelog history remain present, and compared SHA-256 hashes for all other project files against the pre-edit snapshot. Book data, covers, icons, links, generated preview pages, scripts, styles, and unrelated pages are byte-for-byte unchanged. Static verification still passes (6 poll cards, 14 eligible backlog books, 18 admin records), all 18 local cover checksums pass, and the unchanged preview returns HTTP 200 at port 4183. No checkout reset or publication occurred.

## Previous published state (October 2)

- Canonical admin dataset: 18 records (`data/book-club.json`)
- Public eligible backlog: 14 records (`book-club/backlog/` and `book-club/data/books.json`)
- Current poll: 6 records (`book-club/`)
- Retired records: 0
- Historical additions: B15 *Automatic Noodle*, B16 *Children of Time*, B17 *We*, B18 *The Left Hand of Darkness*
- Page counts remain single positive integers for display and sorting: 160, 600, 200, and 288 for B15–B18
- Existing B01–B14 records, page counts, poll history, images, public design, and unrelated pages are preserved. Old remote cover URLs/source URLs are retained in canonical provenance where a verified source replaced the title lookup.

## Cover and resource-link follow-up (local-only)

The user approved implementation on 2026-10-02 and requested uncluttered cards, preferably with small Wikipedia/Goodreads logos. Publication remains gated on review of the combined local preview.

- All 18 real covers were downloaded from verified publisher ISBN endpoints or specific Open Library IDs/ISBNs, visually checked for title/author, and installed as content-hashed local assets under `assets/book-club/covers/`.
- Canonical covers retain source/rights notes, download URLs, retrieval timestamps, and SHA-256 checksums. Prior remote lookup/source URLs remain in `previousUrl`/`previousSourceUrl` where changed. Google Books returned HTTP 429; verified publisher/library alternatives were used.
- Verified 18 Goodreads and 17 Wikipedia book pages. *Lesser Known Monsters of the 21st Century* has no matching Wikipedia article, so its card has Goodreads only. No missing-link filler or guessed author/search link is shown.
- *Beggars in Spain* uses the original novella cover and Goodreads page. Its Wikipedia overview discusses both the novella and the expanded novel; that distinction is recorded in the admin edition note. Numeric page counts were not changed to match cover editions.
- Public cards show a small Wikipedia/Goodreads icon-and-label row, with locally hosted official favicons, light backplates, descriptive accessible labels, keyboard focus, safe new-tab behavior, and touch-sized targets. The later follow-up adds selected Author/Publisher text links in the same row; unselected references remain canonical/admin-only.
- The admin table has a trailing book-information-links column; its existing columns remain in their prior order. The public JSON includes the same selected reading resources as the cards, with no administrative link-selection/research details.
- The metadata-preservation comparison confirms all 18 records' existing titles, authors, counts, eligibility, poll flags/order, history, synopses, themes, vibe, awards, sources, and unknown historical values are unchanged. Only covers, resource links, verification dates, and B03's clarifying admin edition note changed.

Current preview: `http://127.0.0.1:4183/book-club/`, `/book-club/backlog/`, `/book-club/backlog/admin/`.
Preview server: `npm run dev` with `PORT=4183` (running local session 93020). An older server may still occupy 4173; use 4183 for the combined preview and updated asset MIME types.

## Research completed

The four historical records now have source URLs and paraphrased metadata. The sources are recorded in the canonical JSON and changelog:

- *Automatic Noodle*: Macmillan/Tordotcom
- *Children of Time*: Adrian Tchaikovsky’s official site and the Arthur C. Clarke Award
- *We*: Standard Ebooks
- *The Left Hand of Darkness*: Ursula K. Le Guin’s official site and Penguin Random House

Historical records remain excluded from voting, use `Not applicable` for Signal options, and show `—` for unknown poll-history values. No award claims were added without explicit source support.

## Checks

Run from this project directory:

```text
npm run build:book-club
npm run verify:book-club
npm run verify:book-club:links
npm run verify:book-club:cover-workflow
```

For rendered responsive checks, start the local server with `npm run dev`, then run:

```text
$env:BOOK_CLUB_OFFLINE = "1"
node scripts/verify-book-club-render.mjs
```

The admin preview route is `/book-club/backlog/admin/`. The public routes are `/book-club/` and `/book-club/backlog/`.

This Windows host has bundled Playwright; no package installation was needed. Set `BOOK_CLUB_PLAYWRIGHT_MODULE` to `file:///C:/Users/mikev/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs`, `BOOK_CLUB_CHROMIUM_PATH` to `C:/Program Files/Google/Chrome/Application/chrome.exe`, `BOOK_CLUB_ORIGIN` to `http://127.0.0.1:4183`, and `BOOK_CLUB_OFFLINE=1` for the browser checks. Run `node scripts/verify-book-club-render.mjs` and `npm run verify:book-club:cover-recovery`.

Confirmed checks: build/static verification; four cover-import regression tests; 18/18 local image format/checksum checks; actual Chromium mobile, compressed and desktop rendering; all five sorting modes on public/admin pages; every public Jump To link after sorting; navigation and public/admin separation; local cover/favicon decoding; safe accessible resource links; no mobile horizontal overflow; and transient/permanent/cached cover-loader recovery. Browser checks run with external image traffic blocked and real local covers, not substituted fixtures. Recovery-only tests explicitly use a decoding fixture.

QA screenshots and temporary source research live in ignored `tmp/book-club-qa/`. They are not website publishing inputs. Repository guidance now persists the resumed cover/link workflow and mandatory preview-before-publication review gate.

## Repository/publication caution

This project was restored into an initially empty local Git repository; its website files are currently untracked and there is no configured remote or commit history. Do not treat it as an ordinary ahead-of-main checkout or push a replacement root commit. After explicit publication approval, compare against the latest `MLV415/mike-vais-website` history, carry the reviewed scoped changes onto that history, preserve any newer remote changes, and publish through the existing GitHub/Cloudflare workflow. No remote was added and no commit, push, merge, PR, or deployment was made during this task.

## Review gate

The user reviewed and explicitly approved this release, which is now published and verified. New changes must be previewed and approved before push, merge, or deployment. Preserve the original local preview and use current remote history for future releases.
