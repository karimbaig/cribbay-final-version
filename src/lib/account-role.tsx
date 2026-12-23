import { createContext, useContext } from "react";

/** Internal agent means Yearly agent; shortlet is the permanent Shortlet agent type. */
export type Role = "renter" | "agent" | "shortlet" | "pro";
export const roleLabels: Record<Role, string> = {
  renter: "Tenant",
  agent: "Yearly agent",
  shortlet: "Shortlet agent",
  pro: "Service provider",
};
export const canSubscribe = (role: Role) => role === "agent" || role === "pro";
/** Galleries default to Yearly so paid specimens remain visible; prototype supplies the actual account. */
export const AccountRoleContext = createContext<Role>("agent");
export const useAccountRole = () => useContext(AccountRoleContext);
