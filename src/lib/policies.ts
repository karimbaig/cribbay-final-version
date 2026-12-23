import { brand } from "@/lib/brand";

/** Exact client wording. Shown on listing and booking pages. */
export const marketplaceNotice = `${brand.name} connects people and is not a party to tenancy agreements.`;

/** The three cancellation policies a shortlet host chooses from. */
export const cancellationPolicies = [
  { id: "flexible", t: "Flexible", s: "Refund terms pending confirmation." },
  { id: "moderate", t: "Moderate", s: "Refund terms pending confirmation." },
  { id: "strict", t: "Strict", s: "Refund terms pending confirmation." },
] as const;
export type CancellationPolicy = (typeof cancellationPolicies)[number];
export const policyById = (id: CancellationPolicy["id"]) =>
  cancellationPolicies.find((p) => p.id === id) ?? cancellationPolicies[1];

/** Damage and deposit rules shown before a guest pays. */
export const damageRules: [string, string][] = [
  [
    "Caution deposit",
    "If listed, pay the host directly on arrival. Refundable after checkout unless there is damage.",
  ],
  [
    "Damage claims",
    "Report an unlisted or excessive charge or a missing refund from your booking.",
  ],
];
