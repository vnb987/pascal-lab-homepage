// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are filled in by the GitHub Actions workflow
// (.github/workflows/deploy.yml), so the same code works for
//   https://<org>.github.io/            (repository named <org>.github.io)
//   https://<org>.github.io/<repo>/     (any other repository name)
//   https://your-domain.org/            (custom domain)
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
