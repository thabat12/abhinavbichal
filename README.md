# abhinavbichal.com

My personal website and blog. A fast, static site built with [Astro](https://astro.build), hosted on AWS
(S3 + CloudFront). Posts are plain Markdown files.

## Daily workflow: write a musing → publish

```bash
npm run new -- "The thing I was thinking about" --template musing   # or: --template post
npm run dev                                                        # preview at http://localhost:4321
# write in src/content/posts/<slug>.md, then set draft: false
npm run deploy                                                     # or just git push (see CI below)
```

Drafts (`draft: true`) show up in `npm run dev` with a "draft" label but are never published.

## Where things live

| What | Where |
| --- | --- |
| Name, social links, nav | `src/consts.ts` |
| Home page text | `src/pages/index.astro` |
| Home page glyph animation (cell size, radius, trail length, characters) | `CONFIG` in `src/components/GlyphField.astro` |
| Heading "decode" effect | `src/components/ScrambleText.astro` |
| Blog posts | `src/content/posts/*.md` |
| New-post templates | `templates/` (add your own: `templates/foo.md` → `--template foo`) |
| Colors, fonts, spacing | `src/styles/global.css` (CSS variables at the top) |
| Page layouts | `src/layouts/` |
| Images in posts | `public/images/` → reference as `/images/x.jpg` |
| Domain (for RSS/sitemap) | `astro.config.mjs` → `site`, plus `public/robots.txt` |

The home animation respects the visitor's "reduce motion" setting and follows light/dark mode.

Post frontmatter:

```yaml
title: "Title"
description: "Optional one-liner shown in lists and link previews"
date: 2026-12-21
updated: 2027-01-05   # optional
tags: [musings, tech]
draft: false
```

Built-in: RSS feed (`/rss.xml`), sitemap, tag pages, reading time, prev/next links,
light/dark mode, syntax highlighting, 404 page.

## AWS hosting (one-time setup)

The stack in `infra/blog-stack.yaml` creates a **private** S3 bucket, a CloudFront distribution
(HTTPS, pretty URLs, custom 404), and optionally an ACM certificate + Route 53 records for your
domain and an IAM role so GitHub Actions can deploy. Cost for a personal blog is typically
well under $1/month (plus ~$0.50/month per Route 53 hosted zone and your domain registration).

Requires Node 22+. Prereqs for deploying: [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
configured (`aws configure` or `aws sso login`). Deploy in **us-east-1** (CloudFront certificates
must live there).

**Option A — no custom domain yet** (uses a `dxxxx.cloudfront.net` URL):

```bash
aws cloudformation deploy --region us-east-1 --stack-name personal-blog \
  --template-file infra/blog-stack.yaml
```

**Option B — with your domain** (domain's hosted zone must already be in Route 53; if you buy
the domain through Route 53 this is automatic):

```bash
aws cloudformation deploy --region us-east-1 --stack-name personal-blog \
  --template-file infra/blog-stack.yaml \
  --parameter-overrides DomainName=abhinavbichal.com HostedZoneId=Z0123456789ABC
```

(Certificate validation can take 5–30 minutes on first deploy.) You can start with A and
re-run with B later.

Then publish:

```bash
npm run deploy     # builds, syncs to S3, invalidates CloudFront
aws cloudformation describe-stacks --stack-name personal-blog --region us-east-1 \
  --query 'Stacks[0].Outputs'   # shows your site URL
```

`site` in `astro.config.mjs` is set to `https://abhinavbichal.com`; change it if your URL differs.

### Optional: auto-deploy on `git push`

1. Push this folder to a GitHub repo.
2. Re-deploy the stack with `GitHubRepo=thabat12/abhinavbichal` added to `--parameter-overrides`
   and `--capabilities CAPABILITY_IAM` added to the command (it creates an IAM role)
   (add `CreateGitHubOidcProvider=false` if your account already has GitHub's OIDC provider).
3. In the repo's Settings → Secrets and variables → Actions → **Variables**, add
   `AWS_DEPLOY_ROLE_ARN`, `S3_BUCKET` and `CLOUDFRONT_DISTRIBUTION_ID` from the stack outputs.

Now every push to `master` builds and deploys (`.github/workflows/deploy.yml`). No long-lived
AWS keys are stored in GitHub.
