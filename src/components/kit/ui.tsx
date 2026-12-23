import { Fragment, type ReactNode } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  Heart,
  BadgeCheck,
  Home,
  ShieldCheck,
  Briefcase,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Check,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatform } from "@/lib/platform";
import type { Listing } from "@/lib/listings";
import mark from "@/assets/landech-mark.png.asset.json";
import avatarTunde from "@/assets/avatar-tunde.jpg.asset.json";
import avatarOlumide from "@/assets/avatar-olumide.jpg.asset.json";
import avatarChinedu from "@/assets/avatar-chinedu.jpg.asset.json";
import avatarAdaeze from "@/assets/avatar-adaeze.jpg.asset.json";
import avatarAmaka from "@/assets/avatar-amaka.jpg.asset.json";
import avatarBayo from "@/assets/avatar-bayo.jpg.asset.json";

const avatarPool = [
  avatarTunde.url,
  avatarOlumide.url,
  avatarChinedu.url,
  avatarAdaeze.url,
  avatarAmaka.url,
  avatarBayo.url,
];
const avatarMap: Record<string, string> = {
  TA: avatarTunde.url,
  OB: avatarOlumide.url,
  CO: avatarChinedu.url,
  AK: avatarAdaeze.url,
  KR: avatarAdaeze.url,
  AE: avatarAmaka.url,
  CN: avatarAmaka.url,
  BL: avatarBayo.url,
};

export function avatarFor(initials: string): string {
  const key = initials.trim().toUpperCase();
  if (avatarMap[key]) return avatarMap[key];
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return avatarPool[hash % avatarPool.length]!;
}

export function Logo({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <img
      src={mark.url}
      alt="Cribbay"
      width={size}
      height={size}
      className={cn("object-contain", className)}
      style={{ width: size, height: size }}
    />
  );
}

/** Native Naira sign: inherits the amount's font, weight, colour and baseline. */
export function Naira({ className, scale = 1 }: { className?: string; scale?: number }) {
  return (
    <span
      className={cn("shrink-0 font-naira", className)}
      style={scale === 1 ? undefined : { fontSize: `${scale}em` }}
    >
      ₦
    </span>
  );
}

export function TopBar({
  title,
  right,
  large,
  back = true,
  subtitle,
}: {
  title?: string;
  right?: ReactNode;
  large?: boolean;
  back?: boolean;
  subtitle?: string;
}) {
  const p = usePlatform();
  const Back = p === "ios" ? ChevronLeft : ArrowLeft;
  if (p === "ios") {
    return (
      <div className="shrink-0 px-5">
        <div className="relative flex h-11 items-center justify-between">
          {back ? (
            <span className="-ml-2 flex items-center text-primary">
              <Back className="size-7" />
            </span>
          ) : (
            <span />
          )}
          {!large && title && (
            <span className="absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-[17px] font-semibold">
              {title}
            </span>
          )}
          <div className="flex items-center gap-3">{right}</div>
        </div>
        {large && title && (
          <h1 className="truncate pb-2 pt-1 text-[34px] font-bold leading-[42px] tracking-[-0.035em]">
            {title}
          </h1>
        )}
        {subtitle && <p className="pb-2 text-[14px] text-muted-foreground">{subtitle}</p>}
      </div>
    );
  }
  return (
    <div className="shrink-0 px-4">
      <div className="flex h-16 items-center gap-2">
        {back && (
          <span className="grid size-12 place-items-center rounded-full">
            <Back className="size-6" />
          </span>
        )}
        {title && (
          <span
            className={cn(
              "min-w-0 flex-1 truncate font-semibold",
              large ? "text-[24px]" : "text-[20px]",
              !back && "pl-1",
            )}
          >
            {title}
          </span>
        )}
        {!title && <span className="flex-1" />}
        <div className="flex items-center gap-1">{right}</div>
      </div>
      {subtitle && <p className="px-1 pb-2 text-[14px] text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function TabBar({
  items,
  active,
}: {
  items: { icon: LucideIcon; label: string }[];
  active: number;
}) {
  const p = usePlatform();
  if (p === "ios") {
    return (
      <div className="relative z-20 flex h-[84px] shrink-0 justify-around border-t border-border/70 bg-background/90 px-2 pt-2.5 backdrop-blur-xl">
        {items.map((it, i) => (
          <div
            key={it.label}
            className={cn(
              "flex w-16 flex-col items-center gap-1",
              i === active ? "text-primary" : "text-muted-foreground/70",
            )}
          >
            <it.icon className="size-6" strokeWidth={i === active ? 2 : 1.6} />
            <span className="text-[10px] font-semibold tracking-[0.01em]">{it.label}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="relative z-20 flex h-[92px] shrink-0 justify-around bg-secondary px-2 pt-3">
      {items.map((it, i) => (
        <div key={it.label} className="flex w-20 flex-col items-center gap-1">
          <div
            className={cn(
              "flex h-8 w-16 items-center justify-center rounded-full",
              i === active && "bg-primary-soft text-primary",
            )}
          >
            <it.icon className={cn("size-6", i !== active && "text-muted-foreground")} />
          </div>
          <span
            className={cn(
              "text-[12px] font-semibold",
              i === active ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

type BtnVariant = "primary" | "secondary" | "ghost" | "destructive" | "outline";
export function Button({
  variant = "primary",
  children,
  className,
  icon: Icon,
  size = "lg",
  disabled,
}: {
  variant?: BtnVariant;
  children: ReactNode;
  className?: string;
  icon?: LucideIcon;
  size?: "lg" | "md" | "sm";
  disabled?: boolean;
}) {
  const p = usePlatform();
  const v: Record<BtnVariant, string> = {
    primary: "bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_var(--primary)]",
    secondary: "bg-primary-soft text-primary",
    ghost: "text-primary",
    outline: "border border-border bg-background text-foreground",
    destructive: "bg-destructive text-destructive-foreground",
  };
  const s = {
    lg: "h-14 px-6 text-[16px]",
    md: "h-12 px-5 text-[15px]",
    sm: "h-9 px-4 text-[14px]",
  }[size];
  return (
    <div
      className={cn(
        "flex select-none items-center justify-center gap-2 font-semibold",
        p === "ios" ? "rounded-[16px]" : "rounded-full",
        v[variant],
        s,
        disabled && "opacity-40",
        className,
      )}
    >
      {Icon && <Icon className="size-5 shrink-0" />}
      <span className="truncate">{children}</span>
    </div>
  );
}

export function Field({
  label,
  value,
  placeholder,
  icon: Icon,
  trailing,
  state,
  hint,
  prefix,
  className,
}: {
  label?: string;
  value?: string;
  placeholder?: string;
  icon?: LucideIcon;
  trailing?: ReactNode;
  state?: "focus" | "error" | "success";
  hint?: string;
  prefix?: string;
  className?: string;
}) {
  const p = usePlatform();
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && <span className="text-[13px] font-semibold text-muted-foreground">{label}</span>}
      <div
        className={cn(
          "flex h-14 items-center gap-3 px-4",
          p === "ios"
            ? "rounded-[16px] border border-transparent bg-muted"
            : "rounded-[12px] border bg-background",
          state === "focus" && "border-primary-bright bg-background ring-4 ring-primary-soft",
          state === "error" && "border-destructive bg-background ring-4 ring-destructive-soft",
        )}
      >
        {Icon && <Icon className="size-5 shrink-0 text-subtle" />}
        {prefix && (
          <span className="flex shrink-0 items-center gap-2 border-r pr-3 text-[16px] font-medium">
            {prefix}
          </span>
        )}
        <span
          className={cn(
            "min-w-0 flex-1 truncate text-[16px]",
            value ? "text-foreground" : "text-subtle",
          )}
        >
          {value ?? placeholder}
        </span>
        {trailing}
      </div>
      {hint && (
        <span
          className={cn(
            "text-[12px]",
            state === "error"
              ? "text-destructive"
              : state === "success"
                ? "text-success"
                : "text-muted-foreground",
          )}
        >
          {hint}
        </span>
      )}
    </div>
  );
}

export function Chip({
  active,
  children,
  icon: Icon,
}: {
  active?: boolean;
  children: ReactNode;
  icon?: LucideIcon;
}) {
  const p = usePlatform();
  return (
    <span
      className={cn(
        "flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap px-4 text-[14px] font-semibold",
        p === "ios" ? "rounded-full" : "rounded-[8px]",
        active ? "bg-foreground text-background" : "bg-muted text-foreground",
      )}
    >
      {active && p === "android" && <Check className="size-4" />}
      {Icon && <Icon className="size-4" />}
      {children}
    </span>
  );
}

export type PillTone = "direct" | "agent" | "success" | "warning" | "error" | "neutral" | "info";
export function Pill({
  tone,
  children,
  onPhoto,
}: {
  tone: PillTone;
  children?: ReactNode;
  onPhoto?: boolean;
}) {
  const map: Record<PillTone, [string, LucideIcon | null, string]> = {
    direct: ["bg-success-soft text-success", Home, "Agent · property owner"],
    agent: ["bg-primary-soft text-primary", ShieldCheck, "Verified Agent"],
    success: ["bg-success-soft text-success", null, ""],
    warning: ["bg-warning-soft text-warning", null, ""],
    error: ["bg-destructive-soft text-destructive", null, ""],
    neutral: ["bg-muted text-muted-foreground", null, ""],
    info: ["bg-primary-soft text-primary", Briefcase, ""],
  };
  const [cls, Icon, def] = map[tone];
  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-[12px] font-semibold",
        onPhoto ? "bg-background/95 text-foreground shadow-elevated backdrop-blur" : cls,
      )}
    >
      {Icon && (
        <Icon
          className={cn(
            "size-3.5",
            onPhoto && (tone === "direct" ? "text-success" : "text-primary"),
          )}
          strokeWidth={2}
        />
      )}
      {children ?? def}
    </span>
  );
}

export function Facts({ l, className }: { l: Listing; className?: string }) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center gap-3 whitespace-nowrap text-[13px] text-muted-foreground",
        className,
      )}
    >
      <span className="flex items-center gap-1">
        <BedDouble className="size-4" />
        {l.beds} bd
      </span>
      <span className="flex items-center gap-1">
        <Bath className="size-4" />
        {l.baths} ba
      </span>
      <span className="tnum flex items-center gap-1">
        <Ruler className="size-4" />
        {l.sqm} m²
      </span>
    </div>
  );
}

export function SaveButton({ saved }: { saved?: boolean | undefined }) {
  return (
    <span className="grid size-9 place-items-center rounded-full bg-background/95 shadow-elevated">
      <Heart
        className={cn("size-[18px]", saved ? "fill-primary text-primary" : "text-foreground")}
      />
    </span>
  );
}

export function ListingCard({
  l,
  variant = "list",
  saved,
}: {
  l: Listing;
  variant?: "list" | "grid" | "compact" | "feature";
  saved?: boolean;
}) {
  if (variant === "compact") {
    return (
      <div className="flex gap-3">
        <img
          src={l.image}
          alt={l.title}
          loading="lazy"
          className="h-[88px] w-[104px] shrink-0 rounded-[16px] object-cover"
        />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
          <span className="truncate text-[15px] font-semibold">{l.title}</span>
          <span className="flex items-center gap-1 truncate text-[13px] text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            {l.area}
          </span>
          <span className="tnum text-[15px] font-bold">
            <Naira />
            {l.price}
            <span className="text-[12px] font-medium text-muted-foreground">{l.period}</span>
          </span>
        </div>
      </div>
    );
  }
  if (variant === "grid") {
    return (
      <div className="flex min-w-0 flex-col gap-2">
        <div className="relative">
          <img
            src={l.image}
            alt={l.title}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[20px] object-cover"
          />
          <div className="absolute right-2 top-2">
            <SaveButton saved={saved} />
          </div>
        </div>
        <span className="tnum text-[15px] font-bold">
          <Naira />
          {l.price}
          <span className="text-[12px] font-medium text-muted-foreground">{l.period}</span>
        </span>
        <span className="-mt-1.5 truncate text-[13px] text-muted-foreground">{l.area}</span>
      </div>
    );
  }
  const feature = variant === "feature";
  return (
    <div className={cn("flex flex-col gap-3", feature && "w-[280px] shrink-0")}>
      <div className="relative">
        <img
          src={l.image}
          alt={l.title}
          loading="lazy"
          className={cn(
            "w-full rounded-[22px] object-cover",
            feature ? "aspect-[4/3]" : "aspect-[16/10]",
          )}
        />
        <div className="absolute left-3 top-3">
          <Pill tone={l.badge} onPhoto />
        </div>
        <div className="absolute right-3 top-3">
          <SaveButton saved={saved} />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="truncate text-[16px] font-semibold tracking-[-0.01em]">{l.title}</span>
        </div>
        <span className="flex items-center gap-1 truncate text-[13px] text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" />
          {l.area}
        </span>
        <div
          className={cn(
            "mt-1 flex justify-between gap-3",
            feature ? "flex-col items-start gap-1.5" : "items-center",
          )}
        >
          <span className="tnum whitespace-nowrap text-[18px] font-bold tracking-[-0.02em]">
            <Naira />
            {l.price}
            <span className="text-[13px] font-medium text-muted-foreground">{l.period}</span>
          </span>
          <Facts l={l} />
        </div>
      </div>
    </div>
  );
}

export function Section({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between px-5">
        <h2 className="text-[20px] font-bold tracking-[-0.025em]">{title}</h2>
        {action && <span className="text-[14px] font-semibold text-primary">{action}</span>}
      </div>
      {children}
    </div>
  );
}

export function IconTile({
  icon: Icon,
  tone = "primary",
  size = 56,
}: {
  icon: LucideIcon;
  tone?: "primary" | "success" | "error" | "warning";
  size?: number;
}) {
  const t = {
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    error: "bg-destructive-soft text-destructive",
    warning: "bg-warning-soft text-warning",
  }[tone];
  return (
    <div
      className={cn("grid shrink-0 place-items-center rounded-[18px]", t)}
      style={{ width: size, height: size }}
    >
      <Icon className="size-[45%]" />
    </div>
  );
}

export function Toggle({ on }: { on?: boolean }) {
  const p = usePlatform();
  if (p === "ios")
    return (
      <span
        className={cn(
          "flex h-[31px] w-[51px] shrink-0 items-center rounded-full p-0.5",
          on ? "bg-success" : "bg-border",
        )}
      >
        <span
          className={cn("size-[27px] rounded-full bg-background shadow-elevated", on && "ml-auto")}
        />
      </span>
    );
  return (
    <span
      className={cn(
        "flex h-8 w-[52px] shrink-0 items-center rounded-full border-2 px-1",
        on ? "border-primary bg-primary" : "border-subtle bg-muted",
      )}
    >
      <span
        className={cn("rounded-full", on ? "ml-auto size-6 bg-background" : "size-4 bg-subtle")}
      />
    </span>
  );
}

export function Segmented({ items, active }: { items: string[]; active: number }) {
  const p = usePlatform();
  if (p === "ios") {
    return (
      <div className="flex h-9 rounded-[11px] bg-muted p-0.5">
        {items.map((it, i) => (
          <span
            key={it}
            className={cn(
              "flex flex-1 items-center justify-center rounded-[8px] text-[13px] font-semibold",
              i === active ? "bg-background shadow-elevated" : "text-muted-foreground",
            )}
          >
            {it}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-10 overflow-hidden rounded-full border border-subtle">
      {items.map((it, i) => (
        <span
          key={it}
          className={cn(
            "flex flex-1 items-center justify-center gap-1 border-l border-subtle text-[14px] font-semibold first:border-l-0",
            i === active && "bg-primary-soft text-primary",
          )}
        >
          {i === active && <Check className="size-4" />}
          {it}
        </span>
      ))}
    </div>
  );
}

export function Avatar({
  initials,
  size = 44,
  tone = "primary",
  fallback,
}: {
  initials: string;
  size?: number;
  tone?: "primary" | "muted";
  fallback?: boolean;
}) {
  if (fallback) {
    return (
      <div
        className={cn(
          "grid shrink-0 place-items-center rounded-full font-semibold",
          tone === "primary" ? "bg-primary-soft text-primary" : "bg-muted text-muted-foreground",
        )}
        style={{ width: size, height: size, fontSize: size * 0.36 }}
      >
        {initials}
      </div>
    );
  }
  return (
    <img
      src={avatarFor(initials)}
      alt={initials}
      width={size}
      height={size}
      loading="lazy"
      className="shrink-0 rounded-full bg-paper-deep object-cover ring-1 ring-hairline"
      style={{ width: size, height: size }}
    />
  );
}

/** Renders text, swapping every typed ₦ for the double-bar Naira mark. */
export function NairaText({ children }: { children: string }) {
  const parts = children.split("₦");
  return (
    <>
      {parts.map((t, i) => (
        <Fragment key={i}>
          {i > 0 && <Naira />}
          {t}
        </Fragment>
      ))}
    </>
  );
}
