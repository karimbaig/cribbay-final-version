import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Check,
  ChevronRight,
  CircleAlert,
  Hourglass,
  Info,
  Star,
  LayoutGrid,
  Building2,
  MessagesSquare,
  CircleUser,
  Inbox,
  Wallet,
  CalendarDays,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Btn, Display, Eyebrow, Nav, Phone as P, Steps, Dock } from "./kit";

/** Shared Version 2 screen templates so every flow keeps the same rhythm, spacing and safe areas. */
export const hostTabs = [
  { icon: LayoutGrid, label: "Overview" },
  { icon: Building2, label: "Listings" },
  { icon: CalendarDays, label: "Bookings" },
  { icon: MessagesSquare, label: "Messages" },
  { icon: CircleUser, label: "Profile" },
];
export const yearlyTabs = [
  { icon: LayoutGrid, label: "Overview" },
  { icon: Building2, label: "Listings" },
  { icon: Inbox, label: "Leads" },
  { icon: MessagesSquare, label: "Messages" },
  { icon: CircleUser, label: "Profile" },
];
export const proTabs = [
  { icon: LayoutGrid, label: "Overview" },
  { icon: Inbox, label: "Requests" },
  { icon: MessagesSquare, label: "Messages" },
  { icon: CircleUser, label: "Profile" },
];

type Tone = "success" | "error" | "wait" | "info";
const toneCls: Record<Tone, string> = {
  success: "bg-success-soft text-success",
  error: "bg-destructive-soft text-destructive",
  wait: "bg-warning-soft text-warning",
  info: "bg-primary-soft text-primary",
};
const toneIcon: Record<Tone, LucideIcon> = {
  success: Check,
  error: CircleAlert,
  wait: Hourglass,
  info: Info,
};

/** Standard form / flow screen: nav, optional progress, headline, body and a pinned footer. */
export function Form({
  n,
  label,
  nav,
  navRight,
  steps,
  eyebrow,
  title,
  sub,
  children,
  foot,
  dock,
}: {
  n: string;
  label: string;
  nav?: string;
  navRight?: ReactNode;
  steps?: [number, number];
  eyebrow?: string;
  title?: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  foot?: ReactNode;
  dock?: { items: { icon: LucideIcon; label: string }[]; active: number };
}) {
  return (
    <P n={n} label={label}>
      {nav !== undefined && <Nav {...(nav ? { title: nav } : {})} right={navRight} />}
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto no-scrollbar px-5 *:shrink-0",
          nav !== undefined ? "pt-1" : "pt-3",
          dock && "pb-28",
        )}
      >
        {(title || steps) && (
          <div className="flex flex-col gap-3">
            {steps && (
              <>
                <Steps total={steps[1]} at={steps[0] - 1} />
                <Eyebrow>
                  Step {steps[0]} of {steps[1]}
                </Eyebrow>
              </>
            )}
            {eyebrow && !steps && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && (
              <Display className={nav === undefined ? "" : "text-[30px] leading-[36px]"}>
                {title}
              </Display>
            )}
            {sub && <p className="text-[15px] leading-6 text-stone">{sub}</p>}
          </div>
        )}
        {children}
      </div>
      {foot && <div className="flex gap-3 px-5 pb-12 pt-4">{foot}</div>}
      {dock && <Dock items={dock.items} active={dock.active} />}
    </P>
  );
}

/** Full-screen outcome: success, failure, pending or info. */
export function Status({
  n,
  label,
  tone,
  icon,
  title,
  text,
  children,
  primary,
  secondary,
}: {
  n: string;
  label: string;
  tone: Tone;
  icon?: LucideIcon;
  title: string;
  text: string;
  children?: ReactNode;
  primary: string;
  secondary?: string | undefined;
}) {
  const I = icon ?? toneIcon[tone];
  return (
    <P n={n} label={label}>
      <div className="flex flex-1 flex-col px-6 pb-12 pt-14">
        <span className={cn("grid size-20 place-items-center rounded-[8px]", toneCls[tone])}>
          <I className="size-9" strokeWidth={2.2} />
        </span>
        <div className="mt-9 flex flex-col gap-3">
          <Display className="text-[36px] leading-[42px]">{title}</Display>
          <p className="text-[16px] leading-6 text-stone">{text}</p>
        </div>
        {children && <div className="mt-7 flex flex-col gap-3">{children}</div>}
        <div className="mt-auto flex flex-col gap-2">
          <Btn>{primary}</Btn>
          {secondary && <Btn variant="ghost">{secondary}</Btn>}
        </div>
      </div>
    </P>
  );
}

/** Bottom sheet over a dimmed screen. */
export function Sheet({
  n,
  label,
  behind,
  children,
}: {
  n: string;
  label: string;
  behind?: ReactNode;
  children: ReactNode;
}) {
  return (
    <P n={n} label={label}>
      <div className="absolute inset-0 flex flex-col gap-4 overflow-hidden px-5 pt-3 opacity-50">
        {behind}
      </div>
      <div className="absolute inset-0 z-20 bg-ink/40" />
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-5 rounded-t-[10px] bg-paper px-5 pb-12 pt-3">
        <span className="mx-auto h-1 w-10 rounded-full bg-hairline" />
        {children}
      </div>
    </P>
  );
}

/** Grouped list rows on a porcelain card. */
export function Rows({
  items,
  className,
  dense,
}: {
  items: {
    icon?: LucideIcon;
    t: ReactNode;
    s?: ReactNode;
    r?: ReactNode;
    danger?: boolean;
    chevron?: boolean;
  }[];
  className?: string;
  dense?: boolean;
}) {
  return (
    <div className={cn("flex flex-col rounded-[8px] bg-background px-4", className)}>
      {items.map((it, i) => {
        const I = it.icon;
        return (
          <div
            data-row
            key={i}
            className={cn(
              "flex items-center gap-3.5",
              dense ? "min-h-[52px] py-2" : "min-h-[60px] py-3",
              i > 0 && "border-t border-hairline",
            )}
          >
            {I && (
              <I className={cn("size-5 shrink-0", it.danger ? "text-destructive" : "text-stone")} />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span
                className={cn("truncate text-[15px] font-medium", it.danger && "text-destructive")}
              >
                {it.t}
              </span>
              {it.s && <span className="truncate text-[13px] text-stone">{it.s}</span>}
            </div>
            {it.r}
            {it.chevron !== false && !it.r && (
              <ChevronRight className="size-5 shrink-0 text-stone" />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Key / value receipt lines. */
export function KV({
  rows,
  total,
}: {
  rows: [ReactNode, ReactNode][];
  total?: [ReactNode, ReactNode];
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[8px] bg-background p-4">
      {rows.map(([k, v], i) => (
        <div key={i} className="flex items-center justify-between gap-3 text-[14px]">
          <span className="text-stone">{k}</span>
          <span className="tnum text-right font-semibold">{v}</span>
        </div>
      ))}
      {total && (
        <div className="flex items-center justify-between gap-3 border-t border-hairline pt-3">
          <span className="text-[15px] font-semibold">{total[0]}</span>
          <span className="tnum text-right">{total[1]}</span>
        </div>
      )}
    </div>
  );
}

/** Selectable card with radio/check marker. */
export function Pick({
  icon: Icon,
  t,
  s,
  on,
  right,
}: {
  icon?: LucideIcon;
  t: ReactNode;
  s?: ReactNode;
  on?: boolean;
  right?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3.5 rounded-[8px] bg-background p-4",
        on && "ring-2 ring-ink",
      )}
    >
      {Icon && (
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-[6px]",
            on ? "bg-ink text-primary-foreground" : "bg-paper-deep",
          )}
        >
          <Icon className="size-[18px]" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] font-semibold">{t}</span>
        {s && <span className="text-[13px] leading-5 text-stone">{s}</span>}
      </div>
      {right}
      <span
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-full border-2",
          on ? "border-ink bg-ink text-primary-foreground" : "border-hairline",
        )}
      >
        {on && <Check className="size-3.5" strokeWidth={3} />}
      </span>
    </div>
  );
}

export function Stat({
  icon: Icon,
  v,
  k,
  className,
}: {
  icon?: LucideIcon;
  v: ReactNode;
  k: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 rounded-[8px] bg-background p-4", className)}>
      {Icon && <Icon className="size-5 text-stone" />}
      <div className="flex flex-col gap-0.5">
        <span className="tnum text-[22px] font-semibold tracking-[-0.02em]">{v}</span>
        <span className="text-[13px] text-stone">{k}</span>
      </div>
    </div>
  );
}

export function Stars({
  n = 5,
  size = "size-4",
  empty,
}: {
  n?: number;
  size?: string;
  empty?: boolean;
}) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(size, !empty && i <= n ? "fill-ink text-ink" : "text-hairline")}
        />
      ))}
    </span>
  );
}

/** Inline notice band. */
export function Note({
  icon: Icon = Info,
  tone = "info",
  children,
}: {
  icon?: LucideIcon;
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[6px] p-3.5 text-[13px] leading-5",
        tone === "info"
          ? "bg-primary-soft text-ink"
          : tone === "wait"
            ? "bg-warning-soft text-ink"
            : tone === "error"
              ? "bg-destructive-soft text-ink"
              : "bg-success-soft text-ink",
      )}
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", toneCls[tone].split(" ")[1])} />
      <span className="min-w-0 flex-1">{children}</span>
    </div>
  );
}

/** Status pill. */
export function Pill({ tone, children }: { tone: Tone | "muted"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-[4px] px-2.5 text-[12px] font-semibold",
        tone === "muted" ? "bg-paper-deep text-stone" : toneCls[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Head({ title, right }: { title: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <Display>{title}</Display>
      {right}
    </div>
  );
}

export function Seg({ items, at = 0 }: { items: string[]; at?: number }) {
  return (
    <div className="flex rounded-[6px] bg-paper-deep p-1">
      {items.map((t, i) => (
        <span
          key={t}
          className={cn(
            "flex h-9 flex-1 items-center justify-center whitespace-nowrap rounded-[4px] px-2 text-[13px] font-semibold",
            i === at ? "bg-background text-ink shadow-float" : "text-stone",
          )}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/** Plain text area field. */
export function Area({ label, text, h = 120 }: { label: string; text: string; h?: number }) {
  return (
    <div className="flex flex-col gap-2 rounded-[6px] bg-background p-4" style={{ height: h }}>
      <Eyebrow className="text-[11px]">{label}</Eyebrow>
      <p className="text-[15px] leading-6">{text}</p>
    </div>
  );
}

/** Big balance / hero panel in deep navy. */
export function Panel({
  k,
  v,
  sub,
  children,
}: {
  k: string;
  v: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[8px] bg-ink p-5 text-primary-foreground">
      <div className="flex flex-col gap-1">
        <span className="text-[13px] text-primary-foreground/60">{k}</span>
        <span className="tnum text-[36px] font-semibold leading-none tracking-[-0.04em]">{v}</span>
        {sub && <span className="text-[13px] text-primary-foreground/70">{sub}</span>}
      </div>
      {children}
    </div>
  );
}

/** Calendar month grid. */
export function Month({
  title,
  start,
  from,
  to,
  off = [],
}: {
  title: string;
  start: number;
  from?: number;
  to?: number;
  off?: number[];
}) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <div className="flex flex-col gap-3 rounded-[8px] bg-background p-4">
      <span className="text-[16px] font-semibold">{title}</span>
      <div className="grid grid-cols-7 gap-y-1 text-center text-[12px] font-semibold text-stone">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {Array.from({ length: start }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {days.map((d) => {
          const edge = d === from || d === to;
          const mid = from && to && d > from && d < to;
          return (
            <span
              key={d}
              className={cn(
                "tnum grid h-9 place-items-center text-[14px] font-medium",
                mid && "bg-primary-soft",
                d === from && "rounded-l-[6px]",
                d === to && "rounded-r-[6px]",
                edge && "rounded-[6px] bg-ink font-semibold text-primary-foreground",
                off.includes(d) && "text-hairline line-through",
              )}
            >
              {d}
            </span>
          );
        })}
      </div>
    </div>
  );
}
