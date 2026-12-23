import { ActivePreview } from "../revision";
import { VerificationPreview } from "./verification-preview";
import { CookieChoiceContext } from "../v2/legal";
import { cookieGroups } from "@/lib/legal";
import { PolicyContext, type PolicyId } from "../v2/trust";
import { updates } from "./december";
import { useState, type ReactNode } from "react";
import * as Pub from "./public";
import * as Ad from "./admin";
import { Board, VpContext, type Vp } from "./kit";
import { flows } from "@/components/v2/screens";
import { galleryOrder } from "@/components/v2/gallery-order";
import { s01, s02 } from "./f01";
import { s03, s04, s05 } from "./f03";
import { s06, s07, menus } from "./f06";
import { s08, s09, s10, s11 } from "./f08";
import { s12, s13, s14, s15 } from "./f12";

type W = { id: string; name: string; el: ReactNode };
type G = { k: string; title: string; text: string; screens: W[] };
const w = (id: string, name: string, el: ReactNode): W => ({ id, name, el });

/** Mobile screens with no web version: a website has no app launch screen. */
export const mobileOnly = ["splash"];
const webScreens: Record<string, Record<string, [string, ReactNode]>> = {
  "01": s01,
  "02": s02,
  "03": s03,
  "04": s04,
  "05": s05,
  "06": s06,
  "07": s07,
  "08": s08,
  "09": s09,
  "10": s10,
  "11": s11,
  "12": s12,
  "13": s13,
  "14": s14,
  "15": s15,
};
const flowText: Record<string, string> = {
  "01": "The signed-out home, the three sign-up steps in a centred card (account type, agent type, details with referral code, email code), profile setup, sign in and password recovery.",
  "02": "Individual and business verification, document upload and separate NIN and CAC review states.",
  "03": "The signed-in website: home in Rent and Shortlet modes, search suggestions, results, filters popup, map, details with the enquiry card on the right, gallery, saved homes and enquiry.",
  "04": "Dates, who's staying, check and pay, Paystack checkout with Card, Bank transfer and USSD, every payment and booking state, refunds, bookings and check-in.",
  "05": "Service home, categories, provider results and filters, provider profile, portfolio, message, request and tracking.",
  "06": "The header menu for each account, then messages, notifications and the account pages.",
  "07": "Delete account steps and reporting a listing.",
  "08": "Hosting area for both agent types, the seven-step listing wizard for yearly rent and shortlet, then editing, performance, status, closing and deleting.",
  "09": "Yearly agent leads and the free-leads popup; Shortlet agent booking requests with no plans or lead counters.",
  "10": "Payout bank account with name confirmation, payout history and details.",
  "11": "Provider dashboard, the four profile steps, public profile preview, requests, quotes, the free-leads popup and reviews.",
  "12": "Yearly agents and Service providers only: plans, comparison, checkout, results, active plan, history, credit and where the Pro badge shows.",
  "13": "Earnings, history, how rewards work with each row open, the monthly cap, bank accounts, withdrawals and the four payment histories.",
  "14": "Two-way reviews, reviews received and moderation feedback.",
  "15": "Pick a listing, choose 7, 14 or 30 days, pay and track the campaign.",
};
/** Every mobile flow, screen by screen, in the mobile gallery order. */
const flowGroups: G[] = flows.map((f) => {
  const map = webScreens[f.n] ?? {};
  const order = galleryOrder[f.n] ?? f.screens.map((x) => x.id);
  const screens = order
    .filter((id) => !mobileOnly.includes(id))
    .map((id) => {
      const x = updates[id] ?? map[id];
      return w(id, x?.[0] ?? id, x?.[1] ?? null);
    });
  return {
    k: f.n,
    title: f.title,
    text: flowText[f.n] ?? f.text,
    screens:
      f.n === "06" ? [...menus.map(([id, name, el]) => w(id, name, el)), ...screens] : screens,
  };
});

/** Single source for both the Desktop and Tablet design pages, so names and order always match. */
export const webFlows: G[] = [
  {
    k: "A",
    title: "Public Website",
    text: "Public pages and sitemap. See flow 16 for all legal documents.",
    screens: [
      w("home", "Home", <Pub.HomePage />),
      w("about", "About", <Pub.About />),
      w("how", "How it works", <Pub.HowItWorks />),
      w("yearly", "Browse yearly rentals", <Pub.BrowseYearly />),
      w("shortlets", "Browse shortlets", <Pub.BrowseShortlets />),
      w("publicDetails", "Property details", <Pub.PropertyDetails />),
      w("providers", "Service providers directory", <Pub.ProvidersDirectory />),
      w("publicProvider", "Service provider profile", <Pub.ProviderProfile />),
      w("publicPricing", "Pricing / Plans", <Pub.Pricing />),
      w("referral", "Referral program", <Pub.Referral />),
      w("advertise", "Advertise with us", <Pub.Advertise />),
      w("safety", "Safety & verification", <Pub.Safety />),
      w("download", "Download the app", <Pub.Download />),
      w("contact", "Contact", <Pub.Contact />),
      w("faq", "FAQ / Help centre", <Pub.Faq />),
      w("sitemap", "Sitemap", <Ad.Sitemap />),
      w("404", "404 page", <Pub.NotFound />),
    ],
  },
  ...flowGroups,
  {
    k: "F",
    title: "Admin Access & Profile",
    text: "The four requested admin access views.",
    screens: [
      w("adLogin", "Admin login", <Ad.AdminLogin />),
      w("ad2fa", "Two-factor authentication", <Ad.AdminTwoFactor />),
      w("adForgot", "Admin forgot password", <Ad.AdminForgot />),
      w("adProfile", "Admin profile", <Ad.AdminProfile />),
    ],
  },
  {
    k: "G",
    title: "Admin Dashboard",
    text: "Operations, document review, legal content and platform settings.",
    screens: [
      w("ad1", "Dashboard overview", <Ad.Overview />),
      w("ad2", "User management", <Ad.UserMgmt />),
      w("ad3", "Property management", <Ad.PropertyMgmt />),
      w("ad4", "Service provider management", <Ad.ProviderMgmt />),
      w("ad5", "Verification & trust management", <Ad.Verification />),
      w("ad6", "Subscriptions & payments", <Ad.SubsPayments />),
      w("ad7", "Refunds & booking disputes", <Ad.Refunds />),
      w("ad8", "Referrals, earnings & withdrawals", <Ad.Referrals />),
      w("ad9", "Advertising management", <Ad.Advertising />),
      w("ad10", "Reviews, messages & notifications", <Ad.ReviewsMsgs />),
      w("content", "Content & Categories", <Ad.Content />),
      w("editor", "Edit legal page", <Ad.Content view="editor" />),
      w("versions", "Version history", <Ad.Content view="versions" />),
      w("platform", "Platform Settings", <Ad.Settings />),
    ],
  },
];

export function WebDesigns({ vp }: { vp: Vp }) {
  const [business, setBusiness] = useState(false);
  const [active, switchAccount] = useState<"tenant" | "yearly" | "shortlet">();
  function follow(e: React.MouseEvent) {
    const target = (e.target as Element).closest("a")?.getAttribute("href");
    if (target === "#overview" || target === "#menuShortlet" || target === "#ownerListing")
      switchAccount("shortlet");
    if (target === "#agentOverview" || target === "#menuYearly" || target === "#ownerYearly")
      switchAccount("yearly");
    if (target === "#discover" && (e.target as Element).closest("#signin")) switchAccount("tenant");
  }
  const [saved, save] = useState(() => cookieGroups.map((g) => g.on));
  const [selected, choose] = useState<PolicyId>("moderate");
  return (
    <CookieChoiceContext.Provider value={{ saved, save }}>
      <VerificationPreview.Provider value={{ business, setBusiness }}>
        <PolicyContext.Provider value={{ selected, choose }}>
          <VpContext.Provider value={vp}>
            <ActivePreview.Provider value={active}>
              <div onClickCapture={follow}>
                <div className="mb-14 flex max-w-2xl flex-col gap-3">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">
                    Milestone 2 · {vp === "desktop" ? "1440 px" : "768 px portrait"}
                  </span>
                  <h1 className="text-[52px] font-semibold leading-[58px] tracking-[-0.045em] text-ink">
                    {vp === "desktop" ? "Desktop design" : "Tablet design"}
                  </h1>
                  <p className="text-[17px] leading-7 text-stone">
                    Design boards arranged by flow. Links open related boards. Admin changes are
                    local previews.
                  </p>
                </div>
                <nav
                  aria-label="December revisions"
                  className="mb-10 flex max-w-4xl flex-wrap gap-2"
                >
                  {Object.entries({
                    home: "Rentals",
                    undated: "No dates",
                    discoverShortlet: "Dates selected",
                    shortletPrice: "Host pricing",
                    priceCollapsed: "Deposit enabled",
                    listingDeposit: "Deposit listing",
                    summary: "Booking",
                    summaryDeposit: "Deposit acknowledgement",
                    arrivalDeposit: "Your arrival",
                    signin: "Sign in",
                    bookingDetail: "Report a deposit",
                    depositReports: "Moderation",
                    agentOverview: "Agent dashboard",
                    overview: "Host dashboard",
                    ownerListing: "Owner view",
                    settings: "Settings",
                    reviewsReceived: "Reviews",
                    provider: "Provider",
                    providerHistory: "Existing chat",
                  }).map(([id, label]) => (
                    <a
                      key={id}
                      href={"#" + id}
                      className="rounded-md bg-primary-soft px-3 py-2 text-sm font-medium text-ink hover:underline"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
                {webFlows.map((g) => (
                  <section
                    key={g.k}
                    className="flex flex-col gap-8 border-t py-14 first:border-t-0 first:pt-0"
                  >
                    <div className="flex max-w-xl flex-col gap-2">
                      <span className="text-[13px] font-semibold text-primary">
                        {/^\d/.test(g.k) ? `Flow ${g.k}` : g.k}
                      </span>
                      <h2 className="text-[28px] font-bold tracking-[-0.02em]">{g.title}</h2>
                      <p className="text-[15px] leading-6 text-muted-foreground">{g.text}</p>
                    </div>
                    <div className="flex w-max flex-nowrap items-start gap-x-16">
                      {g.screens.map((s, i) => (
                        <div id={s.id} key={`${g.k}-${s.id}`} className="relative scroll-mt-24">
                          {s.id === "editListing" && (
                            <a
                              className="absolute right-1 top-0 text-sm font-semibold text-primary underline"
                              href="#editPrice"
                            >
                              Shortlet price editor
                            </a>
                          )}
                          <Board n={`${g.k}${String(i + 1).padStart(2, "0")}`} name={s.name}>
                            {s.el}
                          </Board>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </ActivePreview.Provider>
          </VpContext.Provider>
        </PolicyContext.Provider>
      </VerificationPreview.Provider>
    </CookieChoiceContext.Provider>
  );
}
