---
name: "prune-agent-prose"
description: "Audit a repo's agent-facing text (AGENTS.md, CLAUDE.md, skills, cursor rules, spec docs) or your own account skills, move enforceable rules into lints/types/tests or bundled scripts, and keep remaining prose only if a blinded ablation eval proves it helps."
---

# Prune agent prose

Every line of agent-facing text costs context. Keep a line only if code can't enforce it and an experiment shows it helps.

Scope: the repo root, unless the user names specific folders or files. To audit account skills instead of a repo, use **Account skills mode** at the end; it replaces the repo-specific parts of each step.

## Ground rules

- Work on a new branch (`prune-agent-prose/<date>`). Never commit deletions to the default branch.
- Show the user the deletion list before deleting. Ask before deleting any doc that people also read (README, architecture docs, onboarding docs).
- Never delete a security, operational or policy rule until a check that enforces it exists and has been shown to fail on a real violation.
- Before step 3, tell the user how many agent runs it will take (3 conditions x 3 replicates x number of tasks, plus judge runs) and get a yes.

## 1. Inventory and classify

1. List every agent-facing text file in scope with its byte size: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.claude/skills/**`, `.claude/rules/**`, `.cursor/rules/**`, `.cursor/skills/**`, `.agents/skills/**`, `.github/copilot-instructions.md`, and architecture or spec markdown. Record the total bytes.
2. Split each file into individual claims, then put each claim in exactly one group:
   - **Restates code**: says what the code, types, package scripts or an existing lint already say. Delete it.
   - **Mechanically enforceable**: a tool could check it (import boundaries, naming, required return types, banned APIs, file layout, command names). Convert it in step 2.
   - **Judgment call**: no tool can check it. Keep it as a candidate, and only if it's concise.
3. Write the inventory to `prose-audit.md` as a table: file, bytes, claim, group, planned action.

## 2. Enforce first, then delete

1. For each enforceable claim, add a type, typed API, lint rule, CI check or test. Lint error messages must name the correct alternative.
2. Prove that each new check **fails** on a deliberate violation, then **passes** once the violation is reverted. If you can't make it fail, it doesn't enforce anything, so keep the prose.
3. Delete the prose the check replaces. Don't leave a duplicate sentence next to the check.
4. Shrink always-on root files (`AGENTS.md`, `CLAUDE.md`) to the judgment calls that apply to every task. Move task-specific judgment calls into on-demand skills or path-scoped rules.
5. Run the full test and lint suite. Record bytes before and after.

If no prose survives, or only a few short guardrails survive, stop here and report. Skip the eval.

## 3. Blinded ablation eval

**Pick tasks.** Choose 1 or 2 real tasks from the repo's history, such as a past issue or PR you can reset to. Each needs:
- a rubric scored from 0 to 10 with written criteria
- automated probe tests that a correct solution passes (hidden from the agent under test)

**Pre-register.** Before any run, write the prune rule into `prose-audit.md` and commit it. Default rule: drop the larger text set unless its median score beats the smaller set by at least 2 points and it has no probe regressions. Don't change the rule after seeing results.

**Build conditions** as three commits that differ only in agent-facing text:
- **A**: all current instructions and skills (after step 2)
- **B**: domain-specific instructions only
- **C**: a minimal root file only, with zero skills and zero extra docs

**Run.** Do 3 fresh replicates per condition per task. Each replicate runs in its own isolated worktree or container, starts from a clean session, and can't see other branches, other runs or git history beyond its base commit.

**Audit transcripts** for every run:
- which instruction files the agent actually opened, as opposed to files that were only preloaded
- any leaks: reading other branches, other runs' output, the rubric or the probe tests

Leaked runs don't count. Rerun them.

**Grade blinded.**
- Export only the diff and built artifacts for each run. Remove branch names, SHAs, commit messages, condition labels and agent notes. Shuffle the order.
- Score with the probe tests plus a separate judge model, preferably from another vendor. For pairwise comparisons, swap the order and average.
- Sanity-check noise: grade one artifact twice. If the judge's two scores differ by about 2 points or more, the 2-point rule is too weak. Report that instead of claiming a result.

## 4. Report and prune

Add a scorecard to `prose-audit.md`:
- per condition: median score, min and max across replicates, probe pass rate, bytes of text
- files and skills that were never opened in any run
- leaks or blinding defects found
- specific cases where extra text helped or hurt, with run IDs

Then:
1. Delete every doc, rule or skill that failed the pre-registered rule. Don't argue for keeping text that missed the bar.
2. Turn each failure that recurred across replicates into a test, type or lint, not new prose.
3. Commit on the branch and give the user the before/after byte totals and the deletion list to review.

## Account skills mode

Use this when the target is the user's own skills (synced copies under `~/.claude/skills/synced/`), not a git repo. Those files may be a read-only cache: change skills only through your platform's skill edit flow, or by packaging an updated skill (with any new scripts) for the user to install.

- **Scope:** only skills the user wrote or adapted. Skip third-party copies (a source comment or vendor name gives them away), built-ins, and setup-generated profiles such as a writing-style profile.
- **Cost model:** the `description` is always in context; the body loads only when the skill runs. Report both totals separately.
- **Restates** also covers: the system prompt, tool or MCP server instructions, the user's memory preferences, and text copied from another skill.
- **Enforce** means a bundled script (`scripts/…`) the skill runs: date math, word counts, banned words, exact footers, template headings, inline code blocks over ~1 KB. The script must exit non-zero on a broken sample before the prose goes.
- **Also flag:** personal data (IDs, phone numbers) stored in skill text, references to tools or surfaces that don't exist anymore, and hard-coded screen coordinates.
- **No branch:** write `prose-audit.md` in the working directory and share it with the user. Show the deletion list and get a yes before proposing any deletion.
- **Eval:** use only side-effect-free tasks (drafting, rewriting, formatting from a fixed input). Run each replicate as a fresh subagent with the condition's skill text pasted into its prompt and told not to call the Skill tool. A Skill call in the transcript is a leak. Skills that book, post, submit or send are never run in the eval; they get step 2 only.
- **Never opened:** with no transcripts of real use, say so instead of guessing. Past-chat search can show whether a skill was ever used.

## Caveats to state in the report

- 3 replicates and 1 or 2 tasks give weak evidence. A skill used only for rare tasks, like deploys or migrations, can look useless here. Flag those instead of deleting them silently.
- "Never opened" means never opened in these tasks, not never needed.