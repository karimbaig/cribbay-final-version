/** The 15 legal documents. Every page uses the same layout; wording is a placeholder until the client's lawyer supplies it. */
export type LegalDoc = { id: string; title: string; sections: string[] };
export const legalUpdated = "Last updated · Pending legal review";
export const legalPlaceholder = "Draft · Final wording pending legal review.";

export const legalDocs: LegalDoc[] = [
  {
    id: "legalTerms",
    title: "Terms of Service",
    sections: [
      "Introduction",
      "Accounts and roles",
      "Using the platform",
      "Listings and bookings",
      "Fees and payments",
      "Prohibited conduct",
      "Liability",
      "Changes to these terms",
    ],
  },
  {
    id: "legalPrivacy",
    title: "Privacy Policy",
    sections: [
      "Information we collect",
      "How we use it",
      "Identity verification data",
      "Sharing",
      "Retention",
      "Your rights",
      "Contact",
    ],
  },
  {
    id: "legalCookies",
    title: "Cookie Policy",
    sections: [
      "What cookies are",
      "Cookies we use",
      "Managing your preferences",
      "Third-party cookies",
      "Changes to this policy",
    ],
  },
  {
    id: "legalRefunds",
    title: "Cancellation & Refund Policy",
    sections: [
      "Shortlet cancellation policies",
      "Cancellations by hosts",
      "Refund timing",
      "Subscriptions",
      "Disputes",
    ],
  },
  {
    id: "legalAgentHost",
    title: "Agent & Host Terms",
    sections: [
      "Who these terms apply to",
      "Verification",
      "Listing standards",
      "Leads and enquiries",
      "Shortlet bookings and payouts",
      "Cancellation policies",
      "Suspension",
    ],
  },
  {
    id: "legalProvider",
    title: "Service Provider Terms",
    sections: [
      "Who these terms apply to",
      "Verification",
      "Services and quotes",
      "Leads and requests",
      "Reviews",
      "Suspension",
    ],
  },
  {
    id: "legalPayments",
    title: "Payments, Fees & Payouts Policy",
    sections: [
      "Payment methods",
      "Shortlet payments",
      "Host payouts",
      "Refunds and chargebacks",
      "Taxes",
    ],
  },
  {
    id: "legalPro",
    title: "Pro Subscription Terms",
    sections: [
      "Who can subscribe",
      "Plans and pricing",
      "Billing and renewal",
      "Cancelling",
      "Subscription credit",
    ],
  },
  {
    id: "legalReferral",
    title: "Referral Program Terms",
    sections: ["Eligibility", "Rewards", "Hold period and caps", "Withdrawals", "Abuse"],
  },
  {
    id: "legalAds",
    title: "Advertising Terms",
    sections: [
      "Sponsored listings",
      "Banner advertising",
      "Payment",
      "Content standards",
      "Performance",
    ],
  },
  {
    id: "legalVerification",
    title: "Verification & ID Policy",
    sections: [
      "Who must verify",
      "Documents we accept",
      "How we check",
      "Review outcomes",
      "Blacklisting",
      "Data handling",
    ],
  },
  {
    id: "legalCommunity",
    title: "Community Guidelines",
    sections: ["Be honest", "Be respectful", "Keep it safe", "Prohibited content", "Enforcement"],
  },
  {
    id: "legalReviews",
    title: "Reviews & Ratings Policy",
    sections: ["Who can review", "What a review can include", "Moderation", "Responses", "Removal"],
  },
  {
    id: "legalSafety",
    title: "Safety & Dispute Resolution",
    sections: [
      "Staying safe",
      "Reporting",
      "Booking disputes",
      "Damage claims",
      "Decisions and appeals",
    ],
  },
  {
    id: "legalData",
    title: "Data Deletion & Retention",
    sections: [
      "Deleting your account",
      "What is removed",
      "What we keep",
      "Retention periods",
      "Requests",
    ],
  },
];
export const legalByTitle = (title: string) =>
  legalDocs.find((d) => d.title === title) ?? legalDocs[0]!;

/** The extra agreement each listing or service role accepts at sign-up, on top of the general Terms. */
export const roleAgreement = {
  agent: "Agent & Host Terms",
  shortlet: "Agent & Host Terms",
  pro: "Service Provider Terms",
} as const;

export const cookieGroups: { t: string; s: string; on: boolean; locked?: boolean }[] = [
  {
    t: "Strictly necessary",
    s: "Sign-in, security and saved choices. Always on.",
    on: true,
    locked: true,
  },
  { t: "Preferences", s: "Remembers your language, region and recent searches.", on: true },
  { t: "Analytics", s: "Helps us see which pages work and which don't.", on: false },
  { t: "Marketing", s: "Shows you relevant offers on other sites.", on: false },
];

export const agreement =
  "Hosts must refund the deposit after check-out unless there is damage. They must never charge more than the listed amount. Cribbay is not responsible for deposits paid offline.";
export function sectionCopy(title: string) {
  if (title === "Shortlet bookings and payouts") return agreement;
  if (title === "Shortlet payments")
    return "Guests pay the nightly rate multiplied by the number of nights. Any listed refundable deposit is paid directly to the host on arrival.";
  return legalPlaceholder;
}
