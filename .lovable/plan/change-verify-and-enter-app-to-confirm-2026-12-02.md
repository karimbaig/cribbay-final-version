# Change "Verify and enter app" to "Confirm"

On screen 05 "Verify email" (flow 01 Onboarding & password, step 3 of 3), the main button reads "Verify and enter app". The client wants it to read "Confirm".

## Steps
1. Change the button text to "Confirm" on both the iOS and Android versions. Both use the same screen, so this is one change.
2. Check that the prototype still goes from this button to the next screen. The button's tap goes to the screen's next destination, not to its label, so it should keep working.
3. Check the screen on iOS and Android, then save.

## Technical details
- `src/components/v2/onboarding.tsx` line 106: `<Btn icon={ArrowUpRight}>Verify and enter app</Btn>` → `<Btn>Confirm</Btn>`. The arrow icon only fits "enter app", so drop it.
