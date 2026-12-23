import { canSubscribe, type Role } from "@/lib/account-role";
export { canSubscribe, type Role } from "@/lib/account-role";
import { allScreens } from "@/components/v2/screens";
import { listings } from "@/lib/listings";

/** "__back" returns to the previous screen. */
export const BACK = "__back";

/** Where the main action of each screen leads. Screens not listed go to the next screen in their flow. */
export const next: Record<string, string> = {
  role: "signup",
  lettingChoice: "signupAgent",
  agentChoiceShortlet: "signupShortlet",
  signupProvider: "agreeProvider",
  signupShortlet: "agreeShortlet",
  signupAgent: "agreeAgent",
  providerSetup: "providerVerify",
  providerPicker: "providerLimit",
  providerLimit: "providerSetup",
  listingType: "newBasics",
  listingTypeShortlet: "shortletSetup",
  shortletSetup: "newBasics",
  newBasics: "pricing",
  pricing: "propFees",
  propFees: "addProperty",
  shortletPrice: "houseRules",
  houseRules: "cancelPolicy",
  cancelPolicy: "addProperty",
  addProperty: "address",
  address: "pinDrop",
  pinDrop: "ownership",
  ownership: "preview",
  preview: "published",
  signup: "otp",
  otp: "discover",
  signin: "discover",
  resetDone: "signin",
  profileSetup: "discover",
  ninDone: "discover",
  ninFailed: "nin",
  ninDup: "signin",
  lockedPost: "nin",
  agentType: "nin",
  hostAuth: "nin",
  providerVerify: "nin",
  agentTypeBusiness: "nin",
  hostAuthBusiness: "nin",
  providerVerifyBusiness: "nin",
  nin: "verifySubmitted",
  cac: "cacReceived",
  cacReceived: "cacReview",
  cacReview: "discover",
  cacApproved: "discover",
  cacRejected: "cac",
  cacUnclear: "cac",
  cacDuplicate: "signin",
  agreeAgent: "otp",
  agreeShortlet: "otp",
  agreeProvider: "otp",
  bookingPolicies: BACK,
  editPrice: BACK,
  priceCollapsed: "houseRules",
  leadsLocked: "leadLocked",
  leadLocked: "plans",
  providerAccount: "providerPlans",
  providerBadge: "providerAccount",
  legal: "legalMore",
  legalMore: BACK,
  termsUpdated: "discover",
  cookieBanner: "discover",
  cookiePrefs: BACK,
  offline: "discover",
  errorScreen: "discover",
  loadingHome: "discover",
  loadingDetails: "details",
  providerPlans: "providerSubCheckout",
  providerPlansYearly: "providerSubCheckout",
  providerPlansAll: "providerSubCheckout",
  providerPlanDetail: "providerSubCheckout",
  providerSubCheckout: "providerSubSuccess",
  providerSubSuccess: "providerSubActive",
  providerSubFailed: "providerSubCheckout",
  providerSubActive: "providerSubHistory",
  providerSubHistory: BACK,
  providerSubCredit: BACK,
  verifySubmitted: "vPending",
  vPending: "discover",
  vRejected: "nin",
  discover: "results",
  discoverShortlet: "shortletDetails",
  search: "results",
  results: "details",
  sponsored: "details",
  emptyResults: "filters",
  filters: "results",
  map: "pinPreview",
  pinPreview: "details",
  details: "enquiry",
  shortletDetails: "dates",
  fees: BACK,
  gallery: BACK,
  savedToast: "saved",
  saved: "details",
  savedEmpty: "discover",
  enquiry: "sent",
  sent: "inbox",
  paySuccess: "awaitingHost",
  payFailed: "checkout",
  awaitingHost: "confirmed",
  confirmed: "bookingDetail",
  rejected: "refund",
  refund: "bookings",
  checkIn: "bookings",
  services: "provider",
  categories: "providerResults",
  providerResults: "provider",
  providerFilters: "providerResults",
  provider: "providerEnquiry",
  portfolio: "serviceRequest",
  providerEnquiry: BACK,
  providerHistory: BACK,
  undated: "discoverShortlet",
  ownerListing: "editPrice",
  ownerYearly: "editListing",
  listingDeposit: "summaryDeposit",
  summaryDeposit: "checkout",
  arrivalDeposit: "bookings",
  serviceRequest: "requestSent",
  requestSent: "myRequests",
  requestDetail: "chat",
  inbox: "chat",
  chat: BACK,
  notifications: "details",
  notifPrefs: BACK,
  me: "settings",
  settings: "notifPrefs",
  switchRole: BACK,
  shortletRole: BACK,
  shortletProfile: BACK,
  deleteDone: "welcome",
  reportDone: "discover",
  overview: "listings",
  agentOverview: "leads",
  listings: "performance",
  published: "performance",
  editListing: "performance",
  performance: "statusSheet",
  statusSheet: "markClosed",
  markClosed: "listings",
  deleteListing: "listings",
  leads: "leadDetail",
  leadDetail: "chat",
  paywall: "plans",
  hostBookingStatus: "hostRequests",
  payoutDetail: "payouts",
  proDash: "proInbox",
  proPreview: "proDash",
  proRespond: "proInbox",
  proPaywall: "plans",
  proReviews: BACK,
  proCategories: "serviceArea",
  plans: "subCheckout",
  plansYearly: "subCheckout",
  plansAll: "subCheckout",
  planDetail: "subCheckout",
  subCheckout: "subSuccess",
  subSuccess: "subActive",
  subFailed: "subCheckout",
  subActive: "subHistory",
  subHistory: BACK,
  subCredit: BACK,
  proChat: BACK,
  referralsLow: BACK,
  refPaySub: BACK,
  refPayAgent: BACK,
  refPayShortlet: BACK,
  refPayHost: BACK,
  rewardInfo: BACK,
  rewardAgent: BACK,
  rewardShortlet: BACK,
  rewardHost: BACK,
  rewardCap: BACK,
  withdrawError: "withdraw",
  withdraw: "withdrawDone",
  withdrawHistory: "referrals",
  writeReview: "reviewDone",
  writeReviewAgent: "reviewDone",
  reviewDone: "bookings",
  reviewsReceived: "reviewModeration",
  reviewModeration: BACK,
  promoteResult: "campaign",
  promoteFailed: "promoteSummary",
  campaign: "overview",
};

/** Bottom tab bar destinations, per account type (detected by the tabs on screen). */
export const tabs = {
  renter: { Home: "discover", Search: "search", Messages: "inbox", Saved: "saved", Profile: "me" },
  host: {
    Overview: "overview",
    Listings: "listings",
    Bookings: "hostRequests",
    Leads: "leads",
    Messages: "inbox",
    Profile: "me",
  },
  pro: { Overview: "proDash", Requests: "proInbox", Messages: "inbox", Profile: "providerAccount" },
} satisfies Record<string, Record<string, string>> as {
  renter: Record<string, string>;
  host: Record<string, string>;
  pro: Record<string, string>;
};

/** Words that lead to the same place on any screen (matched against the tapped label, case-insensitive). */
export const anywhere: Record<string, string> = {
  terms: "legalTerms",
  "terms of service": "legalTerms",
  "privacy policy": "legalPrivacy",
  "cookie policy": "legalCookies",
  "payment history": "subHistory",
  "subscription credit": "subCredit",
  "sign in": "signin",
  "log in": "signin",
  "i already have an account": "signin",
  "sign out": "welcome",
  "create account": "role",
  "sign up": "role",
  "get started": "role",
  "create an account": "role",
  "forgot password?": "forgot",
  "forgot password": "forgot",
  skip: "discover",
  "skip for now": "discover",
  "maybe later": "discover",
  "resend code": "otp",
  "back to sign in": "signin",
  filters: "filters",
  filter: "filters",
  map: "map",
  "show map": "map",
  list: "results",
  "show list": "results",
  "where do you want to live?": "search",
  "city, area or estate": "search",
  "see all": "categories",
  "search a service": "categories",
  "search homes": "search",
  rent: "discover",
  shortlet: "discoverShortlet",
  homes: "discover",
  services: "services",
  "home services": "services",
  message: "chat",
  "send message": "chat",
  chat: "chat",
  "open chat": "chat",
  "message host": "chat",
  "message agent": "chat",
  "contact agent": "enquiry",
  "send enquiry": "sent",
  enquire: "enquiry",
  "check dates": "dates",
  "book now": "dates",
  reserve: "dates",
  "fee breakdown": "fees",
  "see fees": "fees",
  "view fees": "fees",
  "all fees": "fees",
  "see all photos": "gallery",
  photos: "gallery",
  "show all photos": "gallery",
  upgrade: "plans",
  "see plans": "plans",
  "view plans": "plans",
  "choose a plan": "plans",
  "upgrade to pro": "planDetail",
  subscription: "subActive",
  "my plan": "subActive",
  "verify your identity": "nin",
  "verify identity": "nin",
  "verify now": "nin",
  verify: "nin",
  "personal details": "profileSetup",
  notifications: "notifications",
  "notification preferences": "notifPrefs",
  settings: "settings",
  "account settings": "settings",
  "switch account type": "switchRole",
  "delete account": "deleteInfo",
  "delete my account": "deleteConfirm",
  report: "report",
  "report listing": "report",
  "report this listing": "report",
  "my bookings": "bookings",
  "booking history": "bookings",
  "view booking": "bookingDetail",
  "check-in instructions": "checkIn",
  "check-in": "checkIn",
  "request refund": "refund",
  "my requests": "myRequests",
  "service requests": "myRequests",
  "view portfolio": "portfolio",
  portfolio: "portfolio",
  "request service": "serviceRequest",
  "request a quote": "serviceRequest",
  "send request": "requestSent",
  referrals: "referrals",
  "refer and earn": "referrals",
  "invite friends": "referrals",
  withdraw: "withdraw",
  "bank accounts": "bankAccounts",
  "add bank account": "bankSetup",
  "refer & earn": "referrals",
  "how rewards work": "rewardInfo",
  "referral history": "referralHistory",
  payouts: "payouts",
  "payout history": "payouts",
  "payout now": "payouts",
  history: "payouts",
  "write a review": "writeReview",
  "leave a review": "writeReview",
  reviews: "reviewsReceived",
  "my reviews": "reviewsReceived",
  "see all reviews": "proReviews",
  promote: "promoteSelect",
  "promote listing": "promoteSelect",
  "boost listing": "promoteSelect",
  "view campaign": "campaign",
  "add property": "listingType",
  "new listing": "listingType",
  "add listing": "listingType",
  "list a property": "listingType",
  "list a new property": "listingType",
  "account role": "switchRole",
  "edit listing": "editListing",
  edit: "editListing",
  "change status": "statusSheet",
  "mark as closed": "markClosed",
  "delete listing": "deleteListing",
  leads: "leads",
  "view leads": "leads",
  "try again": BACK,
  cancel: BACK,
  "not now": BACK,
  close: BACK,
  "go back": BACK,
  "back to home": "discover",
  "go to home": "discover",
  "explore homes": "discover",
  "browse homes": "discover",
  "back to homes": "discover",
  ...Object.fromEntries(listings.map((l) => [l.title.toLowerCase(), "details"])),
  "chinedu okafor": "provider",
  "sparkle home co.": "provider",
  "bright volt ltd": "provider",
  "ifeoma nwosu": "provider",
  "olumide bakare": "chat",
  "adaeze kalu · agent": "chat",
  plumbing: "providerResults",
  cleaning: "providerResults",
  electrical: "providerResults",
  painting: "providerResults",
};

/** Next screen in the same flow (or the explicit override above). */
export function nextOf(id: string) {
  if (id.startsWith("legal") && id !== "legal" && id !== "legalMore") return BACK;
  if (next[id]) return next[id];
  const i = allScreens.findIndex((x) => x.id === id);
  return allScreens[i + 1]?.id ?? "discover";
}

/** Labels that lead somewhere specific only on one screen (checked before the shared words). */
export const local: Record<string, Record<string, string>> = {
  provider: { message: "providerEnquiry", request: "serviceRequest" },
  bookingDetail: { "check-in": "checkIn" },
  proDash: { "see all": "proInbox", "2 free leads left on basic": "providerPlans" },
  providerVerifyBusiness: { continue: "nin" },
  hostAuthBusiness: { continue: "nin" },
  agentTypeBusiness: { continue: "nin" },
  settings: {
    legal: "legal",
    "cookie preferences": "cookiePrefs",
    "identity verification": "nin",
    notifications: "notifPrefs",
  },
  providerSubFailed: {
    "try again": "providerSubCheckout",
    "use another card": "providerSubCheckout",
  },
  vRejected: { "upload again": "nin" },
  ninFailed: { "try again": "nin" },
  cacUnclear: { "upload again": "cac" },
  cacRejected: { "submit again": "cac" },
  nin: { verify: "verifySubmitted", "do this later": "discover" },
  verifySubmitted: { "view status": "vPending" },
  cacReceived: { "view status": "cacReview" },
  lockedPost: { "verify my identity": "nin", "not now": BACK },
  cancelPolicy: { back: BACK },
  cac: { back: BACK },
  agreeAgent: { "read the full terms": "legalAgentHost" },
  agreeShortlet: { "read the full terms": "legalAgentHost" },
  agreeProvider: { "read the full terms": "legalProvider" },
  termsUpdated: { "sign out": "welcome" },
  cookieBanner: { "cookie preferences": "cookiePrefs" },
  providerPlans: {
    "see all pro benefits": "providerPlansAll",
    "yearly · save 20%": "providerPlansYearly",
  },
  providerPlansYearly: { monthly: "providerPlans" },
  providerPlansAll: { "show fewer": "providerPlans" },
  providerSubSuccess: { "see my requests": "proInbox", "view receipt": "providerSubHistory" },
  providerSubActive: { "pro profile page": "providerBadge" },
  providerAccount: {
    verification: "providerVerify",
    "choose a plan": "providerPlans",
    subscription: "providerSubActive",
    "payment history": "providerSubHistory",
    "subscription credit": "providerSubCredit",
  },
  paywall: { "wait until next month": "leadsLocked" },
  leadLocked: { "wait until next month": "leadsLocked" },
  role: { tenant: "signup", agent: "lettingChoice", "service provider": "signupProvider" },
  lettingChoice: { "yearly agent": "signupAgent", "shortlet agent": "signupShortlet" },
  agentChoiceShortlet: { "yearly agent": "signupAgent", "shortlet agent": "signupShortlet" },
  providerSetup: { "services you offer": "providerPicker" },
  providerPicker: { electrical: "providerLimit" },
  listingType: { next: "newBasics" },
  listingTypeShortlet: { next: "shortletSetup" },
  newBasics: { back: BACK },
  pricing: { back: BACK },
  propFees: { back: BACK },
  shortletPrice: { back: BACK },
  houseRules: { back: BACK },
  addProperty: { back: BACK },
  address: { back: BACK },
  ownership: { back: BACK },
  preview: { edit: "newBasics", publish: "published", "check availability": "preview" },
  published: { "view listing": "performance", "share link": "published" },
  editListing: {
    "title and type": "newBasics",
    "rent and fees": "pricing",
    "address and pin": "address",
    verification: "ownership",
    save: "performance",
  },
  signin: { "create account": "role" },
  plans: { "see all pro benefits": "plansAll", "yearly · save 20%": "plansYearly" },
  plansYearly: { monthly: "plans" },
  plansAll: { "show fewer": "plans" },
  subSuccess: { "see my leads": "leads", "view receipt": "subHistory" },
  subFailed: { "try again": "subCheckout", "use another card": "subCheckout" },
  shortletSetup: { "2. verification": "hostAuth", "individual host · nin only": "hostAuth" },
  subActive: { "pro profile page": "proProfile" },
  proProfile: { "see all 9": "proListing" },
  switchRole: { done: BACK },
  shortletRole: { done: BACK },
  rewardInfo: {
    "agent or service provider subscribes": "rewardInfo",
    "agent refers another agent": "rewardAgent",
    "tenant books a shortlet": "rewardShortlet",
    "host gets bookings": "rewardHost",
  },
  rewardAgent: {
    "agent or service provider subscribes": "rewardInfo",
    "agent refers another agent": "rewardAgent",
    "tenant books a shortlet": "rewardShortlet",
    "host gets bookings": "rewardHost",
  },
  rewardShortlet: {
    "agent or service provider subscribes": "rewardInfo",
    "agent refers another agent": "rewardAgent",
    "tenant books a shortlet": "rewardShortlet",
    "host gets bookings": "rewardHost",
  },
  rewardHost: {
    "agent or service provider subscribes": "rewardInfo",
    "agent refers another agent": "rewardAgent",
    "tenant books a shortlet": "rewardShortlet",
    "host gets bookings": "rewardHost",
  },
};

export type ListingKind = "yearly" | "shortlet";

/** Shared step 2 branches only after the property basics have been completed. */
export function listingRoute(cur: string, to: string, kind: ListingKind): string {
  if (cur === "newBasics" && to === "pricing" && kind === "shortlet") return "shortletPrice";
  return to;
}

/** Each account type's home dashboard. */
export const home: Record<Role, string> = {
  renter: "discover",
  shortlet: "overview",
  agent: "agentOverview",
  pro: "proDash",
};

/** Screens where "home" means the signed-in user's own dashboard. */
const homeish = new Set([
  "otp",
  "signin",
  "profileSetup",
  "ninDone",
  "verifySubmitted",
  "vPending",
  "deleteDone",
  "reportDone",
  "lockedPost",
  "resetDone",
]);
const homeIds = new Set(Object.values(home));

/** Paid plans belong only to yearly agents and service providers. Public Pro profiles and badges stay visible to everyone. */
const subscriptionScreens = new Set([
  "paywall",
  "proPaywall",
  "plans",
  "plansYearly",
  "plansAll",
  "planDetail",
  "subCheckout",
  "subSuccess",
  "subFailed",
  "subActive",
  "subHistory",
  "subCredit",
  "proProfile",
  "proListing",
  "proChat",
  "refPayAgent",
]);

/** Resolve a tap using the account type picked at sign-up, so each role follows its own flow. */
export function routeFor(cur: string, to: string, role: Role): { to: string; role?: Role } {
  if (
    ["providerVerify", "providerVerifyBusiness", "agreeProvider"].includes(to) &&
    role !== "pro" &&
    cur !== "role"
  )
    return { to: home[role] };
  if (["leadsLocked", "leadLocked"].includes(to) && role !== "agent") return { to: home[role] };
  if (/^provider(Plans|PlanDetail|Sub|Account|Badge)/.test(to) && role !== "pro")
    return { to: home[role] };
  if (cur === "listings" && to === "details")
    return { to: role === "shortlet" ? "ownerListing" : "ownerYearly" };
  if (role === "pro" && to === "me") return { to: "providerAccount" };
  if (to === "nin" && ["settings", "me", "lockedPost", "shortletProfile"].includes(cur))
    return {
      to: { renter: "nin", agent: "agentType", shortlet: "hostAuth", pro: "providerVerify" }[role],
    };
  if (role === "shortlet" && to === "editListing") return { to: "editPrice" };
  if (["nin", "cacReview", "cacApproved", "termsUpdated"].includes(cur) && to === "discover")
    return { to: home[role] };
  if (cur === "role" && to === "signup") return { to, role: "renter" };
  if (cur === "role" && to === "signupProvider") return { to, role: "pro" };
  if ((cur === "lettingChoice" || cur === "agentChoiceShortlet") && to === "signupAgent")
    return { to, role: "agent" };
  if ((cur === "lettingChoice" || cur === "agentChoiceShortlet") && to === "signupShortlet")
    return { to, role: "shortlet" };
  if (!canSubscribe(role) && subscriptionScreens.has(to)) return { to: home[role] };
  if (to === "overview") return { to: home[role] };
  if (
    !canSubscribe(role) &&
    ["agentOverview", "leads", "proDash", "proInbox", "proPaywall"].includes(to)
  ) {
    return { to: role === "shortlet" && to === "leads" ? "hostRequests" : home[role] };
  }
  if (to === "listingType" || to === "listingTypeShortlet") {
    if (role === "renter" || role === "pro") return { to: home[role] };
    return { to: role === "shortlet" ? "listingTypeShortlet" : "listingType" };
  }
  if (role === "shortlet" && to === "pricing") return { to: "shortletPrice" };
  if (role === "agent" && to === "shortletPrice") return { to: "pricing" };
  if (to === "switchRole" && role === "shortlet") return { to: "shortletRole" };
  if (to === "me" && role === "shortlet") return { to: "shortletProfile" };
  if (cur === "otp" && !to.startsWith("__") && to !== "otp" && to !== "signin") {
    if (role === "agent") return { to: "agentType" };
    if (role === "shortlet") return { to: "hostAuth" };
    if (role === "pro") return { to: "providerSetup" };
    return { to: home[role] };
  }
  if (homeish.has(cur) && homeIds.has(to)) return { to: home[role] };
  return { to };
}
