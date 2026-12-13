# Adding an essay

1. Create a file in this folder named `YYYY-MM-DD-short-title.js`, for example `2027-01-05-my-new-essay.js`.
   On github.com: **Add file → Create new file**.
2. Paste this in and fill it out:

```js
export default {
  title: `My Title: The Subtitle`,
  date: `January 5, 2027`,
  query: `The question this essay asks?`,
  paragraphs: [
    `First paragraph.`,
    `Second paragraph.`,
  ],
};
```

3. Commit to `main`. Cloudflare rebuilds the site on its own.

Good to know:

- The newest date takes the lead spot. Numbers, year headings and reading times are worked out for you.
- `query` is optional. It appears in "Open query" and is highlighted halfway through the essay. Leave the line out to skip both.
- The part of the title after the first `: ` is shown as the subtitle.
- Wrap each paragraph in backticks and end it with a comma, so quotes and apostrophes need no special care.
- The file name is the essay's link, so don't rename a file once you've shared it.
- A file without a title, a readable date and paragraphs is left off the site. If a typo breaks the build, Cloudflare keeps the previous version live.
- Files starting with `_` are ignored, which is handy for drafts. This repo is public, so drafts committed here can be read on GitHub.
