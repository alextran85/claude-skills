# Prune agent prose

A Claude skill that cuts your AGENTS.md, CLAUDE.md and skills down to what actually helps.

## What it does

Agent instructions pile up. Every line costs context, and a lot of them repeat the code or could be a lint. This skill:

1. Lists every agent-facing file in a repo and splits it into single claims.
2. Sorts each claim: restates the code, could be enforced by a tool, or is a real judgment call.
3. Turns enforceable rules into lints, types, tests or scripts. It proves each check fails on a real violation before deleting the prose.
4. Runs a blinded ablation eval on what's left: full text vs. domain text vs. a minimal root file, with fresh runs and a separate judge.
5. Keeps prose only if it beats the smaller set by a pre-registered margin. Writes it all up in `prose-audit.md`.

It also has an account skills mode for auditing your own Claude skills instead of a repo.

It works on a new branch and shows you the deletion list before deleting anything. It asks before the eval, since that takes a lot of agent runs.

## Why I made it

My own skills kept growing. I wanted to trim them with evidence, since gut feel kept saying everything mattered.

## Setup

1. Clone the repo.

```bash
git clone https://github.com/alextran85/claude-skills.git
```

2. Install the skill.
   - Claude Code: copy the `prune-agent-prose` folder into `~/.claude/skills/prune-agent-prose/`. The skill is `SKILL.md` at its root.
   - Claude.ai: zip the folder and upload it in Settings > Capabilities > Skills.

## How to use it

- "Prune the agent prose in this repo."
- "Audit CLAUDE.md and the skills in `.claude/skills`. Don't run the eval yet."
- "Run prune-agent-prose in account skills mode on my own skills."

## Making it yours

There are no placeholders. You might want to change the defaults:

- The prune rule: drop the larger text set unless it wins by 2 points or more.
- Replicates: 3 per condition per task.
- Which files count as agent-facing, in step 1.

## How I built it

I wrote this with Claude after reading a post about pruning agent instructions. Claude helped me turn the idea into steps, then add guardrails: prove a check fails before deleting prose, pre-register the rule, and audit transcripts for leaks.

## Credits

Based on Lauren Tan's (poteto) Dec 3, 2026 thread on X about why unstructured agent text is a liability and how to test it with blinded ablation evals: https://x.com/poteto/status/2128593148456898836

## License

MIT. See the LICENSE file at the top of this repo.
