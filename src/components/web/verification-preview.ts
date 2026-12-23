import { createContext } from "react";
import type { WebRole } from "./kit";

export const verificationPage: Record<WebRole, string> = {
  tenant: "#nin",
  yearly: "#agentType",
  shortlet: "#hostAuth",
  provider: "#providerVerify",
};

export const VerificationPreview = createContext<{
  business: boolean;
  setBusiness: (selected: boolean) => void;
}>({ business: false, setBusiness: () => {} });
