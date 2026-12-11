# CMSC 351 flashcards

A one-page flashcard site I made with Claude to study for my CMSC 351 algorithms final.

## What it is

- 110 cards, grouped by topic: asymptotics, recurrences, Master Theorem, sorts, heaps, graphs, MSTs, Huffman, P and NP, and more.
- Tap the card or press Space to flip it. Arrow keys move between cards.
- Mark each card Got it or Again. The "Needs work" chip shows only the ones you haven't got yet.
- Shuffle, reset, and a progress bar.
- Your marks are saved in your browser only. The page loads its fonts from Google Fonts and sends nothing else.

The cards are study material in my own words. They're short questions and answers on standard algorithms facts. They aren't course notes, and the worked examples use made-up numbers.

## Why I made it

I wanted a quick way to drill the core facts before the final. Flipping cards beats rereading notes.

## How to use it

Download the repo and open `cmsc351-flashcards/index.html` in any browser. That's it. No install, no server.

Or host it for free on GitHub Pages:

1. Fork this repo to your GitHub account.
2. Go to Settings > Pages.
3. Under "Build and deployment", pick "Deploy from a branch", then `main` and `/ (root)`.
4. Your cards will be at `https://YOUR_GITHUB_USERNAME.github.io/claude-skills/cmsc351-flashcards/`.

```bash
git clone https://github.com/alextran85/claude-skills.git
```

## Making it yours

The deck lives in `cards.json`. Each card looks like this:

```json
{ "topic": "Heaps", "front": "1-indexed heap: children of i?", "back": "2i and 2i+1." }
```

`topic` becomes a filter chip. `front` is the question and `back` is the answer. You can also add an optional `"source"` string. It shows on the back of the card as a small tag.

To swap in your own deck:

1. Edit `cards.json`, or replace it with your own.
2. Run `node scripts/build.mjs` from inside the `cmsc351-flashcards` folder. It copies the cards into `index.html`.
3. Open `index.html` again.

I keep the cards inside `index.html` too, so the page works when you open it straight from your computer. Browsers block loading a separate file that way. If you don't have Node, you can paste your array right into the `const CARDS=[...]` line in `index.html`.

Two more small things:

- Change the title and the "110 cards" line near the top of `<main>` in `index.html`.
- Marks are saved under the key `cmsc351marks`. Rename it if you host more than one deck on the same site, so they don't mix.

The page loads two Google Fonts (Lexend and Atkinson Hyperlegible). Without internet it falls back to system fonts.

## How I built it

I made this with Claude as an artifact while I was studying. Claude built the page: the flip animation, the topic chips, and the Got it / Again tracking. Then I pulled it out into this repo, moved the cards into `cards.json`, and added a small build script so anyone can use their own deck.

## License

MIT. See [LICENSE](../LICENSE).
