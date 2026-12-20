# Marvel Reading Order Builder

Build reading orders for Marvel comics, and explore who made them. Two static pages, no backend and no API key.

> **Unofficial fan project.** Not affiliated with, endorsed by, or sponsored by Marvel Entertainment. It uses metadata only and distributes no comic content. Issues open on marvel.com. Marvel and related names are trademarks of their owners.

## Pages

**Reading order builder** (`index.html`)
- Search issues by title, browse a whole series, or load everything a creator worked on.
- Add issues to a list. It stays sorted by release date, or switch to manual order.
- Tick off issues you have read, with a "Continue reading" shortcut to the next one.
- A "Where to read" panel for each issue: Marvel Unlimited, library apps, shops and collected editions.
- Export as Markdown, CSV or JSON, and import JSON back. Keep several named lists.
- Works on phones, with Find and Reading order tabs.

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

## Notes

- "Hide collected editions" guesses from series names, so a few trade paperbacks or hardcovers may slip through.
- The collaboration counts are estimates unless you scan every issue.
- Release date is a good default reading order, but not always the best story order.
