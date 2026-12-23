import type { Role } from "@/lib/account-role";

export type AccountKind = "individual" | "business";
export type DocKind = "nin" | "cac";
export type VerifyRole = Exclude<Role, "renter">;

/** The account type question each role answers before verification. Tenants are never asked. */
export const accountTypes: Record<
  VerifyRole,
  { question: string; individual: [string, string]; business: [string, string] }
> = {
  agent: {
    question: "How do you work?",
    individual: ["Private Individual", "You list homes in your own name"],
    business: ["Registered Company or Agency", "You list under a CAC-registered company"],
  },
  shortlet: {
    question: "How do you host?",
    individual: ["Individual Host", "You host in your own name"],
    business: ["Registered Business", "You host under a CAC-registered business"],
  },
  pro: {
    question: "How do you work?",
    individual: ["Private Individual", "You offer services in your own name"],
    business: ["Business Owner", "You run a CAC-registered business"],
  },
};

/** Documents each role must submit. No role is asked for property ownership documents. */
export function requiredDocs(role: Role, kind: AccountKind = "individual"): DocKind[] {
  if (role === "renter") return ["nin"];
  return kind === "business" ? ["cac", "nin"] : ["nin"];
}

export const docInfo: Record<DocKind, { t: string; s: string; business: string }> = {
  nin: {
    t: "NIN",
    s: "Your 11-digit National Identification Number",
    business: "NIN of the owner or representative",
  },
  cac: {
    t: "CAC registration",
    s: "Certificate upload and RC number",
    business: "Certificate upload and RC number",
  },
};

export const verifyStates = [
  "received",
  "review",
  "approved",
  "rejected",
  "unclear",
  "duplicate",
] as const;
export type VerifyState = (typeof verifyStates)[number];
export const stateLabel: Record<VerifyState, string> = {
  received: "Received",
  review: "In review",
  approved: "Approved",
  rejected: "Rejected",
  unclear: "Unclear document",
  duplicate: "Already in use",
};
export const stateTone: Record<VerifyState, "info" | "wait" | "success" | "error"> = {
  received: "info",
  review: "wait",
  approved: "success",
  rejected: "error",
  unclear: "wait",
  duplicate: "error",
};

type Copy = { title: string; text: string; primary: string; secondary?: string };
export const verifyCopy: Record<DocKind, Record<VerifyState, Copy>> = {
  nin: {
    received: {
      title: "NIN received",
      text: "We're checking your number with the national register. This usually takes about a minute.",
      primary: "Continue",
      secondary: "View status",
    },
    review: {
      title: "NIN in review",
      text: "Our team is taking a closer look. Most reviews finish within one working day, and you can keep using the app meanwhile.",
      primary: "Got it",
      secondary: "Contact support",
    },
    approved: {
      title: "You're verified, Tunde",
      text: "People now see an ID verified mark on your profile and messages.",
      primary: "Continue",
    },
    rejected: {
      title: "We couldn't verify your NIN",
      text: "The name or date of birth on your account doesn't match the NIN record. Check your details and try again.",
      primary: "Try again",
      secondary: "Contact support",
    },
    unclear: {
      title: "We need a clearer photo",
      text: "Your NIN slip photo is blurry or cut off. Retake it in good light with all four corners showing.",
      primary: "Upload again",
      secondary: "Contact support",
    },
    duplicate: {
      title: "This NIN is already in use",
      text: "That NIN is linked to another account. One person can hold one verified account.",
      primary: "Sign in to that account",
      secondary: "Contact support",
    },
  },
  cac: {
    received: {
      title: "CAC documents received",
      text: "We check every certificate and RC number by hand. Most reviews finish within one working day.",
      primary: "Continue",
      secondary: "View status",
    },
    review: {
      title: "CAC in review",
      text: "We're matching your RC number with the Corporate Affairs Commission register. We'll notify you as soon as it's done.",
      primary: "Got it",
      secondary: "Contact support",
    },
    approved: {
      title: "Your business is verified",
      text: "Your CAC registration and NIN are both approved. Your ID verified mark is live.",
      primary: "Continue",
    },
    rejected: {
      title: "We couldn't verify your CAC registration",
      text: "The RC number doesn't match the business name on the certificate. Check both and submit again.",
      primary: "Submit again",
      secondary: "Contact support",
    },
    unclear: {
      title: "We need a clearer certificate",
      text: "The CAC certificate was cut off at the edges, so the RC number wasn't readable. Upload the full page.",
      primary: "Upload again",
      secondary: "Contact support",
    },
    duplicate: {
      title: "This RC number is already in use",
      text: "That RC number is linked to another account. One business can hold one verified account.",
      primary: "Sign in to that account",
      secondary: "Contact support",
    },
  },
};
