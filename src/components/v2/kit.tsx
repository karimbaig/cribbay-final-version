import type { ReactNode } from "react";
import { ArrowLeft, ChevronLeft, BadgeCheck, Heart, LoaderCircle, Gem } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatform } from "@/lib/platform";
import { Device } from "@/components/kit/Device";
import { Avatar, Naira } from "@/components/kit/ui";
import { canSubscribe, useAccountRole } from "@/lib/account-role";
import type { Listing } from "@/lib/listings";

/** Version 2 "Ink & Paper": warm paper surfaces, deep ink panels, editorial type, floating controls. */
export function Phone({
  n,
  label,
  ink,
  children,
}: {
  n: string;
  label: string;
  ink?: boolean;
  children: ReactNode;
}) {
  const provider = useAccountRole() === "pro" && /^14[0-7]/.test(n);
  return (
    <Device
      n={provider ? "P" + n : n}
      label={provider ? "Service provider · " + label : label}
      dark={!!ink}
      surface={ink ? "bg-ink text-primary-foreground" : "bg-paper text-ink"}
    >
      {children}
    </Device>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn("text-[12px] font-semibold uppercase tracking-[0.14em] text-stone", className)}
    >
      {children}
    </span>
  );
}

export function Display({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={cn("text-[34px] font-semibold leading-[40px] tracking-[-0.035em]", className)}>
      {children}
    </h1>
  );
}

export function Price({
  value,
  period,
  className,
  size = "text-[17px]",
  lead,
}: {
  value: string;
  period?: string;
  className?: string;
  size?: string;
  lead?: boolean;
}) {
  return (
    <span
      className={cn(
        "tnum whitespace-nowrap font-price font-semibold tracking-[-0.02em]",
        lead && "ml-[0.3em]",
        size,
        className,
      )}
    >
      <Naira />
      {value}
      {period && <span className="ml-0.5 text-[0.72em] font-medium text-stone">{period}</span>}
    </span>
  );
}

export function Round({
  icon: Icon,
  tone = "paper",
  className,
  back,
}: {
  icon: LucideIcon;
  tone?: "paper" | "ink" | "glass" | "line";
  className?: string;
  back?: boolean;
}) {
  const t = {
    paper: "bg-background text-ink shadow-float",
    ink: "bg-ink text-primary-foreground",
    glass: "bg-background/90 text-ink",
    line: "border border-hairline text-ink",
  }[tone];
  return (
    <span
      data-back={back ? "" : undefined}
      className={cn("grid size-11 shrink-0 place-items-center rounded-[6px]", t, className)}
    >
      <Icon className="size-[19px]" />
    </span>
  );
}

export function Back({ tone = "line" }: { tone?: "paper" | "ink" | "glass" | "line" }) {
  const p = usePlatform();
  return <Round icon={p === "ios" ? ChevronLeft : ArrowLeft} tone={tone} back />;
}

export function Nav({
  title,
  right,
  tone,
}: {
  title?: string;
  right?: ReactNode;
  tone?: "paper" | "ink" | "glass" | "line";
}) {
  const p = usePlatform();
  return (
    <div
      className={cn(
        "flex h-14 shrink-0 items-center gap-3 px-5",
        p === "ios" ? "justify-between" : "",
      )}
    >
      <Back tone={tone ?? "line"} />
      {title && (
        <span className={cn("truncate text-[16px] font-semibold", p === "android" && "flex-1")}>
          {title}
        </span>
      )}
      {right ?? (p === "ios" ? <span className="size-11" /> : null)}
    </div>
  );
}

export function Btn({
  children,
  variant = "ink",
  icon: Icon,
  className,
  state = "default",
}: {
  children: ReactNode;
  variant?: "ink" | "blue" | "paper" | "line" | "ghost";
  icon?: LucideIcon;
  className?: string;
  state?: "default" | "pressed" | "disabled" | "loading";
}) {
  const v = {
    ink: "bg-ink text-primary-foreground",
    blue: "bg-primary text-primary-foreground",
    paper: "bg-background text-ink",
    line: "border border-hairline text-ink",
    ghost: "text-ink",
  }[variant];
  return (
    <span
      data-btn={variant}
      className={cn(
        "flex h-14 w-full items-center justify-center gap-2 rounded-[6px] px-6 text-[16px] font-semibold",
        v,
        state === "pressed" && "opacity-80",
        state === "disabled" && "opacity-40",
        className,
      )}
    >
      {state === "loading" && <LoaderCircle className="size-5" />}
      {children}
      {Icon && state !== "loading" && <Icon className="size-5" />}
    </span>
  );
}

export function Input({
  label,
  value,
  placeholder,
  icon: Icon,
  trailing,
  state,
  hint,
}: {
  label: string;
  value?: string;
  placeholder?: string;
  icon?: LucideIcon;
  trailing?: ReactNode;
  state?: "focus" | "error" | "disabled";
  hint?: string;
}) {
  const p = usePlatform();
  return (
    <div className={cn("flex flex-col gap-1.5", state === "disabled" && "opacity-40")}>
      <div
        className={cn(
          "flex h-[60px] items-center gap-3 rounded-[6px] px-4",
          p === "ios" ? "bg-background" : "border border-hairline bg-transparent",
          state === "focus" && (p === "ios" ? "ring-2 ring-primary" : "border-2 border-primary"),
          state === "error" &&
            (p === "ios" ? "ring-2 ring-destructive" : "border-2 border-destructive"),
        )}
      >
        {Icon && <Icon className="size-5 shrink-0 text-stone" />}
        <div className="flex min-w-0 flex-1 flex-col">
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
          <span
            className={cn("truncate text-[15px]", value ? "font-medium text-ink" : "text-stone")}
          >
            {value ?? placeholder}
          </span>
        </div>
        {trailing}
      </div>
      {hint && (
        <span
          className={cn("px-1 text-[12px]", state === "error" ? "text-destructive" : "text-stone")}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

export function Tag({
  children,
  tone = "paper",
  icon: Icon,
}: {
  children: ReactNode;
  tone?: "paper" | "ink" | "blue" | "line" | "success";
  icon?: LucideIcon;
}) {
  const t = {
    paper: "bg-background text-ink",
    ink: "bg-ink text-primary-foreground",
    blue: "bg-primary-soft text-primary",
    line: "border border-hairline text-ink",
    success: "bg-success-soft text-success",
  }[tone];
  return (
    <span
      data-chip=""
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] px-3 text-[13px] font-semibold",
        t,
      )}
    >
      {Icon && <Icon className="size-4" />}
      {children}
    </span>
  );
}

/** Identity mark: every user who completed ID verification. Quiet, blue. Never a paid feature. */
export function IdVerified({ onPhoto, plain }: { onPhoto?: boolean; plain?: boolean }) {
  if (plain)
    return (
      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[12px] font-semibold text-primary">
        <BadgeCheck className="size-3.5" />
        ID verified
      </span>
    );
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-[4px] px-2.5 text-[12px] font-semibold",
        onPhoto ? "bg-background/95 text-primary" : "bg-primary-soft text-primary",
      )}
    >
      <BadgeCheck className="size-3.5" />
      ID verified
    </span>
  );
}

/** Paid plan badge: agents and service providers on Pro. Squarer ink tile with a gem, so it never reads as identity. */
export function ProBadge({ size = "md" }: { size?: "sm" | "md" }) {
  const role = useAccountRole();
  if (!canSubscribe(role)) return null;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[4px] bg-ink font-bold uppercase tracking-[0.12em] text-primary-foreground ring-1 ring-ink-2",
        size === "sm" ? "h-5 px-1.5 text-[10px]" : "h-7 px-2.5 text-[11px]",
      )}
    >
      <Gem className={size === "sm" ? "size-3" : "size-3.5"} strokeWidth={2.2} />
      Pro
    </span>
  );
}

/** Listing trust mark: the owner's identity is verified. */
export function Trust({ onPhoto }: { l?: Listing; onPhoto?: boolean }) {
  return <IdVerified {...(onPhoto ? { onPhoto } : {})} />;
}

export function Specs({ l, className }: { l: Listing; className?: string }) {
  return (
    <span
      className={cn(
        "tnum flex items-center gap-2 whitespace-nowrap text-[13px] text-stone",
        className,
      )}
    >
      <span>{l.beds} bd</span>
      <span className="size-1 rounded-full bg-current opacity-40" />
      <span>{l.baths} ba</span>
      <span className="size-1 rounded-full bg-current opacity-40" />
      <span>{l.sqm} m²</span>
    </span>
  );
}

/** Photo-first card: full-bleed image with a paper info slab that overlaps the photo. */
export function Stack({ l, h = 300, saved }: { l: Listing; h?: number; saved?: boolean }) {
  return (
    <div className="relative shrink-0 overflow-hidden rounded-[8px]" style={{ height: h }}>
      <img src={l.image} alt={l.title} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-x-3 top-3 flex items-center justify-between">
        <Trust l={l} onPhoto />
        <span className="grid size-9 place-items-center rounded-[6px] bg-background/95">
          <Heart className={cn("size-[18px]", saved && "fill-primary text-primary")} />
        </span>
      </div>
      <div className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-3 rounded-[6px] bg-background p-4">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate text-[14px] font-semibold">{l.title}</span>
          <span className="truncate text-[13px] text-stone">{l.area}</span>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <Price value={l.price} size="text-[18px]" className="font-bold" />
          <Specs l={l} className="text-[12px]" />
        </div>
      </div>
    </div>
  );
}

/** Vertical feed card (Zillow-style): swipeable photo with dots, details sit below the photo on a clean card. */
export function Feed({
  l,
  saved,
  compact,
  owner = false,
  tags = [],
  night,
  pro,
}: {
  l: Listing;
  saved?: boolean;
  compact?: boolean;
  owner?: boolean;
  tags?: string[];
  night?: boolean;
  pro?: boolean;
}) {
  return (
    <div className="flex shrink-0 flex-col overflow-hidden rounded-[8px] bg-background shadow-float">
      <div className="relative" style={{ height: compact ? 150 : 190 }}>
        <img src={l.image} alt={l.title} className="absolute inset-0 size-full object-cover" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {!tags.length && <Trust l={l} onPhoto />}
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-[4px] bg-background/95 px-2.5 py-1 text-[12px] font-semibold text-ink"
            >
              {t}
            </span>
          ))}
        </div>
        {!owner && (
          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95 text-ink">
            <Heart className={cn("size-[18px]", saved && "fill-primary text-primary")} />
          </span>
        )}
        <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cn(
                "rounded-full bg-background",
                i === 0 ? "h-1.5 w-4" : "size-1.5 opacity-60",
              )}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <Price
            value={night ? "85,000" : l.price}
            period={night ? "/night" : l.period}
            size="text-[18px]"
            className="font-bold"
          />
        </div>
        <span className="truncate text-[14px] text-stone">
          <span className="font-semibold text-ink">{l.title}</span> · {l.area}
        </span>
        {pro && (
          <span className="flex items-center gap-2 text-[13px] text-stone">
            <Avatar initials="KR" size={24} />
            <span className="font-semibold text-ink">Keystone Realty</span>
            <ProBadge size="sm" />
          </span>
        )}
        {!compact && (
          <>
            <div className="tnum flex gap-1.5">
              {[`${l.beds} bd`, `${l.baths} ba`, `${l.sqm} m²`].map((t) => (
                <span
                  key={t}
                  className="rounded-[4px] bg-paper-deep px-2.5 py-1 text-[12px] font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-1 flex h-11 items-center justify-center rounded-[6px] bg-ink text-[15px] font-semibold text-primary-foreground">
              {owner ? "This is your listing" : night ? "Check dates" : "Contact agent"}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

/** Horizontal row card for lists. */
export function Row({ l, right }: { l: Listing; right?: ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-[8px] bg-background p-2.5 pr-4">
      <img
        src={l.image}
        alt={l.title}
        className="size-[84px] shrink-0 rounded-[6px] object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-[14px] font-semibold">{l.title}</span>
        <span className="truncate text-[13px] text-stone">{l.area}</span>
        <Price value={l.price} period={l.period} size="text-[17px]" className="font-bold" />
      </div>
      {right}
    </div>
  );
}

/** Floating tab bar. iOS: frosted porcelain capsule with a tinted active slot. Android: Material 3 bar with an active indicator. */
export function Dock({
  items,
  active,
}: {
  items: { icon: LucideIcon; label: string }[];
  active: number;
}) {
  const p = usePlatform();
  if (p === "ios") {
    return (
      <div className="absolute inset-x-4 bottom-[26px] z-30">
        <div className="flex h-[64px] items-center rounded-[8px] border border-hairline bg-background/85 p-1.5 shadow-float backdrop-blur-xl">
          {items.map((it, i) => {
            const Icon = it.icon;
            const on = i === active;
            return (
              <span
                key={it.label}
                data-tab={it.label}
                className={cn(
                  "flex h-full flex-1 flex-col items-center justify-center gap-0.5 rounded-[6px]",
                  on ? "bg-primary-soft text-ink" : "text-stone",
                )}
              >
                <Icon className="size-[22px]" strokeWidth={on ? 2.1 : 1.6} />
                <span
                  className={cn("text-[10px] tracking-[0.01em]", on ? "font-bold" : "font-medium")}
                >
                  {it.label}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 flex h-[88px] items-start justify-around border-t border-hairline bg-background px-2 pt-3">
      {items.map((it, i) => {
        const Icon = it.icon;
        const on = i === active;
        return (
          <span
            key={it.label}
            data-tab={it.label}
            className="flex w-16 flex-col items-center gap-1"
          >
            <span
              className={cn(
                "grid h-8 w-16 place-items-center rounded-[6px]",
                on ? "bg-primary-soft text-ink" : "text-stone",
              )}
            >
              <Icon className="size-[22px]" strokeWidth={on ? 2.1 : 1.6} />
            </span>
            <span
              className={cn("text-[12px]", on ? "font-bold text-ink" : "font-medium text-stone")}
            >
              {it.label}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function Switch({ on }: { on?: boolean }) {
  const p = usePlatform();
  return p === "ios" ? (
    <span
      className={cn(
        "flex h-[31px] w-[51px] shrink-0 items-center rounded-full p-0.5",
        on ? "justify-end bg-primary" : "bg-paper-deep",
      )}
    >
      <span className="size-[27px] rounded-full bg-background shadow-float" />
    </span>
  ) : (
    <span
      className={cn(
        "flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 px-1",
        on ? "justify-end border-primary bg-primary" : "border-stone",
      )}
    >
      <span className={cn("rounded-full", on ? "size-6 bg-background" : "size-4 bg-stone")} />
    </span>
  );
}

export function Steps({ total, at }: { total: number; at: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn("h-1 flex-1 rounded-full", i <= at ? "bg-ink" : "bg-hairline")}
        />
      ))}
    </div>
  );
}
