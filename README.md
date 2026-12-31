# Awesome AI Product Tools

> A curated list of free, live tools for product work, each one a working demo you can open today.

Product advice is easy to find and hard to use. This list collects small tools that already run in the browser, so you can try the idea in a minute instead of reading about it for an hour.

🚀 **Live Interactive Demo:** [Launch App](https://awesometools.productbyronee.me)

🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Awesome AI Product Tools showcase with cards for AgentDesk, AI Product Audit Scorecard, AI Feature ROI Calculator, PM Interview Prep Studio and Product Roadmap Prioritiser](docs/preview-desktop.jpg)

![Awesome AI Product Tools showcase on a phone, single column with heading and stacked cards for AgentDesk, AI Product Audit Scorecard and AI Feature ROI Calculator](docs/preview-phone.jpg)

## Who it is for

Product managers, founders and builders who want a quick, hands-on starting point for agent workflows, AI readiness, feature economics, interview practice or roadmap decisions.

## What is in the list

- **AgentDesk:** plan and track AI agent work, with approval points before anything sends.
- **AI Product Audit Scorecard:** score AI readiness, strategy, data, delivery and commercial impact.
- **AI Feature ROI Calculator:** estimate cost, time saved, revenue impact and payback for an AI feature.
- **PM Interview Prep Studio:** role based questions, a STAR story builder and answer scoring.
- **Product Roadmap Prioritiser:** rank initiatives by impact, confidence, effort and strategic fit.
- **Everyday tools too:** Housie Host for Tambola games, Leave Maximiser India for long weekends, plus property, invitation, resume and trip tools in the full list below.

## Start here

| Tool | Category | What it does | Try it |
|---|---|---|---|
| AgentDesk | Agents | Free agentic dashboard to plan and track AI agent work | https://agentdesk.productbyronee.me |
| AI Product Audit Scorecard | Audit | Score AI readiness, strategy, data, delivery and commercial impact | https://audit.productbyronee.me |
| AI Feature ROI Calculator | ROI | Estimate cost, time saved, revenue impact and payback for an AI feature | https://roi.productbyronee.me |
| PM Interview Prep Studio | Interview | Role based questions, STAR story builder and answer scoring | https://interview.productbyronee.me |
| Product Roadmap Prioritiser | Planning | Rank initiatives by impact, confidence, effort and strategic fit | https://roadmap.productbyronee.me |
| Housie Host | Everyday | Tambola tickets, voice caller and claim checker for family games | https://housie.productbyronee.me |
| Leave Maximiser India | Everyday | Plan long weekends with fixed, festival and company holidays | https://leave.productbyronee.me |

## More live tools

- **[Seb AI](https://sebaioffical.lovable.app)**: Free AI chat with no sign-up from Seb AI Inc: unlimited free-model messages (S1 Mini, S1, S1 Pro, S2, Coder and S3), 12 premium messages a day, SebImage V1, tools and reasoning, plus an API and Seb AI Studio. All models trained by Seb AI Inc. Pushing the AI frontier.

- 3D Property Builder, explore floors and apartments in day and night views: https://property.productbyronee.me
- UtsavLink, digital invitations with RSVP: https://invite.productbyronee.me
- Guwahati 30, demo websites for local businesses: https://guwahati30.productbyronee.me
- ResumeMatch, check a resume against a job description: https://ats.productbyronee.me
- TripBudget, plan a trip budget in minutes: https://trip.productbyronee.me

## What to try first

1. Open the showcase and pick the tool closest to a decision you have this week.
2. Run it with your own numbers or wording, not the sample, and see if the output changes your mind.
3. If a tool saved you time, star this repo and share it with one product friend.

## Status

Free list, no sign up needed to try the samples. Each linked tool states its own status on its page. Suggestions are welcome, with no paid placements.

## Run locally

The showcase is static HTML with external CSS and JavaScript in `assets/`, with no package.json and no build step. The curated list entries above are unchanged by the showcase code.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Check links

One command reports the HTTP status of every public URL in this README. It is report-only, sends no credentials, and lists redirects as redirects rather than treating them as success.

```bash
node scripts/check-links.mjs
```

## Tech stack

Static HTML in `index.html`, with CSS and vanilla JavaScript in `assets/`. WCAG AA light and dark themes are set before first paint from your saved choice or system preference, and scripts are external only under the live CSP. Tests: `node --test tests/csp.test.mjs tests/edge.test.mjs tests/theme-contrast.test.mjs`. The list itself lives in this README.

## Contribution criteria

Suggestions are welcome when the tool is live, free to try without a card, useful in under 60 seconds, and clear about what happens to user data. Please include the problem, who has it, the live URL, pricing or free-tier limits, and what a good first result looks like.

No paid placements, affiliate links, copied descriptions, private data, or tools that require a card for the basic demo. Listing is editorial, not guaranteed, and links may be removed if they break or change terms.

## Contributing

Suggest a tool or fix a link by opening an issue or pull request, with the problem, who has it, and what a good 60 second result would look like. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first. No spam, no paid placements, no secrets or personal information.

## Licence


MIT. See [LICENSE](LICENSE).
