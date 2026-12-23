/**
 * Values an admin sets under Platform Settings in the admin panel.
 * Screens read rates from here; no screen types a percentage of its own.
 */
export const platformSettings = {
  shortletServiceFeePercent: 10,
  shortletServiceFeeConfirmed: true,
};

export type HostEarnings = { guestPrice: number; percent: number; fee: number; earn: number };

/** What a host keeps from a guest price after the platform's service fee. */
export function hostEarnings(
  guestPrice: number,
  percent: number = platformSettings.shortletServiceFeePercent,
): HostEarnings {
  const fee = Math.round((guestPrice * percent) / 100);
  return { guestPrice, percent, fee, earn: guestPrice - fee };
}

/** 85000 -> "85,000" */
export const money = (n: number) => n.toLocaleString("en-US");

// A session-only control for the design boards. No production rate is set here.
import { useSyncExternalStore } from "react";
const listeners = new Set<() => void>();
let previewRate = platformSettings.shortletServiceFeePercent;
export function setPreviewFee(rate: number) {
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) return;
  previewRate = rate;
  listeners.forEach((fn) => fn());
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export const useFee = () =>
  useSyncExternalStore(
    subscribe,
    () => previewRate,
    () => platformSettings.shortletServiceFeePercent,
  );
