# Pascal Lab website

Website of the Parallel and Scalable Computer Architecture Lab (Pascal).

- Pages: Home, Research, Members (Professor, Students), Publications, Join us
- English by default with a Korean switch; light mode by default with a dark mode switch
- Content is in `src/data/*.json`; see `CLAUDE.md` for how to edit and deploy

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Pushing to `main` deploys to GitHub Pages through GitHub Actions
(Settings > Pages > Source: GitHub Actions).
