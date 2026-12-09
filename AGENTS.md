# Repository guidance

This is a dependency-light static personal website. Preserve unrelated pages and their navigation when changing a scoped section.

## Project-wide communication and task completion

Complete all authorized remaining work that can be done before handing a task back. State clearly what is complete, what the assistant still needs to do, and what the user still needs to do. If no user action is needed, say so. Never call a draft saved in one environment a completed persistent handoff to another environment or device without verifying the destination. For blocked work, explain the concrete limitation and give the smallest specific next step; do not leave vague pending work.

If any authorized workflow step cannot be completed, say so explicitly in the same handoff, identify the concrete blocker or missing input, and state the impact on the deliverable. Do not imply that a partial result is complete when a requested step was skipped.

Every prompt given to the user, including prompts to paste elsewhere, must be a complete standalone prompt in a fenced text code block, so it can be copied in one action. Put explanations outside that block. These preferences apply to every task in this project, not only book-club updates.

Save every new user instruction to persistent project files during the same task and explicitly confirm that it was saved in the reply. The assistant does not need to ask permission before updating internal instruction, workflow, handoff, or changelog files. Record each instruction's scope: do not silently turn a one-off task into a recurring rule. If it appears one-off and its future applicability is unclear, ask whether to repeat it for future tasks; save the current instruction with its current-task scope in the meantime. Put project-wide rules here, book-club procedures in the workflow guide, and task-specific details in HANDOFF.md/the changelog. Resolve superseded guidance without deleting historical decisions. Local saved files are persistent on this device, not proof of synchronization to another chat/device or GitHub.

## Sci-Fi Book Club

Future book-club tasks must begin by reading, in order:

1. `AGENTS.md`
2. `docs/book-club-data-workflow.md`
3. `data/book-club.json`
4. The current published admin backlog at `/book-club/backlog/admin/`

The book-club pages are an isolated mini-site. Keep only the book-club navigation on those routes and do not add links to the personal website. `data/book-club.json` is the canonical dataset after the initial workbook import. Update it first, record the change in `data/book-club-changelog.md`, then run `node scripts/build-book-club.mjs`. Do not maintain a hand-coded duplicate list in HTML or JavaScript.

Do not expose contributor names, Suggested By fields, internal notes, eligibility operations, poll history, votes, research status, or other private data on public cards or the public JSON endpoint. The unlinked admin table may show the non-personal operational/history fields explicitly requested by the user. Use only source-backed metadata. Preserve the canonical schema's nullable values for unknown facts, but render explicit placeholders instead of blank admin cells. Never invent zero votes or poll counts; preserve existing verified zeroes. Document unresolved images or sources in the changelog.

Use one discrete positive integer for every displayed page count, never ranges or plus-values. Keep the numeric sort field separate but consistent. Every eligible book needs a source-backed poll description with no trailing period and a complete Signal option of at most 100 characters; compute its individual description budget without truncating title, surname, or count. Finish the description yourself rather than shipping a manual-review row.

Sci-Fi Book Club meetups occur on the third Friday of each month. Store explicit ISO meetup dates in canonical schedule metadata and render those dates on the Reading List and Current Poll pages; do not leave public schedule cards or poll banners at month-only labels. For a historical reading span covering multiple saved months, retain one explicit date for each applicable third-Friday meetup and document that derivation in the changelog. At each book-club update, compare the current client date with scheduled meetup dates; once a meetup has passed, move its current reading record to read/history and promote the next scheduled primary read, while keeping optional companion records explicitly labeled. Group all books selected for the same meetup together under the same Reading List state; an optional companion for that meetup is not a later up-next book. When a poll closes, record its final counts in canonical poll-history fields, clear the current-poll selection, promote the explicit winner to the next scheduled Reading List state, mark every selected reading record `Excluded` so it leaves the public backlog while remaining in canonical/admin data, and set the next third-Friday date as a no-books-yet Current Poll placeholder. Do not leave a passed meetup's book marked current without documenting a deliberate exception.

Use the page-count bands as meetup-planning guidance as well as poll labels: a Short plan may select two or three poll winners to reach roughly 200 combined pages for one meetup; a Medium plan selects one winner for one meetup; and a Long plan selects one winner whose reading/discussion is scheduled across multiple explicit third-Friday meetup dates. Poll closing and Reading List reconciliation must support multiple Short selections and multi-date Long reading spans; the user confirms the final selection when results are available.

Verify page counts against a specific reliable edition whenever an exact source is available, and record the ISBN or edition context in admin notes. When verified editions differ, select one clearly identified source-backed edition rather than presenting a universal count. Do not carry forward an inherited range, plus-value, or representative placeholder after finding a reliable exact edition count.

Keep public fuller synopses strictly spoiler-free: describe the premise, setting, and central tension only. Omit outcomes, contest results, deaths, hidden identities, late revelations, resolutions, and other details that a reader would reasonably prefer to discover in the book. Treat this as a recurring quality standard for every public card, not only current-poll books.

Deliver Signal poll options directly in the chat, with one complete option per standalone fenced text code block so its Copy button copies only the ready-to-paste option. Keep titles, labels, numbering, and character counts outside those blocks. A file link alone is not sufficient; the saved options file may be supplementary. Include the poll title and a separate standalone fenced follow-up message with the current poll-page link when preparing a poll handoff. Use the shared Signal formatter and preserve the 100-character/no-trailing-period requirements.

Signal polls support at most 10 entries. Before preparing a poll, count the currently eligible books in each standard page-count band: Short (under 200 pages), Medium (200–399 pages), and Long (400 pages or more). Warn the user when any category exceeds 10 entries; do not silently trim, split, or select a workaround. Decide the solution together with the user for that poll. Record the checked counts in the handoff or changelog when they are relevant to planning.

Order Signal poll options by ascending page count, using title A–Z as the tie-breaker. Keep the canonical `currentPollOrder`, saved options file, and delivered copyable options in that same order so the poll matches the website’s default sort.

After every processed poll/batch update, also prepare a standalone copyable Signal closing message. It must state the winning book or books and vote count(s), the meetup date or dates for the selected reading plan, and, when known, when the next poll will start. Do not recap received suggestions in the closing message; that creates avoidable confusion and error risk. Keep this message separate from the poll options and do not include unsupported or private details.

Use the user's exact approved poll-closing template unless they revise it: plain casual wording, no em dashes, no suggestions recap, and the user's chosen rocket emoji. Preserve the line breaks and quoted winner title. The template is:

`Our poll for {MEETUP DATE} meetup is closed. The winner, with {VOTES} votes:`
`"{WINNING BOOK}"`
`
`I'll start the next poll for {NEXT MEETUP DATE} meetup in a few weeks. Drop your book suggestions here in the chat 🚀`

Create a separate active reminder in this existing Local chat for the second Friday of each month, one week before the club's third-Friday meetup, reminding the user to start the next poll. The reminder must not create an extra chat, modify files, or publish anything.

Create a separate recurring post-meetup update in this existing Local chat for the Sunday immediately after each third-Friday meetup. It should update the Reading List in local preview-only mode, then prompt for the newest Signal transcript so suggestions from during or after the meetup can be reconciled into the next Current Poll and Book Backlog. It must not create an extra chat, push, publish, deploy, or modify unrelated pages.

Use standardized structural form options: Novel, Novella, Short Story, Short Story Collection, and Anthology. Use Short Story for a single standalone story; use Short Story Collection for a single author's collected stories and Anthology for an edited multi-author selection. Keep audience/genre qualifiers (e.g. middle-grade, young-adult, fantasy) and short-novel/edition nuances out of Form; retain relevant existing context in other metadata/admin notes. Do not classify by page count alone. The controlled vocabulary in scripts/book-club-forms.mjs is shared by generation and checks; extend it deliberately only for a genuinely different source-backed form.

Use verified, repository-hosted covers, retaining original URLs, source/rights notes, checksums, and retrieval metadata. On cards, put Wikipedia then Goodreads first on their own compact logo-and-label line. Put other verified resources on a separate line below, labeled Author Site and Publisher Site (Book Site for a distinct official book website). Include author or book-specific webpages when found, not generic publisher homepages (including book URLs that redirect to a generic homepage). Keep cards uncluttered: omit unmatched links/empty rows without filler and avoid duplicate regional publisher links. Preserve unselected research references in canonical/admin data. Verify the actual work, especially novella/expanded-novel distinctions, and document related-edition context. Do not reopen cloud internet configuration troubleshooting as part of routine data changes. Follow the persisted Signal-transcript update procedure in the workflow document.

For every supplied Signal transcript, record the latest message date/time (and timezone when available) as an import checkpoint in HANDOFF.md or the import log, distinguish it from the processing date, and summarize the suggestions, duplicates, reading/status updates, verified poll history, and unresolved items being extracted for the user. Do not infer dates from the current date or invent undated message timestamps. Routine intake and modest updates do not require a separate approval; pause before substantial work likely to consume significant time or usage and explain its scope. This does not authorize publishing website changes without their reviewed preview.

Always show a local or unpublished preview and wait for user review before any push, remote pull request, merge, or deployment of book-club changes. A request to implement or approval of the scope is not publication approval. Preserve unrelated website pages, existing images, IDs, history, design, and numeric page counts. The workflow lives in this repository so it can be retrieved in another chat/device; unpublished local changes are not assumed to be synchronized.

## Book-club working preferences and persistence

Use one Local chat in the existing project for routine updates until cloud research access has actually been verified. Whenever the user asks for the book-club workflow from any chat, make the first instruction to open or continue **Sci-fi Voting (Local)**; direct them to paste or attach the Signal transcript there from the beginning. Do not invite a transcript upload into a cloud chat and redirect them only after it fails. The user supplies the Signal transcript, clarifies poll selection if needed, reviews one concrete preview, and posts the prepared poll/message. The assistant handles research, reconciliation, data entry, Signal formatting, generation, checks, desktop/mobile preview, and approved publication. Do not make routine updates depend on multiple chats, new workbooks, screenshots, file archives, or repeated network-setting changes.

Preview before any push, remote pull request, merge, or deployment, including pushes to non-main branches: the public site is already being shared. This supersedes earlier permission to push without additional review. Complete reversible local work autonomously and do not repeatedly request approval for an already approved result.

Persist every new instruction using the project-wide rule above, update this guide and docs/book-club-data-workflow.md for recurring book-club preferences during the same draft, and log material decisions in data/book-club-changelog.md. Confirm saved instructions in the reply. Include these instruction files with the next approved repository update. GitHub becomes the shared durable record after an approved push; future Codex project chats/devices must use an up-to-date checkout and read these files. Do not rely on chat memory or assume unfinished local files or OneDrive sync are automatically available elsewhere. Latest explicit user instructions take precedence.
