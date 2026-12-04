# Bittensor Quiz

A plain-language field guide to Bittensor: eight concept cards, eight in-depth concept pages and a quiz in four modules of ten questions, each with a downloadable score card.

**Live site:** https://bittensor-quiz.asklinus.ai

Built with [AskLinus Build](https://asklinus.ai/build) from a single prompt plus a content file (see [`prompt/`](prompt/)).

## What's inside

| Page | What it does |
| --- | --- |
| `index.html` | Hero, "How it fits together", 8 flip cards with "Learn more" links, and the module picker |
| `module-1.html` to `module-4.html` | One quiz module per page (10 questions each), so players can't scroll back to the cards while answering |
| `learn-*.html` (8 pages) | Deep dives on TAO, Subnets, Miners, Validators, Yuma Consensus, Alpha, Staking, and Coldkey vs hotkey, with inline SVG infographics |

Features:
- Anonymous: no sign-up, no accounts. Progress is saved in the visitor's browser and resumes after a refresh.
- Instant feedback with a "Why" explanation after every answer.
- A 1200×675 PNG score card to download and share, plus "Copy my score".
- Light and dark themes: a sun/moon button in the header. The first visit follows the device setting, then the visitor's choice is remembered. Score cards always download in the light design.
- Responsive from 360px wide; keyboard friendly (1-4 or A-D to answer).

## Modules
1. Bittensor & subnets
2. Miners & validators
3. Alpha & Yuma Consensus
4. Staking & keys

## Facts
Every question and concept page was checked against the official Bittensor documentation (December 2026):
- https://www.bittensor.com/docs/concepts/network
- https://www.bittensor.com/docs/concepts/emissions
- https://www.bittensor.com/docs/concepts/wallets

Network rules change over time (for example, how emissions are shared between subnets), so the site avoids prices, yields, rankings and named subnets.

For learning only, not financial advice.

## Run it locally
It's a static site with no build step. Open `index.html` in a browser, or serve the folder with any static file server.

## Credits
Built by [@mizzyonchain](https://x.com/mizzyonchain) with AskLinus. Not affiliated with or endorsed by the Bittensor project.
