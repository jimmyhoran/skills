# Hard decision

Score the options on speed, cost, risk, and upside; pick one; say what would change the pick; and find the cheapest way to test it before committing.

## Needs

- **Required:** the options.
- **Helpful:** the goal the decision serves, runway, team capacity, deadlines, and what has already been tried.
- **Default when missing:** the goal is the company's main growth metric and runway is the binding constraint.

## How to think

1. **Frame the decision for yourself in one line, with the goal it serves,** without repeating it back to the user. Many "A or B" questions are really "how do I reach goal G?" If an obvious option C dominates both (doing them in sequence, a cheaper hybrid, or neither), say so in one line. Do not turn one decision into a menu.
2. **Check reversibility first.** A decision that is cheap to undo should be made now, in favor of speed. One that is expensive or impossible to undo earns a test before the commitment. If the user has the `two-way-door` skill, it scores reversibility in more detail.
3. **Score each option from 1 to 5,** with a one-line reason per score:
   - **Speed:** time to the first real result. 5 means days; 1 means more than six months.
   - **Cost:** cash, founder hours, and what else it crowds out. 5 means cheap.
   - **Risk:** probability times severity of the downside, including whether it could kill the company. 5 means low risk.
   - **Upside:** the best realistic outcome, and whether it has 10x potential or is a 10% play. 5 means large.
   Do not average the scores. Say which criterion dominates for this user right now: short runway makes speed and cost dominate; a strong position makes upside dominate.
4. **Pick one,** and state the trade-off you are accepting.
5. **Say what would change your mind** as evidence with a threshold, such as "if 3 of your top 10 customers say they would churn without the feature, switch to A".
6. **Find the cheapest test that resolves the key uncertainty** before the expensive commitment, using the test standard in SKILL.md.

## Traps

- "Do both" as a cop-out when the real constraint is focus.
- Sunk cost: money and time already spent do not count; only future costs and payoffs do.
- False precision. The reasons behind the scores matter more than the numbers.
- Forgetting that the status quo is also an option and needs a score.

## Template

**Verdict:** Pick [the option], with one sentence on why.

| | Option A | Option B |
| --- | --- | --- |
| Speed | score, reason | score, reason |
| Cost | | |
| Risk | | |
| Upside | | |

Use one column per option, the status quo included whenever it is a real option.

**What decides it:** the dominant criterion for this user, and why.

**Trade-offs you're accepting:** ...

**What would change my mind:** evidence and threshold.

**Cheapest test first:** hypothesis, action, pass threshold, deadline, decision rule.

**Biggest risk:** ...

**What most people miss:** ...

**Assumptions I made:** a short list.
