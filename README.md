# Welch Ave. Station: Digital Marketing Final Project

Group website for Digital Marketing (Ivy College of Business, Fall 2026). It collects the whole semester's work for our client, Welch Ave. Station.

Live site: https://johnpezley.github.io/welchave/

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Team introduction, executive summary, links to each project, recommendations |
| Audit summary | `audit.html` | Short report to the owner and four quick wins in priority order |
| UI & UX audit | `audit-ui-ux.html` | Page-by-page interface review, every team member's task times, prioritized fixes |
| SEO audit | `audit-seo.html` | Target keywords, indexing, titles and meta descriptions, prioritized fixes |
| Technical & performance audit | `audit-performance.html` | Lighthouse scores, HTTPS, mobile layout, accessibility, prioritized fixes |
| Ads | `ads.html` | Goal, targeting, hook, ad copy, financial estimates, and the four ads placed around the page like real ads |
| Landing | `landing.html` | The page every ad links to: "No cover. No catch." hero, day-by-day specials, and visit info |
| Email | `email.html` | Sign-up form, list-building plan, inbox preview (light and dark mode), and conversion strategy |

Shared files: `style.css` (all styling), `nav.js` (the Audit drop-down menu) and `script.js` (landing-page specials picker). All images sit in the top folder next to the pages.

## Update the live site (web browser, no coding tools needed)

1. Download the latest files from GitHub before editing, so you don't overwrite a teammate's changes.
2. Open the repository on github.com: `johnpezley/welchave`.
3. Click **Add file → Upload files**.
4. Drag in the changed files. Files with the same name replace the old ones.
5. Type a commit message, such as "Update site", and click **Commit changes**.
6. Wait 1–2 minutes, then refresh the live site.

## Before you submit, check that:

- [ ] Every nav link works, including the three pages under Audit
- [ ] Clicking each of the four ads on the Ads page opens the Landing page
- [ ] The Landing page's day buttons switch the specials
- [ ] The email sign-up form and the Light / Dark preview switch work
- [ ] The site looks right on a phone

## Editing later

- **Team headshots:** in `index.html`, replace each `<div class="avatar">` with an `<img class="avatar">` (instructions are in a comment above the team cards).
- **Specials:** they live at the top of `script.js` (`SPECIALS`) and in the fallback list in `landing.html`.
- **Colors and fonts:** the variables at the top of `style.css`.
