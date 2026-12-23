# From Funding Round to First Conversation

An independent interactive campaign concept by Mehmet Emin Mayda for NAUT’s Marketing Executive role. [Try the campaign](https://maydalabs.github.io/from-funding-round-to-first-conversation/) or open `index.html` directly. No setup, credentials, tracking, email delivery or directory access. Four optional source links are the only external destinations.

## Review in one minute

1. On 6 June, pick the larger round. The only named contact heads engineering. No launch date or partner review has been announced. Compare the smaller round, where a named lead has requested a concrete example.
2. Try both introductions. Reveal the fictional reply, then preview the free search offer. Neither action contacts anyone.
3. Advance one week. The original review has closed and the other team has opened a search. The right choice changes while the funding amounts stay fixed.
4. In Campaign kit, compare email A and B, then look at a partner placement and a short event invitation. The campaign link leads to the same landing experience.
5. In Weekly report, compare 24 hours and seven days. At seven days A leads on visits, 160 to 112. B leads on first searches, 23 to 11 per 1,000 delivered emails. The gap is 1.2 percentage points. Replicate on a new cohort before changing the default. All example counts are fictional.

## Why these choices

Market makers have to identify teams ahead of a listing and reach the person responsible for liquidity. The exercise asks whether a team is still considering proposals and whether the sender can answer a specific request. The message is an example of the reader’s output. Campaign success has a separate definition, a first directory search by a new user within seven days of delivery. Partner and workshop traffic stay out of the email experiment. In a real deployment, agree on consent, event definitions and denominators with product analytics before launch. The page implements no analytics or signups.

The [role](https://naut.so/careers/marketing-executive), [customer stories](https://naut.so/case-studies), [editorial guidance](https://naut.so/content/what-crypto-catalysts-matter-for-bd-teams) and [free plan](https://naut.so/pricing) informed the concept. Reviewed 23 December 2026. The companies in the game, events, figures, replies and reporting are fictional. The exercise is independent of NAUT.

## Build and check

Use Node.js 22 or newer. No packages are required.

```sh
node build.cjs
node build.cjs --check
node --test test.cjs
```

The build bundles the template, illustration, style sheet, model, interactions, local type and SIL Open Font License notices in a single HTML file. DM Sans and Newsreader are included under their respective licenses in `fonts/`. The tests exercise the model and rendered control paths without launching a browser. For a visual check, use the original HTML in your browser at desktop and narrow widths. Check the search preview and its return path with a reply already expanded.
