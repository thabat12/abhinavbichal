# abhinavbichal.com

My personal website and blog. A fast, static site built with [Astro](https://astro.build), hosted on AWS
(S3 + CloudFront). Posts are plain Markdown files.

## Writing in the editor (recommended)

There's a private editor at **`/admin/`** on the live site (e.g.
`https://d1s0kf261ytuco.cloudfront.net/admin/`). Write with a formatting toolbar or raw Markdown,
drag in images, see a live preview styled like the real post page, and edit any existing post.

**How it's secured:** the editor is [Sveltia CMS](https://sveltiacms.app/), served from this site.
To sign in you paste a GitHub token that can write to this repository, and every save is a commit
that GitHub itself authorizes, so only accounts with write access to the repo can create or edit
posts. Without such a token the page can't change anything. It's also hidden from search engines.

**One-time: create your sign-in token**

1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens →
   Generate new token**.
2. Repository access: **Only select repositories** → `thabat12/abhinavbichal`.
3. Permissions → Repository permissions → **Contents: Read and write** (nothing else needed).
4. Pick an expiration (e.g. 1 year), generate, and paste it into the editor's
   **Sign In Using Access Token**. The browser remembers it until you sign out.

Never share the token. If it leaks, delete it on that same GitHub page and make a new one.

**Writing flow**

- **Posts → New**: title, optional summary, date, tags, and the post itself.
- **Draft** is on by default: saving keeps the post hidden. Turn it off and save to publish.
- **Save** commits to `master`; the deploy workflow puts it live in about a minute.
- Images you add are resized (max 1800px wide), converted to WebP, and stored in
  `public/images/posts/`.

## Writing from the terminal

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
| Home page dot animation (spacing, glow radius, softness) | `CONFIG` in `src/components/DotField.astro` |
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

## Hosting on AWS

The stack in `infra/blog-stack.yaml` creates a **private** S3 bucket, a CloudFront distribution
(HTTPS, pretty URLs, custom 404) with a free `https://dxxxx.cloudfront.net` address, and an IAM
role that lets GitHub Actions deploy. Cost for a personal blog is typically well under $1/month.

### One-time setup

You need the [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
installed and logged in (`aws configure`).

1. **Create the stack** (takes a few minutes; mostly waiting on CloudFront):

   ```bash
   aws cloudformation deploy --region us-east-1 --stack-name personal-blog \
     --template-file infra/blog-stack.yaml --capabilities CAPABILITY_IAM \
     --parameter-overrides GitHubRepo=thabat12/abhinavbichal
   ```

   If it fails because GitHub's OIDC provider already exists in your account, add
   `CreateGitHubOidcProvider=false` to `--parameter-overrides` and run it again.

2. **Get the outputs** (your site URL and the deploy role):

   ```bash
   aws cloudformation describe-stacks --region us-east-1 --stack-name personal-blog \
     --query 'Stacks[0].Outputs' --output table
   ```

3. **Tell GitHub about the role**: repo **Settings → Secrets and variables → Actions →
   Variables → New repository variable**, name `AWS_DEPLOY_ROLE_ARN`, value = `DeployRoleArn`.

4. **Deploy**: push to `master`, or run **Actions → Deploy → Run workflow**. Your site is live at
   the `SiteURL` output.

From then on, every push to `master` builds and deploys automatically
(`.github/workflows/deploy.yml`). No AWS keys are stored in GitHub; it uses short-lived
credentials scoped to this site only.

You can also deploy from your own machine any time with `npm run deploy`.

### Adding a custom domain later

If you buy a domain (easiest through Route 53, which creates the hosted zone for you), re-run
step 1 with `DomainName=yourdomain.com HostedZoneId=Z...` added to `--parameter-overrides`.
That adds an HTTPS certificate and DNS records; the next deploy uses the new URL automatically.
