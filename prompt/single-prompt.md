Build "Bittensor Quiz", an interactive field guide website that teaches newcomers how Bittensor works through 8 flip cards, 8 "Learn more" concept pages and a quiz in four modules of 10 questions, each module on its own page. Build all 13 pages now: the main page, 4 module pages and 8 concept pages. The exact copy for the 40 questions and the 8 concept pages is in the attached file bittensor-quiz-content.txt. It must look like a premium, professionally designed product (the polish of a top fintech or developer-tool landing page), not a template. Use exactly the copy below and in the attached file; do not add other facts, numbers, prices, yields or named subnets. The DESIGN SYSTEM below is instructions for you, not page content: do not add a typography or style-guide section to the page.

DESIGN SYSTEM
- Mood: a beautifully printed field guide or technical manual. Flat, editorial, Swiss-style layout with strong typography and precise thin rules. It must NOT look AI-generated: absolutely no gradients, no glows, no neon, no glassmorphism or blur, no blurred colour blobs, no purple or cyan, no dark "crypto" theme.
- Colours (flat fills only): page background warm paper #F3EFE6; card surface #FBF9F4; ink #151515 for text, lines and icons; secondary text #5C5A55; hairline rules #D9D3C7; one accent, vermilion #D9481C, used sparingly for small marks only (index numbers, the italic hero word, active states, focus rings). Correct answers forest green #1F7A4D, wrong answers deep red #B3261E. Text must meet WCAG AA contrast.
- Typography (Google Fonts): headings in "Instrument Serif" (large, tight leading, one italic word in the hero); body and UI in "IBM Plex Sans"; labels, numbers and tags in "IBM Plex Mono", uppercase, letter-spacing 0.12em. Hero headline about 80px desktop / 46px mobile. Body 17px, line-height 1.6, max 68 characters per line.
- Spacing: 8px grid. Max content width 1200px, centred. Sections separated by 120px on desktop, 72px on mobile, each opened by a full-width 1px ink rule and a mono section marker ("01 / HOW IT FITS"). Card and button radius 6px. No soft shadows; on hover, cards lift 2px and get a hard offset shadow (4px 4px 0 #151515).
- Hero illustration: instead of a background effect, a precise technical line drawing (inline SVG, 1px ink strokes, small vermilion dots) showing a chain line with several subnet circles branching off it, each with miner and validator nodes, labelled in small mono caps (CHAIN, SUBNET, MINER, VALIDATOR). Place the labels so none touch: MINER under a hollow node and VALIDATOR under a filled node, at least 12px apart. The lines draw themselves once on load, then stay still. Optional: a very faint paper texture on the page background, nothing else.
- Icons: one consistent set of thin line icons (1.5px ink stroke), no emojis anywhere.
- Logo: an original small logo mark (do not use the official Bittensor logo): an ink circle drawn with a 1.5px stroke, a short diagonal tail at its lower right like the letter Q, and a small solid vermilion dot (a network node) at its centre. Use it at 24px beside the wordmark in the top bar and footer, as the favicon, and on the score card.
- Motion: 150-250ms ease-out micro-interactions; elements fade and rise 12px as they scroll into view; card flip 600ms with perspective. Respect prefers-reduced-motion (crossfade instead of flip, no line drawing animation).
- Fully responsive from 360px to 1440px with no horizontal scrolling. Semantic HTML, visible focus rings, full keyboard support, aria labels. Page title "Bittensor Quiz" and a meta description set; the logo mark is the favicon.

LAYOUT
1. Sticky top bar on a solid paper background with a 1px ink rule underneath: the logo mark and the wordmark "Bittensor Quiz" in Instrument Serif on the left; links "Concepts", "How it fits", "Quiz"; on the right a mono counter "Cards reviewed 0/8" with a thin ink progress line under it, and a small solid ink button "Take the quiz". On mobile collapse the links into a menu.

2. Hero, two columns from 1000px wide (text left about 55%, line drawing right about 45%, vertically centred); stacked below 1000px: mono eyebrow "A FIELD GUIDE TO BITTENSOR". Headline "Bittensor, in *plain* words." (italic "plain" in vermilion). Subhead: "Bittensor is a blockchain that pays for useful work. The work happens in subnets, and the network rewards whoever does it best. Learn the eight ideas that make it work, then test yourself." Primary button "Start with the basics" (solid ink, paper text, scrolls to Concepts), secondary outlined ink button "Jump to the quiz". Under it, a row of 4 stat cells separated by thin vertical rules, each with a big Instrument Serif number and a small mono label: "21M" - "Max TAO supply"; "12s" - "One block"; "10^9" (render as 10 with superscript 9) - "Rao in 1 TAO"; "Dec 2025" - "First halving".

3. "How it fits together": a horizontal 4-step flow diagram drawn like a technical schematic, steps joined by thin ink arrows (vertical on mobile). Each step has a number, title and one line:
   01 "Owners set the task" - "Each subnet's owner defines what useful work looks like."
   02 "Miners do the work" - "Miners compete to produce it."
   03 "Validators score it" - "Staked validators grade miners by setting weights on chain."
   04 "Consensus pays out" - "Yuma Consensus turns those scores into rewards, every tempo."
   Below it, a small note: "Stakers back validators with TAO and share in their rewards."

4. "Eight ideas" concept section: 8 flip cards in 2 columns from 900px wide (4 rows of 2) and 1 column below that. All cards share the smallest equal height that fits the longest back text at 15px (roughly 260-320px on desktop). Front (paper card, 1px ink border): vermilion mono index and ink mono tag along the top, a 40px line icon under them, then the title in Instrument Serif and the one-line hook pushed to the bottom, just above a "Flip" hint with an arrow. Back (inverted: solid ink background, paper text): the explanation, an analogy in italic serif with a vermilion left rule, a "Key fact" line in mono, and under it a small vermilion mono link "Learn more →" to that card's concept page (cards 01-08: learn-tao.html, learn-subnets.html, learn-miners.html, learn-validators.html, learn-yuma-consensus.html, learn-alpha.html, learn-staking.html, learn-keys.html); clicking the link opens the page without flipping the card. Clicking the card, Enter or Space flips it and marks it reviewed with a small check in the card's bottom-right corner, never over text. Add "Flip all" and "Reset" text buttons above the grid.

   Card 01 - tag CURRENCY - title "TAO" - hook "The network's native token, capped at 21 million."
   Back: "TAO pays for transactions and registrations, and it's what the network emits as rewards. Supply is capped at 21 million. Emission halves each time total issuance crosses a threshold (10.5 million, then 15.75 million, and so on). The first halving came in December 2025, cutting emission from 1 TAO to 0.5 TAO per block."
   Analogy: "Like a currency with a fixed money supply written into its rules."
   Key fact: "1 TAO = 1,000,000,000 rao"

   Card 02 - tag MARKETS - title "Subnets" - hook "Independent marketplaces, each rewarding one kind of useful work."
   Back: "Each subnet is its own incentive market with a number, called its netuid. The subnet's owner decides what counts as good work, such as AI inference, data storage or predictions. Miners compete to do it and validators judge it. Netuid 0 is the root network, where TAO is staked directly."
   Analogy: "Like separate competitions at one festival, each with its own rules and judges."
   Key fact: "By default a subnet has room for 256 participants"

   Card 03 - tag WORKERS - title "Miners" - hook "The participants who do the actual work."
   Back: "Miners register a hotkey on a subnet and produce whatever that subnet asks for. Unlike Bitcoin mining, they don't solve arbitrary puzzles: they deliver useful output, and the better it scores, the bigger their share of rewards. When a subnet is full, a new registration replaces the lowest-ranked participant whose immunity period is over."
   Analogy: "Like contestants in a cooking competition: the best dishes win the biggest share of the prize."
   Key fact: "By default 41% of a subnet's emissions go to miners"

   Card 04 - tag JUDGES - title "Validators" - hook "Staked judges who score the miners."
   Back: "Validators test miners and record their scores on chain by setting weights. Only hotkeys with enough stake behind them hold a validator permit, by default the top 128 by stake on each subnet. The more stake a validator has, the more its scores count."
   Analogy: "Like a judging panel where judges with more backing carry more weight."
   Key fact: "By default 41% goes to validators and their stakers"

   Card 05 - tag AGREEMENT - title "Yuma Consensus" - hook "How the judges' scores become rewards."
   Back: "Every tempo, Yuma Consensus combines all validators' weights, counted by their stake, into each participant's share of rewards. A score far above what the rest of the stake agrees on is clipped down, so a single validator can't inflate a miner on its own."
   Analogy: "Like a judging panel that discounts the one score nobody else agrees with."
   Key fact: "Default tempo: 360 blocks, about 72 minutes"

   Card 06 - tag SUBNET TOKEN - title "Alpha" - hook "Each subnet's own token, paired with TAO."
   Back: "Since the Dynamic TAO (dTAO) upgrade in February 2025, every subnet has its own token, called alpha, in a pool paired with TAO. Staking TAO into a subnet swaps it for that subnet's alpha at the pool price, and unstaking swaps it back. Alpha from one subnet isn't interchangeable with another's."
   Analogy: "Like swapping cash for one arcade's tokens: they work there, not next door."
   Key fact: "Each subnet's alpha has its own 21M cap"

   Card 07 - tag BACKING - title "Staking" - hook "Back a validator and share in its rewards."
   Back: "You don't need to run a server to take part. Stake TAO to a validator, on the root network or on a subnet, and you earn a share of its dividends, minus the validator's fee, called its take. Your stake also gives that validator more say in consensus. Rewards vary and are never guaranteed."
   Analogy: "Like backing a trusted judge: when they judge well, you share the reward."
   Key fact: "Staking is signed with your coldkey"

   Card 08 - tag SECURITY - title "Coldkey vs hotkey" - hook "Two keys: one for your vault, one for the work."
   Back: "Your coldkey holds your funds and signs transfers, staking and registration, so keep it offline where you can. Your hotkey is your working identity on subnets: it signs weights and serving and can sit on a running server. A leaked hotkey can't move your TAO. One coldkey can have many hotkeys."
   Analogy: "The coldkey is the deed to your house; the hotkey is a valet key that only starts the car."
   Key fact: "Your seed phrase is the only way to recover a wallet. Never share it."

5. Quiz section on the main page, mono marker "03 / QUIZ", title "Test yourself", line "No sign-up and no username: anyone can take the modules anonymously. Progress is saved in this browser." Below it, 4 module cards in a 2x2 grid (1 column on mobile): mono "MODULE 01", title, "10 questions", and the status saved in this browser: "Not taken" with a "Start module" link, "In progress, question 4 of 10" with "Resume", or "Completed, 8/10" with "View score card". These links open that module's own page in the same tab. The main page has no question or result screens.
   Module 01 "Bittensor & subnets"; Module 02 "Miners & validators"; Module 03 "Alpha & Yuma Consensus"; Module 04 "Staking & keys".

6. Footer: the logo mark and wordmark "Bittensor Quiz", the summary "A plain-language tour of subnets, validators, staking and keys, in eight cards and four quiz modules.", links back to each section, and small print: "Facts checked against the official Bittensor documentation, December 2026. For learning only, not financial advice." At the bottom, a small outlined ink button with a thin-line X logo that reads "Follow the builder on X" and links to https://x.com/mizzyonchain (new tab, rel="noopener noreferrer"), with small mono text "Built by @mizzyonchain" next to it.

MODULE PAGES: module-1.html to module-4.html
- Each contains only: a header, that one module's quiz, and the same footer. No hero, no "How it fits", no flip cards, no module picker, no "Cards reviewed" counter, so players can't scroll back to the cards while answering.
- Header (same sticky style): logo mark and wordmark linking to index.html; on the right a mono label "MODULE 02 OF 04" and a text link "Exit quiz" to index.html#quiz.
- Page titles: "Module 01: Bittensor & subnets · Bittensor Quiz", "Module 02: Miners & validators · Bittensor Quiz", "Module 03: Alpha & Yuma Consensus · Bittensor Quiz", "Module 04: Staking & keys · Bittensor Quiz".
- Opening the page starts the module, or resumes at the saved question. Question card: centred, max 720px; header row "Module 02 · Question 3 of 10" with the running score, which updates the moment an answer is chosen (after the first answer it reads "Score 1 of 1" or "Score 0 of 1"), and a 10-segment progress bar. Full-width answer buttons with letter badges A-D; keys 1-4 or A-D also answer. After answering, lock the options, fill the right answer forest green with a check icon, outline a wrong pick in deep red with a cross, and slide in a "Why" panel (paper card with a thin ink rule on the left), then "Next question".
- Final screen (also shown when opening a completed module): score ring, score, rank title and message, review list of all 10 questions (tick or cross, the correct answer and the "Why"), a preview of the score card, and buttons "Download score card", "Copy my score" and "Back to modules" (to index.html#quiz). No retake button. Ranks: 0-4 "Curious Observer"; 5-6 "Subnet Apprentice"; 7-8 "Validator in Training"; 9-10 "Fluent in Bittensor".
- "Copy my score" copies "I scored 8/10 on Module 02: Miners & validators in the Bittensor Quiz" plus the site's home page link, then shows "Copied".

SCORE CARD IMAGE
"Download score card" draws a 1200x675 PNG in the browser (canvas) and downloads it as "bittensor-score-module-N.png". Wait for the web fonts to load before drawing. Flat colours only, no gradients:
- warm paper background #F3EFE6 with a 1px ink #151515 border inset 24px;
- top left: the logo mark and mono "BITTENSOR QUIZ · SCORE CARD"; top right, mono: the date, e.g. "1 DEC 2026";
- vermilion #D9481C mono label "MODULE 02"; the module title very large in Instrument Serif;
- the score "8/10" large in Instrument Serif beside a ring drawn in ink with a vermilion arc for the score; the rank title in italic Instrument Serif;
- the chain-and-subnets line drawing, small, in the right third;
- bottom left, mono: location.host only (no path, slash or query); bottom right, mono: "BUILT BY @MIZZYONCHAIN". Nothing may overflow.

LEARN PAGES (copy in PART B of the attached file)
- File names: learn-tao.html, learn-subnets.html, learn-miners.html, learn-validators.html, learn-yuma-consensus.html, learn-alpha.html, learn-staking.html, learn-keys.html.
- Template for every learn page: the module-page header style, with the mono label "CONCEPT 01 OF 08" and a text link "All concepts" to index.html#concepts; then one article column (max 720px, body 18px) with a mono eyebrow like "CONCEPT 01 · CURRENCY", the title in Instrument Serif, a larger standfirst paragraph, sections under H2 headings, infographics drawn as inline SVG line drawings in the site style (1px ink lines, small vermilion highlights, mono labels, an italic serif caption, flat colours, full column width, scaling down on phones), a "Key facts" box (paper card, 1px ink border, mono list), a "Test yourself" box with a button to the related module page, a "Source" line linking to the official docs page I give, and "Previous" / "Next" concept links at the bottom (01 to 08 in card order). Same footer as everywhere else. Draw each INFOGRAPHIC described in the file as an inline SVG line drawing, using only the labels and numbers given. Previous / Next run TAO, Subnets, Miners, Validators, Yuma Consensus, Alpha, Staking, Coldkey vs hotkey; the first has no Previous and the last ends with a "Take the quiz" button to index.html#quiz.

RULES FOR THE WHOLE SITE
- The quiz is anonymous: no accounts, no sign-in, no names, no leaderboard, and keep "Saved data & sign-in" off. If accounts or games add-ons get added automatically, hide them with this rule at the end of the main stylesheet: [data-cap], .cap-acc, .cap-gm { display: none !important; }
- Shared scripts must check that an element exists before using it, so pages without that element never throw errors.
- Progress is saved in the browser and shared by all pages.

QUESTIONS
Use PART A of the attached file for the 40 questions, word for word, in modules 01-04. "(correct)" marks the right answer and must not appear on screen. Do not invent or reword questions, answers or "Why" texts.

Before handing over, check in a browser: the hero at 1366px and 1024px; every card flip, that each back fits its card and that each "Learn more" link opens the right page; each module page from start to final screen, including a refresh halfway (it resumes) and one score card download; the Previous / Next chain across all 8 concept pages; the header and footer links; no console errors on any page; and all 13 pages at 375px with no horizontal scrolling.
