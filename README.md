# Marvel Reading Order Builder

Build reading orders for Marvel comics, and explore who made them. Two static pages, no backend and no API key.

> **Unofficial fan project.** Not affiliated with, endorsed by, or sponsored by Marvel Entertainment. It uses metadata only and distributes no comic content. Issues open on marvel.com. Marvel and related names are trademarks of their owners.

## Pages

**Reading order builder** (`index.html`)
- Search issues by title, browse a whole series, or load everything a creator worked on.
- **Big events in one click.** Starter chips for Hickman's run, Civil War, House of X and Secret Wars, plus 15 more under "More big events" (Infinity Gauntlet, House of M, Annihilation, Siege, Fear Itself, Avengers Vs. X-Men, Age of Ultron, Original Sin, War of the Realms, King in Black and others). Each loads the core series and its main tie-in series together.
- Add issues to a list. It stays sorted by release date, or switch to manual order.
- Tick off issues you have read, with a "Continue reading" shortcut to the next one.
- **Cover thumbnails** in the list. They load as rows scroll into view, one request each, and are remembered in your browser, so each cover is fetched once. They stay under about 40 of the API's 60 requests per minute so searches are never starved. Untick Covers to turn them off.
- **Pace plan.** Tell it how many issues you read per day or week and it works out a schedule for the issues you have not read yet, with a finish date. Download it as an `.ics` file for Google Calendar, Apple Calendar or Outlook, or copy it as text.
- A "Where to read" panel for each issue: Marvel Unlimited, library apps, shops and collected editions.
- **Share your progress.** Export / import has "Copy link with my progress" next to the plain share link. The link also carries which issues you have read, as one bit per issue (about 1.5 KB for 100 issues). When someone opens it they get a tick box, "Keep the sender's read marks", on by default; untick it to import a clean list. Plain share links and old links work as before. Pair it with Compare / merge to see where you and a friend differ.
- **Keyboard shortcuts.** `/` search, `j`/`k` move, `x` mark read or unread (with nothing selected it marks NEXT UP, with Undo), `Enter` details, `o` open on marvel.com, `t` light/dark, `Esc` clear, `?` help. They pause while you type or a dialog is open.
- **Search this list.** Once a list has 6 or more issues, a search box and a series dropdown appear above it. Several words must all match the title or series. Filtering only changes the view: row numbers keep their real position, reordering is paused, and Print list prints just what is shown.
- **Find gaps** (List tools menu). For each series where the list has two or more issues, it finds issues released between your first and last one that are missing, for example the one issue skipped in a run. Add one series or all of them, with Undo. In a manually ordered list each added issue goes next to its neighbours in that series. It uses about one API request per series, remembered for 12 hours. "Main numbering only" skips .1 teasers and other extras.
- **Compare and merge lists.** Pick any two of your lists (for example your own and one a friend shared with you) and see what is only in A, only in B, and in both, matched by issue ID, with a note where the read status differs. Then add the missing issues to either list (with Undo), or create a new list from the merge, the overlap, or either difference. In a merge an issue counts as read if it is read in either list.
- **Share a list with a link.** Export / import > Copy share link. The whole list is packed into the link itself (about 1.5 KB for 100 issues), so there is no server and nothing is uploaded. Whoever opens it is asked whether to import a copy, and can name it. On phones it opens the native share sheet.
- Export as Markdown, CSV or JSON, and import JSON back. Keep several named lists.
- Works on phones, with Find and Reading order tabs.
- **Dark mode.** Follows your system setting until you press the Light mode / Dark mode button in the header. Your choice is remembered, and both pages use it.
- **Print view.** Export / import > Print list prints a clean checklist (title, date printed, a tick box per issue, read issues struck through, two columns for long lists). It always prints black on white, even in dark mode. Turn on Hide read first to print only what is left.
- **Installable and offline-friendly.** Add it to your home screen or install it from the browser (an Install app button appears when your browser supports it). The pages and your lists keep working offline. Loading new data still needs the API.

**Creator explorer** (`explorer.html`)
- A career timeline with one row per series, plus issues per year.
- A collaboration graph. It scans issue credits (one API request per issue) and shows who a creator worked with most.
- "Plan next stop" for a collaborator: the issues they share, then what that person made next, before, or elsewhere.

## Data

Everything comes from the community [Marvel Metadata API](https://marvel.emreparker.com/) ([source](https://github.com/emreparker/marvel-comics)). It is a separate hobby project, so please be kind to it:

- The API allows 60 requests per minute. The pages pace themselves and cache results in your browser for 12 hours.
- The explorer's credits scan is the heaviest feature. Narrow the timeline first, and use the cheaper depth settings.
- If the API is down, the pages cannot load new data.

Your lists and read marks are stored in your own browser (localStorage). They do not sync between devices. Use Export JSON for backups.

## Run locally

Any static server works. For example:

```
python -m http.server 5178
```

Then open http://localhost:5178.

## Deploy

It is plain HTML, CSS and JavaScript. Serve this folder from GitHub Pages, Netlify, Cloudflare Pages or any web server. The API sends `Access-Control-Allow-Origin: *`, so it works from any domain.

## License

The code is released under the [MIT License](LICENSE). The license covers this code only. Marvel names, characters and cover art belong to their owners, and the data belongs to the Marvel Metadata API project.

## How sharing and offline work

- A share link is `#share=` followed by your list, compressed and base64 encoded. The part after `#` is never sent to any server. Imported and shared data is rebuilt field by field and only marvel.com links are accepted, so a hand-made link cannot inject anything.
- `sw.js` is a small service worker. Pages load network-first and revalidate with the server (so a new deploy shows up on the next load) and fall back to the cached copy offline. Icons and the manifest are served from cache. Calls to the API, fonts and covers are never intercepted.
- To change the cached file list, edit `SHELL` in `sw.js` and bump `CACHE`.

## Notes

- "Hide collected editions" guesses from series names, so a few trade paperbacks or hardcovers may slip through.
- The collaboration counts are estimates unless you scan every issue.
- Release date is a good default reading order, but not always the best story order.
