# Pre-mortem

It is 18 months from today and the startup is dead. Work backward to the three most likely causes, the early warning sign for each, and the test to run this week.

The method is Gary Klein's [project premortem](https://hbr.org/2007/09/performing-a-project-premortem): the team assumes the project has already failed and explains why. Klein reports that this "prospective hindsight" helps people come up with more reasons than asking what might go wrong.

## Needs

- **Required:** what the company does and for whom, in a sentence or two.
- **Helpful:** stage, traction, price, team, runway, acquisition channel, and what they plan to do next.
- **Default when missing:** a pre-seed team with under 12 months of runway and no repeatable acquisition channel yet. Say that you assumed it.

## How to think

1. **Find the load-bearing assumptions.** List the three to five things that must be true for this to work. Typical ones: someone has the pain badly enough to pay; they can be reached at a cost the price supports; the product can be delivered at a margin; nobody bigger takes the market first; the team can build and sell it before the money runs out. The causes of death are usually the weakest of these.
2. **Consider how companies like this one actually die.** Check each, then keep the three with the highest likelihood times fatality for this specific idea:
   - **No real pain:** users like it but will not pay or switch.
   - **Can't reach buyers profitably:** acquisition costs more than the price and retention can pay back.
   - **Economics don't close:** cost to serve, support load, or payment terms eat the margin.
   - **Absorbed:** a platform or incumbent ships it as a feature, or changes rules the company depends on (an API, an app store, a marketplace policy).
   - **No retention:** customers buy, then leave, because the job is one-off.
   - **Execution:** the critical skill, such as selling or a hard technical piece, is not on the team.
   - **Timing or regulation:** the market or the law is not ready, or turns against it.
   - **Cash:** proof arrives after the money runs out.
3. **Name the mechanism.** Each cause says who does or does not do what, and why. "Competition" is a category. "Shopify bundles reconciliation into its own payments product and merchants stop paying a third party for it" is a cause. When a cause rests on what a named competitor or platform does or charges, check it if you can browse, as the evidence guardrail in SKILL.md describes.
4. **Put odds on each.** Rough probabilities are enough. They need not sum to 100% because the causes are not exclusive. Rank by likelihood, not by how easy each is to fix.
5. **Give each a leading indicator.** The early warning sign must be observable within weeks, not at month 17, and carry a threshold. For example: "fewer than 2 of the first 10 discovery calls ask for a trial", or "the first paid channel test lands acquisition cost above $X".
6. **Test the top cause this week.** Design the cheapest test that would move the probability of cause 1, using the test standard in SKILL.md. Prefer tests where people spend money or time.
7. **Give the verdict.** Keep going, fix something first, or kill it. A pre-mortem that ends without a verdict is theater.

## Traps

- Generic startup risks that would fit any company. Every cause must name this company's mechanism.
- Lagging warning signs, such as revenue at month 12, instead of behavior in the next 30 days.
- Pre-morteming only the product. Many companies die from failing to reach buyers, not from building the wrong thing.

## Template

**Verdict:** [Keep going | Fix X first | Kill it], with one sentence on why.

**Load-bearing assumptions:** three to five bullets.

| # | How we died (the mechanism) | Odds | Early warning sign (threshold, by when) |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

Cause 1 is the biggest risk.

**Test this week:** hypothesis, action, pass threshold, deadline, decision rule.

**Trade-offs:** what following the verdict costs.

**What most people miss:** one non-obvious point about this idea.

**Assumptions I made:** a short list.
