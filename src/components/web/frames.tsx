import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Check,
  ChevronRight,
  ChevronLeft,
  CircleAlert,
  Hourglass,
  Info,
  Star,
  Gem,
  X,
  Minus,
  Plus,
  Upload,
  FileText,
  User,
  Lock,
  ShieldCheck,
  Bell,
  Gift,
  CircleHelp,
  Trash2,
  CalendarDays,
  Heart,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, NairaText } from "@/components/kit/ui";
import type { Listing } from "@/lib/listings";
import {
  App,
  Site,
  HostWizard,
  Brand,
  B,
  Card,
  H2,
  H3,
  P,
  Price,
  pad,
  useD,
  roleUser,
  roleName,
  type WebRole,
} from "./kit";

/* ---------- Web versions of the mobile parts (parts.tsx), same names and anatomy ---------- */
export type Tone = "success" | "error" | "wait" | "info";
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
export function Note({
  icon: I,
  tone = "info",
  children,
}: {
  icon?: LucideIcon;
  tone?: Tone;
  children: ReactNode;
}) {
  const Ic = I ?? Info;
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[6px] p-4 text-[14px] leading-[22px] text-ink",
        {
          info: "bg-primary-soft",
          wait: "bg-warning-soft",
          error: "bg-destructive-soft",
          success: "bg-success-soft",
        }[tone],
      )}
    >
      <Ic className={cn("mt-0.5 size-[18px] shrink-0", toneCls[tone].split(" ")[1])} />
      <span className="min-w-0 flex-1">{children}</span>
    </div>
  );
}
export type RowItem = {
  icon?: LucideIcon;
  t: ReactNode;
  s?: ReactNode;
  r?: ReactNode;
  danger?: boolean;
  chevron?: boolean;
};
export function Rows({ items, className }: { items: RowItem[]; className?: string }) {
  return (
    <Card p={false} className={cn("divide-y divide-hairline", className)}>
      {items.map((it, i) => {
        const I = it.icon;
        return (
          <div key={i} className="flex min-h-[68px] items-center gap-4 px-5 py-3">
            {I && (
              <I
                className={cn("size-5 shrink-0", it.danger ? "text-destructive" : "text-stone")}
                strokeWidth={1.8}
              />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span
                className={cn(
                  "truncate text-[15px] font-medium text-ink",
                  it.danger && "text-destructive",
                )}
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
    </Card>
  );
}
export function KV({
  rows,
  total,
  title,
}: {
  rows: [ReactNode, ReactNode][];
  total?: [ReactNode, ReactNode];
  title?: string;
}) {
  return (
    <Card className="flex flex-col gap-4">
      {title && <H3>{title}</H3>}
      {rows.map(([k, v], i) => (
        <div key={i} className="flex items-center justify-between gap-4 text-[15px]">
          <span className="text-stone">{k}</span>
          <span className="tnum text-right font-semibold text-ink">{v}</span>
        </div>
      ))}
      {total && (
        <div className="flex items-center justify-between gap-4 border-t border-hairline pt-4">
          <span className="text-[16px] font-semibold">{total[0]}</span>
          <span className="tnum text-right">{total[1]}</span>
        </div>
      )}
    </Card>
  );
}
export function Seg({
  items,
  at = 0,
  className,
}: {
  items: string[];
  at?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex w-fit rounded-[6px] bg-paper-deep p-1", className)}>
      {items.map((t, i) => (
        <span
          key={t}
          data-selected={i === at ? "true" : undefined}
          className={cn(
            "flex h-10 items-center justify-center whitespace-nowrap rounded-[4px] px-5 text-[14px] font-semibold",
            i === at ? "bg-background text-ink shadow-float" : "text-stone",
          )}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
export function Chip({
  on,
  icon: I,
  children,
}: {
  on?: boolean;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span
      data-selected={on ? "true" : undefined}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[4px] px-4 text-[14px] font-semibold",
        on ? "bg-ink text-primary-foreground" : "border border-hairline bg-background text-ink",
      )}
    >
      {I && <I className="size-4" />}
      {children}
    </span>
  );
}
export function Stars({ n = 5, size = "size-4" }: { n?: number; size?: string }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={cn(size, i <= n ? "fill-ink text-ink" : "text-hairline")} />
      ))}
    </span>
  );
}
export function Timeline({
  steps,
  tone = "ink",
}: {
  steps: readonly (readonly [string, string, boolean])[];
  tone?: "ink" | "success";
}) {
  const on = tone === "success" ? "bg-success" : "bg-ink";
  return (
    <Card className="flex flex-col">
      {steps.map(([t, s, done], i) => (
        <div key={t} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span
              className={cn(
                "grid size-7 place-items-center rounded-full",
                done ? cn(on, "text-primary-foreground") : "border-2 border-hairline",
              )}
            >
              {done && <Check className="size-4" strokeWidth={3} />}
            </span>
            {i < steps.length - 1 && (
              <span
                className={cn("w-0.5 flex-1", done ? on : "bg-hairline")}
                style={{ minHeight: 24 }}
              />
            )}
          </div>
          <div className="flex flex-col pb-5">
            <span className={cn("text-[15px] font-semibold", !done && "text-stone")}>{t}</span>
            {s && <span className="text-[13px] text-stone">{s}</span>}
          </div>
        </div>
      ))}
    </Card>
  );
}
export function Drop({
  icon: I = Upload,
  t,
  s,
  h = 96,
}: {
  icon?: LucideIcon;
  t: string;
  s?: string;
  h?: number;
}) {
  return (
    <div
      className="flex items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40 bg-background px-5"
      style={{ minHeight: h }}
    >
      <I className="size-5 text-stone" />
      <span className="flex flex-col">
        <span className="text-[15px] font-semibold text-ink">{t}</span>
        {s && <span className="text-[13px] text-stone">{s}</span>}
      </span>
    </div>
  );
}
export function FileRow({ name, sub }: { name: string; sub?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[6px] border border-hairline bg-background p-4">
      <span className="grid size-10 place-items-center rounded-[6px] bg-primary-soft text-primary">
        <FileText className="size-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[15px] font-semibold">{name}</span>
        {sub && <span className="text-[13px] text-stone">{sub}</span>}
      </span>
      <Check className="size-5 text-success" />
    </div>
  );
}
export function Counter({ t, s, v }: { t: string; s: string; v: number }) {
  return (
    <div className="flex items-center gap-4 py-5">
      <div className="flex flex-1 flex-col">
        <span className="text-[16px] font-semibold">{t}</span>
        <span className="text-[14px] text-stone">{s}</span>
      </div>
      <span
        className={cn(
          "grid size-10 place-items-center rounded-full border border-hairline",
          v === 0 && "opacity-40",
        )}
      >
        <Minus className="size-4" />
      </span>
      <span className="tnum w-6 text-center text-[17px] font-semibold">{v}</span>
      <span className="grid size-10 place-items-center rounded-full border border-stone/60">
        <Plus className="size-4" />
      </span>
    </div>
  );
}
export function Panel({
  k,
  v,
  sub,
  children,
  badge,
}: {
  k: string;
  v: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-[8px] bg-ink p-7 text-primary-foreground">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-[14px] text-primary-foreground/60">{k}</span>
          <span className="tnum font-price text-[44px] font-semibold leading-none tracking-[-0.03em]">
            {v}
          </span>
          {sub && <span className="text-[14px] text-primary-foreground/70">{sub}</span>}
        </div>
        {badge}
      </div>
      {children}
    </div>
  );
}
export function Bars({
  v,
  hi,
  h = 96,
  ink,
}: {
  v: number[];
  hi?: number;
  h?: number;
  ink?: boolean;
}) {
  return (
    <div className="flex items-end gap-2" style={{ height: h }}>
      {v.map((b, i) => (
        <span
          key={i}
          className={cn(
            "flex-1 rounded-[3px]",
            ink
              ? i === hi
                ? "bg-background"
                : "bg-ink-2"
              : i === hi
                ? "bg-ink"
                : "bg-primary-soft",
          )}
          style={{ height: `${b}%` }}
        />
      ))}
    </div>
  );
}
export function MiniStat({ icon: I, v, k }: { icon?: LucideIcon; v: ReactNode; k: string }) {
  return (
    <Card className="flex flex-col gap-5">
      {I && <I className="size-5 text-stone" />}
      <div className="flex flex-col gap-1">
        <span className="tnum font-price text-[28px] font-semibold leading-none tracking-[-0.02em]">
          {v}
        </span>
        <span className="text-[14px] text-stone">{k}</span>
      </div>
    </Card>
  );
}
export function Strength() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("h-1 flex-1 rounded-full", i < 3 ? "bg-success" : "bg-hairline")}
          />
        ))}
      </div>
      <span className="text-[13px] font-semibold text-success">Strong password</span>
    </div>
  );
}
export function Ticks({ on, children }: { on?: boolean; children: ReactNode }) {
  return (
    <span className="flex items-start gap-3 text-[14px] leading-[22px] text-stone">
      <span
        className={cn(
          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-[4px] border-2",
          on ? "border-ink bg-ink text-primary-foreground" : "border-hairline",
        )}
      >
        {on && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span>{children}</span>
    </span>
  );
}
/** Listing summary row, the web version of the mobile Row / StayRow. */
export function ListRow({
  img,
  t,
  s,
  right,
}: {
  img: string;
  t: ReactNode;
  s?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <Card p={false} className="flex items-center gap-4 p-3 pr-5">
      <img src={img} alt="" className="size-[72px] shrink-0 rounded-[6px] object-cover" />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-[15px] font-semibold">{t}</span>
        {s && <span className="truncate text-[13px] text-stone">{s}</span>}
      </span>
      {right}
    </Card>
  );
}
export const L = (l: Listing, right?: ReactNode) => (
  <ListRow img={l.image} t={l.title} s={l.area} {...(right ? { right } : {})} />
);
/** Month grid. `start` is the weekday offset (Mon = 0). */
export function Month({
  title,
  start,
  from,
  to,
  off = [],
  big,
}: {
  title: string;
  start: number;
  from?: number;
  to?: number;
  off?: number[];
  big?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-center text-[16px] font-semibold">{title}</span>
      <div className="grid grid-cols-7 text-center text-[12px] font-semibold text-stone">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {Array.from({ length: start }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
          const edge = d === from || d === to;
          const mid = from !== undefined && to !== undefined && d > from && d < to;
          return (
            <span
              key={d}
              className={cn(
                "tnum grid place-items-center text-[14px]",
                big ? "h-12" : "h-10",
                mid && "bg-paper-deep",
                d === from && "rounded-l-full bg-paper-deep",
                d === to && "rounded-r-full bg-paper-deep",
              )}
            >
              <span
                className={cn(
                  "grid size-10 place-items-center rounded-full",
                  edge && "bg-ink font-semibold text-primary-foreground",
                  off.includes(d) && "text-stone/60 line-through",
                )}
              >
                {d}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Page frames ---------- */
function Head({
  crumb,
  eyebrow,
  steps,
  title,
  sub,
  right,
}: {
  crumb?: string;
  eyebrow?: string;
  steps?: [number, number];
  title?: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
}) {
  if (!title && !crumb) return null;
  return (
    <div className="flex flex-col gap-4">
      {crumb && (
        <span className="flex items-center gap-2 text-[14px] font-semibold text-stone">
          <ChevronLeft className="size-4" />
          {crumb}
        </span>
      )}
      {steps && (
        <div className="flex max-w-[360px] gap-1.5">
          {Array.from({ length: steps[1] }, (_, i) => (
            <span
              key={i}
              className={cn("h-1 flex-1 rounded-full", i < steps[0] ? "bg-ink" : "bg-hairline")}
            />
          ))}
        </div>
      )}
      {(eyebrow || steps) && (
        <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-stone">
          {eyebrow ?? `Step ${steps?.[0]} of ${steps?.[1]}`}
        </span>
      )}
      {title && (
        <div className="flex items-end justify-between gap-6">
          <div className="flex min-w-0 flex-col gap-2">
            <H2>{title}</H2>
            {sub && <P className="max-w-[680px]">{sub}</P>}
          </div>
          {right}
        </div>
      )}
    </div>
  );
}
type PageProps = {
  crumb?: string;
  eyebrow?: string;
  steps?: [number, number];
  title?: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  side?: ReactNode;
  foot?: ReactNode;
  narrow?: boolean;
};
function Body({
  side,
  children,
  foot,
  narrow,
}: Pick<PageProps, "side" | "children" | "foot" | "narrow">) {
  const d = useD();
  const main = (
    <div className="flex min-w-0 flex-col gap-6">
      {children}
      {foot && <div className="flex flex-wrap items-center gap-3 pt-2">{foot}</div>}
    </div>
  );
  if (!side) return <div className={cn(narrow && "max-w-[720px]")}>{main}</div>;
  return (
    <div className={cn("grid items-start gap-10", d ? "grid-cols-[minmax(0,1fr)_380px]" : "")}>
      {main}
      <aside className={cn("flex flex-col gap-5", d && "sticky top-6")}>{side}</aside>
    </div>
  );
}
/** A page on the signed-in website (search, booking, enquiries live here, as on Airbnb). */
export function SitePage({ user = "tenant", ...p }: PageProps & { user?: WebRole }) {
  const d = useD();
  return (
    <Site user={user} search="none" foot={false}>
      <section
        className={cn(
          "flex min-h-[820px] flex-col gap-10 bg-background",
          pad(d),
          d ? "py-12" : "py-10",
        )}
      >
        <Head {...p} />
        <Body {...p} />
      </section>
    </Site>
  );
}
/** A page inside a hosting dashboard (agents and providers manage existing items here). */
export function DashPage({
  role,
  active,
  title,
  sub,
  actions,
  crumb,
  eyebrow,
  steps,
  ...p
}: PageProps & { role: WebRole; active: string; actions?: ReactNode }) {
  return (
    <App
      role={role}
      active={active}
      title={typeof title === "string" ? title : ""}
      {...(sub && typeof sub === "string" ? { sub } : {})}
      {...(actions ? { actions } : {})}
    >
      {(crumb || eyebrow || steps) && (
        <Head
          {...(crumb ? { crumb } : {})}
          {...(eyebrow ? { eyebrow } : {})}
          {...(steps ? { steps } : {})}
        />
      )}
      <Body {...p} />
    </App>
  );
}
/** Airbnb account area: account sections on the left, the chosen section on the right. */
const accountNav: [string, LucideIcon][] = [
  ["Profile", User],
  ["Settings", Lock],
  ["Identity", ShieldCheck],
  ["Notifications", Bell],
  ["Bookings", CalendarDays],
  ["Saved", Heart],
  ["Service requests", Wrench],
  ["Plan · Pro", Gem],
  ["Reviews", Star],
  ["Refer & earn", Gift],
  ["Help and support", CircleHelp],
  ["Delete account", Trash2],
];
const navFor = (user: WebRole) =>
  accountNav.filter(
    ([x]) =>
      (user === "tenant"
        ? x !== "Plan · Pro"
        : !["Bookings", "Saved", "Service requests"].includes(x)) &&
      (x !== "Plan · Pro" || user === "yearly" || user === "provider"),
  );
export function AccountPage({
  user = "tenant",
  active,
  ...p
}: PageProps & { user?: WebRole; active: string }) {
  const d = useD();
  const [i, name] = roleUser[user];
  const nav = navFor(user);
  return (
    <Site user={user} search="none" foot={false}>
      <section
        className={cn(
          "grid min-h-[820px] items-start gap-12 bg-background",
          pad(d),
          d ? "grid-cols-[280px_minmax(0,1fr)] py-12" : "py-10",
        )}
      >
        {d && (
          <nav className="flex flex-col gap-1">
            <span className="mb-5 flex items-center gap-3">
              <Avatar initials={i} size={48} />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[16px] font-semibold">{name}</span>
                <span className="text-[13px] text-stone">{roleName[user]}</span>
              </span>
            </span>
            {nav.map(([x, I]) => (
              <span
                key={x}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-[6px] px-3 text-[15px] font-medium",
                  x === active ? "bg-paper-deep font-semibold text-ink" : "text-stone",
                  x === "Delete account" && "text-destructive",
                )}
              >
                <I className="size-[18px]" strokeWidth={1.8} />
                {x}
              </span>
            ))}
          </nav>
        )}
        <div className="flex min-w-0 flex-col gap-10">
          <Head {...p} crumb={p.crumb ?? `Account · ${active}`} />
          <Body {...p} />
        </div>
      </section>
    </Site>
  );
}
/** Full-screen outcome, the web twin of the mobile Status template. */
export function Result({
  shell = "site",
  user = "tenant",
  active = "Today",
  tone,
  icon,
  title,
  text,
  children,
  primary,
  secondary,
}: {
  shell?: "site" | "app" | "auth";
  user?: WebRole;
  active?: string;
  tone: Tone;
  icon?: LucideIcon;
  title: string;
  text: string;
  children?: ReactNode;
  primary: string;
  secondary?: string;
}) {
  const I = icon ?? toneIcon[tone];
  const card = (
    <div className="mx-auto flex w-full max-w-[600px] flex-col gap-8 rounded-[8px] border border-hairline bg-background p-10 shadow-float">
      <span className={cn("grid size-20 place-items-center rounded-[8px]", toneCls[tone])}>
        <I className="size-9" strokeWidth={2.2} />
      </span>
      <div className="flex flex-col gap-3">
        <h2 className="text-[34px] font-semibold leading-[42px] tracking-[-0.03em]">{title}</h2>
        <p className="text-[17px] leading-7 text-stone">
          <NairaText>{text}</NairaText>
        </p>
      </div>
      {children && <div className="flex flex-col gap-3">{children}</div>}
      <div className="flex flex-col gap-2">
        <B className="w-full">{primary}</B>
        {secondary && (
          <B v="ghost" className="w-full">
            {secondary}
          </B>
        )}
      </div>
    </div>
  );
  if (shell === "app")
    return (
      <App role={user} active={active} title="">
        <div className="py-6">{card}</div>
      </App>
    );
  if (shell === "auth") return <AuthShell>{card}</AuthShell>;
  return (
    <Site user={user} search="none" foot={false}>
      <div className="flex min-h-[820px] items-start justify-center bg-paper px-10 py-20">
        {card}
      </div>
    </Site>
  );
}
/** Bottom sheets become Airbnb-style centred dialogs over the dimmed page. */
export function Modal({
  behind,
  title,
  children,
  foot,
  w = 568,
  top = 120,
  back,
}: {
  behind: ReactNode;
  title?: string;
  children: ReactNode;
  foot?: ReactNode;
  w?: number;
  top?: number;
  back?: boolean;
}) {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none">
        {behind}
      </div>
      <div className="absolute inset-0 z-30 bg-ink/45" />
      <div className="absolute inset-x-0 z-40 flex justify-center px-8" style={{ top }}>
        <div
          role="dialog"
          className="flex w-full flex-col overflow-hidden rounded-[8px] bg-background shadow-float"
          style={{ maxWidth: w }}
        >
          {title !== undefined && (
            <div className="relative flex h-16 shrink-0 items-center justify-center border-b border-hairline">
              <span className="absolute left-4 grid size-9 place-items-center rounded-[6px] text-ink">
                {back ? <ChevronLeft className="size-5" /> : <X className="size-5" />}
              </span>
              <span className="text-[16px] font-semibold">{title}</span>
            </div>
          )}
          <div className="flex flex-col gap-6 p-8">{children}</div>
          {foot && (
            <div className="flex items-center justify-between gap-3 border-t border-hairline px-8 py-5">
              {foot}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
/** A toast in the bottom-left corner of the page. */
export function Toast({
  behind,
  children,
  action,
}: {
  behind: ReactNode;
  children: ReactNode;
  action?: string;
}) {
  return (
    <div className="relative">
      {behind}
      <div className="absolute bottom-10 left-10 z-30 flex w-[420px] items-center gap-4 rounded-[8px] bg-ink p-4 pl-5 text-primary-foreground shadow-float">
        {children}
        {action && (
          <span className="ml-auto rounded-[4px] bg-background/10 px-3 py-1.5 text-[14px] font-semibold">
            {action}
          </span>
        )}
      </div>
    </div>
  );
}
/** Minimal header and a centred card, used by sign-up, sign-in and password recovery. */
export function AuthShell({ children }: { children: ReactNode }) {
  const d = useD();
  return (
    <div className="flex min-h-[900px] flex-col bg-paper">
      <header
        className={cn(
          "flex h-[84px] items-center justify-between border-b border-hairline bg-background",
          pad(d),
        )}
      >
        <Brand />
        <span className="flex items-center gap-6 text-[15px] font-semibold text-ink">
          <span>Help centre</span>
          <span className="text-stone">English (NG)</span>
        </span>
      </header>
      <main className="flex flex-1 items-start justify-center px-10 py-16">{children}</main>
    </div>
  );
}
export function AuthCard({
  title,
  back,
  steps,
  eyebrow,
  heading,
  sub,
  children,
  foot,
  w = 568,
}: {
  title: string;
  back?: boolean;
  steps?: [number, number];
  eyebrow?: string;
  heading?: ReactNode;
  sub?: ReactNode;
  children: ReactNode;
  foot?: ReactNode;
  w?: number;
}) {
  return (
    <AuthShell>
      <div
        className="flex w-full flex-col rounded-[8px] border border-hairline bg-background shadow-float"
        style={{ maxWidth: w }}
      >
        <div className="relative flex h-16 items-center justify-center border-b border-hairline">
          <span className="absolute left-5 grid size-9 place-items-center rounded-[6px] text-ink">
            {back ? <ChevronLeft className="size-5" /> : <X className="size-5" />}
          </span>
          <span className="text-[16px] font-semibold">{title}</span>
        </div>
        <div className="flex flex-col gap-7 p-8">
          {(heading || steps) && (
            <div className="flex flex-col gap-3">
              {steps && (
                <div className="flex gap-1.5">
                  {Array.from({ length: steps[1] }, (_, i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-1 flex-1 rounded-full",
                        i < steps[0] ? "bg-ink" : "bg-hairline",
                      )}
                    />
                  ))}
                </div>
              )}
              {(eyebrow || steps) && (
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-stone">
                  {eyebrow ?? `Step ${steps?.[0]} of ${steps?.[1]}`}
                </span>
              )}
              {heading && (
                <h1 className="text-[28px] font-semibold leading-[36px] tracking-[-0.03em]">
                  {heading}
                </h1>
              )}
              {sub && <p className="text-[15px] leading-6 text-stone">{sub}</p>}
            </div>
          )}
          {children}
          {foot && <div className="flex flex-col gap-3">{foot}</div>}
        </div>
      </div>
    </AuthShell>
  );
}
/** The full-screen listing / provider setup wizard. */
export const Wiz = HostWizard;
