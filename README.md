# Ruixing Cheng

[Personal website](https://chengruixing.cn/) · [English](https://chengruixing.cn/en/)

This repository contains the public static export of my bilingual portfolio, generated with Astro.

- Run `python3 -m http.server 8080 --directory public --bind 127.0.0.1` to preview the site locally.
- Vercel serves the files in `public/` directly.
- GitHub Actions runs `node pages.mjs` to prepare a copy with the GitHub Pages project prefix and validate internal links before publishing.
