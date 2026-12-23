# Final client-checklist audit and fixes

## Audit result (checked against the code this turn)

Done and matching the client's messages:
- Nov 19, items 1–7: the provider service dropdown (pick 1–2, a third choice greys out with a note), Host Earnings removed, the "is ₦5,000" spacing, the expandable reward items, the 3-option "How will you use Cribbay" with the Landlord/Agent question, the rent/shortlet listing wizard, and the brand-led Sign in screen.
- Nov 22–24: bigger listing preview images, ₦ aligned with amounts (now the real two-bar ₦ next to Outfit numbers), small corner rounding, signup field boxes, the Cribbay name everywhere on screen, the logo left unchanged, and "Confirm" on the verify-email button.
- Nov 25 plan: "Pro" naming, "Continue with Pro", "Recommended", a separate ID verified mark and Pro badge, the 7 benefit rows (3 visible, rest under "See all Pro benefits"), ₦3,700/month, the Yearly tab (₦35,520, ₦44,400 crossed out, Save ₦8,880 (20%), ≈ ₦2,960/mo), the "what is a lead" line, and Cancel anytime. The plan is only shown to yearly agents and service providers, and the Pro profile and Pro badge appear on the listing card, profile and chat.
- Nov 25/29 rewards: the old reward items are removed, the 4 new items are in the right order, each has "What they do" and "When you're paid", the ₦80,000 minimum is shown, there is no commission percentage, and the General rules card is in place (Earned / Day 7 / Day 14: Available, ₦35,000 cap, ₦5,000 minimum, per person, weekly payouts, fraud rule).
- Earnings page: Pending, Available and Total earned, a dated line for each reward with status, a disabled Withdraw with a message when the balance is too low, cap usage, and free Pro months kept separate from cash.

Still wrong (contradicts the final rewards specification):
1. Screen 142 "Upgrade · Paystack checkout" takes "Referral credit − ₦700" off the agent's Pro payment, so they pay ₦3,000. Under the spec, ₦700 is cash paid to the tenant who referred them, not a discount. Agents only earn free Pro months.
2. Screen 145 "Active subscription" shows "Referral credit ₦2,000". Agents don't earn cash credit towards their plan.
3. Screen 143 "Subscription success" and screen 146 "Payment history" show the ₦3,000 payment with "Credit applied" as a result of the same mistake.

## Changes

- 142 checkout: charge the full ₦3,700 with no referral discount, and show "Due today ₦3,700".
- 143 success: change "Paid" to ₦3,700.
- 145 active subscription: replace "Referral credit ₦2,000" with "Free Pro months · 1", which matches the Subscription credit screen.
- 146 payment history: show the 13 Nov row as "Free month applied · ₦0", from the agent-referral credit, instead of ₦3,000 "Credit applied".
- Update the matching revision note and any design-system sample that repeats these values.
- Re-run the tests and do a visual pass of the Plans, Rewards and Referral screens on /, /android and /revisions, plus a tap-through of the agent upgrade path in /prototype.

## Technical details

- Files: `src/components/v2/money.tsx` (SubCheckout, SubSuccess, SubActive, SubHistory). If needed, `src/components/design-system/catalog.tsx` and the `revisions` notes in `src/components/v2/screens.tsx`.
- No change to screen sizes, registry, gallery order or prototype links.
