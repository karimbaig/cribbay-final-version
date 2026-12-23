import { createContext, useContext, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Search,
  Menu,
  Bell,
  MessageSquare,
  Heart,
  CalendarDays,
  Wrench,
  User,
  LayoutGrid,
  Building2,
  Users,
  Wallet,
  Star,
  Inbox,
  Gift,
  ShieldCheck,
  CreditCard,
  RotateCcw,
  Megaphone,
  Home,
  MapPin,
  BarChart3,
  ChevronDown,
  Lock,
  ChevronRight,
  CircleHelp,
  Settings,
  Command,
  Plus,
  TrendingUp,
  TrendingDown,
  SlidersHorizontal,
  Smartphone,
  LogOut,
  ArrowLeftRight,
  Zap,
  X,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
  Globe,
  Check as CheckIcon,
} from "lucide-react";
import heroImg from "@/assets/web/hero.jpg.asset.json";
import livingImg from "@/assets/web/living.jpg.asset.json";
import bedroomImg from "@/assets/web/bedroom.jpg.asset.json";
import kitchenImg from "@/assets/web/kitchen.jpg.asset.json";
import estateImg from "@/assets/web/estate.jpg.asset.json";
import poolImg from "@/assets/web/pool.jpg.asset.json";
import streetImg from "@/assets/web/street.jpg.asset.json";
import interiorImg from "@/assets/web/interior2.jpg.asset.json";
import appStoreBadge from "@/assets/web/app-store-badge.svg.asset.json";
import googlePlayBadge from "@/assets/web/google-play-badge.svg.asset.json";
import visaLogo from "@/assets/web/pay-visa.svg.asset.json";
import mastercardLogo from "@/assets/web/pay-mastercard.svg.asset.json";
import verveLogo from "@/assets/web/pay-verve.png.asset.json";
import paystackLogo from "@/assets/web/pay-paystack.svg.asset.json";

/** Website photography (realistic, location-neutral). */
export const webPhotos = {
  hero: heroImg.url,
  living: livingImg.url,
  bedroom: bedroomImg.url,
  kitchen: kitchenImg.url,
  estate: estateImg.url,
  pool: poolImg.url,
  street: streetImg.url,
  interior: interiorImg.url,
};
import { cn } from "@/lib/utils";
import { brand, market } from "@/lib/brand";
import { Logo, Avatar, NairaText } from "@/components/kit/ui";
import { Price, IdVerified, ProBadge, Eyebrow } from "@/components/v2/kit";
import { AccountRoleContext, type Role } from "@/lib/account-role";
import type { Listing } from "@/lib/listings";

export type Vp = "desktop" | "tablet";
export const VpContext = createContext<Vp>("desktop");
export const useVp = () => useContext(VpContext);
export const useD = () => useVp() === "desktop";
export const WIDTH: Record<Vp, number> = { desktop: 1440, tablet: 768 };

/** Fixed-width, content-height artboard with its label outside the frame. */
export function Board({ n, name, children }: { n: string; name: string; children: ReactNode }) {
  const vp = useVp();
  return (
    <figure data-artboard={vp} className="flex shrink-0 flex-col gap-3">
      <figcaption className="flex items-baseline gap-3 text-ink">
        <span className="tnum text-[13px] font-semibold text-primary">{n}</span>
        <span className="text-[15px] font-semibold">{name}</span>
        <span className="text-[12px] text-stone">{WIDTH[vp]} px</span>
      </figcaption>
      <div
        className="overflow-hidden rounded-[8px] bg-paper text-ink ring-1 ring-hairline"
        style={{ width: WIDTH[vp] }}
      >
        {children}
      </div>
    </figure>
  );
}

export const pad = (d: boolean) => (d ? "px-[120px]" : "px-10");

export function H1({ children, className }: { children: ReactNode; className?: string }) {
  const d = useD();
  return (
    <h1
      className={cn(
        "font-semibold tracking-[-0.035em] text-ink",
        d ? "text-[56px] leading-[64px]" : "text-[40px] leading-[48px]",
        className,
      )}
    >
      {children}
    </h1>
  );
}
export function H2({ children, className }: { children: ReactNode; className?: string }) {
  const d = useD();
  return (
    <h2
      className={cn(
        "font-semibold tracking-[-0.025em] text-ink",
        d ? "text-[32px] leading-[40px]" : "text-[26px] leading-[34px]",
        className,
      )}
    >
      {children}
    </h2>
  );
}
export function H3({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3
      className={cn(
        "text-[18px] font-semibold leading-[26px] tracking-[-0.01em] text-ink",
        className,
      )}
    >
      {children}
    </h3>
  );
}
export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[16px] leading-[26px] text-stone", className)}>{children}</p>;
}
export { Eyebrow, Price, IdVerified, ProBadge, NairaText };

export function B({
  children,
  v = "ink",
  icon: Icon,
  className,
  sm,
}: {
  children: ReactNode;
  v?: "ink" | "blue" | "line" | "ghost" | "paper" | "danger" | "success";
  icon?: LucideIcon;
  className?: string;
  sm?: boolean;
}) {
  const t = {
    ink: "bg-ink text-primary-foreground",
    blue: "bg-primary text-primary-foreground",
    line: "border border-hairline bg-background text-ink",
    ghost: "text-ink",
    paper: "bg-background text-ink",
    danger: "border border-destructive/30 bg-destructive-soft text-destructive",
    success: "bg-success text-primary-foreground",
  }[v];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[6px] font-semibold",
        sm ? "h-10 px-4 text-[14px]" : "h-14 px-7 text-[16px]",
        t,
        className,
      )}
    >
      {Icon && <Icon className={sm ? "size-4" : "size-[18px]"} />}
      {children}
    </span>
  );
}

/** Same anatomy as the mobile Input: 60px field, uppercase label inside, 6px corners. */
export function F({
  label,
  value,
  placeholder,
  icon: Icon,
  hint,
  area,
  select,
  className,
  state,
  trailing,
}: {
  label: string;
  value?: string;
  placeholder?: string;
  icon?: LucideIcon;
  hint?: string;
  area?: boolean;
  select?: boolean;
  className?: string;
  state?: "focus" | "success" | "error";
  trailing?: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <div
        className={cn(
          "flex gap-3 rounded-[6px] border bg-background px-4",
          area
            ? "min-h-[120px] items-start py-3"
            : label
              ? "h-[60px] items-center"
              : "h-12 items-center",
          state === "focus"
            ? "border-2 border-primary"
            : state === "error"
              ? "border-2 border-destructive"
              : state === "success"
                ? "border-success"
                : "border-hairline",
        )}
      >
        {Icon && <Icon className="size-5 shrink-0 text-stone" />}
        <div className="flex min-w-0 flex-1 flex-col">
          {label && (
            <span
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.1em]",
                state === "focus"
                  ? "text-primary"
                  : state === "error"
                    ? "text-destructive"
                    : "text-stone",
              )}
            >
              {label}
            </span>
          )}
          <span
            className={cn(
              "text-[15px]",
              area ? "leading-6" : "truncate",
              value ? "font-medium text-ink" : "text-stone",
            )}
          >
            {value ?? placeholder}
          </span>
        </div>
        {trailing}
        {select && <ChevronDown className="size-5 shrink-0 text-stone" />}
      </div>
      {hint && (
        <span
          className={cn(
            "px-1 text-[12px]",
            state === "success"
              ? "font-semibold text-success"
              : state === "error"
                ? "font-semibold text-destructive"
                : "text-stone",
          )}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

export function Card({
  children,
  className,
  p = true,
}: {
  children: ReactNode;
  className?: string;
  p?: boolean;
}) {
  return (
    <div
      className={cn(
        "min-w-0 rounded-[8px] border border-hairline bg-background",
        p && "p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Grid({
  d,
  t,
  children,
  className,
  gap = "gap-6",
}: {
  d: number;
  t: number;
  children: ReactNode;
  className?: string;
  gap?: string;
}) {
  const desk = useD();
  return (
    <div
      className={cn("grid", gap, className)}
      style={{ gridTemplateColumns: `repeat(${desk ? d : t}, minmax(0, 1fr))` }}
    >
      {children}
    </div>
  );
}

export type Tone = "success" | "warning" | "error" | "neutral" | "info" | "ink";
export function S({ tone, children }: { tone: Tone; children: ReactNode }) {
  const t = {
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    error: "bg-destructive-soft text-destructive",
    neutral: "bg-muted text-muted-foreground",
    info: "bg-primary-soft text-primary",
    ink: "bg-ink text-primary-foreground",
  }[tone];
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-[4px] px-2.5 text-[12px] font-semibold",
        t,
      )}
    >
      {children}
    </span>
  );
}

/** Clearly identified placeholder where the client has not supplied approved content. */
export function Ph({
  children = "Awaiting approved content from the client",
  lines = 3,
  className,
}: {
  children?: ReactNode;
  lines?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 rounded-[8px] border border-dashed border-stone/50 bg-paper-deep/60 p-5",
        className,
      )}
    >
      <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-stone">
        Placeholder · {children}
      </span>
      {Array.from({ length: lines }, (_, i) => (
        <span
          key={i}
          className="h-2.5 rounded-full bg-hairline"
          style={{ width: `${92 - i * 11}%` }}
        />
      ))}
    </div>
  );
}

export function Spark({
  pts,
  tone = "ink",
  h = 40,
}: {
  pts: number[];
  tone?: "ink" | "success" | "destructive";
  h?: number;
}) {
  const w = 120,
    max = Math.max(...pts),
    min = Math.min(...pts);
  const xy = pts.map(
    (v, i) => `${(i / (pts.length - 1)) * w},${h - ((v - min) / (max - min || 1)) * (h - 4) - 2}`,
  );
  const c = { ink: "var(--primary)", success: "var(--success)", destructive: "var(--destructive)" }[
    tone
  ];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="shrink-0">
      <polyline points={`0,${h} ${xy.join(" ")} ${w},${h}`} fill={c} opacity="0.08" />
      <polyline
        points={xy.join(" ")}
        fill="none"
        stroke={c}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Stat({
  label,
  value,
  note,
  icon: Icon,
  delta,
  pts,
}: {
  label: string;
  value: ReactNode;
  note?: string;
  icon?: LucideIcon;
  delta?: string;
  pts?: number[];
}) {
  const down = delta?.startsWith("-");
  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-[8px] border border-hairline bg-background p-5">
      <span className="flex items-center justify-between gap-2 text-[13px] font-medium text-stone">
        <span className="flex items-center gap-2">
          {Icon && (
            <span className="grid size-8 place-items-center rounded-[6px] bg-primary-soft text-primary">
              <Icon className="size-4" />
            </span>
          )}
          {label}
        </span>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-[4px] px-1.5 py-0.5 text-[12px] font-semibold",
              down ? "bg-destructive-soft text-destructive" : "bg-success-soft text-success",
            )}
          >
            {down ? <TrendingDown className="size-3.5" /> : <TrendingUp className="size-3.5" />}
            {delta}
          </span>
        )}
      </span>
      <span className="flex items-end justify-between gap-3">
        <span className="flex min-w-0 flex-col gap-1">
          <span className="tnum font-price text-[30px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {value}
          </span>
          {note && <span className="text-[12px] text-stone">{note}</span>}
        </span>
        {pts && <Spark pts={pts} tone={down ? "destructive" : "ink"} />}
      </span>
    </div>
  );
}

/** Static table. `t` lists the column indexes kept at tablet width. */
export function Table({ cols, rows, t }: { cols: string[]; rows: ReactNode[][]; t?: number[] }) {
  const d = useD();
  const keep = (i: number) => d || !t || t.includes(i);
  return (
    <div className="overflow-hidden rounded-[8px] border border-hairline bg-background">
      <table className="w-full table-fixed text-left text-[14px]">
        <thead className="border-b border-hairline bg-paper text-[12px] font-medium text-stone">
          <tr>
            <th className="h-11 w-12 pl-5">
              <span className="block size-4 rounded-[4px] border border-stone/40 bg-background" />
            </th>
            {cols.map(
              (c, i) =>
                keep(i) && (
                  <th key={c} className="h-11 truncate px-4 font-medium">
                    {c}
                  </th>
                ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-t border-hairline first:border-t-0">
              {[
                <td key="c" className="w-12 pl-5">
                  <span className="block size-4 rounded-[4px] border border-stone/40 bg-background" />
                </td>,
                ...r.map(
                  (c, i) =>
                    keep(i) && (
                      <td key={i} className="h-[60px] truncate px-4 text-ink">
                        {c}
                      </td>
                    ),
                ),
              ]}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex h-12 items-center justify-between border-t border-hairline px-5 text-[13px] text-stone">
        <span>
          Showing 1–{rows.length} of {rows.length * 12} · sample
        </span>
        <span className="flex items-center gap-1.5">
          {["‹", "1", "2", "3", "›"].map((x, i) => (
            <span
              key={i}
              className={cn(
                "grid size-8 place-items-center rounded-[6px] font-semibold",
                i === 1 ? "bg-ink text-primary-foreground" : "border border-hairline text-ink",
              )}
            >
              {x}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

export function Who({
  i,
  name,
  sub,
  size = 36,
}: {
  i: string;
  name: string;
  sub?: string;
  size?: number;
}) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Avatar initials={i} size={size} />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-semibold text-ink">{name}</span>
        {sub && <span className="truncate text-[12px] text-stone">{sub}</span>}
      </span>
    </span>
  );
}

export function Tabs({ items, active = 0 }: { items: string[]; active?: number }) {
  return (
    <div className="flex gap-6 border-b border-hairline">
      {items.map((x, i) => (
        <span
          key={x}
          className={cn(
            "-mb-px whitespace-nowrap border-b-2 pb-3 text-[14px] font-semibold",
            i === active ? "border-ink text-ink" : "border-transparent text-stone",
          )}
        >
          {x}
        </span>
      ))}
    </div>
  );
}

export function Chips({ items, active = 0 }: { items: string[]; active?: number }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((x, i) => (
        <span
          key={x}
          className={cn(
            "inline-flex h-9 items-center whitespace-nowrap rounded-[4px] px-3.5 text-[13px] font-semibold",
            i === active
              ? "bg-ink text-primary-foreground"
              : "border border-hairline bg-background text-ink",
          )}
        >
          {x}
        </span>
      ))}
    </div>
  );
}

export function Check({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span className="flex items-start gap-3 text-[14px] leading-[22px] text-ink">
      <span
        className={cn(
          "mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[4px] border",
          on ? "border-ink bg-ink text-primary-foreground" : "border-stone/60 bg-background",
        )}
      >
        {on && <span className="text-[11px]">✓</span>}
      </span>
      <span>{children}</span>
    </span>
  );
}

export function Sw({ on }: { on?: boolean }) {
  return (
    <span
      className={cn(
        "flex h-6 w-10 shrink-0 items-center rounded-full p-0.5",
        on ? "bg-ink" : "bg-hairline",
      )}
    >
      <span className={cn("size-5 rounded-full bg-background shadow-elevated", on && "ml-auto")} />
    </span>
  );
}

export function Steps({ items, at }: { items: string[]; at: number }) {
  const d = useD();
  return (
    <div className="flex items-center gap-2">
      {items.map((x, i) => (
        <div key={x} className="flex min-w-0 flex-1 flex-col gap-2">
          <span className={cn("h-1 rounded-full", i <= at ? "bg-ink" : "bg-hairline")} />
          {d && (
            <span
              className={cn(
                "truncate text-[12px] font-semibold",
                i === at ? "text-ink" : "text-stone",
              )}
            >
              {i + 1}. {x}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/** Vertical option card with the mobile selection anatomy: 2px navy border, tinted fill, filled check. */
export function Choice({
  icon: I,
  t,
  s,
  on,
  right,
  off,
}: {
  icon?: LucideIcon;
  t: ReactNode;
  s?: ReactNode;
  on?: boolean;
  right?: ReactNode;
  off?: boolean;
}) {
  return (
    <span
      data-selected={on ? "true" : undefined}
      className={cn(
        "flex items-center gap-4 rounded-[8px] border-2 p-5",
        on ? "border-ink bg-primary-soft" : "border-hairline bg-background",
        off && "opacity-40",
      )}
    >
      {I && (
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-[8px]",
            on ? "bg-ink text-primary-foreground" : "bg-paper text-ink",
          )}
        >
          <I className="size-6" strokeWidth={1.6} />
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[16px] font-semibold text-ink">{t}</span>
        {s && <span className="text-[14px] leading-5 text-stone">{s}</span>}
      </span>
      {right}
      <span
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-full border-2",
          on ? "border-ink bg-ink text-primary-foreground" : "border-stone/40 bg-background",
        )}
      >
        {on && <CheckIcon className="size-3.5" strokeWidth={3} />}
      </span>
    </span>
  );
}

/* ---------- Listing cards: the mobile Feed card in a web grid ---------- */
export function PropCard({
  owner = false,
  l,
  shortlet,
  saved,
  pro,
  tags,
  sponsored,
}: {
  l: Listing;
  owner?: boolean;
  shortlet?: boolean;
  saved?: boolean;
  pro?: boolean;
  tags?: string[];
  sponsored?: boolean;
}) {
  const chips = [...(sponsored ? ["Sponsored"] : []), ...(tags ?? [])];
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="relative">
        <img
          src={l.image}
          alt={l.title}
          loading="lazy"
          className="aspect-[20/19] w-full rounded-[8px] object-cover"
        />
        <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cn(
                "size-1.5 rounded-full",
                i === 0 ? "bg-background" : "bg-background/55",
              )}
            />
          ))}
        </span>
        <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {chips.length ? (
            chips.map((t) => (
              <span
                key={t}
                className="inline-flex h-7 items-center rounded-[4px] bg-background/95 px-2.5 text-[12px] font-semibold text-ink"
              >
                {t}
              </span>
            ))
          ) : (
            <IdVerified onPhoto />
          )}
          {pro && <ProBadge size="sm" />}
        </span>
        {!owner && (
          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95">
            <Heart
              className={cn("size-[18px]", saved ? "fill-primary text-primary" : "text-ink")}
            />
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-[14px] font-semibold text-ink">{l.title}</span>
          {shortlet && (
            <span className="flex shrink-0 items-center gap-1 text-[14px] text-ink">
              <Star className="size-3.5 fill-ink" />
              4.92
            </span>
          )}
        </span>
        <span className="truncate text-[14px] text-stone">{l.area}</span>
        <span className="tnum text-[14px] text-stone">
          {l.beds} bd · {l.baths} ba · {l.sqm} m²
        </span>
        <span className="mt-1 flex items-baseline gap-1">
          <Price
            value={shortlet ? "85,000" : l.price}
            size="text-[18px]"
            className="font-bold text-ink"
          />
          <span className="text-[13px] text-stone">{shortlet ? "night" : "year"}</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- Public site chrome ---------- */
/** The mobile Rent / Shortlet switch plus Home services, as Airbnb-style header tabs. */
export type Mode = "rent" | "shortlet" | "services";
const siteTabs: [Mode, string, LucideIcon][] = [
  ["rent", "Rent", Home],
  ["shortlet", "Shortlet", CalendarDays],
  ["services", "Home services", Wrench],
];
export function Brand({ inverse }: { inverse?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={cn(
          "grid size-10 place-items-center rounded-[8px]",
          inverse ? "bg-background" : "bg-primary-soft",
        )}
      >
        <Logo size={26} />
      </span>
      <span
        className={cn(
          "text-[19px] font-bold tracking-[-0.02em]",
          inverse ? "text-primary-foreground" : "text-ink",
        )}
      >
        {brand.name}
      </span>
    </span>
  );
}

/** Search fields come straight from the mobile home screens (10, 10b and 29); everything else lives in Filters. */
const segs: Record<Mode, [string, string, LucideIcon][]> = {
  rent: [["Where", "City, area or estate", MapPin]],
  shortlet: [
    ["Where", "Where are you staying?", MapPin],
    ["Dates", "Add dates", CalendarDays],
    ["Guests", "Add guests", Users],
  ],
  services: [
    ["Service", "Search a service", Search],
    ["Area", `Near ${market.current.toLowerCase()}`, MapPin],
  ],
};
export function SearchPill({
  mode = "rent",
  size = "lg",
  values,
  active,
  q,
  filters,
}: {
  mode?: Mode;
  size?: "lg" | "sm";
  values?: string[];
  active?: number;
  q?: string;
  filters?: number;
}) {
  const d = useD();
  if (size === "sm") {
    const items =
      mode === "rent"
        ? [q ?? "City, area or estate", "Filters"]
        : mode === "shortlet"
          ? [values?.[0] ?? "Anywhere", values?.[1] ?? "Any dates", values?.[2] ?? "Add guests"]
          : [values?.[0] ?? "Any service", values?.[1] ?? "Near you"];
    return (
      <span className="flex h-12 items-center rounded-[8px] border border-hairline bg-background pl-2 pr-1.5 text-[14px] shadow-elevated">
        {items.map((x, i) => (
          <span
            key={i}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap px-4 font-semibold text-ink",
              i > 0 && "border-l border-hairline",
              i === items.length - 1 && i > 0 && "font-normal text-stone",
            )}
          >
            {mode === "rent" && i === 1 && <SlidersHorizontal className="size-4 text-ink" />}
            {x}
            {mode === "rent" && i === 1 && filters ? (
              <span className="tnum grid size-5 place-items-center rounded-full bg-ink text-[11px] font-semibold text-primary-foreground">
                {filters}
              </span>
            ) : null}
          </span>
        ))}
        <span className="grid size-9 place-items-center rounded-[6px] bg-ink text-primary-foreground">
          <Search className="size-4" strokeWidth={2.4} />
        </span>
      </span>
    );
  }
  const seg = segs[mode];
  return (
    <div
      data-search={mode}
      className={cn(
        "mx-auto flex w-full items-stretch rounded-[8px] border border-hairline bg-background p-2 shadow-float",
        d ? "max-w-[920px]" : "",
      )}
    >
      {seg.map(([k, v, I], i) => (
        <span
          key={k}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-3 rounded-[6px] px-5 py-2.5",
            i > 0 && active !== i && active !== i - 1 && "border-l border-hairline",
            active === i && "bg-paper ring-1 ring-hairline",
            mode === "rent" && "flex-[2]",
          )}
        >
          <I className="size-5 shrink-0 text-stone" strokeWidth={1.8} />
          <span className="flex min-w-0 flex-col gap-0.5 text-left">
            <span className="text-[12px] font-semibold text-ink">{k}</span>
            <span
              className={cn(
                "truncate text-[15px]",
                values?.[i] ? "font-medium text-ink" : "text-stone",
              )}
            >
              {k === "Dates" ? (
                <a href={values?.[i] ? "#undated" : "#discoverShortlet"}>{values?.[i] || v}</a>
              ) : (
                values?.[i] || v
              )}
            </span>
          </span>
        </span>
      ))}
      {mode === "rent" && (
        <span className="flex shrink-0 items-center gap-3 border-l border-hairline px-5">
          <SlidersHorizontal className="size-5 text-ink" />
          <span className="flex flex-col gap-0.5 text-left">
            <span className="text-[12px] font-semibold text-ink">Filters</span>
            <span className="text-[15px] text-stone">
              {d ? "Region, price, bedrooms, type" : "Price, beds"}
            </span>
          </span>
          {filters ? (
            <span className="tnum grid size-6 place-items-center rounded-full bg-ink text-[12px] font-semibold text-primary-foreground">
              {filters}
            </span>
          ) : null}
        </span>
      )}
      <span
        className={cn(
          "ml-2 flex shrink-0 items-center justify-center gap-2 rounded-[6px] bg-ink font-semibold text-primary-foreground",
          d ? "h-[60px] px-7 text-[16px]" : "h-[60px] w-[60px]",
        )}
      >
        <Search className="size-5" strokeWidth={2.4} />
        {d && "Search"}
      </span>
    </div>
  );
}

/** Home search block: generous space under the header, the app tagline, then the search bar. */
export function SearchHero({
  mode = "rent",
  values,
  active,
  children,
}: {
  mode?: Mode;
  values?: string[];
  active?: number;
  children?: ReactNode;
}) {
  const d = useD();
  return (
    <section
      className={cn(
        "relative flex flex-col items-center bg-background text-center",
        pad(d),
        d ? "gap-10 pb-16 pt-20" : "gap-8 pb-12 pt-14",
      )}
    >
      <div className="flex max-w-[980px] flex-col items-center gap-4">
        <h1
          className={cn(
            "font-semibold tracking-[-0.04em] text-ink",
            d ? "text-[52px] leading-[60px]" : "text-[38px] leading-[46px]",
          )}
        >
          {brand.tagline}
        </h1>
        <p className="text-[18px] leading-7 text-stone">
          Homes, hosts and home services you can trust.
        </p>
      </div>
      {!d && <ModeTabs mode={mode} />}
      <div className="relative w-full">
        <SearchPill
          mode={mode}
          {...(values ? { values } : {})}
          {...(active !== undefined ? { active } : {})}
        />
        {children}
      </div>
    </section>
  );
}
function ModeTabs({ mode }: { mode: Mode }) {
  return (
    <nav className="flex gap-2">
      {siteTabs.map(([m, x, I]) => (
        <a
          href={m === "rent" ? "#discover" : m === "shortlet" ? "#discoverShortlet" : "#services"}
          key={m}
          className={cn(
            "flex h-11 items-center gap-2 rounded-[6px] px-4 text-[14px] font-semibold",
            m === mode ? "bg-ink text-primary-foreground" : "border border-hairline text-ink",
          )}
        >
          <I className="size-4" />
          {x}
        </a>
      ))}
    </nav>
  );
}

/** Results toolbar: active filter chips, the Filters button with its count and Verified only, from the mobile filter sheet. */
export function FilterRow({
  chips = [],
  count = 0,
  total,
}: {
  chips?: string[];
  count?: number;
  total?: ReactNode;
}) {
  const d = useD();
  return (
    <div
      className={cn("flex items-center gap-4 border-b border-hairline bg-background py-4", pad(d))}
    >
      <span className="flex h-11 shrink-0 items-center gap-2 rounded-[6px] border border-hairline px-4 text-[14px] font-semibold text-ink">
        <SlidersHorizontal className="size-4" />
        Filters
        {count > 0 && (
          <span className="tnum grid size-5 place-items-center rounded-full bg-ink text-[11px] text-primary-foreground">
            {count}
          </span>
        )}
      </span>
      <div className="flex min-w-0 flex-1 gap-2 overflow-hidden">
        {chips.map((x) => (
          <span
            key={x}
            className="flex h-9 shrink-0 items-center gap-2 rounded-[4px] bg-primary-soft px-3 text-[13px] font-semibold text-primary"
          >
            <NairaText>{x}</NairaText>
            <X className="size-3.5" />
          </span>
        ))}
      </div>
      {total && <span className="shrink-0 text-[14px] text-stone">{total}</span>}
      {d && (
        <span className="flex h-11 shrink-0 items-center gap-3 rounded-[6px] border border-hairline px-4 text-[14px] font-semibold text-ink">
          <ShieldCheck className="size-4 text-primary" />
          Verified only
          <Sw on />
        </span>
      )}
    </div>
  );
}

/* ---------- Signed-in account menu (Airbnb-style avatar dropdown) ---------- */
type MenuItem = [string, LucideIcon, string?];
export const accountMenus: Record<WebRole, MenuItem[][]> = {
  tenant: [
    [
      ["Messages", MessageSquare, "2"],
      ["Bookings", CalendarDays],
      ["Saved homes", Heart],
      ["Service requests", Wrench],
    ],
    [
      ["Refer & earn", Gift],
      ["Profile & settings", User],
    ],
    [
      ["Help centre", CircleHelp],
      ["Sign out", LogOut],
    ],
  ],
  yearly: [
    [
      ["Dashboard", LayoutGrid],
      ["My listings", Building2],
      ["Leads", Inbox, "2"],
      ["Messages", MessageSquare, "2"],
    ],
    [
      ["Plan · Pro", CreditCard],
      ["Refer & earn", Gift],
      ["Profile & settings", User],
    ],
    [
      ["Help centre", CircleHelp],
      ["Sign out", LogOut],
    ],
  ],
  shortlet: [
    [
      ["Dashboard", LayoutGrid],
      ["My listings", Building2],
      ["Booking requests", CalendarDays, "2"],
      ["Payouts", Wallet],
      ["Messages", MessageSquare, "1"],
    ],
    [
      ["Refer & earn", Gift],
      ["Profile & settings", User],
    ],
    [
      ["Help centre", CircleHelp],
      ["Sign out", LogOut],
    ],
  ],
  provider: [
    [
      ["Dashboard", LayoutGrid],
      ["Requests & quotes", Inbox, "3"],
      ["Reviews", Star],
      ["Messages", MessageSquare, "1"],
    ],
    [
      ["Plan · Pro", CreditCard],
      ["Refer & earn", Gift],
      ["Profile & settings", User],
    ],
    [
      ["Help centre", CircleHelp],
      ["Sign out", LogOut],
    ],
  ],
};
export function AccountMenu({ role }: { role: WebRole }) {
  const [i, name] = roleUser[role];
  return (
    <div
      data-account-menu={role}
      className="absolute right-0 top-[60px] z-20 flex w-[300px] flex-col overflow-hidden rounded-[8px] border border-hairline bg-background text-ink shadow-float"
    >
      <div className="flex items-center gap-3 border-b border-hairline p-4">
        <Avatar initials={i} size={44} />
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[15px] font-semibold">{name}</span>
          <span className="text-[13px] text-stone">{roleName[role]}</span>
        </span>
      </div>
      {accountMenus[role].map((grp, g) => (
        <div key={g} className="flex flex-col border-b border-hairline py-2 last:border-b-0">
          {grp.map(([t, I, n]) => (
            <span key={t} className="flex h-11 items-center gap-3 px-4 text-[14px] font-medium">
              <I className="size-[18px] text-stone" strokeWidth={1.8} />
              <span className="flex-1">
                {role === "provider" && (t === "Plan · Pro" || t === "Profile & settings") ? (
                  <a href={t === "Plan · Pro" ? "#providerPlans" : "#providerAccount"}>{t}</a>
                ) : t === "Dashboard" ? (
                  <a
                    href={
                      role === "shortlet"
                        ? "#overview"
                        : role === "yearly"
                          ? "#agentOverview"
                          : "#proDash"
                    }
                  >
                    {t}
                  </a>
                ) : t === "Profile & settings" ? (
                  <a href="#settings">{t}</a>
                ) : t === "My listings" ? (
                  <a href={role === "shortlet" ? "#ownerListing" : "#listings"}>{t}</a>
                ) : (
                  t
                )}
              </span>
              {n && (
                <span className="tnum grid h-5 min-w-5 place-items-center rounded-[4px] bg-ink px-1 text-[11px] font-semibold text-primary-foreground">
                  {n}
                </span>
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
/** Signed-out hamburger menu, Airbnb style. */
export function GuestMenu() {
  const row = (t: string, b?: boolean) => (
    <span
      key={t}
      className={cn("flex h-12 items-center px-5 text-[15px] text-ink", b && "font-semibold")}
    >
      {t}
    </span>
  );
  return (
    <div
      data-account-menu="guest"
      className="absolute right-0 top-[60px] z-20 flex w-[280px] flex-col rounded-[8px] border border-hairline bg-background py-2 shadow-float"
    >
      {row("Sign up", true)}
      {row("Log in")}
      <span className="my-2 h-px bg-hairline" />
      {row("List your property")}
      {row("Offer a service")}
      {row("Refer & earn")}
      <span className="my-2 h-px bg-hairline" />
      {row("Help centre")}
    </div>
  );
}
function HeaderRight({ user, menu }: { user?: WebRole; menu?: boolean }) {
  const d = useD();
  if (!user)
    return (
      <span className="flex items-center gap-2">
        {d && (
          <span className="flex h-11 items-center rounded-[6px] px-4 text-[14px] font-semibold text-ink">
            List your property
          </span>
        )}
        {d && (
          <span className="grid size-11 place-items-center rounded-[6px] text-ink">
            <Globe className="size-5" />
          </span>
        )}
        <span className="relative">
          <span
            className={cn(
              "flex h-12 items-center gap-3 rounded-[8px] border pl-4 pr-1.5 shadow-elevated",
              menu ? "border-ink" : "border-hairline",
            )}
          >
            <Menu className="size-[18px] text-ink" />
            <span className="grid size-[34px] place-items-center rounded-full bg-stone/80 text-primary-foreground">
              <User className="size-[18px]" />
            </span>
          </span>
          {menu && <GuestMenu />}
        </span>
      </span>
    );
  const [i] = roleUser[user];
  const cta = user === "tenant" ? "Refer & earn" : "Switch to dashboard";
  return (
    <span className="relative flex items-center gap-2">
      {d && (
        <span className="flex h-11 items-center gap-2 rounded-[6px] px-4 text-[14px] font-semibold text-ink">
          {user !== "tenant" && <ArrowLeftRight className="size-4" />}
          <a
            href={
              user === "shortlet"
                ? "#overview"
                : user === "yearly"
                  ? "#agentOverview"
                  : user === "provider"
                    ? "#proDash"
                    : "#referrals"
            }
          >
            {cta}
          </a>
        </span>
      )}
      <span className="relative grid size-11 place-items-center rounded-[6px] text-ink">
        <MessageSquare className="size-5" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-background" />
      </span>
      {d && (
        <span className="grid size-11 place-items-center rounded-[6px] text-ink">
          <Bell className="size-5" />
        </span>
      )}
      <span
        className={cn(
          "flex h-12 items-center gap-3 rounded-[8px] border pl-4 pr-1.5 shadow-elevated",
          menu ? "border-ink" : "border-hairline",
        )}
      >
        <Menu className="size-[18px] text-ink" />
        <Avatar initials={i} size={34} />
      </span>
      {menu && <AccountMenu role={user} />}
    </span>
  );
}

type SearchProps = {
  mode?: Mode;
  values?: string[];
  segActive?: number;
  q?: string;
  filters?: number;
};
export function SiteHeader({
  search = "inline",
  user,
  menu,
  mode = "rent",
  values,
  q,
  filters,
}: { search?: "big" | "inline" | "none"; user?: WebRole; menu?: boolean } & SearchProps) {
  const d = useD();
  return (
    <header
      className={cn("relative z-10 flex flex-col border-b border-hairline bg-background", pad(d))}
    >
      <div className="flex h-[84px] items-center justify-between gap-6">
        <a href="#home" aria-label="Cribbay homepage">
          <Brand />
        </a>
        {d && search === "big" && (
          <nav className="flex h-full gap-10">
            {siteTabs.map(([m, x, I]) => (
              <a
                href={
                  m === "rent" ? "#discover" : m === "shortlet" ? "#discoverShortlet" : "#services"
                }
                key={m}
                className={cn(
                  "flex h-full items-center gap-2.5 border-b-2 text-[15px] font-semibold",
                  m === mode ? "border-ink text-ink" : "border-transparent text-stone",
                )}
              >
                <I className="size-5" strokeWidth={1.8} />
                {x}
              </a>
            ))}
          </nav>
        )}
        {d && search === "inline" && (
          <SearchPill
            size="sm"
            mode={mode}
            {...(values ? { values } : {})}
            {...(q ? { q } : {})}
            {...(filters ? { filters } : {})}
          />
        )}
        <HeaderRight {...(user ? { user } : {})} {...(menu ? { menu } : {})} />
      </div>
      {!d && search === "inline" && (
        <div className="pb-4">
          <SearchPill size="sm" mode={mode} {...(values ? { values } : {})} {...(q ? { q } : {})} />
        </div>
      )}
    </header>
  );
}

/** Official card-scheme marks for the Card option (Visa, Mastercard, Verve), used unaltered. */
const payLogos = {
  visa: [visaLogo.url, "Visa", "h-3"],
  mastercard: [mastercardLogo.url, "Mastercard", "h-5"],
  verve: [verveLogo.url, "Verve", "h-4"],
} as const;
export function PayLogos({ only }: { only?: (keyof typeof payLogos)[] }) {
  return (
    <span className="flex items-center gap-1.5">
      {(only ?? (["visa", "mastercard", "verve"] as const)).map((k) => {
        const [src, alt, h] = payLogos[k];
        return (
          <span
            key={k}
            className="grid h-8 w-12 place-items-center rounded-[4px] border border-hairline bg-background"
          >
            <img src={src} alt={alt} className={cn("w-auto max-w-9 object-contain", h)} />
          </span>
        );
      })}
    </span>
  );
}
export function Paystack({ children = "Secured by" }: { children?: ReactNode }) {
  return (
    <span className="flex items-center justify-center gap-2 text-[13px] font-semibold text-stone">
      <Lock className="size-4" />
      {children}
      <img src={paystackLogo.url} alt="Paystack" className="h-4 w-auto" />
    </span>
  );
}
/** Official store badges, used unaltered (Apple and Google artwork). */
export function StoreBadges({ h = 48, wrap }: { h?: number; wrap?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", wrap && "flex-wrap")}>
      <img
        src={appStoreBadge.url}
        alt="Download on the App Store"
        style={{ height: h }}
        className="w-auto"
      />
      <img
        src={googlePlayBadge.url}
        alt="Get it on Google Play"
        style={{ height: h }}
        className="w-auto"
      />
    </span>
  );
}

const socials: LucideIcon[] = [Instagram, Facebook, Twitter, Linkedin, Youtube];
export function SiteFooter() {
  const d = useD();
  const cols: [string, string[]][] = [
    [
      "Support",
      [
        "Help centre",
        "Safety & verification",
        "Report a listing",
        "Cancellation & refunds",
        "Contact us",
      ],
    ],
    [
      "Agents & providers",
      [
        "List your property",
        "Yearly agent plans",
        "Shortlet hosting",
        "Offer a service",
        "Promote a listing",
      ],
    ],
    [
      brand.name,
      ["About", "How it works", "Refer & earn", "Advertise with us", "Download the app"],
    ],
  ];
  return (
    <footer className="border-t border-hairline bg-paper text-ink">
      <div
        className={cn(
          "grid gap-10 py-14",
          pad(d),
          d ? "grid-cols-[repeat(3,1fr)_auto]" : "grid-cols-3",
        )}
      >
        {cols.map(([h, xs]) => (
          <div key={h} className="flex flex-col gap-4">
            <span className="text-[15px] font-semibold">{h}</span>
            {xs.map((x) => (
              <span key={x} className="text-[15px] text-stone">
                {x === "Help centre" ? (
                  <a href="#faq">{x}</a>
                ) : x === "Cancellation & refunds" ? (
                  <a href="#legalRefunds">{x}</a>
                ) : (
                  x
                )}
              </span>
            ))}
          </div>
        ))}
        <div className={cn("flex flex-col gap-4", !d && "col-span-3")}>
          <span className="text-[15px] font-semibold">Get the app</span>
          <StoreBadges h={40} wrap />
        </div>
      </div>
      <div
        className={cn(
          "flex justify-between gap-4 border-t border-hairline py-6 text-[14px] text-stone",
          pad(d),
          d ? "items-center" : "flex-col",
        )}
      >
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>© 2026 {brand.name}</span>·<a href="#legal">Legal</a>·
          <a href="#legalTerms">Terms</a>·<a href="#legalPrivacy">Privacy</a>·
          <a href="#cookiePrefs">Cookies</a>·<a href="#sitemap">Sitemap</a>
        </span>
        <span className="flex items-center gap-5 font-semibold text-ink">
          <span className="flex items-center gap-1.5">
            <Globe className="size-4" />
            English (NG)
          </span>
          <span>NGN</span>
          {socials.map((I, i) => (
            <I key={i} className="size-[18px]" />
          ))}
        </span>
      </div>
    </footer>
  );
}
export function Site({
  children,
  foot = true,
  search = "inline",
  user,
  menu,
  mode = "rent",
  values,
  segActive,
  q,
  filters,
  hero,
}: {
  children: ReactNode;
  foot?: boolean;
  search?: "big" | "inline" | "none";
  user?: WebRole;
  menu?: boolean;
  hero?: ReactNode;
} & SearchProps) {
  const sp = {
    mode,
    ...(values ? { values } : {}),
    ...(q ? { q } : {}),
    ...(filters ? { filters } : {}),
  };
  const body = (
    <div className="relative flex flex-col bg-background">
      <SiteHeader search={search} {...sp} {...(user ? { user } : {})} {...(menu ? { menu } : {})} />
      {search === "big" && (
        <SearchHero
          mode={mode}
          {...(values ? { values } : {})}
          {...(segActive !== undefined ? { active: segActive } : {})}
        >
          {hero}
        </SearchHero>
      )}
      {children}
      {foot && <SiteFooter />}
    </div>
  );
  return user ? (
    <AccountRoleContext.Provider value={roleCtx[user]}>{body}</AccountRoleContext.Provider>
  ) : (
    body
  );
}
export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  const d = useD();
  return <section className={cn(pad(d), d ? "py-20" : "py-14", className)}>{children}</section>;
}

/* ---------- Signed-in web app shell ---------- */
export type WebRole = "tenant" | "yearly" | "shortlet" | "provider";
/** Dashboards hold only what people manage; searching, enquiring and booking happen on the website. */
const roleNav: Record<WebRole, [string, LucideIcon][]> = {
  tenant: [
    ["Bookings", CalendarDays],
    ["Saved", Heart],
    ["Service requests", Wrench],
    ["Messages", MessageSquare],
    ["Refer & earn", Gift],
    ["Profile", User],
  ],
  yearly: [
    ["Overview", LayoutGrid],
    ["Listings", Building2],
    ["Leads", Inbox],
    ["Messages", MessageSquare],
  ],
  shortlet: [
    ["Overview", LayoutGrid],
    ["Listings", Building2],
    ["Bookings", CalendarDays],
    ["Payouts", Wallet],
    ["Messages", MessageSquare],
  ],
  provider: [
    ["Dashboard", LayoutGrid],
    ["Requests", Inbox],
    ["Reviews", Star],
    ["Messages", MessageSquare],
  ],
};
const navLabel: Record<string, string> = { Overview: "Today", Dashboard: "Today" };
export const roleCtx: Record<WebRole, Role> = {
  tenant: "renter",
  yearly: "agent",
  shortlet: "shortlet",
  provider: "pro",
};
export const roleName: Record<WebRole, string> = {
  tenant: "Tenant",
  yearly: "Yearly agent",
  shortlet: "Shortlet agent",
  provider: "Service provider",
};
/** Sample people from the mobile screens: tenant Tunde, Yearly agent Olumide, Shortlet agent (host) Adaeze, provider Chinedu. */
export const roleUser: Record<WebRole, [string, string]> = {
  tenant: ["TA", "Tunde Adeyemi"],
  yearly: ["OB", "Olumide Bakare"],
  shortlet: ["AK", "Adaeze Kalu"],
  provider: ["CO", "Chinedu Okafor"],
};

export function App({
  role,
  active,
  title,
  sub,
  actions,
  children,
}: {
  role: WebRole;
  active: string;
  title: string;
  sub?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const d = useD();
  const [i] = roleUser[role];
  const nav = roleNav[role];
  const tenant = role === "tenant";
  const tabs = (
    <nav
      className={cn(
        "flex overflow-hidden",
        d ? "h-full gap-7" : "gap-5 border-t border-hairline px-6",
      )}
    >
      {nav.slice(0, d ? nav.length : 6).map(([x]) => (
        <span
          key={x}
          className={cn(
            "flex items-center whitespace-nowrap border-b-2 text-[15px] font-semibold",
            d ? "h-full" : "h-12",
            x === active ? "border-ink text-ink" : "border-transparent text-stone",
          )}
        >
          {navLabel[x] ?? x}
        </span>
      ))}
    </nav>
  );
  return (
    <AccountRoleContext.Provider value={roleCtx[role]}>
      <div className="flex min-h-[900px] flex-col bg-background">
        {tenant ? (
          <SiteHeader user="tenant" />
        ) : (
          <header className="relative z-10 flex flex-col border-b border-hairline bg-background">
            <div className={cn("flex h-[76px] items-center gap-6", d ? "px-10" : "px-6")}>
              <a href="#home" aria-label="Cribbay homepage">
                <Brand />
              </a>
              {d && <div className="flex h-full flex-1 justify-center">{tabs}</div>}
              <span className="ml-auto flex items-center gap-2">
                {d && (
                  <span className="flex h-11 items-center gap-2 rounded-[6px] px-4 text-[14px] font-semibold text-ink">
                    <ArrowLeftRight className="size-4" />
                    <a
                      href={
                        role === "shortlet"
                          ? "#menuShortlet"
                          : role === "yearly"
                            ? "#menuYearly"
                            : "#home"
                      }
                    >
                      Switch to browsing
                    </a>
                  </span>
                )}
                <span className="grid size-11 place-items-center rounded-[6px] text-ink">
                  <Bell className="size-5" />
                </span>
                <span className="flex h-12 items-center gap-3 rounded-[8px] border border-hairline pl-4 pr-1.5 shadow-elevated">
                  <Menu className="size-[18px] text-ink" />
                  <Avatar initials={i} size={34} />
                </span>
              </span>
            </div>
            {!d && tabs}
          </header>
        )}
        {tenant && (
          <div className={cn("h-14 border-b border-hairline bg-background", pad(d))}>{tabs}</div>
        )}
        <main
          className={cn(
            "flex min-w-0 flex-1 flex-col gap-8",
            tenant ? cn(pad(d), "py-10") : d ? "px-10 py-10" : "px-6 py-8",
          )}
        >
          <div className="flex items-end justify-between gap-6">
            <div className="flex min-w-0 flex-col gap-1.5">
              <h1
                className={cn(
                  "font-semibold tracking-[-0.03em] text-ink",
                  d ? "text-[32px] leading-[40px]" : "text-[26px] leading-[34px]",
                )}
              >
                {title}
              </h1>
              {sub && <span className="text-[15px] text-stone">{sub}</span>}
            </div>
            {actions && <span className="flex shrink-0 gap-3">{actions}</span>}
          </div>
          {children}
        </main>
      </div>
    </AccountRoleContext.Provider>
  );
}

/** Airbnb-host-style full-screen wizard: no dashboard chrome, one question per step, progress bar at the bottom. */
export function HostWizard({
  role = "yearly",
  at,
  total,
  title,
  sub,
  eyebrow,
  children,
  wide,
  next = "Next",
  back = true,
  draft,
  foot,
}: {
  role?: WebRole;
  at: number;
  total: number;
  title: ReactNode;
  sub?: ReactNode;
  eyebrow?: string;
  children: ReactNode;
  wide?: boolean;
  next?: string;
  back?: boolean;
  draft?: boolean;
  foot?: ReactNode;
}) {
  const d = useD();
  const steps = at >= 0;
  return (
    <AccountRoleContext.Provider value={roleCtx[role]}>
      <div className="flex min-h-[900px] flex-col bg-background">
        <header className={cn("flex h-[84px] items-center justify-between", pad(d))}>
          <span className="grid size-10 place-items-center rounded-[8px] bg-primary-soft">
            <Logo size={26} />
          </span>
          <span className="flex items-center gap-3">
            {draft && (
              <span className="mr-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-success">
                <CheckIcon className="size-4" />
                Draft saved
              </span>
            )}
            <B sm v="line">
              Questions?
            </B>
            <B sm v="line">
              Save & exit
            </B>
          </span>
        </header>
        <main
          className={cn(
            "mx-auto flex w-full flex-1 flex-col gap-8 py-12",
            wide ? "max-w-[880px]" : "max-w-[640px]",
            !d && "px-10",
          )}
        >
          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-stone">
              {eyebrow ?? (steps ? `Step ${at + 1} of ${total}` : "")}
            </span>
            <h1
              className={cn(
                "font-semibold tracking-[-0.03em] text-ink",
                d ? "text-[36px] leading-[44px]" : "text-[30px] leading-[38px]",
              )}
            >
              {title}
            </h1>
            {sub && <P>{sub}</P>}
          </div>
          {children}
        </main>
        <footer className="flex flex-col">
          {steps && (
            <div className="flex h-1.5 gap-1.5">
              {Array.from({ length: total }, (_, k) => (
                <span key={k} className={cn("flex-1", k <= at ? "bg-ink" : "bg-hairline")} />
              ))}
            </div>
          )}
          <div
            className={cn(
              "flex h-[88px] items-center justify-between border-t border-hairline",
              pad(d),
            )}
          >
            {foot ?? (
              <>
                {back ? (
                  <span className="text-[16px] font-semibold text-ink underline underline-offset-4">
                    Back
                  </span>
                ) : (
                  <span />
                )}
                <B>{next}</B>
              </>
            )}
          </div>
        </footer>
      </div>
    </AccountRoleContext.Provider>
  );
}

/* ---------- Service provider card (Fresha-style), people and figures from the mobile screens ---------- */
export type Provider = {
  i: string;
  name: string;
  trade: string;
  rating: string;
  jobs: number;
  dist?: string;
  sponsored?: boolean;
  img: string;
};
export const webProviders: Provider[] = [
  {
    i: "CO",
    name: "Chinedu Okafor",
    trade: "Plumbing",
    rating: "4.9",
    jobs: 212,
    dist: "2.1 km",
    sponsored: true,
    img: kitchenImg.url,
  },
  {
    i: "SH",
    name: "Sparkle Home Co.",
    trade: "Cleaning",
    rating: "4.8",
    jobs: 540,
    img: livingImg.url,
  },
  {
    i: "BV",
    name: "Bright Volt Ltd",
    trade: "Electrical",
    rating: "4.7",
    jobs: 168,
    img: interiorImg.url,
  },
  {
    i: "IN",
    name: "Ifeoma Nwosu",
    trade: "Painting",
    rating: "4.9",
    jobs: 94,
    img: bedroomImg.url,
  },
  {
    i: "MP",
    name: "Musa Plumbing Ltd",
    trade: "Plumbing",
    rating: "4.8",
    jobs: 140,
    dist: "3.4 km",
    img: estateImg.url,
  },
  {
    i: "EW",
    name: "Emeka Waterworks",
    trade: "Plumbing",
    rating: "4.7",
    jobs: 88,
    dist: "5.0 km",
    img: streetImg.url,
  },
];
export function ProviderCard({ p, saved }: { p: Provider; saved?: boolean }) {
  return (
    <div
      data-provider-card
      className="flex min-w-0 flex-col overflow-hidden rounded-[8px] border border-hairline bg-background"
    >
      <div className="relative">
        <img
          src={p.img}
          alt={`${p.name} work`}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover"
        />
        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95">
          <Heart className={cn("size-[18px]", saved ? "fill-primary text-primary" : "text-ink")} />
        </span>
        <span className="absolute left-3 top-3">
          {p.sponsored ? (
            <span className="inline-flex h-7 items-center rounded-[4px] bg-background/95 px-2.5 text-[12px] font-semibold text-ink">
              Sponsored
            </span>
          ) : (
            <IdVerified onPhoto />
          )}
        </span>
        <span className="absolute -bottom-8 left-5 rounded-full ring-4 ring-background">
          <Avatar initials={p.i} size={64} />
        </span>
      </div>
      <div className="flex flex-col gap-3 px-5 pb-5 pt-11">
        <div className="flex flex-col gap-1">
          <span className="truncate text-[17px] font-semibold tracking-[-0.01em] text-ink">
            {p.name}
          </span>
          <span className="tnum flex items-center gap-1.5 truncate text-[14px] text-stone">
            <Star className="size-3.5 fill-ink text-ink" />
            <b className="font-semibold text-ink">{p.rating}</b> · {p.trade} · {p.jobs} jobs
            {p.dist && ` · ${p.dist}`}
          </span>
        </div>
        {p.sponsored && <IdVerified />}
        <div className="grid grid-cols-2 gap-2 border-t border-hairline pt-4">
          {p.i === "CO" ? (
            <a href="#provider">
              <B sm className="w-full" v="line">
                Profile
              </B>
            </a>
          ) : (
            <B sm v="line">
              Profile
            </B>
          )}
          <B sm>Request</B>
        </div>
      </div>
    </div>
  );
}

/* ---------- Admin shell ---------- */
export const adminPages: [string, LucideIcon][] = [
  ["Dashboard overview", BarChart3],
  ["User management", Users],
  ["Property management", Building2],
  ["Service provider management", Wrench],
  ["Verification & trust", ShieldCheck],
  ["Subscriptions & payments", CreditCard],
  ["Refunds & booking disputes", RotateCcw],
  ["Referrals, earnings & withdrawals", Gift],
  ["Advertising management", Megaphone],
  ["Reviews, messages & notifications", MessageSquare],
  ["Content & Categories", MessageSquare],
  ["Platform Settings", ShieldCheck],
];
const adminGroups: [string, number[]][] = [
  ["", [0]],
  ["Manage", [1, 2, 3, 4]],
  ["Money", [5, 6, 7]],
  ["Engage", [8, 9]],
  ["Manage platform", [10, 11]],
];
const adminShort: Record<string, string> = {
  "Service provider management": "Service providers",
  "Verification & trust": "Verification & trust",
  "Refunds & booking disputes": "Refunds & disputes",
  "Referrals, earnings & withdrawals": "Referrals & withdrawals",
  "Reviews, messages & notifications": "Reviews & messages",
  "Subscriptions & payments": "Subscriptions & payments",
  "Property management": "Properties",
  "User management": "Users",
  "Dashboard overview": "Overview",
  "Advertising management": "Advertising",
};
const adminBadge: Record<number, string> = { 4: "38", 6: "6", 7: "52" };
export function Admin({
  active,
  sub,
  actions,
  children,
}: {
  active: string;
  sub?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const d = useD();
  return (
    <div className="flex min-h-[1000px] bg-paper">
      <aside
        className={cn(
          "flex shrink-0 flex-col bg-ink py-5 text-primary-foreground",
          d ? "w-[264px] px-3" : "w-[72px] items-center px-2",
        )}
      >
        <span className={cn("mb-6 flex items-center gap-2.5", d && "px-3")}>
          <span className="grid size-9 place-items-center rounded-[8px] bg-background">
            <Logo size={22} />
          </span>
          {d && (
            <span className="flex flex-col">
              <span className="text-[16px] font-bold tracking-[-0.01em]">{brand.name}</span>
              <span className="text-[11px] text-primary-foreground/55">Admin console</span>
            </span>
          )}
        </span>
        {d && (
          <span className="mx-1 mb-5 flex h-10 items-center gap-2 rounded-[6px] bg-ink-2 px-3 text-[13px] text-primary-foreground/60">
            <Search className="size-4" />
            Jump to…
            <span className="ml-auto flex items-center gap-0.5 rounded-[4px] border border-ink-line px-1.5 text-[11px]">
              <Command className="size-3" />K
            </span>
          </span>
        )}
        <nav className="flex flex-1 flex-col gap-5">
          {adminGroups.map(([g, ids]) => (
            <div key={g || "top"} className="flex flex-col gap-0.5">
              {g && d && (
                <span className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-foreground/40">
                  {g}
                </span>
              )}
              {ids.map((id) => {
                const pg = adminPages[id];
                if (!pg) return null;
                const [x, Ic] = pg;
                const on = x === active;
                return (
                  <a
                    href={id === 10 ? "#content" : id === 11 ? "#platform" : "#ad" + (id + 1)}
                    aria-label={x}
                    key={x}
                    className={cn(
                      "relative flex h-10 items-center gap-3 rounded-[6px] text-[14px] font-medium",
                      d ? "px-3" : "w-11 justify-center",
                      on ? "bg-ink-2 text-primary-foreground" : "text-primary-foreground/65",
                    )}
                  >
                    {on && (
                      <span className="absolute -left-3 top-2 h-6 w-[3px] rounded-r-full bg-background" />
                    )}
                    <Ic className="size-[18px] shrink-0" strokeWidth={1.7} />
                    {d && <span className="truncate">{adminShort[x] ?? x}</span>}
                    {d && adminBadge[id] && (
                      <span className="tnum ml-auto rounded-[4px] bg-background/12 px-1.5 text-[11px] font-semibold">
                        {adminBadge[id]}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          ))}
        </nav>
        <span
          className={cn(
            "mt-6 flex items-center gap-3 border-t border-ink-line pt-4",
            d ? "px-3" : "",
          )}
        >
          <Avatar initials="OB" size={34} />
          {d && (
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[13px] font-semibold">Olumide Bello</span>
              <span className="text-[11px] text-primary-foreground/55">Super admin</span>
            </span>
          )}
          {d && <Settings className="ml-auto size-4 text-primary-foreground/60" />}
        </span>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className={cn(
            "flex h-16 items-center gap-4 border-b border-hairline bg-background",
            d ? "px-8" : "px-6",
          )}
        >
          <span className="flex items-center gap-1.5 text-[13px] text-stone">
            Admin
            <ChevronRight className="size-3.5" />
            <span className="font-semibold text-ink">{adminShort[active] ?? active}</span>
            {sub && (
              <>
                <ChevronRight className="size-3.5" />
                <span className="text-ink">{sub}</span>
              </>
            )}
          </span>
          <span className="ml-auto flex items-center gap-2">
            {d && (
              <span className="flex h-10 w-[300px] items-center gap-2.5 rounded-[6px] border border-hairline bg-paper px-3.5 text-[13px] text-stone">
                <Search className="size-4" />
                Search users, listings, bookings
                <span className="ml-auto rounded-[4px] border border-hairline bg-background px-1.5 text-[11px]">
                  ⌘K
                </span>
              </span>
            )}
            <span className="grid size-10 place-items-center rounded-[6px] border border-hairline">
              <CircleHelp className="size-[18px]" />
            </span>
            <span className="relative grid size-10 place-items-center rounded-[6px] border border-hairline">
              <Bell className="size-[18px]" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-background" />
            </span>
          </span>
        </header>
        <main className={cn("flex min-w-0 flex-col gap-8", d ? "px-8 py-8" : "px-6 py-7")}>
          <div className="flex items-end justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
              <h1
                className={cn(
                  "font-semibold tracking-[-0.03em] text-ink",
                  d ? "text-[28px] leading-[36px]" : "text-[24px] leading-[32px]",
                )}
              >
                {sub ?? active}
              </h1>
              <span className="text-[14px] text-stone">
                {sub ? active : "Static admin view · sample data"}
              </span>
            </div>
            <span className="flex shrink-0 gap-2">
              {actions}
              <B sm v="ink" icon={Plus}>
                New
              </B>
            </span>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
export function Block({
  title,
  note,
  right,
  children,
}: {
  title: string;
  note?: string;
  right?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">{title}</h2>
          {note && <span className="text-[13px] text-stone">{note}</span>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}
export { Lock };
