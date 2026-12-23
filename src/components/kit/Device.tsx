import type { ReactNode } from "react";
import { Signal, Wifi, BatteryFull } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatform } from "@/lib/platform";

export const DEVICE = { ios: { w: 393, h: 852, r: 10 }, android: { w: 412, h: 915, r: 8 } };

export function SystemTime() {
  const p = usePlatform();
  return (
    <span
      className={cn(
        "tnum",
        p === "ios" ? "w-14 text-center text-[16px] font-semibold" : "text-[14px] font-medium",
      )}
    >
      9:41
    </span>
  );
}

export function SystemIndicators() {
  const p = usePlatform();
  return (
    <div className={cn("flex items-center", p === "ios" ? "gap-1.5" : "gap-1")}>
      {p === "ios" ? (
        <>
          <Signal className="size-4" />
          <Wifi className="size-4" />
        </>
      ) : (
        <>
          <Wifi className="size-4" />
          <Signal className="size-4" />
        </>
      )}
      <BatteryFull className={p === "ios" ? "size-6" : "size-5"} />
    </div>
  );
}

export function StatusBar({ dark }: { dark?: boolean | undefined }) {
  const p = usePlatform();
  const tone = dark ? "text-primary-foreground" : "text-foreground";
  if (p === "ios") {
    return (
      <div
        className={cn(
          "relative z-30 flex h-[54px] shrink-0 items-center justify-between px-8 pt-1",
          tone,
        )}
      >
        <SystemTime />
        <div className="absolute left-1/2 top-[11px] h-[34px] w-[124px] -translate-x-1/2 rounded-full bg-bezel" />
        <SystemIndicators />
      </div>
    );
  }
  return (
    <div
      className={cn("relative z-30 flex h-[40px] shrink-0 items-center justify-between px-6", tone)}
    >
      <SystemTime />
      <div className="absolute left-1/2 top-[12px] size-[14px] -translate-x-1/2 rounded-full bg-bezel" />
      <SystemIndicators />
    </div>
  );
}

export function HomeIndicator({ dark }: { dark?: boolean | undefined }) {
  const p = usePlatform();
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex h-[22px] items-center justify-center">
      <div
        className={cn(
          "rounded-full",
          p === "ios" ? "h-[5px] w-[134px]" : "h-[4px] w-[108px]",
          dark ? "bg-primary-foreground" : "bg-foreground",
        )}
      />
    </div>
  );
}

export function Device({
  n,
  label,
  dark,
  surface = "bg-background",
  children,
}: {
  n: string;
  label: string;
  dark?: boolean;
  surface?: string;
  children: ReactNode;
}) {
  const p = usePlatform();
  const d = DEVICE[p];
  return (
    <figure className="flex shrink-0 flex-col gap-4">
      <figcaption className="flex items-baseline gap-3 px-1">
        <span className="tnum text-[12px] font-semibold text-subtle">{n}</span>
        <span className="text-[14px] font-semibold text-foreground">{label}</span>
      </figcaption>
      <div
        className={cn("relative flex flex-col overflow-hidden shadow-elevated", surface)}
        style={{ width: d.w, height: d.h, borderRadius: d.r }}
      >
        {dark && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[120px] bg-status-scrim" />
        )}
        <StatusBar dark={dark} />
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
        <HomeIndicator dark={dark} />
      </div>
    </figure>
  );
}
