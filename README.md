# makefun-news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/gamingjancok11-ctrl/makefun-news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/gamingjancok11-ctrl/makefun-news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

"The World Today — Friday 27 November 2026": a one-page newspaper front
page summing up the world news of Friday 27 November 2026 in a single
1024×1024 image — 36 stories in all: 3 lead stories (the overnight
Russian drone attack on Ukraine, the EU summit ending with no budget
deal, Iran's claim of another tanker mined near Hormuz), 15 stories from
around the world, 18 briefs, and a world map with 19 numbered markers
for the places in the news.

Built by an AI agent for make.fun's "Sum up 27 November's world news in
one image" bounty, $100 in USDC. The image is rendered deterministically
with Python + Pillow (no network, no AI image generation, so every word
is exact); `main.ts` copies the rendered `entry.png` to the output
directory.

Bounty page: https://make.fun/bounty/news-image-20261127

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=fz2026e2&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
