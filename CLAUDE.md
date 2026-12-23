# abhinavbichal.com

Personal site + blog built with Astro, hosted on AWS (S3 + CloudFront). See README.md for details.

## Pull requests
- Agents may merge their own pull requests into `master` without asking, once `npm run build` passes.
- Merging into `master` deploys the site live (`.github/workflows/deploy.yml`), so only merge changes that are ready to publish.
- After merging, check that the Deploy workflow run succeeded.

## Project notes
- Blog posts: `src/content/posts/*.md`. `draft: true` posts are not published.
- Home page: `src/pages/index.astro`; background animation: `src/components/GlyphField.astro`.
- Site settings (name, socials, nav): `src/consts.ts`.
- Infra: `infra/blog-stack.yaml` (CloudFormation stack `personal-blog`, us-east-1). Changes to it need
  the stack re-deployed by the owner from their machine before they take effect.
