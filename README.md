# Peh Kim Wei portfolio (adrielpkw.github.io)

Static site, no build step. Light and dark mode (follows the visitor's device, with a toggle) and four languages: English, 中文, Bahasa Malaysia, 日本語.

## Files
- `index.html` page structure
- `style.css` styles, including the light and dark colour sets
- `i18n.js` all text in the four languages, including the chat answers
- `app.js` language switch, theme toggle and the "Ask about Kim Wei" assistant

## Install on GitHub Pages
1. In your repo `adrielpkw/adrielpkw.github.io`, replace `index.html` and `style.css` with these, and add `i18n.js` and `app.js` next to them.
2. Replace `assets/resume/resume.pdf` with your new resume (export it from the resume doc as PDF). The site links to that exact path. The Japanese page uses `assets/resume/resume-ja.pdf` instead; the file for each language is set by `resume_file` in `i18n.js`.
3. Keep `assets/favicon.png`. The old `assets/portfolio/` screenshots are no longer used and can be deleted.
4. Commit and push. Pages updates in a minute or two.

## Editing text
Change wording in `i18n.js`. Every key exists in all four languages. If you add a key, add it in each language.
Have a native speaker proofread the Japanese before you publish.

## The assistant
It works out of the box with built-in answers (about Kim Wei only, in the visitor's language). Anything off-topic gets a polite refusal.
To use an AI model for free-form answers instead, set `window.CHAT_ENDPOINT` in `index.html` to a small serverless function (for example a Cloudflare Worker) that:
- receives `{ "question": "...", "lang": "en" }`,
- answers only from your resume text and refuses everything else,
- keeps the API key on the server and rate-limits requests,
- returns `{ "answer": "..." }`.
If the endpoint is empty or fails, the site falls back to the built-in answers.

## Game mode
- `game.js` holds the sprites (ASCII maps), the mini game and the outfit picker. Add it next to app.js.
- The controller button in the top bar switches game mode on or off (saved per visitor). To make it OFF by default, change `gameOn = saved ? saved === 'on' : !reduce` to `... : false` in game.js.
- Facts shown in the game reuse the translated text of the Player Select card. Hobby captions are the keys hb_1 to hb_4 in i18n.js.

## Artwork
All characters use the images in `assets/art/`: `v1.png` beach beanie, `v2.png` souvenir jacket, `v3.png` gala, `v4.png` leather jacket (you) and `c1.png` to `c4.png` (cameos). Transparent PNGs, about 560 px tall. The same images are used on the cards, in the level and in the dialogue. If a file is missing, a built-in pixel stand-in is used. Keep the licence or permission for every file.
