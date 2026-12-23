import { SampleDeposit } from "../revision";
import * as L from "./legal";
import { legalDocs } from "@/lib/legal";
import { AccountRoleContext } from "@/lib/account-role";
import type { ReactNode } from "react";
import {
  Nin,
  Otp,
  Role,
  SignIn,
  SignUp,
  Splash,
  Welcome,
  Locked,
} from "@/components/v2/onboarding";
import { Chat, Inbox, Provider, ProviderSetup, Services } from "@/components/v2/more";
import * as A from "@/components/v2/account";
import * as D from "@/components/v2/discover";
import * as B from "@/components/v2/booking";
import * as H from "@/components/v2/host";
import * as R from "@/components/v2/provider";
import * as M from "@/components/v2/money";
import * as V from "@/components/v2/revisions";
import * as T from "@/components/v2/trust";
import {
  AddProperty,
  Details,
  Discover,
  Enquiry,
  Filters,
  Gallery,
  Listings,
  MapScreen,
  Me,
  Overview,
  Results,
  Saved,
  Sent,
} from "@/components/v2/app";

export type Screen = { id: string; el: ReactNode };
export type Flow = { n: string; title: string; text: string; screens: Screen[] };
const s = (id: string, el: ReactNode): Screen => ({ id, el });

/** Single source of every app screen, grouped by flow. Used by the screen galleries and the prototype. */
export const flows: Flow[] = [
  {
    n: "01",
    title: "Onboarding & password",
    text: "Arrive, choose an account type, create an account, verify email, sign in and recover a password.",
    screens: [
      s("splash", <Splash />),
      s("welcome", <Welcome />),
      s("role", <Role />),
      s("lettingChoice", <V.LettingChoice />),
      s("signup", <SignUp />),
      s("signupShortlet", <SignUp kind="Shortlet agent" />),
      s("signupAgent", <SignUp kind="Yearly agent" />),
      s("signupProvider", <SignUp kind="Service provider" />),
      s("agentChoiceShortlet", <V.LettingChoice shortlet />),
      s("otp", <Otp />),
      s("signin", <SignIn />),
      s("forgot", <A.Forgot />),
      s("resetSent", <A.ResetSent />),
      s("reset", <A.Reset />),
      s("resetDone", <A.ResetDone />),
      s("profileSetup", <A.ProfileSetup />),
      s("agreeAgent", <T.RoleAgreement role="agent" />),
      s("agreeShortlet", <T.RoleAgreement role="shortlet" />),
      s("agreeProvider", <T.RoleAgreement role="pro" />),
    ],
  },
  {
    n: "02",
    title: "Identity & role verification",
    text: "Browse freely. Verify from Settings or Profile using NIN, plus CAC for registered businesses.",
    screens: [
      s("nin", <Nin />),
      s("ninDone", <T.VerifyStatus doc="nin" s="approved" />),
      s("ninFailed", <T.VerifyStatus doc="nin" s="rejected" />),
      s("ninDup", <T.VerifyStatus doc="nin" s="duplicate" />),
      s("lockedPost", <Locked />),
      s("agentType", <T.AccountType role="agent" />),
      s("hostAuth", <T.AccountType role="shortlet" />),
      s("providerSetup", <ProviderSetup />),
      s("providerPicker", <V.ProviderPicker />),
      s("providerLimit", <V.ProviderLimit />),
      s("providerVerify", <T.AccountType role="pro" />),
      s("verifySubmitted", <T.VerifyStatus doc="nin" s="received" />),
      s("vPending", <T.VerifyStatus doc="nin" s="review" />),
      s("vRejected", <T.VerifyStatus doc="nin" s="unclear" />),
      s("agentTypeBusiness", <T.AccountType role="agent" business />),
      s("hostAuthBusiness", <T.AccountType role="shortlet" business />),
      s("providerVerifyBusiness", <T.AccountType role="pro" business />),
      s("cac", <T.Cac />),
      s("cacReceived", <T.VerifyStatus doc="cac" s="received" />),
      s("cacReview", <T.VerifyStatus doc="cac" s="review" />),
      s("cacApproved", <T.VerifyStatus doc="cac" s="approved" />),
      s("cacRejected", <T.VerifyStatus doc="cac" s="rejected" />),
      s("cacUnclear", <T.VerifyStatus doc="cac" s="unclear" />),
      s("cacDuplicate", <T.VerifyStatus doc="cac" s="duplicate" />),
    ],
  },
  {
    n: "03",
    title: "Discover homes",
    text: "Rent or shortlet, vertical feed with swipeable photos, search, filters, map, details, fees and favourites.",
    screens: [
      s(
        "discover",
        <AccountRoleContext.Provider value="renter">
          <Discover />
        </AccountRoleContext.Provider>,
      ),
      s(
        "discoverShortlet",
        <AccountRoleContext.Provider value="renter">
          <Discover shortlet />
        </AccountRoleContext.Provider>,
      ),
      s("search", <D.SearchScreen />),
      s("results", <Results />),
      s("sponsored", <D.Sponsored />),
      s("emptyResults", <D.EmptyResults />),
      s("filters", <Filters />),
      s("map", <MapScreen />),
      s("pinPreview", <D.PinPreview />),
      s("details", <Details />),
      s("shortletDetails", <D.ShortletDetails />),
      s("fees", <D.Fees />),
      s("gallery", <Gallery />),
      s("savedToast", <D.SavedToast />),
      s("saved", <Saved />),
      s("savedEmpty", <Saved empty />),
      s("enquiry", <Enquiry />),
      s("sent", <Sent />),
      s(
        "undated",
        <AccountRoleContext.Provider value="renter">
          <Discover shortlet undated />
        </AccountRoleContext.Provider>,
      ),
      s("ownerListing", <D.ShortletDetails owner />),
      s("ownerYearly", <Details owner />),
      s(
        "listingDeposit",
        <SampleDeposit.Provider value={50000}>
          <D.ShortletDetails />
        </SampleDeposit.Provider>,
      ),
    ],
  },
  {
    n: "04",
    title: "Shortlet booking & payments",
    text: "Dates, guests, price breakdown, Paystack checkout, every payment and booking state, refunds and check-in.",
    screens: [
      s("dates", <B.Dates />),
      s("guests", <B.Guests />),
      s("summary", <B.Summary />),
      s("checkout", <B.Checkout />),
      s("processing", <B.Processing />),
      s("paySuccess", <B.PaySuccess />),
      s("payFailed", <B.PayFailed />),
      s("awaitingHost", <B.AwaitingHost />),
      s("confirmed", <B.Confirmed />),
      s("rejected", <B.Rejected />),
      s("refund", <B.Refund />),
      s("bookings", <B.Bookings />),
      s("bookingDetail", <B.BookingDetail />),
      s("checkIn", <B.CheckIn />),
      s("bookingPolicies", <T.BookingPolicies />),
      s(
        "summaryDeposit",
        <SampleDeposit.Provider value={50000}>
          <B.Summary />
        </SampleDeposit.Provider>,
      ),
      s(
        "arrivalDeposit",
        <SampleDeposit.Provider value={50000}>
          <B.CheckIn />
        </SampleDeposit.Provider>,
      ),
    ],
  },
  {
    n: "05",
    title: "Home services",
    text: "Find a provider by category and area, view their work, send a request and follow it through.",
    screens: [
      s("services", <Services />),
      s("categories", <D.Categories />),
      s("providerResults", <D.ProviderResults />),
      s("providerFilters", <D.ProviderFilters />),
      s("provider", <Provider />),
      s("portfolio", <D.Portfolio />),
      s("providerEnquiry", <D.ProviderEnquiry />),
      s("serviceRequest", <D.ServiceRequest />),
      s("requestSent", <D.RequestSent />),
      s("myRequests", <D.MyRequests />),
      s("requestDetail", <D.RequestDetail />),
      s("providerHistory", <D.ProviderEnquiry example />),
    ],
  },
  {
    n: "06",
    title: "Messages, notifications & profile",
    text: "One inbox for homes and services, a notification centre, preferences and account settings.",
    screens: [
      s("inbox", <Inbox />),
      s("chat", <Chat />),
      s("notifications", <A.Notifications />),
      s("notifPrefs", <A.NotifPrefs />),
      s("me", <Me account="renter" />),
      s("settings", <A.Settings />),
      s("switchRole", <A.SwitchRole />),
      s("shortletRole", <A.SwitchRole shortlet />),
      s("shortletProfile", <Me account="shortlet" />),
    ],
  },
  {
    n: "07",
    title: "Account deletion & reporting",
    text: "Clear consequences before deleting, an identity re-check, and a simple way to report listings or people.",
    screens: [
      s("deleteInfo", <A.DeleteInfo />),
      s("deleteConfirm", <A.DeleteConfirm />),
      s("deleteDone", <A.DeleteDone />),
      s("report", <A.Report />),
      s("reportDetails", <A.ReportDetails />),
      s("reportDone", <A.ReportDone />),
    ],
  },
  {
    n: "08",
    title: "Yearly & Shortlet agents · listings",
    text: "Dashboards, the step-by-step listing wizard (yearly rent or shortlet) with account verification, editing, status changes, closing and deleting.",
    screens: [
      s("overview", <Overview />),
      s("agentOverview", <H.AgentOverview />),
      s("listings", <Listings />),
      s("listingType", <V.ListingType />),
      s("listingTypeShortlet", <V.ListingType shortlet />),
      s("shortletSetup", <V.ShortletSetup />),
      s("newBasics", <H.NewBasics />),
      s("pricing", <H.Pricing />),
      s("shortletPrice", <T.ShortletPrice />),
      s("houseRules", <V.HouseRules />),
      s("propFees", <H.PropFees />),
      s("addProperty", <AddProperty />),
      s("address", <H.Address />),
      s("pinDrop", <H.PinDrop />),
      s("ownership", <T.ListingVerify />),
      s("preview", <H.Preview />),
      s("published", <H.Published />),
      s("editListing", <H.EditListing />),
      s("performance", <H.Performance />),
      s("statusSheet", <H.StatusSheet />),
      s("markClosed", <H.MarkClosed />),
      s("deleteListing", <H.DeleteListing />),
      s("editPrice", <T.EditPrice />),
      s("cancelPolicy", <T.CancelPolicy />),
      s("priceCollapsed", <T.ShortletPrice open={false} />),
    ],
  },
  {
    n: "09",
    title: "Yearly leads & Shortlet bookings",
    text: "Yearly-agent leads and paywall; Shortlet-agent bookings without subscription, lead counters or upgrade actions.",
    screens: [
      s("leads", <H.Leads />),
      s("leadDetail", <H.LeadDetail />),
      s("paywall", <H.Paywall />),
      s("hostRequests", <H.HostRequests />),
      s("hostRequest", <H.HostRequest />),
      s("hostBookingStatus", <H.HostBookingStatus />),
      s("leadsLocked", <T.LeadsLocked />),
      s("leadLocked", <T.LeadLocked />),
    ],
  },
  {
    n: "10",
    title: "Shortlet payouts",
    text: "Shortlet bookings are paid in the app: bank account entry with name confirmation, payout history and details.",
    screens: [
      s("bankSetup", <H.BankSetup />),
      s("bankResolved", <H.BankResolved />),
      s("payouts", <H.Payouts />),
      s("payoutDetail", <H.PayoutDetail />),
    ],
  },
  {
    n: "11",
    title: "Service provider",
    text: "Dashboard, profile building, service area, portfolio, request inbox, quotes and reviews.",
    screens: [
      s("proDash", <R.ProDash />),
      s("proCategories", <R.ProCategories />),
      s("serviceArea", <R.ServiceArea />),
      s("proBio", <R.ProBio />),
      s("proPortfolio", <R.ProPortfolio />),
      s("proPreview", <R.ProPreview />),
      s("proInbox", <R.ProInbox />),
      s("proRequest", <R.ProRequest />),
      s("proRespond", <R.ProRespond />),
      s("proPaywall", <H.Paywall who="provider" />),
      s("proReviews", <R.ProReviews />),
      s("providerAccount", <T.ProAccount />),
    ],
  },
  {
    n: "12",
    title: "Subscriptions",
    text: "Only for yearly agents and service providers: Basic with 3 free leads a month, or Pro. Compare benefits, checkout, results, active plan, the Pro profile page and where the Pro badge shows.",
    screens: [
      s("plans", <M.Plans />),
      s("plansYearly", <M.PlansYearly />),
      s("plansAll", <M.PlansAll />),
      s("planDetail", <M.PlanDetail />),
      s("subCheckout", <M.SubCheckout />),
      s("subSuccess", <M.SubSuccess />),
      s("subFailed", <M.SubFailed />),
      s("subActive", <M.SubActive />),
      s("subHistory", <M.SubHistory />),
      s("subCredit", <M.SubCredit />),
      s("proProfile", <M.ProProfile />),
      s("proListing", <M.ProListing />),
      s("proChat", <Chat pro />),
      s("providerBadge", <T.ProviderBadge />),
      s(
        "providerPlans",
        <AccountRoleContext.Provider value="pro">
          <M.Plans />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerPlansYearly",
        <AccountRoleContext.Provider value="pro">
          <M.PlansYearly />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerPlansAll",
        <AccountRoleContext.Provider value="pro">
          <M.PlansAll />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerPlanDetail",
        <AccountRoleContext.Provider value="pro">
          <M.PlanDetail />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerSubCheckout",
        <AccountRoleContext.Provider value="pro">
          <M.SubCheckout />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerSubSuccess",
        <AccountRoleContext.Provider value="pro">
          <M.SubSuccess />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerSubFailed",
        <AccountRoleContext.Provider value="pro">
          <M.SubFailed />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerSubActive",
        <AccountRoleContext.Provider value="pro">
          <M.SubActive />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerSubHistory",
        <AccountRoleContext.Provider value="pro">
          <M.SubHistory />
        </AccountRoleContext.Provider>,
      ),
      s(
        "providerSubCredit",
        <AccountRoleContext.Provider value="pro">
          <M.SubCredit />
        </AccountRoleContext.Provider>,
      ),
    ],
  },
  {
    n: "13",
    title: "Referrals & earnings",
    text: "Share a link, track referrals, see pending and available balances, and withdraw to a verified bank account.",
    screens: [
      s("referrals", <M.Referrals />),
      s(
        "referralsShortlet",
        <AccountRoleContext.Provider value="shortlet">
          <M.Referrals />
        </AccountRoleContext.Provider>,
      ),
      s(
        "rewardShortletAccount",
        <AccountRoleContext.Provider value="shortlet">
          <M.RewardInfo open={3} />
        </AccountRoleContext.Provider>,
      ),
      s("referralsLow", <M.Referrals low />),
      s("referralHistory", <M.ReferralHistory />),
      s("rewardInfo", <M.RewardInfo />),
      s("rewardAgent", <M.RewardInfo open={1} />),
      s("rewardShortlet", <M.RewardInfo open={2} />),
      s("rewardHost", <M.RewardInfo open={3} />),
      s("rewardCap", <M.RewardCap />),
      s("bankAccounts", <M.BankAccounts />),
      s("withdraw", <M.Withdraw />),
      s("withdrawError", <M.Withdraw error />),
      s("withdrawDone", <M.WithdrawDone />),
      s("withdrawHistory", <M.WithdrawHistory />),
      s("refPaySub", <M.RefPayHistory kind="sub" />),
      s("refPayAgent", <M.RefPayHistory kind="agent" />),
      s("refPayShortlet", <M.RefPayHistory kind="shortlet" />),
      s("refPayHost", <M.RefPayHistory kind="host" />),
    ],
  },
  {
    n: "14",
    title: "Reviews & ratings",
    text: "Two-way reviews between tenants and agents, with moderation feedback.",
    screens: [
      s("writeReview", <M.WriteReview />),
      s("writeReviewAgent", <M.WriteReview agent />),
      s("reviewDone", <M.ReviewDone />),
      s("reviewsReceived", <M.ReviewsReceived />),
      s("reviewModeration", <M.ReviewModeration />),
    ],
  },
  {
    n: "15",
    title: "Sponsored listings & promotions",
    text: "Pick a listing or profile, choose 7, 14 or 30 days, pay and track views, clicks and enquiries.",
    screens: [
      s("promoteSelect", <M.PromoteSelect />),
      s("promoteDuration", <M.PromoteDuration />),
      s("promoteSummary", <M.PromoteSummary />),
      s("promoteResult", <M.PromoteResult />),
      s("promoteFailed", <M.PromoteResult failed />),
      s("campaign", <M.Campaign />),
    ],
  },
  {
    n: "16",
    title: "Legal & consent",
    text: "Legal documents, terms updates and cookie choices.",
    screens: [
      s("legal", <L.LegalHub />),
      s("legalMore", <L.LegalHub more />),
      ...legalDocs.map((doc) => s(doc.id, <L.LegalDocScreen doc={doc} />)),
      s("termsUpdated", <L.TermsUpdated />),
      s("cookieBanner", <L.CookieBanner />),
      s("cookiePrefs", <L.CookiePrefs />),
    ],
  },
  {
    n: "17",
    title: "Loading & connectivity",
    text: "Waiting for content, retry and offline states.",
    screens: [
      s("loadingHome", <L.LoadingHome />),
      s("loadingDetails", <L.LoadingDetails />),
      s("errorScreen", <L.ErrorScreen />),
      s("offline", <L.Offline />),
    ],
  },
];

export const allScreens = flows.flatMap((f) => f.screens);
export const screenById = Object.fromEntries(allScreens.map((x) => [x.id, x])) as Record<
  string,
  Screen
>;

/** Screens changed in the client's 19 Nov and 25 Nov corrections, shown on the Revisions page. */
export const revisions: {
  n: string;
  round?: string;
  title: string;
  note: string;
  ids: string[];
}[] = [
  {
    n: "28",
    round: "21 Dec",
    title: "Rentals, shortlets and home services",
    note: "Compare the two date states, owner views and provider chats.",
    ids: [
      "discover",
      "undated",
      "discoverShortlet",
      "ownerListing",
      "ownerYearly",
      "services",
      "providerEnquiry",
      "providerHistory",
    ],
  },
  {
    n: "27",
    round: "21 Dec",
    title: "Shortlet booking and arrival",
    note: "The deposit is paid directly to the host. Compare the standard flow with the ₦50,000 example.",
    ids: [
      "shortletPrice",
      "priceCollapsed",
      "listingDeposit",
      "summary",
      "summaryDeposit",
      "arrivalDeposit",
      "bookingDetail",
      "agreeShortlet",
    ],
  },
  {
    n: "26",
    round: "21 Dec",
    title: "Host and agent accounts",
    note: "Dashboard landing, settings, two-way reviews and conversation labels.",
    ids: ["overview", "agentOverview", "settings", "reviewsReceived", "inbox"],
  },
  {
    n: "25",
    round: "15 Dec",
    title: "Provider subscriptions",
    note: "Plans and billing in the provider account.",
    ids: [
      "providerAccount",
      "providerPlans",
      "providerSubCheckout",
      "providerSubSuccess",
      "providerSubFailed",
      "providerSubActive",
      "providerSubHistory",
      "providerSubCredit",
      "providerBadge",
    ],
  },
  {
    n: "24",
    round: "15 Dec",
    title: "Enquiries and lead limits",
    note: "Tenants always send enquiries. Limits apply in the agent inbox.",
    ids: ["enquiry", "sent", "leadsLocked", "leadLocked", "paywall"],
  },
  {
    n: "23",
    round: "15 Dec",
    title: "Shortlet prices and policies",
    note: "Nightly price, host commission and net payout.",
    ids: [
      "shortletPrice",
      "priceCollapsed",
      "editPrice",
      "cancelPolicy",
      "shortletDetails",
      "summary",
      "bookingPolicies",
      "hostRequest",
      "payoutDetail",
    ],
  },
  {
    n: "22",
    round: "15 Dec",
    title: "Browse and verify",
    note: "Verification requirements follow the account type.",
    ids: [
      "discover",
      "details",
      "settings",
      "nin",
      "agentType",
      "agentTypeBusiness",
      "hostAuth",
      "hostAuthBusiness",
      "providerVerify",
      "providerVerifyBusiness",
      "cac",
      "ownership",
      "shortletSetup",
    ],
  },
  {
    n: "21",
    round: "15 Dec",
    title: "NIN and CAC review",
    note: "Each document has its own status.",
    ids: [
      "verifySubmitted",
      "vPending",
      "ninDone",
      "ninFailed",
      "vRejected",
      "ninDup",
      "cacReceived",
      "cacReview",
      "cacApproved",
      "cacRejected",
      "cacUnclear",
      "cacDuplicate",
    ],
  },
  {
    n: "20",
    round: "15 Dec",
    title: "Terms and cookies",
    note: "Role agreements and preferences.",
    ids: [
      "agreeAgent",
      "agreeShortlet",
      "agreeProvider",
      "termsUpdated",
      "cookieBanner",
      "cookiePrefs",
      "legal",
      "legalMore",
    ],
  },
  {
    n: "19",
    round: "15 Dec",
    title: "Legal documents",
    note: "Drafts pending legal review.",
    ids: legalDocs.map((d) => d.id),
  },
  {
    n: "18",
    round: "15 Dec",
    title: "Loading and connectivity",
    note: "Skeletons, errors and offline recovery.",
    ids: ["loadingHome", "loadingDetails", "errorScreen", "offline"],
  },
  {
    n: "17",
    round: "8 Dec",
    title: "Three roles, permanent agent type & referral sign-up",
    note: "Tenant, Agent and Service provider. Agents choose Yearly or Shortlet permanently; property owners choose an agent type too. Every sign-up includes an optional referral code. Only Yearly agents and Service providers see subscriptions, Pro badges, upgrades or lead counters. Shortlet agents use booking screens without these paid-plan elements.",
    ids: [
      "role",
      "lettingChoice",
      "agentChoiceShortlet",
      "signup",
      "signupAgent",
      "signupShortlet",
      "signupProvider",
      "listingType",
      "listingTypeShortlet",
      "overview",
      "agentOverview",
      "hostRequests",
      "hostRequest",
      "hostBookingStatus",
      "leads",
      "paywall",
      "shortletProfile",
      "shortletRole",
      "settings",
      "filters",
      "details",
      "fees",
      "writeReview",
      "writeReviewAgent",
      "referralsShortlet",
      "rewardShortletAccount",
    ],
  },
  {
    n: "16",
    round: "4 Dec",
    title: "Payment history for each referral reward",
    note: "One payment history variant per reward type: an agent or service provider subscribes (\u20a6700), an agent refers another agent (1 free month of Pro), a tenant books a shortlet (\u20a61,000), and a host gets bookings (per booking, first 10). Each shows pending, available, withdrawn or used states.",
    ids: ["refPaySub", "refPayAgent", "refPayShortlet", "refPayHost"],
  },
  {
    n: "15",
    round: "4 Dec",
    title: "Referral code at sign-up and amounts on one line",
    note: "New users can enter a friend's referral code on the Create account page during registration. Payment and withdrawal history amounts (\u20a60 and \u20a63,700) now sit in a wider single-line text box, so they no longer break onto two lines in the browser or after importing into Figma.",
    ids: ["signup", "signupShortlet", "signupAgent", "subHistory", "withdrawHistory"],
  },
  {
    n: "1",
    title: "Provider setup · services dropdown",
    note: "Dropdown with 20 services, pick 1 or 2. A third choice greys out the rest with a short note.",
    ids: ["providerSetup", "providerPicker", "providerLimit"],
  },
  {
    n: "2",
    title: "Earnings removed",
    note: "Host and provider earnings screens are gone, and Earnings left the provider tab bar. Referral earnings are reached from Profile → Refer & earn.",
    ids: ["proDash", "me"],
  },
  {
    n: "3",
    title: "Naira spacing",
    note: "A proper space now sits before every ₦ amount inside sentences.",
    ids: ["withdrawError"],
  },
  {
    n: "4",
    title: "How rewards work",
    note: "Each reward opens to explain what the person must do and when it's credited. ₦ added in the info box.",
    ids: ["rewardInfo"],
  },
  {
    n: "5",
    title: "Account type · three options",
    note: "Tenant, Agent and Service provider. Agent asks Yearly or Shortlet, then opens the matching sign-up.",
    ids: ["role", "lettingChoice", "signupShortlet", "signupAgent"],
  },
  {
    n: "6",
    title: "Listing wizard & one account",
    note: "The listing type follows the permanent Yearly or Shortlet agent choice. Drafts save automatically; Shortlet payout setup is requested once.",
    ids: ["listingType", "shortletSetup", "newBasics", "shortletPrice", "houseRules", "switchRole"],
  },
  {
    n: "7",
    title: "Sign in",
    note: "Photo carousel, larger logo with the brand name, warm tagline, biometric shortcut and a clear Create account button.",
    ids: ["signin"],
  },
  {
    n: "8",
    round: "25 Nov",
    title: "Verified plan renamed to Pro",
    note: "The paid plan is Pro everywhere, with \u201cContinue with Pro\u201d. \u201cVerified\u201d now means identity only: a round blue ID verified mark for everyone, and a square ink Pro badge with a gem for paid users.",
    ids: ["plans", "planDetail", "subSuccess", "subActive", "paywall"],
  },
  {
    n: "9",
    round: "25 Nov",
    title: "Who the subscription is for",
    note: "Only yearly agents and service providers see plans. Tenants and Shortlet agents never reach them in the prototype, and leads mean enquiries from tenants and customers.",
    ids: ["paywall", "proPaywall", "agentOverview"],
  },
  {
    n: "10",
    round: "25 Nov",
    title: "New Basic vs Pro table",
    note: "The client's seven benefits. The first three show, the rest open under \u201cSee all Pro benefits\u201d. No listing or support rows.",
    ids: ["plans", "plansAll"],
  },
  {
    n: "11",
    round: "25 Nov",
    title: "Pro profile page and the Pro badge in use",
    note: "A shareable Pro profile page, plus the Pro badge on a listing card, the profile and the chat, next to the ID verified mark.",
    ids: ["proProfile", "proListing", "proChat"],
  },
  {
    n: "12",
    round: "25 Nov",
    title: "Pro price, yearly price and the plan wording",
    note: "Pro is ₦3,700 a month. The Yearly tab shows ₦44,400 less 20% (₦8,880) = ₦35,520. \u201cMost chosen\u201d is now \u201cRecommended\u201d, and the screen explains what a lead is and says you can cancel anytime.",
    ids: ["plans", "plansYearly", "planDetail"],
  },
  {
    n: "13",
    round: "25 Nov",
    title: "Reward items and the monthly cap",
    note: "\u201cRenter verifies\u201d and \u201cProperty owner lists a home\u201d are gone. The rewards are now: a subscription pays ₦700, an agent referring an agent earns 1 free month of Pro, a tenant's shortlet booking pays ₦1,000, and a host earns a reward on each of their first 10 completed bookings, with the exact amount shown per booking. The monthly cap is ₦35,000 and the minimum withdrawal is ₦5,000.",
    ids: ["rewardInfo", "rewardCap", "referralHistory", "referralsLow"],
  },
  {
    n: "14",
    round: "25 Nov",
    title: "Enquiry limits · superseded",
    note: "The December revision moves limits to the agent inbox.",
    ids: ["enquiry", "leadLocked"],
  },
];
