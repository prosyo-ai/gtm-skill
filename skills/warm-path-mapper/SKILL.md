---
name: warm-path-mapper
description: "Use this skill when you want a warm way into a named account or person instead of a cold message: \"who can introduce me\", \"who do we know there\", \"find a warm path\", \"map my network to this account\", \"get a warm intro to the CIO\". Checks there is a reason to talk now, finds the people who could bridge you to the buyer, scores how strong each relationship really is, picks one route per target, and drafts a small useful piece of work the bridge can pass on. Holds every message for approval and logs the next hop after each conversation."
license: MIT
metadata:
  title: Warm path mapper
  category: prospecting
  tags: "Sales, Sales Leaders, Founders, SDR"
  author: keith-fleishman
  version: "1.0.0"
  keywords: "warm introduction sales, who do we know at this account, relationship mapping, warm path to buyer, network mapping skill, partner introductions"
  inputs: "Target accounts or people, Your network and your colleagues' networks, Current customers and partners, What you can offer"
  outputs: "Path map, Route score, One recommended route per target, Bridge note, Next hop log"
---

Use this when you know who you want to reach and a cold message would be a waste of the name. It produces one recommended route per target, with the evidence for it and something worth passing on.

## Inputs

- The target: a named person, or an account plus the roles that matter there.
- Relationship sources you are allowed to use: your own contacts, colleagues who agree to be asked, past deal records, customers, partners.
- What you can offer that is specific to this buyer.
- Who owns the account today. If a colleague does, they get asked first.

## The play

### 1. Find the reason before the route
A warm introduction with no reason behind it spends a favour on small talk. Look for two things that line up:

- **Their side**: a new leader, a launch, a job ad that names the problem, a funding round, a public complaint.
- **Your side**: a result, a capability or a customer story that speaks to exactly that.

If only one side is there, park the target and say which side is missing.

### 2. Name two to four people, not one
The person who decides, the person who holds the budget, the person who feels the problem, and someone who would use it.

### 3. List every possible bridge
For each person, look in this order, because trust drops as you go down:

1. People who have worked with both of you.
2. Customers and partners who already deal with that team.
3. Colleagues who delivered work nearby.
4. Shared former employers with overlapping years and teams.
5. Shared groups, events and online connections.

### 4. Score the relationship, not the connection
Being connected online is not a relationship. Score each bridge from 0 to 5 on both halves, you to bridge and bridge to target. The route is worth the lower of the two. Use 4 and above, check 3 with the bridge first, and treat anything lower as a request for advice or no path at all. Read [references/path-scoring.md](references/path-scoring.md) for the full rubric. If you cannot tell how well two people know each other, ask the user.

### 5. Pick one route per target
One bridge, one line on why them, one line on why now. Keep a second route in reserve. Two bridges asked at the same time will compare notes.

### 6. Give the bridge something to carry
Do not ask for "an intro". Make one small, useful thing for that buyer from public information: a one-page read on a risk they face, a teardown of one page of their product, a story from a similar company. Passing on something useful makes the bridge look good. Read [references/bridge-notes.md](references/bridge-notes.md) for formats and a worked example.

### 7. Draft, then stop
Write the note to the bridge. Show the exact text and wait for a clear yes. The bridge checks with the target before any introduction is made.

### 8. Ask for the next hop
End every good conversation with "Who else should see this?" Log the name, who said it and when. Tell the bridge what happened, whatever the outcome.

## Output format

```
Target: <person, role, account>   Owner: <who owns the account>
Reason now: <their side> + <our side>   Source: <link>
Routes:
  bridge | how they know each side | you-bridge | bridge-target | score | evidence
Recommended: <bridge> because <one line>
Reserve: <bridge>
To carry: <the small useful thing>
Draft note: <exact text, not sent>
Unknowns to ask the user: <list>
```

## What good looks like

- The best operators start with who the bridge trusts, not with who the target is.
- Every score has evidence a colleague could check: a shared project, a deal, a date range.
- The map says "no warm path" when there isn't one. That is a real finding, and it sends you to a well-researched direct message.
- The bridge can act in a minute, from a phone, without explaining anything on your behalf.
- The common mistake is treating a mutual online connection as a warm path. The bridge replies "I don't really know them", and a favour is gone.

## Rules

- MUST show the exact message and get approval before anything is sent.
- MUST check with the account owner before using a route into their account.
- MUST let the bridge decline without a reason, and never ask the same person twice for the same target.
- NEVER claim or imply a relationship that has not been confirmed.
- NEVER name the bridge to the target before the bridge has agreed.

## Example prompts

- "Who can get me a warm intro to the new operations director at Fabrikam?"
- "Map our team's relationships into these ten accounts and give me one route for each."
- "I have a mutual connection with this buyer. Is it strong enough to use, and what should I send?"
