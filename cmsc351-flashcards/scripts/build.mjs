// Copies cards.json into the CARDS line of index.html,
// so the page still works when you open it straight from disk.
// Run from inside the cmsc351-flashcards folder: node scripts/build.mjs
import fs from 'node:fs';

const cards = JSON.parse(fs.readFileSync('cards.json', 'utf8'));
if (!Array.isArray(cards)) throw new Error('cards.json must be an array');
cards.forEach((c, i) => {
  for (const k of ['topic', 'front', 'back']) {
    if (typeof c[k] !== 'string' || !c[k]) throw new Error(`card ${i} needs a "${k}" string`);
  }
});

const page = fs.readFileSync('index.html', 'utf8');
const re = /const CARDS=\[.*?\];\n/;
if (!re.test(page)) throw new Error('could not find the CARDS line in index.html');
fs.writeFileSync('index.html', page.replace(re, () => 'const CARDS=' + JSON.stringify(cards) + ';\n'));
console.log(`index.html now has ${cards.length} cards`);
