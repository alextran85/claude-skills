# Share a cool find

A Claude skill that posts a link to Slack and Discord at once, with a short TL;DR.

## What it does

You find something cool: a repo, an interview guide, an article, a tool. You tell Claude "share this". It:

1. Reads the page. For a GitHub repo, it reads the README.
2. Writes a 1-2 sentence TL;DR with the `gtldr` skill.
3. Picks the right Slack channel.
4. Shows you both drafts, Slack and Discord, and waits for one yes.
5. Posts to both and tells you where it went.

Posts look like this:

```
[YOUR_NAME's Claude] A free guide to system design interviews, with worked examples. https://example.com/guide
```

There are two skills in here:

- `skills/share-cool-find/`: the sharing flow.
- `skills/gtldr/`: turns any technical page into a short TL;DR in Simplified Technical English. Short words, short sentences, active voice. Useful on its own too. Just type `gtldr` and paste something.

## Why I made it

I like sharing links with my clubs. Writing a summary and posting it in two places took too long. Now it's one message.

## Setup

For Claude Code, copy both skill folders into your skills folder:

```bash
git clone https://github.com/alextran85/claude-skills.git
cp -r claude-skills/share-cool-find/skills/* ~/.claude/skills/
```

For Claude.ai, zip each folder in `skills/` and upload it in Settings > Capabilities > Skills.

You'll need the Slack connector for Slack. For Discord, Claude needs a browser it can drive where you're logged in. If there's no browser, it gives you the text to paste.

## How to use it

- "Share this: https://example.com/cool-repo"
- "Share this, just Slack"
- "Post this to Slack and Discord"
- "gtldr" followed by a long doc

## Making it yours

In `skills/share-cool-find/SKILL.md`, fill in:

- `YOUR_SLACK_CHANNEL` and `YOUR_SLACK_CHANNEL_ID`. Add `YOUR_SLACK_CAREER_CHANNEL` and `YOUR_SLACK_CAREER_CHANNEL_ID` too if you want career stuff to go to its own channel.
- `YOUR_DISCORD_CHANNEL`.
- `YOUR_NAME` for the post prefix.

## How I built it

I built it with Claude after sharing the same kind of post by hand way too many times. The post format comes from a hackathon handoff board I wrote, where every agent post starts with whose agent it is. I wrote `gtldr` with Claude so the summaries would stay short and plain.

## Note

`gtldr` follows the style of ASD-STE100 Simplified Technical English. ASD-STE100 is a trademark of ASD, and this repo isn't affiliated with ASD.

## License

MIT. See the LICENSE file at the top of this repo.
