# Sci-Fi Book Club change log

## 2026-12-09 — Publish backlog and Current Poll update

- Published the reviewed local changes to `main` in commit `8d02562f2d92722d74698bdc579caca7197bca86`.
- The live Current Poll page returned HTTP 200 and includes the no-active-poll Next poll panel with the Length, Starts, and For rows; the three labels use the panel-title white while links remain light blue.

Task-specific handoff preference: the Signal pin message should include the public Meetup Group, Reading List, Current Poll, and Book Backlog links, with no admin link.

## 2026-12-09 — Keep selected books out of the public backlog (unpublished)

- Corrected the poll-closing workflow so books selected for a Reading List meetup are marked `Excluded` in canonical data after they are promoted from a poll; this removes them from the public backlog without deleting their canonical/admin records or changing their poll history, covers, links, or Reading List cards.
- Applied the correction to B22 *The Employees* and B26 *The Machine Stops*, both selected for the January 15, 2027 meetup. B26 remains explicitly optional.
- Saved this as a recurring workflow rule in AGENTS.md and docs/book-club-data-workflow.md. The update remains unpublished until the required local preview review is complete.

## 2026-12-09 — Make the no-active-poll message scannable (unpublished)

- Replaced the single upper paragraph with a third compact framed panel containing labeled rows for poll length, meetup date, and poll start timing.
- Preserved the existing Signal suggestion and Book Backlog panels below it. This is a local preview-only design change pending review.
- Revised the panel to the user's exact order and wording: Length, Starts, For; “After December 18th, 2026” is shown without the extra explanatory clause.
- Set the Length, Starts, and For labels to the panel-title white while preserving light-blue link styling.

The user explicitly authorized publication without another preview pass for this already-reviewed refinement. This is task-specific and does not supersede the recurring preview-before-publication rule.

## 2026-12-09 — Schedule recurring post-meetup preview updates

- Saved the user's revised request for a recurring update on the Sunday immediately after each third-Friday meetup, beginning December 20, 2026: reconcile the Reading List in local preview-only mode, do not publish, and prompt for a new Signal transcript so suggestions from during or after the meetup can be included in the next poll and backlog update.
- This task is separate from the recurring second-Friday poll-start reminder. Because the Sunday after a third-Friday meetup can be the third or fourth Sunday, the scheduler checks both monthly candidate Sundays and stays quiet unless the previous Friday was the club's third-Friday meetup. The scheduler card uses a 9:00 AM America/Los_Angeles start and still requires the app's confirmation step to become active.

## 2026-12-09 — Publish reviewed poll closure and Current Poll placeholder

- The user approved publication of the reviewed local set, including the closed January poll reconciliation, Tuf Voyaging backlog record, no-active-poll context, generated pages, and saved documentation.
- Saved the final Signal results message with the next-poll timing after the December 18 meetup. Saved the user's one-off optional travel note separately; it is not public site data or a recurring instruction.
- Published to `main` in commit `6af00a6c8a0134ad8451b7dec0317c1361222996` and verified the live Current Poll, Reading List, Book Backlog, and Admin routes returned HTTP 200. The live Current Poll copy was checked for the no-active-poll message, Medium band, December 18 start timing, and backlog link.

## 2026-12-09 — Improve no-active-poll context (unpublished)

- Simplified the Current Poll no-active-poll state by removing the redundant date banner. The remaining message identifies a task-specific Medium poll (200–399 pages, one book) for the February 19, 2027 meetup and says it will start after the December 18 meetup so discussion suggestions can still be included.
- Added a direct Signal chat suggestion prompt and a Book Backlog link for previous suggestions.
- Preserved all canonical book data, the explicit schedule, current no-books-yet state, and unrelated pages. This is a local preview-only refinement pending review.

## 2026-12-04 — Closed January Short poll and added Tuf Voyaging (unpublished)

- Reconciled the January 15, 2027 Short poll after closure: The Employees and The Machine Stops tied with 5 votes each. The Employees is the primary read and The Machine Stops is the optional companion; both are scheduled together for the January 15 meetup.
- Recorded the final poll history for B22 and B26, cleared the current-poll selection, and moved the Current Poll placeholder to the next third-Friday meetup, February 19, 2027. The placeholder copy now derives its month label from the canonical date.
- Added genuinely new suggestion B27, Tuf Voyaging by George R. R. Martin, using the Gollancz paperback ISBN 9780575118676 at 448 pages. Added source-backed synopsis, metadata, Wikipedia/Goodreads links, a specific Publisher Site link, and a repository-hosted cover with retrieval metadata and checksum.
- The Ice Owl was reconciled as the existing B25 duplicate. Beggars in Spain, The Hemingway Hoax, and Balefire discussion were not imported as new book records.
- Recorded the pasted Signal checkpoint as November 30, 2026 at 12:20 PM with timezone unavailable; processing date is December 4, 2026, America/Los_Angeles. After the user's closure confirmation, all eight displayed counts were recorded as final poll history: 5, 2, 3, 4, 5, 2, 3, and 1 in the poll's displayed order.
- Current eligible planning counts are Short 8, Medium 10, and Long 3. No category exceeds the 10-entry Signal limit.
- Regenerated the Current Poll, Reading List, Book Backlog, Admin, and public data outputs. The closing Signal message is saved in `docs/book-club-signal-options.md`. This remains unpublished pending review.

## 2026-11-23 — Published January Short poll

- Published the reviewed January 15, 2027 Current Poll, researched backlog records, repository-hosted covers, generated pages, and saved workflow documentation to `main` in commit `5d149256ffa538c91661a39796628c28f0d63af0`.
- Verified the live Current Poll page at https://mike-vais.pages.dev/book-club/ shows the January date and the eight Short poll books. No poll results or votes have been recorded.

## 2026-11-22 — Meetup planning by length band

- Saved the recurring planning rule that Short books may be selected two or three at a time to reach roughly 200 combined pages for one meetup, Medium polls select one book for one meetup, and Long selections are scheduled across multiple explicit third-Friday meetup dates.
- Updated poll-closing and Reading List reconciliation guidance to support multiple Short selections and multi-date Long plans. The current January Short poll was not changed by this clarification.

## 2026-11-21 — Signal poll size guardrail

- Saved the recurring rule that Signal polls may contain at most 10 entries.
- Before preparing a poll, count currently eligible books in three page-count bands: Short under 200 pages, Medium 200–399 pages, and Long 400 pages or more. Warn the user if any band exceeds 10 entries and decide the solution together for that poll; do not silently trim or split the options.
- Current canonical planning counts are Short 8, Medium 10, and Long 2. No category currently exceeds the limit.

## 2026-11-21 — Prepare January Short poll (unpublished)

- Set the January 15, 2027 Current Poll to the eight currently eligible Short books under 200 pages: B01, B02, B05, B06, B21, B22, B25, and B26, in page-count order.
- Generated the eight complete Signal options with the shared formatter, plus the poll title and current-poll-page follow-up message, in `docs/book-club-signal-options.md`.
- No poll results, posting, publication, or votes were recorded. This remains unpublished pending review.
- Reordered the canonical poll order and saved Signal options by ascending page count, with title A–Z as the tie-breaker: 34, 44, 50, 104, 144, 160, 184, and 192 pages. This is now the recurring poll-option ordering rule.

## 2026-11-21 — Signal transcript checkpoint and November reading-state transition

- Recorded the pasted transcript’s latest checkpoint as 2026-11-20, resolved from the export’s explicit Friday, November 20, 2026 meetup heading; the final message time and timezone are unknown. Processing date is 2026-11-21, America/Los_Angeles.
- Extracted six new suggestions for later source research: *January Fifteenth* by Rachel Swirsky, *On the Calculation of Volume* by Solvej Balle, *The Employees* by Olga Ravn, *The Devourers* by Indra Das, *Childhood’s End* by Arthur C. Clarke, and *The Ice Owl* with author unresolved. Carried forward the prior unresolved *The Machine Stops* by E. M. Forster.
- Confirmed the November 20 meetup occurred and moved B03 *Beggars in Spain* and optional B04 *The Hemingway Hoax* from current reading to Reading List history. Promoted B10 *There Is No Antimemetics Division* to current reading for December 18, 2026.
- No new poll result or vote history was present. The December winner and January 15, 2027 no-books-yet poll placeholder remain unchanged.
- No new canonical suggestion rows were added before research; incomplete metadata, covers, and links are not shipped as manual-review records.
- Completed source research and canonical admin updates for B20–B26. B20 *January Fifteenth* is a 240-page Macmillan paperback novella; B21 *On the Calculation of Volume (Book I)* is a 160-page New Directions paperback novel; B22 *The Employees* is a 144-page New Directions paperback novel; B23 *The Devourers* is a 320-page Penguin Random House paperback novel; B24 *Childhood’s End* is a 256-page Del Rey paperback novel; B25 *The Ice Owl* is a 44-page Phoenix Pick novella by Carolyn Ives Gilman; and B26 *The Machine Stops* is a 34-page Start Classics ebook short story by E. M. Forster. ISBN/edition context and source-backed metadata are recorded in canonical admin data.
- Cached all seven new cover assets with source URLs, rights notes, retrieval metadata, and checksums. The Machine Stops required a publisher-hosted image after its Open Library ISBN cover endpoint was unavailable; The Employees likewise uses the verified New Directions source image.
- Extended the controlled structural form vocabulary with `Short Story` for B26, a source-backed structure distinct from Novel, Novella, Short Story Collection, and Anthology. Updated the project guidance and workflow documentation accordingly.
- Local build/static checks passed with 0 current-poll cards, 20 eligible backlog cards, and 26 admin records. Link tests (6/6), image verification (26/26), and cover-workflow tests (4/4) passed. Preview remains unpublished at `http://127.0.0.1:4196/book-club/`.

## 2026-10-26 — Internal instruction updates do not require permission

- Saved the user's standing instruction that the assistant may update internal project guidance, workflow documentation, handoff notes, and changelog entries without asking permission first.
- This does not change the existing preview and review requirement for public website changes or publication.

## 2026-10-23 — Update exact poll-closing Signal template

- Saved the user's exact template with its wording, line breaks, quoted winner title, and rocket emoji.
- This supersedes the earlier no-emoji wording for this message type; suggestions are still not recapped.

## 2026-10-23 — Simplify poll-closing messages and add poll-start reminder

- Removed suggestions recaps from the recurring poll-closing Signal message format.
- Added active heartbeat automation `book-club-poll-start-reminder` in the existing Local chat for the second Friday of each month, one week before the third-Friday meetup.
- The reminder only prompts the user to start the next poll; it does not create chats, modify files, or publish changes.

## 2026-10-23 — Approved casual poll-closing Signal format

- Saved the user's preferred plain, extremely casual format: poll closed, winner and vote count, meetup date, and next-poll timing when known.
- Saved exclusions for this message type: no em dashes, unsolicited emojis, filler, or AI-style sign-offs. Add suggestions only when new suggestions were actually recognized and added.

## 2026-10-23 — Add poll-closing Signal message to routine handoff

- Saved the recurring requirement to prepare a separate copyable Signal message after every processed poll/batch update.
- Required contents: winning book and vote count, meetup date, and genuinely new suggestions recognized and added; optional companion and next-poll status may be included when relevant.

## 2026-10-23 — Keep unpublished-change reminders in the existing chat

- Converted `book-club-unpublished-changes` from a standalone project task to an active daily heartbeat attached to this local chat.
- The reminder stays quiet when there are no actual unpublished changes and no longer creates extra Book Club Unpublished chats.

## 2026-10-22 — Published Reading List refinements

- Published the reviewed full-width Reading List card layout, consistent identity columns, metadata columns, stronger section hierarchy, and improved date emphasis to `main` in commit `e4cf6712fd90ca195dc6f6b81bb2029811ceffe8`.
- Verified the live page at https://mike-vais.pages.dev/book-club/reading/.

## 2026-10-22 — Reading List visual hierarchy review (unpublished)

- Strengthened section headers and dividers, balanced date prominence, clarified the Reading Timeline boundary, and added safer wrapping for long titles and metadata.
- Preserved the three-column card structure and all existing content. No publication occurred.

## 2026-10-22 — Reading List consistent identity column (unpublished)

- Put meetup dates and optional labels above each cover, followed by title, author, and page count in all three Reading List sections.
- Standardized the card reading order to reduce crowding and overlap. No publication occurred.

## 2026-10-22 — Reading List three-column card hierarchy (unpublished)

- Organized current, up-next, and history cards into left identity/timeline, middle core metadata, and right themes/awards columns.
- Increased section separation and meetup-date emphasis so the schedule remains easy to scan. No publication occurred.

## 2026-10-22 — Reading List metadata columns and larger history covers (unpublished)

- Removed publication year from the author line on Reading List cards.
- Standardized the metadata layout: Form, Published, and Synopsis occupy the left column; Themes, Vibe, and Awards occupy the right column.
- Enlarged reading-history covers while retaining responsive sizing. No publication occurred.

## 2026-10-22 — Reading List full-width card sequence (unpublished)

- Changed the Reading List feature layout to a single full-width vertical sequence, with larger cover images and the smaller title treatment preferred by the user.
- Preserved all existing public metadata, dates, notes, page counts, covers, and unrelated pages. No publication occurred.

## 2026-10-22 — Shared public metadata on Reading List (unpublished)

- Added form, publication year, spoiler-free synopsis, themes, vibe, and awards where present to every Reading List card, reusing the public metadata already shown on Current Poll and Book Backlog cards.
- Kept existing dates, status labels, page counts, covers, links policy, and unrelated pages unchanged; no publication occurred.

## 2026-10-22 — December poll reconciliation and January placeholder (unpublished)

- Applied the final October 13 poll results: There Is No Antimemetics Division won with 5 votes. Recorded all seven final vote counts in canonical `lastPoll*` and cumulative poll-history fields, cleared the December current-poll flags, and preserved the verified zero for The Windup Girl.
- Added There Is No Antimemetics Division as the December 18, 2026 Reading List Up Next book. Updated `currentPollDate` to January 15, 2027 and changed the Current Poll page to a no-books-yet placeholder until the January options are selected.
- Added the recurring closed-poll reconciliation and placeholder procedure to `AGENTS.md` and `docs/book-club-data-workflow.md`, with task-specific details in `HANDOFF.md`. This remains local and unpublished pending preview review.

## 2026-10-22 — Daily unpublished-changes monitor resumed

- Resumed automation `book-club-unpublished-changes` after the requested pause through Wednesday morning ended. It remains read-only and only notifies about actual unpublished project changes.

## 2026-10-22 — Signal transcript checkpoint and December poll extraction (pending update)

- Recorded the pasted transcript checkpoint as October 20, 2026, with time and timezone unavailable; processing date is October 22, 2026, America/Los_Angeles.
- Extracted final December poll results: There Is No Antimemetics Division 5; A Wizard's Guide to Defensive Baking 4; The Ministry of Time 4; The Black Cloud 3; The Divine Gardener's Handbook 3; Infernal Desire Machines of Dr. Hoffman 1; The Windup Girl 0.
- Reconciled intake notes: The Machine Stops by E. M. Forster is a new discussion suggestion; “Beggars in Space” was an autocorrected reference to Beggars in Spain; November remains Beggars in Spain with optional The Hemingway Hoax; and the longer Beggars version is optional after the novella/Book 1. No canonical data or generated pages were changed yet.

## 2026-10-19 — Daily unpublished-changes monitor paused (current task)

- Paused automation `book-club-unpublished-changes` while the November poll closes and results are collected, at the user's request. The intended pause is through Wednesday morning, October 21, 2026.
- This is task-specific automation state; no website, canonical data, covers, links, or preview content changed.

## 2026-10-19 — Group November selections together (unpublished)

- Corrected the Reading List grouping so Beggars in Spain and The Hemingway Hoax both appear under Currently Reading for the November 20, 2026 meetup. Hemingway retains its `Optional` label; Beggars retains `Full Novel Optional`. This supersedes the earlier single-primary/one-up-next arrangement.
- Because the December poll is unfinished, Up Next now shows a concise not-yet-selected state rather than treating a November companion as a later book.
- Saved the recurring same-meetup grouping rule in `AGENTS.md` and `docs/book-club-data-workflow.md`, with task details in `HANDOFF.md`. No publication occurred.

## 2026-10-19 — Date-aware Reading List transition and optional labels (unpublished)

- Compared the current date (October 19, 2026, America/Los_Angeles) with the saved October 16 meetup. Moved The Left Hand of Darkness from current to read/history and promoted Beggars in Spain to the current primary read for November 20, preserving the voted novella as the planned discussion work.
- Added `Full Novel Optional` to Beggars in Spain and changed The Hemingway Hoax’s badge to `Optional`; preserved the existing optional companion relationship, dates, page counts, covers, links, IDs, and unrelated pages.
- Saved the recurring date-aware transition rule in `AGENTS.md` and `docs/book-club-data-workflow.md`, with task details in `HANDOFF.md`. This remains local and unpublished pending preview review.

## 2026-10-18 — Daily unpublished-changes monitor

- Created the active local automation `book-club-unpublished-changes`, scheduled daily at 9:00 AM local time.
- It remains silent when the project has no actual unpublished source, data, documentation, or website changes and sends only a brief reminder when such changes exist. It does not modify or publish project files.

## 2026-10-18 — Beggars in Spain novella page-count inquiry (no site changes)

- The user clarified that the first section of the 1993 expanded novel is the original voted novella and that the remaining sections should be considered an optional read, but explicitly requested discussion only for now.
- Research found edition-specific novella counts of 100 pages, 104 pages for the 1991 Axolotl/Pulphouse edition, and 91 pages for one digital edition. The canonical 100-page display remains unchanged; no site or canonical data edits were made.

## 2026-10-18 — Poll wording and optional-read badge (unpublished)

- Changed the Current Poll banner to `VOTING FOR December 18th, 2026` as requested.
- Made The Hemingway Hoax’s `Optional Read` label more noticeable by placing it in a bordered badge beside the November 20, 2026 date on its Reading List card.
- Saved these as task-specific refinements; no broader wording or layout rule was added. Existing records, covers, links, dates, page counts, navigation, and unrelated pages remain preserved.

## 2026-10-18 — Explicit third-Friday meetup dates (unpublished)

- Saved the recurring book-club schedule rule: meetups occur on the third Friday of each month. Added canonical `currentPollDate` `2026-12-18` and explicit `readingFeed.meetupDates` values for every Reading List record.
- Updated the Current Poll page to show `December 18, 2026 meetup` and changed Reading List featured cards and history rows from month-only labels to actual date labels. The July–August historical entry uses July 17 and August 21, 2026, derived from its saved two-month span and the recurring schedule.
- Preserved all books, covers, links, page counts, IDs, history, unrelated pages, and existing unpublished work. This remains local and unpublished pending preview review.

## 2026-10-13 — Reading List publication approval

- The user reviewed the unpublished Reading List visual refinement and explicitly approved publication with “Looks good, go ahead.” This is one-time approval for the scoped Reading List, schedule/navigation, visual CSS, generated-output, and documentation changes; it does not authorize unrelated website changes.
- Final checks and live verification are required before the publication task is complete.

## 2026-10-13 — Reading List visual refinement (unpublished)

- Enlarged and vertically balanced the Currently Reading cover so its card uses the full left-column panel without requiring larger text.
- Scoped cover sizing so Up Next covers remain inside their grid columns; Beggars in Spain and The Hemingway Hoax text no longer sits underneath or gets clipped by the images.
- Preserved the existing Reading List content, schedule, covers, links, navigation, and unrelated pages. This remains local and unpublished pending preview review.

## 2026-10-13 — Reading List labels and schedule correction (unpublished)

- Simplified the shared book-club tabs to `Reading List`, `Current Poll`, and `Book Backlog` across public and admin routes.
- Corrected the Reading List while the December poll remains unfinished: Beggars in Spain and The Hemingway Hoax are the November 2026 Up Next books; The Ministry of Time was removed from the reading schedule until a later poll result is confirmed.
- Updated the generated layout to support one to four Up Next cards while preserving the current book, historical timeline, existing records, covers, links, IDs, and unrelated pages. This remains local and unpublished pending preview review.
- Rebuilt successfully; static, link, image, cover-workflow, and responsive browser checks pass for the corrected unpublished preview.

## 2026-10-13 — Reading feed page (unpublished)

- Added canonical `readingFeed` schedule metadata for the approved reading-feed layout: The Left Hand of Darkness as currently reading in October 2026; Beggars in Spain and The Hemingway Hoax in November 2026, with the latter marked optional; The Ministry of Time up next in December 2026; and the completed reading timeline for We, Children of Time, and Automatic Noodle using their saved historical months.
- The new generated `/book-club/reading/` page uses the existing locally hosted covers and shared book-club navigation. Featured cards and timeline rows share the same core information order: reading month, title, author plus publication year, and page count. No book-detail links or discussion/meetup labels are added to the cards.
- This is an unpublished local implementation. It preserves the canonical book records, existing covers, external links, IDs, admin columns, styles, and unrelated pages. Preview and review are required before any push, merge, deployment, or publication.

## 2026-10-13 — Tightened public synopses for spoiler safety

- Reviewed all seven current-poll fuller synopses after the user flagged The Divine Gardener’s Handbook revealing a contest outcome. Rewrote them to retain premise, setting, and central tension while removing avoidable outcomes, deaths, hidden identities, and later revelations.
- Saved the recurring spoiler-safe public-synopsis rule in AGENTS.md and docs/book-club-data-workflow.md. This urgent correction is included with the unpublished page-count fixes and is authorized for immediate publication.

## 2026-10-13 — Spoiler-safe correction published and verified

- Published the synopsis and page-count correction as `a68d758e1e95b0b05c9c849337cefe4daa09c808`. Live current-poll, backlog, and public JSON routes returned HTTP 200 and showed the spoiler-safe text and corrected 576-page counts.

## 2026-10-13 — Corrected edition page counts (unpublished)

- Replaced the inherited representative 600-page values for B13 Children of Ruin and B14 The Science Fiction Hall of Fame, Volume One with 576-page counts from identified publisher editions. B13 uses Pan Macmillan ISBN 9781509865857; B14 uses Macmillan ISBN 9780765305374. Edition variation remains documented where relevant.
- Strengthened the page-count workflow so exact reliable edition counts take precedence over inherited ranges, plus-values, or representative placeholders. This correction is local and unpublished.

## 2026-10-13 — Poll title and first option revised (unpublished)

- Saved the user's poll title: “Vote for Dec 18th meetup! These are medium-length books (200-399 pages)”. Saved a separate follow-up draft explaining that the current poll page has fuller book information because the Signal options must be short.
- Replaced B07's character-name-led poll description with the premise-focused `Machines distort a city’s reality`; the generated Signal option remains within the 100-character limit. This is a local unpublished revision and does not alter the published site.

## 2026-10-13 — Current-poll publication authorized

- The user explicitly approved publication of the reviewed October 13 Medium-poll update: “Go ahead and publish the Current Poll page.” This one-time approval covers the reviewed current-poll data, generated pages, new cover, saved instructions, import notes, and copyable Signal handoff; it is not standing permission for future releases.
- The poll handoff now stores a concise title and a post-publication follow-up message linking to the current poll page for fuller book information. Preserve the prepared seven options and post the follow-up only after the live page is verified.

## 2026-10-13 — Current-poll release published and verified

- Published the reviewed release to GitHub main as merge commit `01a216a7e0cb10310712a3733b23b733049ed1e1`, carrying forward the newer Local-chat routing guidance from `c2cfa937a0715885899b001ce3f0992635aca9d2`.
- Verified the live current poll page and public JSON returned HTTP 200 and contained the reviewed seven-book Medium poll, including The Divine Gardener’s Handbook and The Windup Girl. The post-publication Signal follow-up is ready; the user can post the poll and message.

## 2026-10-13 — Start transcript updates in the Local chat

- Save the recurring routing preference that every workflow reminder begins by directing the user to Sci-fi Voting (Local), where the transcript should be pasted or attached from the beginning.
- Do not invite transcript intake in a cloud chat and redirect only after a workspace failure. The current transcript has already been moved to the Local chat and is being processed there.
- This documentation-only update changes no canonical records, poll flags, generated pages, assets, scripts, styles, or deployment configuration.

## 2026-10-13 — In-chat Signal options with individual Copy buttons

- Saved the user's recurring preference to provide Signal options directly in the reply, one complete option per standalone fenced text block, so each can be copied with one button instead of highlighting a line. Keep labels/counts outside and do not substitute a file-link-only handoff.
- The seven validated options, book data, covers, generated preview, and website are unchanged. Updated AGENTS.md, the workflow, and HANDOFF.md locally in the project root and history-backed draft. No push or publication.

## 2026-10-13 — Transcript reconciled and all eligible Medium books selected (unpublished)

- Continued from current main 20f41dff79a3e60fb0bc773db491f670d0f42214. The requested upload could not be downloaded because download_file is unavailable here; the user supplied the actual transcript text instead. Saved a date-only import checkpoint of 2026-10-13 after explicit user confirmation of Today; latest time/timezone remain unknown, separately from the processing date. Sanitized import/event details are in docs/book-club-imports.md.
- Imported one October 1 poll event exactly once for B01–B06: displayed votes 5, 1, 8, 7, 6, 1. The result announcement on October 9 explicitly names Beggars in Spain as winner with eight votes and Hemingway Hoax as optional second read. Dates distinguish posting, announcement, and unknown actual closing time; do not treat the vote sum as unique voters or double-count overlapping future transcripts.
- Reserved B03/B04 for the November 20 main/optional reading selection using existing Excluded/notes fields, without marking them read/retired. Kept B18 currently reading and recorded its October 16 discussion; historical reads and earlier poll history are preserved.
- Added B19 The Divine Gardener’s Handbook by Eli Snow, correcting the supplied Devine spelling against official publisher/author sources. Sourced Novel, 2026, a single 368-page hardcover count, paraphrased synopsis/themes/vibe, real repository-hosted publisher cover, and Goodreads/Author Site/Publisher Site links. No matched Wikipedia article or verified award was found; omit without filler. Unknown prior poll history remains null.
- Selected ALL eligible Medium books (200–399 pages) for this December 18 poll only: B07, B08, B10, B09, B11, B19, B12, in page-count order. Scope is now 19 admin / 13 eligible / 7 current / 0 retired. Preparing this poll does not add new appearance/vote history. Retained every existing ID, page count, cover/provenance, link destination, design, unrelated page, and admin column position.
- Current task instructions, checkpoint confirmation, and source provenance are saved locally. Generated all four views and saved the shared-formatter-derived copyable Signal options in docs/book-club-signal-options.md; every option is <=100 characters. Build/static/link-form/cover-workflow/image/browser/recovery and targeted reconciliation/preservation checks pass. New cover and desktop preview were inspected. Preview is http://127.0.0.1:4191/book-club/; final details are in HANDOFF.md. No commit, push, remote PR, merge, or publication before preview review.
## 2026-10-13 — Transcript checkpoints and next-poll instructions

- Save recurring instructions to record the latest Signal message date/time as an import checkpoint and provide a concise intake summary of suggestions, duplicates, status/history changes, selection instructions, and unresolved items.
- Proceed with routine intake/modest updates without an extra approval; pause before substantial work involving significant time/usage. Website changes still require an unpublished preview and review before publication.
- Save all eligible Medium books (200–399 pages) as the current next-poll selection rule only, not a recurring length restriction. Existing candidates before transcript reconciliation are B07–B12.
- The actual uploaded transcript and its latest date remain unread/unresolved while the cloud execution environment is offline/pending. No transcript-derived facts, vote counts, new books, or dates are invented. No canonical data, generated pages, scripts, styles, or assets change in this documentation-only step.

## 2026-10-02 — Reviewed release published and verified

- Published the complete reviewed set via merged PR https://github.com/MLV415/mike-vais-website/pull/11; release commit 670e92be8839b444ca38d0e255b2508751d9095c, merge commit 2e2432fa5b088851a116fdd458515b72268c0559. Preserved existing GitHub history and unrelated pages; the original initially empty local Git checkout was not reset.
- PR CI run 37045957077 and post-merge CI run 37047254719 both passed. Build/static checks, six link/form tests, four cover-workflow tests, all 18 cover checksums/formats, and responsive/recovery browser checks succeeded.
- Verified https://mike-vais.pages.dev/book-club/ and its backlog, admin, and JSON routes against the reviewed release, plus stylesheet/browser script, all 18 live cover checksums/MIME types, both resource icons, and unchanged personal-site reference pages. Live Chromium checks passed for card layouts/links/forms, all sorting modes, anchors, navigation, image decoding, public/admin separation, and mobile overflow.
- Persisted user instructions and current-release-only publication approval in GitHub; read back the exact published AGENTS.md rules. Updated HANDOFF.md with final status. This final record is documentation-only; no website/data/asset bytes change. No remaining assistant work or required user action. Future changes still require their own preview and approval.

## 2026-10-02 — Reviewed release authorized

- The user explicitly approved publishing the reviewed combined preview: "This looks great. you can publish it". Saved this current-release-only approval in HANDOFF.md; recurring preview-before-publication rules continue to apply to future changes.
- Publication scope is the reviewed book-club records/metadata, locally hosted covers and icons, verified resource links and two-line layout, standardized forms, responsive/checking fixes, and reconciled persistent project instructions/history. Preserve unrelated pages and existing GitHub history. Release/live-verification results are recorded in HANDOFF.md.

## 2026-10-02 — Two-line resources and standardized forms

- Saved the user's recurring presentation/data preferences in AGENTS.md and docs/book-club-data-workflow.md: Wikipedia then Goodreads first, separate Author Site/Publisher Site links below; structural Form values must use standardized options instead of audience, genre, or slash-separated variants.
- Regenerated both public views and JSON using the shared link selector, with deterministic Wikipedia/Goodreads-first ordering and unchanged destination URLs. Empty link rows are omitted. Short site labels, safe new-tab behavior, accessible names, focus outlines, and existing icons are preserved.
- Standardized B04 The Hemingway Hoax from Novella / short novel to Novella, following its original work's official Hugo category (https://www.thehugoawards.org/hugo-history/1991-hugo-awards/); existing short-novel/shorter-version edition and award notes remain intact. Standardized B09 A Wizard's Guide to Defensive Baking from audience/genre-qualified text to Novel, and B05's casing to Short Story Collection.
- Retained the meaningful catalog distinction between Kim Fu's single-author Short Story Collection and the Robert Silverberg-edited, multi-author Anthology. Publisher sources: https://www.penguinrandomhouse.com/books/820072/lesser-known-monsters-of-the-21st-century-by-kim-fu/ and https://us.macmillan.com/books/9780765305374/thesciencefictionhalloffamevolumeone19291964/.
- Added shared form validation before generation and during verification to prevent free-text drift. Existing covers, link destinations/provenance, single-number counts, history, IDs, selection, and unrelated pages are preserved. Dataset scope remains 18 admin / 14 eligible / 6 current / 0 retired. Final test/preview results are in HANDOFF.md; no push, merge, or publication.

## 2026-10-02 — Relevant author/book pages and automatic instruction persistence

- The user approved adding relevant author and book-specific webpages to cards, including Nancy Kress's saved page. This supersedes the earlier canonical/admin-only display rule for optional references. Added 13 verified resources across 12 eligible books in the existing compact row, using short Author/Publisher text labels beside the unchanged Wikipedia/Goodreads icons.
- Rechecked saved official sources by title/author and destination. Kept the Binti publisher reference admin-only because its old series URL redirects to the generic Tor homepage; retained the relevant author series page on the card. Kept duplicate US/UK publisher and qntm publication references admin-only. Direct Simon & Schuster and Macmillan book pages were confirmed through readable official web responses despite curl bot-protection errors.
- Preserved the original Beggars in Spain novella cover, Goodreads link, and count. Its selected Nancy Kress author page concerns the related expanded novel; that distinction is recorded in the canonical link's verification note. Shared public-link selection exports only compact labels/URLs, never verification notes or display-selection flags.
- Saved the new project-wide instruction: persist every new user instruction during the same task and confirm it in the reply. Scope one-off requests explicitly and ask about future repetition when ambiguous. Recurring rules live in AGENTS.md/the workflow; task-specific instructions live in HANDOFF.md/history. Local persistence is not a claim of cross-device synchronization or publication.
- No book metadata, single-number counts, IDs, poll history/selection, covers, icons, stylesheet, admin column positions, unrelated pages, or existing reference URLs were replaced. The 18 admin / 14 eligible / 6 current / 0 retired scope is unchanged. Validation and preview results are recorded in HANDOFF.md. No commit, push, merge, or publication.

## 2026-10-02 — Saved project instructions reconciled locally

- Loaded AGENTS.md, docs/book-club-data-workflow.md, and the documentation decision below from MLV415/mike-vais-website commit df63b000e8e949c2c4923681a3d5d759755e90ef. The imported decision describes that source commit, not a new local commit.
- Incorporated project-wide completion/status/copyable-prompt requirements, single-chat ownership, verified cross-device persistence, comprehensive admin/eligible-only public scope, unknown-history placeholders, reusable research sources, responsive presentation preferences, and preview-before-any-push/remote-PR/merge/deployment rules.
- Preserved newer local instructions for 18 completed repository-hosted covers, compact logo-and-label resources, 35 matched Wikipedia/Goodreads links, and the approved trailing admin book-links column. Did not revert to remote preview-preparation or earlier deferral language.
- Preserved every pre-existing local history entry and updated HANDOFF.md with the exact source commit and local-only status. Only these four documentation files changed; canonical data, covers, links, generated pages, scripts, stylesheet, Git checkout state, and preview server were not modified. No commit, push, merge, or publication.

## 2026-10-02 — Persistent workflow and project communication

- Save consolidated book-club workflow and dictated preferences in AGENTS.md and docs/book-club-data-workflow.md for future Codex project chats and devices with an up-to-date repository checkout.
- Require explicit task status: completed work, remaining assistant work, and required user action. Every supplied pasteable prompt must be standalone in a fenced text code block. Apply these preferences to every task in this project.
- Preserve single-number page counts, faithful <=100-character Signal options, unknown-history placeholders, comprehensive admin/eligible-only public data standards, isolated navigation, and the established responsive presentation.
- Require preview before website pushes, remote PRs, merges, or deployments; finish already approved work without repeated requests. The user authorized completing this documentation-only persistence update after reviewing the saved draft.
- Record the user's newer Local-chat authorization to prepare verified repository-hosted covers and compact Wikipedia/Goodreads links, superseding the earlier deferral. That website implementation remains preview-only until reviewed.
- This commit changes instructions/history only. No canonical book records, generated pages, images, styles, scripts, or deployment configuration change.

## 2026-10-02 — Local-only cover hosting and reading resources

- Resumed the previously deferred work with explicit user approval to implement, preview, and preserve the publication review gate. Nothing pushed, merged, or published.
- Verified direct Goodreads pages for all 18 works and Wikipedia pages for 17. No matching Wikipedia article was found for *Lesser Known Monsters of the 21st Century* (404); omit that link without filler. The *Beggars in Spain* Goodreads page and cover explicitly identify the original novella. Its Wikipedia overview discusses both versions.
- Downloaded and visually matched all 18 actual covers from publisher ISBN endpoints or specific Open Library IDs/ISBNs. The staged importer installed content-hashed local files, checksums, retrieval URLs and timestamps. Previous remote lookup/source URLs remain in canonical cover provenance; current source and rights notes identify the reviewed assets. Google Books returned HTTP 429, so no visitor dependency on that service was introduced.
- Added a restrained Wikipedia/Goodreads row using each site's locally hosted official favicon, a light backplate, visible labels, safe new-tab behavior and book-specific accessible names. Optional publisher/author references remain canonical/admin-only. Added a trailing admin book-links column without shifting existing columns.
- Preserved all 18 IDs, existing metadata, single-number page counts, six poll choices, 14 eligible backlog books, unknown historical values, poll history, existing assets, and unrelated pages. Only book-club-scoped styles were added to the shared stylesheet.
- Updated automated checks for the intentionally restored resource links and corrected the admin Signal-option test to match records by ID after sorting rather than row position. Local browser tests can use bundled Playwright without adding a website dependency.
- Build, static checks, four cover-workflow tests, and offline image verification passed (18/18 source covers). Rendered responsive and recovery verification results are recorded in HANDOFF.md after the final preview check.

## 2026-10-02 — Reduced release scope

- Per the user's latest direction, removed external-book-link sections from both public views and externalLinks from the public JSON. Existing canonical/source URLs and admin attribution remain for future reference; Wikipedia/Goodreads research is deferred.
- Retained all completed discrete-count, no-trailing-period, 100-character Signal-option, public/admin separation, sorting, and responsive-layout corrections.
- Kept all 14 original cover URLs and attribution unchanged, along with the tested transient-load recovery fix. New cover downloads/repository hosting and cloud-environment configuration troubleshooting are deferred. No generated placeholders or guessed replacement URLs were added.
- Comparing the canonical covers against main confirms the same URLs/source metadata. Online verification run [36959560834](https://github.com/MLV415/mike-vais-website/actions/runs/36959560834) then passed the build, static checks, cover workflow/recovery regressions, all 14 source image responses, and actual Chromium rendering of poll, backlog, and admin at desktop/mobile/compressed widths. Screenshots were captured by CI. This verifies the existing remote covers at test time, not permanent source availability; repository-hosted cover caching remains deferred.

## 2026-10-02 — Cover recovery and repository-hosting preparation

- Fixed the image loader to clear the fallback class and hidden state on a successful load; added one delayed retry for a transient failure without an unbounded request loop.
- Added a staged importer for real source cover assets under `assets/book-club/covers/`, retaining source URLs/rights notes and recording checksums/retrieval metadata. Public cards, admin image links, and the data endpoint prefer a local asset when present; builds reject missing/corrupt local files.
- Added offline tests for successful caching, safe abort on a failed download/access denial, source preservation, path safety, and checksum checks. Added browser regression tests for transient recovery, permanent failures, and cached successes. Test logo bytes are fixtures only, not substituted book art.
- Updated image checking to validate actual local image bytes/checksums without remote requests when covers are cached; remote checks use the inherited proxy and bounded retries. CI now runs browser diagnostics even when the image audit fails, retains failure status, and saves screenshots.
- The real import was attempted and denied at B01 with HTTP 403. No source cover assets or canonical data changed; zero real covers have been cached in this step. The missing covers and Wikipedia/Goodreads verification remain unresolved pending research access and dependable source retrieval. Production remains unchanged.
- Local build/static checks, four cover-workflow tests, and browser recovery regression tests passed. Actual three-page rendering checks still fail on remote cover loading under the restricted network; metadata/layout checks passed. Image checks now wait for the retry to settle instead of inspecting an intermediate empty image source.
- Added direct standard Codex web settings instructions and an explicit fallback if this managed environment is not listed, avoiding unsupported claims about the user's settings screen.

## 2026-10-02 — Discrete counts and finished Signal options

- Latest user direction supersedes range-preserving behavior: every displayed count is now one integer. Binti uses 104, The Hemingway Hoax 154, and both formerly `600+` records use the existing representative 600. Display and numeric sort fields remain separate and agree; former ranges remain only in admin edition notes.
- Removed final periods from all 14 source-backed descriptions. Kept the existing setups; B14 now uses `Classic stories`, a faithful condensation of its already source-backed anthology synopsis. Its full-title Signal option is 98 characters. All 14 complete options fit 100 characters without shortening titles/surnames or omitting `pages`.
- Added one shared Signal formatter/budget function and build-time rejection of ranges, trailing periods, and overflow. No blank or manual-review Signal row is published. Added negative and exact-limit regression tests.
- Removed a duplicate B10 page-count property. Kept its representative 288-page value and archived the former 350 value in its admin note.
- Removed empty external-links sections and the `No verified external links recorded` filler. Retained author/publisher links with touch-sized targets and visible keyboard focus. Wikipedia/Goodreads destinations are blocked by this environment's enforced network policy, so no guessed or falsely verified links were added. These link types remain unverified for B01–B14; B01 and B04 have no external-links section.
- Removed administrative source/edition/verification notes from public JSON and card attributes while preserving canonical/admin sources and image rights attribution.
- Persisted numeric-count, no-period, per-book character-budget, external-link, and future Signal-transcript ingestion rules in repository guidance and workflow documentation.
- Made verification counts derive from the dataset, corrected desktop-vs-mobile/admin-sorting test assumptions, and enabled strict CI checks for book-club preview branches before main publication.
- Local build/static checks passed. Chromium inspected all three local pages at mobile, compressed, and desktop widths; field/column alignment, 14 ready Signal options, all sorting modes, anchors, navigation, and touch targets were exercised. Remote cover requests had to be blocked locally because the network policy denies their sources; local image checks therefore correctly fail rather than claiming that fallbacks constitute success. Existing cover URLs are unchanged and strict online CI remains the publication gate.
- Online CI run [36955071708](https://github.com/MLV415/mike-vais-website/actions/runs/36955071708), including a retry, passed build/static checks but failed the unchanged cover URLs for Seven Views of Olduvai Gorge, Binti, The Hemingway Hoax, Lesser Known Monsters of the 21st Century, Camp Concentration, The Black Cloud, A Wizard’s Guide to Defensive Baking, The Windup Girl, and Children of Ruin (503 or connection failures). Five image responses succeeded. Online browser verification was consequently skipped. Corrections were deployed to the book-club-data-cleanup preview, but not merged to main because the required image gate remains unsatisfied.

## 2026-10-01 — Canonical data cleanup and public book links

- Normalized display attribution, author surname, editor credit, current-poll order, page-count display, and numeric page-count sort fields.
- Added source-backed poll descriptions for all 14 eligible books and generated Signal option/status fields in the admin table.
- Preserved edition ranges and plus-values such as `96–112`, `152–155`, and `600+` instead of replacing them with midpoint or minimum display values.
- Added verified author/publisher links to public cards where existing source URLs clearly matched; cards without a verified public link show that state explicitly.
- Flagged B14, *The Science Fiction Hall of Fame, Volume One: 1929–1964*, for manual Signal review because its full title, editor surname, page count, and accurate description cannot fit within 100 characters.

## 2026-10-01 — Mobile header layout

- Expanded the supplied logo to the full mobile header width without cropping it.
- Kept the Meetup and Signal actions side by side beneath the logo.
- Replaced the loose mobile page links with a full-width segmented page-setting toggle.

## 2026-10-01 — Signal access on admin page

- Added the reusable Vote in Signal action to the admin header so all three isolated book-club routes provide the same external actions.

## 2026-10-01 — Signal access on both public pages

- Added the reusable Vote in Signal action to the Complete Backlog header as well as Current Poll.
- Kept the admin reference page limited to its Meetup action while retaining the same supplied logo.
- Extended verification to cover the admin logo, public Signal actions, and the generated admin table structure.

## 2026-10-01 — Centered actions and supplied club logo

- Replaced the text brand in the isolated header with the supplied Cosmic Chapter Chat logo image.
- Kept the full logo visible with proportional, uncropped sizing and a responsive header height.
- Reordered the desktop header into left logo, centered Meetup/Signal actions, and right navigation tabs.
- Current Poll shows both centered actions; Complete Backlog and Admin show Meetup only.

## 2026-10-01 — Meetup action and stable header alignment

- Added the Cosmic Chapter Chat Meetup group link to the isolated book-club header on both public pages.
- Current Poll now shows Meetup and Signal actions; Complete Backlog shows Meetup only.
- Reworked the desktop header into stable brand, centered-navigation, and action zones so the navigation tabs do not shift between pages.
- Kept the actions stacked and full-width-friendly at narrow widths.

## 2026-10-01 — Navigation placement, responsive breakpoints, and admin column mapping

- Moved the current-poll Signal action into the isolated navigation row so it no longer occupies a separate desktop band; it wraps to a full-width action on narrow screens.
- Corrected the final responsive CSS cascade so public cards render three columns on wide desktop, two at intermediate widths, and one on narrow/mobile widths.
- Generated the admin headers and row cells from the same ordered column definition, preserving the ID column and preventing future horizontal shifts.
- Added rendered-verification checks for the Signal placement, card-column breakpoints, and admin header/cell alignment.

## 2026-10-01 — Public header cleanup and workbook admin reconciliation

- Removed the redundant lower book-club and page-title treatments from the Current Poll and Complete Backlog pages; the isolated navigation remains the page-level identifier.
- Reworked the Signal action into a compact horizontal button with the poll mark visible beside the label in its default state.
- Reconciled the admin table against the workbook’s non-personal Books fields, including award/image verification, source status, edition metadata, last poll date/votes, total polls, and total votes.
- Added the workbook poll-history values for B07, B10, B12, and B13 to the canonical JSON; zero-history records remain explicit as zero.
- Kept poll premise, Suggested By, full author names, and research workflow notes out of all generated web output; poll premise remains available only in the canonical data for poll-generation assistance.

## 2026-10-01 — Initial repository import and generated views

- Imported the 14 eligible records and six current-poll records from `Sci-Fi Book Club Source of Truth.xlsx` into `data/book-club.json`.
- Preserved source-backed title, author, page-count, form, publication year, synopsis, themes, vibe, award, and source fields.
- Removed Suggested By and all contributor identifiers from the repository’s public dataset and generated pages.
- Added generated public poll/backlog pages, the unlinked admin reference, and the machine-readable public projection.
- Added verified award entries for seven records as supplied by the workbook, preserving Winner status and the shorter-version distinction where recorded.
- No direct cover image URLs were present in the workbook. All 14 records retain a documented restrained missing-image fallback; official source pages remain follow-up references.
- Open follow-up: capture and approve authorized direct cover assets, then update each record’s `cover.url`, `cover.status`, and `cover.sourceNote` before regenerating.

## 2026-10-01 — Catalog cover sources and public card corrections

- Added stable Open Library Covers API URLs and catalog source links for all 14 records. Each canonical `cover` entry now records the image source, a source note, and a rights note for follow-up review.
- Added `Form` to current-poll cards, while retaining page count, poll premise, vibe, and awards.
- Replaced the poll banner with the reusable `CURRENT POLL` label and `Vote in Signal` link only; the Signal URL is the only poll-specific value in the banner.
- Removed the text glyph from Jump To controls and kept centered links to each card anchor.
- The image URLs must be checked in the rendered pages before merge; any failed catalog image must be recorded here by title rather than treated as complete.
- Network-enabled verification initially found missing Open Library responses for *Infernal Desire Machines of Dr. Hoffman* and *The Science Fiction Hall of Fame, Volume One: 1929–1964*. Both were corrected to direct Penguin UK and Macmillan publisher assets respectively; rerun `npm run verify:book-club:images` before merge.

## 2026-10-01 — Shared public card schema and compact layout

- Current-poll cards now render the same shared metadata as backlog cards: page count, form, published year, synopsis, themes, vibe, and awards, plus the current-only poll premise.
- Empty public metadata rows remain visible as `Not yet sourced` instead of disappearing; the previously incomplete `Seven Views of Olduvai Gorge` record now has a concise synopsis and themes derived from its existing source-backed poll record.
- Page-count ranges were normalized to one representative number: midpoint values where only a range was available, and an explicitly sourced edition value where one was already documented. The two existing `600+` values use a transparent 600-page representative baseline and retain edition-variance notes.
- Public cards now use a compact three-column desktop grid, four columns at very wide widths, two at intermediate widths, and one on mobile. Cover and metadata layout is shared between Current Poll and Backlog.

## 2026-10-02 — Historical records restored and metadata sourced

- Restored the unpublished admin preview with B15–B18: *Automatic Noodle*, *Children of Time*, *We*, and *The Left Hand of Darkness*. The canonical dataset now contains 18 records; the public projection remains the 14 eligible records, and Current Poll remains six books.
- Preserved one positive integer for every page-count display and sort key: 160, 600, 200, and 288 for B15–B18. Edition variance remains in admin-only notes.
- Added source-backed form, publication context, synopsis, themes, reading feel, and source URLs. Added only explicitly supported award claims: Arthur C. Clarke Award for *Children of Time*; Nebula, Hugo, and Otherwise Awards for *The Left Hand of Darkness*.
- Kept the four historical records excluded from the public backlog, with `Not applicable` Signal options and explicit unknown poll-history placeholders rather than zeroes. All four are marked `Retired: No` in admin-only notes.
- Research sources checked on 2026-10-02: Macmillan for *Automatic Noodle*; Adrian Tchaikovsky’s official site and the Arthur C. Clarke Award for *Children of Time*; Standard Ebooks for *We*; and Ursula K. Le Guin’s official site plus Penguin Random House for *The Left Hand of Darkness*.
- Existing B01–B14 records, cover URLs, images, public design, and unrelated website pages were not changed. Preview only; no push, merge, or publish.
