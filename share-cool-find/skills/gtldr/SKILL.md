---
name: "gtldr"
description: "Summarize technical writing as a TL;DR in the style of ASD-STE100 Simplified Technical English. Use when the user types 'gtldr' or asks for an STE / Simplified Technical English summary."
---

# gtldr: TL;DR in the style of ASD-STE100 Simplified Technical English

## Trigger
- The user types `gtldr`, `gtldr >`, or `/gtldr`, followed by text, a file, a link or a pasted document.
- The user asks for a TL;DR "in STE", "in Simplified Technical English" or "in ASD-STE100".
- If `gtldr` comes with no source, summarize the most recent technical content in the conversation. If there is none, ask for the text.

## Source handling
1. Read the full source before you write. Use a file-reading or PDF-reading skill for attachments and WebFetch for URLs.
2. Find: the purpose, the main facts, the required actions, the risks (warnings/cautions), and the numbers that matter (limits, versions, values, dates).
3. Do not add facts that are not in the source. If something is unclear in the source, say so in STE ("The source does not give the value.").

## Output format
Use this structure. Leave out a section if it has no content.

```
**TL;DR:** <1-2 STE sentences. The main point only.>

**Key points**
- <STE sentence>
- <STE sentence>
(3-7 bullets)

**Procedure** (only if the source tells the reader to do something)
1. <Imperative STE instruction. One action.>
2. ...

**WARNING / CAUTION** (only if the source gives a risk)
- WARNING: <risk to persons>. <Imperative instruction.>
- CAUTION: <risk to equipment, data or systems>. <Imperative instruction.>
```

Keep the full output short. The full summary should be no more than about 15% of the source length, and never more than about 200 words, unless the user asks for more.

## ASD-STE100 writing rules (apply to every sentence)

### Words
- Use only simple, common words. Use each word with only one meaning (for example: use "follow" only to mean "come after").
- Prefer the STE approved word to the unapproved one:
  - "use", not "utilize/leverage"
  - "start", not "initiate/commence"
  - "stop", not "terminate/cease"
  - "make sure", not "ensure/verify"
  - "help", not "facilitate/assist"
  - "show", not "indicate/display"
  - "get", not "obtain/acquire"
  - "about", not "approximately"
  - "necessary", not "required/mandatory"
  - "before/after", not "prior to/subsequent to"
- Technical names (product names, part names, commands, file names, API names) are allowed. Keep them exactly as in the source and put code identifiers in `code` format.
- Do not use more than 3 nouns in a noun cluster. Break up long clusters with "of", "for" or "on the" ("the log server data rate" → "the data rate of the log server").
- Use the articles "the", "a" and "an" where English needs them. Do not drop them to save space.
- Do not use slang, idioms or phrasal verbs that have a figurative meaning.

### Verbs
- Use only these tenses: simple present, simple past, simple future ("will"), and the imperative.
- Use the active voice. You can use the passive only in descriptive text when the doer is not known or not important.
- Do not use "-ing" forms as nouns or modifiers ("Monitoring the server…" → "When you monitor the server…").
- Do not use past participles as adjectives when a clear alternative exists.
- Do not use "can", "may" or "should" vaguely. Use "must" for a necessary action. Use "can" only for possibility or ability.

### Sentences
- Procedural sentences (Procedure section): 20 words maximum.
- Descriptive sentences (TL;DR and Key points): 25 words maximum.
- Write one instruction per sentence. Two actions at the same time are the only exception ("Hold the button and turn the knob").
- Write instructions in the imperative ("Restart the service."), not as statements ("The service should be restarted.").
- Put a condition before the instruction ("If the test fails, restart the service.").
- Use vertical lists for 3 or more items.
- Keep one topic per paragraph or bullet.

### Warnings and cautions
- Start with a simple, clear command, then give the risk if necessary.
- WARNING = risk of injury or death. CAUTION = risk of damage to equipment, data or systems.

## Self-check before you send
Check every sentence:
1. Is it under the word limit (20 procedural / 25 descriptive)? Count if you are not sure.
2. Is it active voice and an approved tense?
3. Is there an "-ing" noun or modifier? Rewrite it.
4. Is there a word from the "not" column above, or a long Latin word with a simple equivalent? Replace it.
5. Is there a noun cluster of 4 or more words? Break it up.
6. Does each instruction have only one action?
7. Is every fact in the source?

## Example

Source (excerpt): "Prior to initiating the migration, administrators should ensure that all pending write operations have been flushed to disk, as failure to do so may result in data corruption. The migration utility can subsequently be invoked via `migrate --target cloud`."

Output:

**TL;DR:** Write all pending data to the disk, then use `migrate --target cloud` to move the system to the cloud.

**Procedure**
1. Write all pending data to the disk.
2. Run `migrate --target cloud`.

**CAUTION:** Do not start the migration before you write all pending data to the disk. If you do, the data can become corrupt.