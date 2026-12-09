import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { signalOption, signalDescriptionBudget } from "./book-club-signal.mjs";
import { throws } from "node:assert/strict";
import { coverUrl, verifyLocalCover } from "./book-club-covers.mjs";
import { publicBookLinks } from "./book-club-links.mjs";
import { verifyBookForm } from "./book-club-forms.mjs";
import { formatMeetupDates, formatMeetupDateWithOrdinal } from "./book-club-dates.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(await readFile(join(root, "data/book-club.json"), "utf8"));
const current = await readFile(join(root, "book-club/index.html"), "utf8");
const backlog = await readFile(join(root, "book-club/backlog/index.html"), "utf8");
const reading = await readFile(join(root, "book-club/reading/index.html"), "utf8");
const admin = await readFile(join(root, "book-club/backlog/admin/index.html"), "utf8");
const publicData = await readFile(join(root, "book-club/data/books.json"), "utf8");

const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};
const count = (text, pattern) => text.match(new RegExp(pattern, "g"))?.length || 0;

const allBooks = data.books;
allBooks.forEach(verifyBookForm);
await Promise.all(allBooks.map((book) => verifyLocalCover(book, root)));
const eligibleBooks = allBooks.filter((book) => !book.eligibilityStatus || book.eligibilityStatus === "Eligible");
const currentBooks = allBooks.filter((book) => book.currentPoll).sort((a, b) => a.currentPollOrder - b.currentPollOrder);
const readingBooks = allBooks.filter((book) => book.readingFeed).sort((a, b) => b.readingFeed.sortKey - a.readingFeed.sortKey || a.title.localeCompare(b.title));
const currentReading = readingBooks.filter((book) => book.readingFeed.state === "current");
const upNextReading = readingBooks.filter((book) => book.readingFeed.state === "up-next");
const currentPollDateLabel = formatMeetupDateWithOrdinal(data.currentPollDate);
const publicBannedCopy = /Vote for our next book|short books|Multiple votes allowed|These are &lt;200 pages|Longer books next poll|small orbit|SHORT LIST|one next read|See all 14|Opens the Signal|Suggested By|Stefan|Liam|Irene|Celeste|Internal|Research Status|Eligibility Status|Last Poll|Total Votes/;
const adminBannedCopy = /Poll premise|pollPremise|Suggested By|Stefan|Liam|Irene|Celeste|Personal website|mike vais|Author Full Name|Research Status/;

assert(allBooks.length > 0, "canonical backlog is empty");
assert(new Set(allBooks.map((book) => book.recordId)).size === allBooks.length, "canonical record IDs must be unique");
assert(new Set(allBooks.map((book) => book.slug)).size === allBooks.length, "canonical slugs must be unique");
assert(count(current, 'class="book-card"') === currentBooks.length && count(backlog, 'class="book-card"') === eligibleBooks.length, "public card coverage does not match eligible canonical records");
assert(currentReading.length >= 1 && currentReading.length <= 4 && upNextReading.length <= 4 && readingBooks.length >= 2, "reading list schedule needs between one and four current books and no more than four upcoming books");
assert(typeof data.currentPollDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.currentPollDate), "current poll needs an explicit ISO meetup date");
assert(readingBooks.every((book) => Array.isArray(book.readingFeed.meetupDates) && book.readingFeed.meetupDates.length > 0 && formatMeetupDates(book.readingFeed.meetupDates)), "every reading-list book needs explicit meetup date metadata");
assert(count(reading, 'class="reading-feature current"') === 1 && count(reading, 'class="reading-current-card"') === currentReading.length && count(reading, 'reading-up-next-panel') === 1 && count(reading, 'class="reading-next-card"') === upNextReading.length && count(reading, 'class="reading-history-row"') === readingBooks.length - currentReading.length - upNextReading.length, "reading list card coverage does not match canonical schedule");
assert(reading.includes("Reading List") && reading.includes("Current Poll") && reading.includes("Book Backlog"), "reading list navigation is incomplete");
assert(reading.includes("Currently reading") && reading.includes("Up next") && reading.includes("Newest to oldest"), "reading list labels are incomplete");
assert(readingBooks.every((book) => reading.includes(`data-book-id="${book.recordId}"`) && reading.includes(`${book.pageCountDisplay} pages`) && reading.includes(`${book.originalPublicationYear}`) && reading.includes(formatMeetupDates(book.readingFeed.meetupDates))), "reading feed is missing canonical book metadata");
assert(currentBooks.length === 0 ? current.includes(currentPollDateLabel) && current.includes("No active poll") && current.includes("Medium books (200–399 pages)") && current.includes("December 18th, 2026") : current.includes("VOTING FOR") && current.includes(currentPollDateLabel) && !current.includes("POLLING FOR"), "current poll placeholder or voting copy is missing or incorrect");
const labeledReadingBooks = readingBooks.filter((book) => book.readingFeed.note);
assert(count(reading, 'class="reading-note"') === labeledReadingBooks.length && reading.includes("Full Novel Optional") && reading.includes("Optional") && !reading.includes("Optional Read"), "reading-list labels are missing or stale");
assert(!/<a\s/.test(reading.replace(/[\s\S]*?<\/header>/, "")), "reading feed cards contain unexpected links");
assert(allBooks.every((book) => book.cover?.url && book.cover?.sourceUrl && book.cover?.rightsNote), "every book needs an image URL, source URL, and rights note");
assert(allBooks.every((book) => /^\d+$/.test(String(book.pageCountDisplay)) && Number(book.pageCountDisplay) > 0), "every book needs one positive integer page count, never a range or plus-value");
assert(allBooks.every((book) => Number.isInteger(book.pageCountSortKey) && book.pageCountSortKey > 0), "every book needs a numeric page-count sort key");
assert(allBooks.every((book) => Number(book.pageCountDisplay) === book.pageCountSortKey), "display and sort counts must agree while remaining separate fields");
assert(allBooks.every((book) => typeof book.displayAuthor === "string" && typeof book.authorLastName === "string" && Object.hasOwn(book, "editorCredit")), "author attribution fields are not normalized");
assert(allBooks.every((book) => !Object.hasOwn(book, "author") && !Object.hasOwn(book, "pollOrder") && !Object.hasOwn(book, "pageCountMin") && !Object.hasOwn(book, "pollPremise")), "redundant legacy data fields remain");
assert(currentBooks.every((book, index) => book.currentPoll && book.currentPollOrder === index + 1), "current poll flags and order contradict each other");
assert(allBooks.filter((book) => !book.currentPoll).every((book) => book.currentPollOrder === null), "backlog records must not have a current-poll order");
assert(allBooks.every((book) => typeof book.pollDescription === "string" && book.pollDescription.length > 0), "every book needs a poll description");
assert(allBooks.every((book) => !/\.$/.test(book.pollDescription)), "poll descriptions must not end in a period");
assert(allBooks.every((book) => !/\b(?:award|hugo|nebula|science-fiction|sci-fi)\b/i.test(book.pollDescription)), "poll descriptions must not use awards or genre-label wording");
assert(allBooks.every((book) => Array.isArray(book.externalLinks) && book.externalLinks.every((link) => link.label && /^https:\/\//.test(link.url))), "external links need a label and a secure direct book URL");
assert(allBooks.every((book) => book.externalLinks.every(({label,url}) => {
  const link = new URL(url);
  if (label === "Wikipedia") return link.hostname === "en.wikipedia.org" && link.pathname.startsWith("/wiki/");
  if (label === "Goodreads") return link.hostname === "www.goodreads.com" && /^\/book\/show\/\d+/.test(link.pathname);
  return true;
})), "a reading-resource label points outside its expected book-page destination");
assert(current.includes("Current Poll") && current.includes("Vote in Signal"), "current poll action is missing its label or Signal link");
assert(count(current, "id=\"current-poll-heading\"") === 1, "current poll should have one accessible heading");
assert(current.includes("book-club-nav-signal") && !current.includes("book-club-action"), "Signal action is not integrated into the navigation row");
assert(count(current, "book-club-nav-meetup") === 1 && count(backlog, "book-club-nav-meetup") === 1, "Meetup action is missing from a public page");
assert(count(current, "book-club-nav-signal") === 1 && count(backlog, "book-club-nav-signal") === 1 && count(admin, "book-club-nav-signal") === 1, "Signal action is missing from a generated page");
assert(count(reading, "book-club-nav-signal") === 1, "Signal action is missing from the reading feed");
assert(current.includes("https://www.meetup.com/cosmic-chapter-chat-santa-cruzs-sci-fi-book-club/") && backlog.includes("https://www.meetup.com/cosmic-chapter-chat-santa-cruzs-sci-fi-book-club/"), "Meetup URL is incorrect or missing");
assert(count(current, "book-club-logo") === 1 && count(backlog, "book-club-logo") === 1 && count(admin, "book-club-logo") === 1, "book-club logo image is missing from a generated page");
assert(count(reading, "book-club-logo") === 1, "book-club logo image is missing from the reading feed");
assert(!current.includes('class="book-club-brand" href="/book-club/">SCI-FI BOOK CLUB') && !backlog.includes('class="book-club-brand" href="/book-club/">SCI-FI BOOK CLUB'), "text brand remains instead of the logo image");
assert(!publicBannedCopy.test(current) && !publicBannedCopy.test(backlog) && !publicBannedCopy.test(publicData), "removed private or promotional copy remains in public generated pages");
assert(!adminBannedCopy.test(admin), "private or excluded workbook fields remain in generated admin output");
assert(!/Poll premise|pollPremise|lastPollDate|lastPollVotes|totalPolls|totalVotes/.test(current + backlog + publicData), "admin-only poll fields remain in public generated output");
assert(!/Poll description|pollDescription/.test(publicData), "poll descriptions remain in the public data projection");
assert(!/editionNote|sourceNote|websiteDisplayNotes|lastVerifiedDate|eligibilityStatus|"sources"/.test(publicData), "admin-only metadata notes remain in the public data projection");
assert(!/No verified external links recorded|Manual review required/.test(current + backlog + admin), "missing-link filler or unfinished Signal options remain");
assert(!/[⌁~]/.test(current) && !/[⌁~]/.test(backlog), "a tilde-like Jump To glyph remains");
assert(!current.includes("jump-icon") && !backlog.includes("jump-icon"), "Jump To still contains an icon element");
assert([...current.matchAll(/<article[^>]*class="book-card"[\s\S]*?<\/article>/g)].every(([card]) => !/<a\s/.test(card.replace(/<section class="book-external-links"[\s\S]*?<\/section>/, ""))), "current cards contain non-external clickable links");
assert([...backlog.matchAll(/<article[^>]*class="book-card"[\s\S]*?<\/article>/g)].every(([card]) => !/<a\s/.test(card.replace(/<section class="book-external-links"[\s\S]*?<\/section>/, ""))), "backlog cards contain non-external clickable links");
assert(count(current, "data-book-image") === currentBooks.length, "current poll does not have one image element per card");
assert(count(backlog, "data-book-image") === eligibleBooks.length, "backlog does not have one image element per card");
assert(eligibleBooks.every((book) => backlog.includes(`src="${coverUrl(book).replaceAll("&", "&amp;")}"`)), "a public image URL does not use its canonical local asset when available");
const expectedResourceLinks = (list) => list.reduce((total, book) => total + publicBookLinks(book).length, 0);
assert(count(current, 'class="book-external-links"') === currentBooks.filter((book) => expectedResourceLinks([book])).length, "current resource-link sections differ from canonical records");
assert(count(backlog, 'class="book-external-links"') === eligibleBooks.filter((book) => expectedResourceLinks([book])).length, "backlog resource-link sections differ from canonical records");
assert(JSON.parse(publicData).books.every((book) => JSON.stringify(book.externalLinks) === JSON.stringify(publicBookLinks(allBooks.find((record) => record.recordId === book.recordId)))), "public book links must match verified canonical resources without research notes");
for (const list of [currentBooks, eligibleBooks]) {
  const output = list === currentBooks ? current : backlog;
  for (const book of list) for (const link of publicBookLinks(book)) {
    assert(output.includes(`href="${link.url.replaceAll("&", "&amp;")}" target="_blank" rel="noopener noreferrer"`), `${book.recordId}: resource link is missing or unsafe`);
  }
}
const signalOptions = allBooks.map(signalOption);
assert(signalOptions.every((option, index) => option.length <= 100 && (!allBooks[index].eligibilityStatus || allBooks[index].eligibilityStatus === "Eligible" ? option.endsWith(" pages") : option === "Not applicable")), "a generated Signal option exceeds 100 characters or has the wrong historical placeholder");
assert(eligibleBooks.every((book) => book.pollDescription.length <= signalDescriptionBudget(book)), "a description exceeds its book-specific character budget");
// Regression cases: reject unsupported display formats, periods, and overflow;
// do not truncate descriptions or publish a blank manual-review option.
const example = allBooks[0];
for (const pageCountDisplay of ["96–112", "600+", "0"]) {
  throws(() => signalOption({ ...example, pageCountDisplay }), /positive integer/);
}
throws(() => signalOption({ ...example, pollDescription: `${example.pollDescription}.` }), /trailing period/);
throws(() => signalOption({ ...example, pollDescription: "x".repeat(signalDescriptionBudget(example) + 1) }), /budget/);
assert(signalOption({ ...example, pollDescription: "x".repeat(signalDescriptionBudget(example)) }).length === 100, "exact 100-character options should be accepted");
for (const header of ["Author last name", "Current poll order", "Page count display", "Page count sort key", "Poll description", "Signal option", "Signal option status", "Last poll date", "Last poll votes", "Total polls", "Total votes", "Award verification status", "Image verification status"]) {
  assert(admin.includes(`>${header}</th>`), `admin table does not render ${header}`);
}
assert((admin.match(/<th scope="col">/g) || []).length === (admin.match(/<(?:th scope="row"|td)(?:\s|>)/g) || []).length / allBooks.length, "admin header and row cell definitions differ");
assert(allBooks.every((book) => admin.includes(`<th scope="row">${book.recordId}</th>`)) && admin.includes('<th scope="col">ID</th>'), "admin ID column is missing or shifted");
assert(admin.includes(`${allBooks.length} total records · ${eligibleBooks.length} eligible`), "admin page does not expose the comprehensive record scope");
if (eligibleBooks.length !== allBooks.length) assert(admin.includes(">Not applicable</td>"), "historical records do not use the explicit Signal placeholder");
assert(admin.includes(">3</td>") && admin.includes(">2</td>") && admin.includes(">1</td>"), "admin table does not render reconciled poll history values");
for (const label of ["Page count", "Form", "Published", "Synopsis", "Themes", "Vibe"]) {
  assert(count(current, `<dt>${label}</dt>`) === currentBooks.length, `current poll does not render ${label} on every card`);
  assert(count(backlog, `<dt>${label}</dt>`) === eligibleBooks.length, `backlog does not render ${label} on every card`);
}
assert(count(current, "value=\"awards\"") === (currentBooks.length ? 1 : 0) && count(backlog, "value=\"awards\"") === 1 && count(admin, "value=\"awards\"") === 1, "Awards First sorting is missing from a generated page");
assert(currentBooks.every((book) => current.includes(`id="${book.slug}"`)), "a current Jump To target is missing");
assert(eligibleBooks.every((book) => backlog.includes(`id="${book.slug}"`)), "a backlog Jump To target is missing");

if (failures.length) {
  console.error(failures.map((failure) => `FAIL: ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Book-club static checks passed: ${currentBooks.length} current cards, ${eligibleBooks.length} eligible backlog cards, ${allBooks.length} admin records.`);
