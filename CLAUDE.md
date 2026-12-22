# Pascal lab website

Static website for the Parallel and Scalable Computer Architecture Lab (Pascal), built with Astro
and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## Commands
- `npm install` then `npm run dev` (http://localhost:4321) to preview.
- `npm run build` must pass before every push. Output goes to `dist/` (not committed).
- Node 22.23.4 or newer (required by Astro 7).

## First deployment (do these in order)
1. Create the GitHub repository. Ask the owner which account or organization and which name to use
   if they have not said. A repository named `<owner>.github.io` is served at `https://<owner>.github.io/`;
   any other name is served at `https://<owner>.github.io/<repo>/`. Both work without code changes.
2. Push this folder to the `main` branch (`node_modules/` and `dist/` are git-ignored).
3. Turn on Pages with GitHub Actions as the source:
   `gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`
   (if Pages already exists: `gh api -X PUT repos/<owner>/<repo>/pages -f build_type=workflow`).
4. Watch the "Deploy to GitHub Pages" run (`gh run watch`) and report the site URL from
   `gh api repos/<owner>/<repo>/pages --jq .html_url`.

Custom domain (only if the owner asks): add the domain under Settings > Pages (or
`gh api -X PUT repos/<owner>/<repo>/pages -f cname=<domain>`), tell the owner which DNS records to
create at their registrar, then enable "Enforce HTTPS" once the certificate is issued.
No code change is needed: the workflow reads the URL and base path from the Pages settings.

## Where content lives (edit data, not pages)
| What | File |
|---|---|
| Lab name, school, college, department, office, address, email, intro | `src/data/site.json` |
| News (newest first) | `src/data/news.json` |
| Publications (newest year first; `selected: 1..4` puts a paper on the home page in that order, `false` otherwise) | `src/data/publications.json` |
| Professor profile and students | `src/data/members.json` |
| Research areas and approach | `src/data/research.json` |
| Recruiting text | `src/data/join.json` |

Rules for content:
- Every visible text has an English (`en`) and a Korean (`ko`) version. Add both. The site is English
  by default; the EN/KO switch in the header shows one or the other.
- In text fields you may use `**bold**`, `*italic*`, `[text](url)`, and the placeholders `{school}`,
  `{college}`, `{department}`, `{email}`, which are filled from `site.json`. Current-affiliation text
  should use these placeholders so a move to another school only needs `site.json` edited.
  Past facts (news items, career rows) keep the literal school name.
- Images go in `public/images/papers/` or `public/images/members/`, and are referenced from data as
  `/images/papers/<file>` (`figure` on a publication, `photo` on a person). Leave the field `null`
  when there is no image; nothing is drawn in that case. Keep images under about 300 KB (WebP or JPEG).
- A student entry in `members.json` looks like:
  `{ "name": { "en": "Gildong Hong", "ko": "홍길동" }, "role": { "en": "M.S. student", "ko": "석사과정" }, "photo": null, "email": "..." }`
  Student names are bolded automatically in author lists.
- Links inside the site must go through `url()` from `src/lib/util.ts` so they keep working under a
  `/<repo>/` base path.

## Design rules
- Colours are CSS variables in `src/styles/global.css`: light mode (default) is white with navy
  `#1b2a6e` text; dark mode is `#121314` with `#f2f2f0` text. The choice and the language are saved in
  localStorage (`pascal-theme`, `pascal-lang`).
- Keep the layout quiet: one font (IBM Plex Sans KR, self-hosted via @fontsource), no extra colours,
  section heading on the left and content on the right.
- The logo lockup sizes in `.lockup` are tuned to IBM Plex metrics so the mark spans from the top of
  "Pascal" to the baseline of the full name. Change them together if the font or sizes change.
- Check every change at 390 px and 1280 px wide, in both languages and both themes.
