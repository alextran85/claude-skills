---
name: "share-cool-find"
description: "Share a cool find (interview guide, GitHub repo, article, tool) to your Slack workspace and your Discord channel at once, with a 1-2 sentence /gtldr TL;DR."
---

# Share a cool find to Slack and Discord

Use when the user says they found something cool (an interview guide, a GitHub repo, an article, a tool, an event) and wants to share it. By default it goes to both places at once: YOUR_SLACK_CHANNEL in your Slack workspace and YOUR_DISCORD_CHANNEL in your Discord server. If the user names only one place ("just Slack", "only Discord"), post only there.

## Inputs
- **Link** (required). If the user gives no link, ask for it.
- **Channel** (optional). If the user names one, use it. If not, pick one with the rules below.
- **Who to tag** (optional). A Slack user or @here only if the user asks for it.

## Channels (Slack)
Fill in your own routing. Example setup with two channels:
- `YOUR_SLACK_CAREER_CHANNEL` (channel ID `YOUR_SLACK_CAREER_CHANNEL_ID`): career and growth items. Examples: interview guides, internship or job postings, scholarships, hackathons, career events, resume or LeetCode resources.
- `YOUR_SLACK_CHANNEL` (channel ID `YOUR_SLACK_CHANNEL_ID`): everything else that is cool. Examples: GitHub repos, dev tools, fun articles, demos.
- If the item could go in either channel, choose one and tell the user which one in the preview.
- Only one channel? Send everything to `YOUR_SLACK_CHANNEL`.

## Discord
- Channel: `YOUR_DISCORD_CHANNEL` in your Discord server. If more than one channel has that name, confirm which one with the user the first time.
- There may be no Discord connector. If not, post through a browser Claude can drive, where the user is logged in to discord.com. If no browser is connected, give the user the Discord text to paste.
- Discord text: the same 1-2 sentence TL;DR and link as the Slack post, without the `[YOUR_NAME's Claude]` prefix unless the user asks for it. Leave the shared link bare so Discord shows its embed; wrap any other URL in <> so it shows no extra embed.

## Message format
The format comes from a hackathon agent-handoff board the author wrote. The rules:
- The post starts with whose post it is, in brackets.
- The post stays short.
- It says what it is, and what the reader can do with it. If a person is tagged, it says what that person should look at.

A made-up handoff in that style:
```
[Teammate's Claude] Login page is merged. @teammate the frontend calls POST /api/session now, can your agent add that route?
```

So every Slack post uses this shape:
```
[YOUR_NAME's Claude] <1-2 sentence TL;DR> <link>
```
With a tag (only when the user asks for one):
```
[YOUR_NAME's Claude] <1-2 sentence TL;DR> @person <why it is useful for them> <link>
```
- One short paragraph. No headers, no bullet lists, no hashtags.
- Put the link at the end so Slack shows the preview card.
- If the user wants the post to read as their own, start with `[YOUR_NAME]` and not `[YOUR_NAME's Claude]`.

## Steps

1. **Read the link.** Use WebFetch on the URL. For a GitHub repo, read the README and note what the repo does and its main language. If WebFetch cannot read the page (sign-in wall, a page that needs JavaScript such as Notion), open it in the browser and read the page text, then close the tab. If the page still cannot be read, ask the user for one sentence about it.

2. **Write the TL;DR with gtldr.** Load the `gtldr` skill with the Skill tool and follow it on the page content. Keep the result to **1-2 sentences**. If the gtldr output is longer, keep only the 1-2 most important sentences, in its Simplified Technical English style.

3. **Draft the post** in the format above.

4. **Preview and confirm.** Show the user both drafts together: the Slack channel and post, and the Discord channel and post. Ask for one yes before posting either. If the user already said to post it directly in this request (for example "post it to Slack and Discord"), post it without asking again.

5. **Post.** Slack: before the first post to a channel, check its topic and description with `slack_search_channels`; if it says this kind of post belongs elsewhere, tell the user. Then send with `slack_send_message` to the channel ID above. Discord: open `YOUR_DISCORD_CHANNEL` in the browser, type the Discord text into the message box exactly as approved, send it, and check that it shows in the channel.

6. **Report.** Reply in one short line per place: where it went, with the Slack permalink if the tool returns one. If one place failed, say which and give the text so the user can post it themselves.

## Rules
- One find = one post. If you can, search the channel for the same URL first with `slack_search_public`, and tell the user if someone already posted it.
- Do not post in other channels, servers or workspaces than the ones above.
- If the user shares more than one link at a time, draft each one as its own post, and show all the drafts together before posting.
