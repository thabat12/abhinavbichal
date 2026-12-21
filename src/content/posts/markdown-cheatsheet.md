---
title: Markdown cheatsheet (draft)
description: A reference for everything a post can do. It's a draft, so it only shows up in dev.
date: 2026-12-20
tags: [meta]
draft: true
---

This post is marked `draft: true`, so it appears when running `npm run dev` but is **not**
published. Delete it whenever you like.

## Text

**Bold**, _italic_, ~~strikethrough~~, `inline code`, and [a link](https://example.com).

## Lists

- An item
- Another item
  - Nested

1. First
2. Second

## Quote

> A quote, for when someone else said it better.

## Code

```js
function muse(thought) {
  return `I was thinking about ${thought}…`;
}
```

## Table

| Idea | Status |
| ---- | ------ |
| Blog | Done   |
| More | Soon   |

## Images

Put images in `public/images/` and reference them like this:

`![Alt text](/images/photo.jpg)`
