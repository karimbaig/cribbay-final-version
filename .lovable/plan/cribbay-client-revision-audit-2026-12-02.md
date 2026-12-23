# Cribbay client revision audit

I checked every client message (19 Nov, 22 Nov, 24 Nov, 25 Nov) against the current screens.

## Done (confirmed in the screens)
- Provider services: dropdown with many services, pick 1 or 2, third choice blocked.
- Host Earnings page removed; Earnings gone from the tab bar; referral earnings reached from Profile → Refer & earn.
- Space fixed in "Minimum withdrawal is ₦5,000".
- Expandable reward items with "What they do" and "When you're paid".
- "How will you use Cribbay?" has 3 options; Letting asks Landlord or Agent; no rent/shortlet question at sign-up.
- Listing wizard: Yearly rent or Shortlet first, one question per screen, progress bar, "Draft saved", shortlet extras on first shortlet, Switch role on one account.
- New sign-in screen with home images, larger logo, tagline, and a clear Create account button.
- Larger Zillow-style preview images on My listings.
- Real ₦ sign, aligned with the numbers.
- Name changed to Cribbay everywhere.
- Small corner rounding everywhere (6px buttons).
- Plan renamed to Pro, "Continue with Pro", separate ID verified mark and Pro badge, "Recommended" label.
- Subscription only for yearly agents and service providers.
- 7-row Basic vs Pro table, first 3 visible, the rest under "See all Pro benefits", no listing or support rows.
- ₦3,700/mo; Yearly tab shows ₦35,520, ₦44,400 crossed out, "Save ₦8,880 (20%)", ≈ ₦2,960/mo; the lead explanation line; Cancel anytime.
- Pro profile page, plus the Pro badge on the listing card, profile and chat.
- Rewards: old items removed; ₦700, 1 free Pro month, ₦1,000 (first 3 bookings, ₦80,000 minimum), host first 10 bookings after check-in; no commission shown.
- One General rules card: Earned / Day 7 / Day 14: Available, ₦35,000 cap, ₦5,000 minimum, "Payouts are processed weekly", fraud rule.
- Earnings page: Pending, Available and Total earned; dated reward lines; cap progress; free months shown apart from cash.

## Remaining / to fix
1. The Revisions page note still says a host booking pays "₦1,500". The client wants the exact amount shown per booking. I'll reword the note so it doesn't state a fixed amount.
2. Check that the earnings Withdraw button is disabled, with a clear message, while the available balance is under ₦5,000. If it isn't, add that state.
3. "Rewards are per person you refer": make sure this line is in the General rules card.
4. 24 Nov items I can only confirm by looking at the screens:
   - logo shape restored to the original
   - the box text changed to "Confirm"
   - matching field boxes on every sign-up page
   - the flow 1–4 changes carried into flows 5–15
5. The last round was never saved or checked. I'll run the tests and the build, check the screens on iOS and Android, the Revisions page, the design system and the prototype, then save.

## Technical details
- Edit the `screens.tsx` revision note 13, and check the `money.tsx` earnings dashboard and the rules card.
- Add tests for the disabled-withdraw rule.
- Use Playwright on `/`, `/android`, `/revisions`, `/design-system` and `/prototype` to check overflow and rounding.
