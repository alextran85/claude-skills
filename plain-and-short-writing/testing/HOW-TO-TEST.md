# How I test a change to this skill

A rewrite skill can look better and still sound less like you. So every change gets a blind test against messages I actually sent.

1. **Pick 4 to 6 real messages** you sent (club emails, public posts). Use your own, never someone else's.
2. **Turn each into a facts-only brief.** Who it's to, why, and the facts. No wording from the real message.
3. **Make a generic first draft** of each brief with a plain model and no skill. This is what the skill has to fix.
4. **Run the old skill and the new skill** on each draft.
5. **Shuffle into blind pairs.** For each brief: the real message as the reference, then the two rewrites as Candidate A and B. Hide which is old and which is new.
6. **Ask 3 fresh judges** (new chats, no context) to score each pair on:
   - Voice: which sounds more like the reference?
   - AI tells: which has fewer? Quote them.
   - Facts: did either drop or add a fact?
   - Send: which would you send?
7. **Fix what lost.** Read the notes, change the skill, then re-run only the cases that lost.

Keep the real messages and the briefs private. They have other people's names in them. Only the method goes in the repo.

## Made-up example of one blind pair

Brief: tell the club advisor the room for Friday's event was requested, and you're waiting on the registrar.

Reference (what you sent):
> Hey [Advisor], just wanted to let you know [Room] was requested, and we're waiting to hear back from the Registrar's Office. I'll let you know as soon as I hear back!

Candidate A:
> Hi [Advisor], just wanted to let you know [Room] was requested for Friday's event, and we're waiting to hear back from the Registrar's Office. I'll let you know as soon as I hear back!

Candidate B:
> Hi [Advisor], quick update on Friday's room: [Room] was requested, and we're waiting to hear back from the Registrar's Office.

What a judge should catch: B opens with a headline frame ("quick update on X:"), a setup-then-reveal tell. Both add "Friday", which the reference didn't say. That's a fact added, and the never-add rule exists for it.
