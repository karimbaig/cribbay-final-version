# Cribbay design project

The December 21 revisions update the existing mobile and web design galleries. Open the included Cribbay-Revision-Report.html for a review guide and the previous round's archive.

## Review guide

- Open `/desktop` or `/tablet` and use the December links above the boards. For the mobile versions, use `/revisions` and `/prototype`.
- In `#signin`, select an approved host or yearly agent to see their dashboard. View the owned property, open Settings and compare both review sections. Use the logo to browse.
- The main `#shortletPrice` switch starts off. Enable it and enter a positive amount. Check `#shortletDetails`, `#summary`, `#bookingDetail` and `#checkIn` to see it on the example loft. Changing the amount resets acknowledgement. Separate illustrations at `#priceCollapsed`, `#listingDeposit`, `#summaryDeposit` and `#arrivalDeposit` show the 50,000 naira example independently.
- Expand the confirmation email and receipt in Booking details. Submit a deposit report there and check `#depositReports` in the same browser. Changing report status updates the local moderation preview.
- Open `#provider` and select Message. Choose a reply or enter text. Send creates the first local thread. Open Messages again to read it. The separate existing-chat board is a sample.
- Test with sample information only. This project is a design showcase. The supplied content has no verified host phone number. The arrival component accepts the hostPhone prop in international format. Without it, the contact controls explain that no number is configured. The gate note and arrival window are examples.
- Live authentication, funds, email delivery, secure records of consent, moderation and messaging require server integration. Preview data is local and editable. No production data is modified. The deposit, acknowledgements, reports and provider conversation use local storage under cribbay.preview.v2.*. Clear these entries to restart the demo.

## Local preview

With Node.js 24 installed, run the following commands from this folder.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Start at `/revisions` or `/prototype`. For desktop and tablet previews, use `/desktop` or `/tablet`. Admin boards are in section G, including `#ad5`, `#content` and `#platform`. Use sample data only.

## Checks

```sh
npm test -- --maxWorkers=2 --testTimeout=30000
npx tsc --noEmit
npm run build
npm run lint
```

## Original project notes

# Remix of Final Web Version

Now I need you to write a powerful prompt to lovable to deisgn the first screens as Mobile application ! Rememeber this is mobile app not website or web app I need the UI design only no developement no functionality And I need the deisgn for both android and iOS ! The design Must be a top notch like the most amazing apps on the internet no cheap design no tradiitional layout no cheap icons only premium icons no cheap design everything must be a top notch ! Please make lovable a world most creative mobile app UI Deisgner and make it a world class design no cheap layout no multiple fonts usage no cheap fonts readable and visually stunning fonts make the UI professional and eye catching and make it a masterpiece the design must be no ai generated feel no ai tags no ai badges no ai shining icons no shitty design and I need the deisgn system as well in which components color scheme everything according to modern app design systems on the internet no flashy design no errors no overflowing no cheap layout ! Everything must be perfect ! Now write a powerful prompt and make this a world class visually stunning modern clean no errors no distortions no ai feel no ai gemerated tags badges or icons <

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f3223596-3789-4186-a0f6-c443ea4d95f5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
