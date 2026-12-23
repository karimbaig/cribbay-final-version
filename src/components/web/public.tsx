import { ReserveLink, usePreviewRole, Deposit, totalPrice, OwnerActions } from "../revision";
import { ServiceArt } from "../ServiceArt";
import { MarketNotice, PolicyCard } from "../v2/trust";
import type { ReactNode } from "react";
import {
  Search,
  MapPin,
  ShieldCheck,
  BadgeCheck,
  FileCheck2,
  Home,
  Users,
  Wrench,
  CalendarDays,
  Gift,
  Megaphone,
  Smartphone,
  Clock,
  Mail,
  Phone,
  ChevronDown,
  ChevronRight,
  Star,
  Lock,
  Eye,
  Gem,
  Check,
  X,
  BedDouble,
  Bath,
  Ruler,
  Wifi,
  Zap,
  Car,
  Droplets,
  Map as MapIcon,
  List,
  Heart,
  Share2,
  Grid3x3,
  ArrowRight,
  Fingerprint,
  Building2,
  Hourglass,
  Brush,
  Plug,
  Paintbrush,
  SearchX,
  KeyRound,
  Snowflake,
  Tv,
  MessageSquare,
  Flag,
  QrCode,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand, market } from "@/lib/brand";
import { listings } from "@/lib/listings";
import { Avatar } from "@/components/kit/ui";
import { proBenefits } from "@/components/v2/money";
import {
  Site,
  Wrap,
  StoreBadges,
  ProviderCard,
  webProviders,
  type WebRole,
  type Mode,
  webPhotos,
  Sw,
  H1,
  H2,
  H3,
  P,
  B,
  F,
  Card,
  Grid,
  PropCard,
  FilterRow,
  useD,
  pad,
  Eyebrow,
  Price,
  IdVerified,
  ProBadge,
  NairaText,
  Who,
} from "./kit";
import { Chip, Seg, Note, Rows } from "./frames";

const [l1, l2, l3, l4] = listings;
const all = [l4, l2, l1, l3, l2, l4, l3, l1];
const ph = webPhotos;
const gallery = [ph.living, ph.bedroom, ph.kitchen, ph.interior];

/** Airbnb-style page title area: no photo banner, just a clear heading under the header. */
function Hero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  children?: ReactNode;
}) {
  const d = useD();
  return (
    <section
      className={cn(
        "flex flex-col gap-4 border-b border-hairline bg-background",
        pad(d),
        d ? "py-16" : "py-12",
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <H1 className="max-w-[860px]">{title}</H1>
      <P className="max-w-[640px] text-[18px] leading-7">{text}</P>
      {children && <div className="pt-3">{children}</div>}
    </section>
  );
}
function Feature({ icon: I, t, s }: { icon: typeof Home; t: string; s: string }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="grid size-12 place-items-center rounded-[8px] bg-primary-soft text-primary">
        <I className="size-6" strokeWidth={1.6} />
      </span>
      <H3>{t}</H3>
      <P className="text-[15px] leading-6">{s}</P>
    </div>
  );
}
function Head({ e, t, s, right }: { e?: string; t: string; s?: string; right?: ReactNode }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6">
      <div className="flex max-w-[640px] flex-col gap-2">
        {e && <Eyebrow>{e}</Eyebrow>}
        <H2>{t}</H2>
        {s && <P>{s}</P>}
      </div>
      {right}
    </div>
  );
}
const Arrows = ({ more = "Show all" }: { more?: string }) => (
  <span className="flex shrink-0 items-center gap-4">
    <span className="text-[15px] font-semibold text-ink underline underline-offset-4">{more}</span>
    <span className="flex gap-2">
      {["‹", "›"].map((x, i) => (
        <span
          key={x}
          className={cn(
            "grid size-9 place-items-center rounded-full border border-hairline text-[18px]",
            i === 0 ? "text-stone/50" : "text-ink",
          )}
        >
          {x}
        </span>
      ))}
    </span>
  </span>
);

export type U = { user?: WebRole; menu?: boolean };
const u = ({ user, menu }: U) => ({ ...(user ? { user } : {}), ...(menu ? { menu } : {}) });

/* ---------- Home: the mobile Home screens (10, 10b, 29) on the web ---------- */
export const serviceTiles: [typeof Wrench, string, number][] = [
  [Wrench, "Plumbing", 48],
  [Brush, "Cleaning", 112],
  [Plug, "Electrical", 63],
  [Paintbrush, "Painting", 37],
];
/** Search suggestions and recent searches, opened under the search bar (mobile screen 10c). */
function Suggest() {
  const row = (I: typeof MapPin, t: string, s: string) => (
    <span key={t} className="flex items-center gap-4 rounded-[6px] px-4 py-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-paper text-ink">
        <I className="size-5" strokeWidth={1.8} />
      </span>
      <span className="flex flex-col text-left">
        <span className="text-[15px] font-semibold text-ink">{t}</span>
        <span className="text-[13px] text-stone">{s}</span>
      </span>
    </span>
  );
  return (
    <div
      data-suggest
      className="absolute left-1/2 top-[92px] z-20 flex w-full max-w-[560px] -translate-x-1/2 flex-col gap-1 rounded-[8px] border border-hairline bg-background p-3 text-left shadow-float"
    >
      {row(MapPin, "Lekki Phase 1", "Eti-Osa, Lagos")}
      {row(MapPin, "Lekki Gardens", "Ajah, Lagos")}
      {row(MapPin, "Lekki County Homes", "Ikota, Lagos")}
      <span className="flex items-center justify-between px-4 pb-1 pt-4">
        <Eyebrow>Recent</Eyebrow>
        <span className="text-[13px] font-semibold text-primary">Clear</span>
      </span>
      {row(Clock, "Wuse II · 3+ beds", "Rent · up to 7M")}
      {row(Clock, "Ikeja GRA · shortlet", "14–17 Dec · 2 guests")}
    </div>
  );
}
/* 1 */ export function HomePage({
  mode = "rent",
  suggest,
  ...props
}: U & { mode?: Mode; suggest?: boolean } = {}) {
  const d = useD();
  const tenant = props.user === "tenant";
  const active = usePreviewRole();
  const browsing = props.menu ? props.user : (active ?? props.user);
  const values = suggest
    ? ["Lekki"]
    : mode === "shortlet" && tenant
      ? ["", "14 – 17 Dec", "2 adults"]
      : undefined;
  return (
    <Site
      search="big"
      mode={mode}
      {...u(props)}
      {...(browsing ? { user: browsing } : {})}
      {...(values ? { values } : {})}
      {...(suggest ? { segActive: 0, hero: <Suggest /> } : {})}
    >
      {mode === "rent" && (
        <Wrap className={d ? "py-12" : "py-10"}>
          <Head t="Home services" right={<Arrows more="See all" />} />
          <Grid d={4} t={2} gap="gap-5">
            {serviceTiles.map(([I, t, n]) => (
              <div
                key={t}
                className="flex items-center gap-4 rounded-[8px] border border-hairline bg-background p-5"
              >
                <ServiceArt name={t} />
                <span className="flex flex-col">
                  <span className="text-[16px] font-semibold text-ink">{t}</span>
                  <span className="text-[14px] text-stone">{n} providers</span>
                </span>
              </div>
            ))}
          </Grid>
        </Wrap>
      )}
      {mode !== "shortlet" && (
        <Wrap className={d ? "py-12" : "py-10"}>
          <Head t="Yearly rentals: new and verified" right={<Arrows />} />
          <Grid d={4} t={2} gap="gap-x-6 gap-y-10">
            {[l1, l2, l3, l4].map((l, i) => (
              <a
                className="min-w-0"
                key={i}
                href={browsing === "yearly" && i === 0 ? "#ownerYearly" : "#details"}
              >
                <PropCard
                  l={l}
                  tags={i === 0 ? ["24h power"] : []}
                  saved={i === 2}
                  owner={browsing === "yearly" && i === 0}
                />
              </a>
            ))}
          </Grid>
        </Wrap>
      )}
      <Wrap className={d ? "py-12" : "py-10"}>
        <Head
          t={values?.[1] ? "Shortlets for your dates" : "Popular shortlets"}
          right={<Arrows />}
        />
        <Grid d={4} t={2} gap="gap-x-6 gap-y-10">
          {[l2, l3, l4, l1].map((l, i) => (
            <a
              className="min-w-0"
              key={i}
              href={browsing === "shortlet" && i === 0 ? "#ownerListing" : "#shortletDetails"}
            >
              <PropCard
                owner={browsing === "shortlet" && i === 0}
                l={l}
                shortlet
                tags={i === 0 ? ["Self check-in"] : i === 3 ? ["24h power"] : []}
                saved={i === 1}
              />
            </a>
          ))}
        </Grid>
      </Wrap>
      {mode === "shortlet" && (
        <Wrap className={d ? "py-12" : "py-10"}>
          <Head t="Yearly rentals: new and verified" right={<Arrows />} />
          <Grid d={4} t={2} gap="gap-x-6 gap-y-10">
            {[l1, l2, l3, l4].map((l, i) => (
              <a
                className="min-w-0"
                key={i}
                href={browsing === "yearly" && i === 0 ? "#ownerYearly" : "#details"}
              >
                <PropCard l={l} owner={browsing === "yearly" && i === 0} />
              </a>
            ))}
          </Grid>
        </Wrap>
      )}
      <Wrap className={d ? "pb-20 pt-8" : "pb-14 pt-6"}>
        <div
          className={cn(
            "flex items-center justify-between gap-8 rounded-[8px] bg-paper p-10",
            !d && "flex-col items-start",
          )}
        >
          <div className="flex items-center gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-[8px] bg-background text-ink">
              <Smartphone className="size-7" strokeWidth={1.6} />
            </span>
            <div className="flex flex-col gap-1">
              <H3 className="text-[22px] leading-[30px]">Get the {brand.name} app</H3>
              <P className="text-[15px]">
                Search homes, chat with agents, book shortlets and request home services.
              </P>
            </div>
          </div>
          <StoreBadges />
        </div>
      </Wrap>
    </Site>
  );
}

/* 2 */ export function About() {
  return (
    <Site search="none">
      <Hero
        eyebrow="About"
        title={`About ${brand.name}`}
        text={`${brand.name} connects tenants with ID-verified agents, shortlet hosts and home service providers, with every fee shown before you commit.`}
      />
      <Wrap>
        <Grid d={2} t={1} gap="gap-16">
          <div className="flex flex-col gap-4">
            <H2>Our story</H2>
            <P>
              {brand.name} started with a simple frustration: finding a home meant chasing agents
              you could not verify and learning about fees only after you had fallen for the place.
              We built one platform where the people are checked, the prices are complete and the
              conversation stays in one inbox.
            </P>
            <P>
              Today tenants use {brand.name} to rent by the year, book furnished shortlets and hire
              trusted help for the home. Agents and service providers use it to reach people who are
              ready to move.
            </P>
          </div>
          <div className="flex flex-col gap-4">
            <H2>Our mission</H2>
            <P>
              To make renting and home services honest. That means every person who lists or offers
              a service confirms their identity, every listing shows its full cost, and every
              shortlet payment is held safely until check-in.
            </P>
            <P>
              We measure ourselves by how few surprises our users meet between the first search and
              the day they collect the keys.
            </P>
          </div>
        </Grid>
      </Wrap>
      <Wrap className="border-t border-hairline">
        <Head e="What we stand for" t="Principles" />
        <Grid d={3} t={1} gap="gap-12">
          <Feature
            icon={ShieldCheck}
            t="Verified people"
            s="ID verification for everyone who lists or offers a service."
          />
          <Feature
            icon={Eye}
            t="Clear prices"
            s="Rent and fees are shown before you enquire or book."
          />
          <Feature
            icon={Users}
            t="One account"
            s="Tenant, Agent or Service provider, with one place for messages."
          />
        </Grid>
      </Wrap>
    </Site>
  );
}

/* 3 */ export function HowItWorks() {
  const d = useD();
  const sec: [string, typeof Home, string, string[], string][] = [
    [
      "Tenants",
      Home,
      "Find and rent with confidence",
      [
        "Create a Tenant account and verify your email",
        "Browse and enquire freely. Verify with NIN from Settings or Profile",
        "Enquire on yearly rentals or book a shortlet",
        "Pay shortlets in the app and leave a review",
      ],
      ph.living,
    ],
    [
      "Agents",
      Building2,
      "List and reach tenants",
      [
        "Choose Agent, then Yearly or Shortlet (permanent)",
        "Verify with NIN. Registered agencies also submit CAC registration",
        "List with photos, price, fees and a map pin",
        "Yearly agents reply to leads: 3 free a month on Basic, unlimited on Pro",
      ],
      ph.estate,
    ],
    [
      "Shortlet hosts",
      CalendarDays,
      "Host shortlets, get paid after check-in",
      [
        "Sign up as a Shortlet agent (property owners too)",
        "Add house rules, nightly price and payout bank account",
        "Verify with NIN. Businesses add CAC and the owner’s or representative’s NIN",
        "Receive payouts after check-in. No subscription",
      ],
      ph.bedroom,
    ],
    [
      "Service providers",
      Wrench,
      "Grow your service business",
      [
        "Choose Service provider and pick up to 2 services",
        "Verify with NIN. Business owners also submit CAC registration",
        "Reply to requests: 3 free leads a month on Basic",
        "Upgrade to Pro for unlimited leads and a Pro badge",
      ],
      ph.kitchen,
    ],
  ];
  return (
    <Site search="none">
      <Hero
        eyebrow="How it works"
        title="One platform, four ways to use it"
        text="Pick the section that fits you."
      />
      <div className={cn("flex gap-8 border-b border-hairline", pad(d))}>
        {sec.map(([t, I], i) => (
          <span
            key={t}
            className={cn(
              "-mb-px flex h-14 items-center gap-2 border-b-2 text-[15px] font-semibold",
              i === 0 ? "border-ink text-ink" : "border-transparent text-stone",
            )}
          >
            <I className="size-[18px]" />
            {t}
          </span>
        ))}
      </div>
      {sec.map(([t, , h, steps, img], i) => (
        <Wrap key={t} className={i > 0 ? "border-t border-hairline" : ""}>
          <div className={cn("grid items-center gap-16", d ? "grid-cols-2" : "")}>
            <img
              src={img}
              alt=""
              loading="lazy"
              className={cn(
                "aspect-[4/3] w-full rounded-[8px] object-cover",
                d && i % 2 === 1 && "order-2",
              )}
            />
            <div className="flex flex-col gap-6">
              <Eyebrow>For {t.toLowerCase()}</Eyebrow>
              <H2>{h}</H2>
              <div className="flex flex-col">
                {steps.map((s, k) => (
                  <div
                    key={s}
                    className="flex items-start gap-4 border-b border-hairline py-4 last:border-b-0"
                  >
                    <span className="tnum grid size-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-semibold text-primary-foreground">
                      {k + 1}
                    </span>
                    <span className="text-[16px] leading-7 text-ink">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Wrap>
      ))}
    </Site>
  );
}

/** Web version of the mobile Filters sheet (screen 12): the same options in the same order, nothing added. */
export function FilterPanel({ shortlet }: { shortlet?: boolean }) {
  const Sec = ({ t, children }: { t: string; children: ReactNode }) => (
    <div className="flex flex-col gap-4 border-b border-hairline pb-7">
      <span className="text-[17px] font-semibold text-ink">{t}</span>
      {children}
    </div>
  );
  return (
    <div data-filters className="flex flex-col gap-7">
      <Seg items={["Rent", "Shortlet"]} at={shortlet ? 1 : 0} className="w-full [&>span]:flex-1" />
      <div className="grid grid-cols-2 gap-4 border-b border-hairline pb-7">
        <F label="Region" value="Any" select />
        <F label="Area" value="Any" select />
      </div>
      <Sec t="Price per year">
        <div className="relative mx-2 h-1.5 rounded-full bg-hairline">
          <div className="absolute inset-y-0 left-[12%] right-[30%] rounded-full bg-ink" />
          <span className="absolute left-[12%] top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-background shadow-elevated" />
          <span className="absolute right-[30%] top-1/2 size-6 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-ink bg-background shadow-elevated" />
        </div>
        <div className="flex justify-between">
          <Price value="2,000,000" size="text-[16px]" />
          <Price value="10,000,000" size="text-[16px]" />
        </div>
      </Sec>
      <Sec t="Bedrooms">
        <div className="grid grid-cols-5 gap-2">
          {["Any", "1", "2", "3", "4+"].map((b, i) => (
            <span
              key={b}
              data-selected={i === 3 ? "true" : undefined}
              className={cn(
                "tnum grid h-12 place-items-center rounded-[6px] text-[15px] font-semibold",
                i === 3 ? "bg-ink text-primary-foreground" : "border border-hairline text-ink",
              )}
            >
              {b}
            </span>
          ))}
        </div>
      </Sec>
      <Sec t="Property type">
        <div className="flex flex-wrap gap-2">
          {["Apartment", "Duplex", "Self-contain", "Terrace"].map((x, i) => (
            <Chip key={x} on={i === 0}>
              {x}
            </Chip>
          ))}
        </div>
      </Sec>
      <div className="flex items-center gap-4">
        <ShieldCheck className="size-6 shrink-0 text-primary" />
        <div className="flex flex-1 flex-col">
          <span className="text-[15px] font-semibold text-ink">Verified listings only</span>
          <span className="text-[13px] text-stone">Yearly and Shortlet agents checked by us</span>
        </div>
        <Sw on />
      </div>
    </div>
  );
}

export function MapBox({ h = 760, preview }: { h?: number; preview?: boolean }) {
  const pins: [string, number, number, boolean?][] = preview
    ? [
        ["6.2M", 46, 34, true],
        ["4.1M", 22, 20],
        ["9.8M", 74, 46],
        ["3.2M", 30, 62],
      ]
    : [
        ["6.2M", 18, 26],
        ["8.5M", 52, 40, true],
        ["3.5M", 28, 58],
        ["12M", 70, 22],
        ["4.8M", 66, 66],
      ];
  return (
    <div
      className="relative overflow-hidden rounded-[8px] bg-[var(--map-land,#e9eef2)]"
      style={{ height: h }}
    >
      <svg viewBox="0 0 400 400" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d="M0 300 C120 270 220 340 400 290 L400 400 L0 400Z" className="fill-primary-soft" />
        <rect x="250" y="50" width="100" height="70" rx="10" className="fill-success-soft" />
        <path
          d="M-10 130 L410 110 M80 -10 L130 410 M-10 230 L410 205 M270 -10 L300 410"
          className="stroke-background"
          strokeWidth="9"
          fill="none"
        />
        <path
          d="M-10 180 L410 165 M200 -10 L210 410"
          className="stroke-background"
          strokeWidth="4"
          fill="none"
        />
      </svg>
      {pins.map(([v, x, y, on]) => (
        <span
          key={v}
          data-selected={on ? "true" : undefined}
          className={cn(
            "absolute flex h-9 -translate-x-1/2 items-center rounded-[6px] px-3 shadow-float",
            on ? "z-10 bg-ink text-primary-foreground" : "bg-background text-ink",
          )}
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <Price value={v} size="text-[14px]" className={on ? "text-primary-foreground" : ""} />
        </span>
      ))}
      {preview && (
        <div className="absolute bottom-6 left-1/2 flex w-[340px] -translate-x-1/2 flex-col overflow-hidden rounded-[8px] bg-background shadow-float">
          <div className="relative">
            <img src={l2.image} alt={l2.title} className="h-[180px] w-full object-cover" />
            <span className="absolute left-3 top-3">
              <IdVerified onPhoto />
            </span>
            <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95">
              <Heart className="size-[18px]" />
            </span>
          </div>
          <div className="flex items-center gap-3 p-4">
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <Price value={l2.price} period="/year" size="text-[18px]" />
              <span className="truncate text-[14px] text-stone">{l2.title}</span>
            </div>
            <span className="grid size-10 place-items-center rounded-[6px] bg-ink text-primary-foreground">
              <ArrowRight className="size-5 -rotate-45" />
            </span>
          </div>
        </div>
      )}
      <span className="absolute right-4 top-4 flex flex-col overflow-hidden rounded-[6px] bg-background text-[20px] shadow-float">
        <span className="grid size-10 place-items-center border-b border-hairline">+</span>
        <span className="grid size-10 place-items-center">−</span>
      </span>
      <span className="absolute left-1/2 top-4 flex h-10 -translate-x-1/2 items-center gap-2 rounded-[6px] bg-background px-4 text-[14px] font-semibold shadow-float">
        <Search className="size-4" />
        Search this area
      </span>
    </div>
  );
}

/** Search results on the website: the mobile Results, Sponsored, No results, Map and Pin preview screens. */
export function Results({
  v = "grid",
  shortlet,
  ...rest
}: U & { v?: "grid" | "sponsored" | "empty" | "map" | "pin"; shortlet?: boolean } = {}) {
  const d = useD();
  const empty = v === "empty";
  const map = v === "map" || v === "pin";
  const toggle = (
    <span className="flex rounded-[6px] bg-paper-deep p-1">
      {(
        [
          [List, "List"],
          [MapIcon, "Map"],
        ] as const
      ).map(([I, t], i) => (
        <span
          key={t}
          data-selected={(i === 1) === map ? "true" : undefined}
          className={cn(
            "flex h-9 items-center gap-2 rounded-[4px] px-3 text-[14px] font-semibold",
            (i === 1) === map ? "bg-background text-ink shadow-float" : "text-stone",
          )}
        >
          <I className="size-4" />
          {t}
        </span>
      ))}
    </span>
  );
  const count = (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[16px] text-ink">
        <b className="tnum">{empty ? "0" : shortlet ? "64" : "128"}</b>{" "}
        {shortlet ? "verified stays" : "verified homes"}
      </span>
      {v === "sponsored" ? (
        <span className="flex items-center gap-2 text-[14px] font-semibold text-stone">
          <Megaphone className="size-4" />
          Sponsored first
        </span>
      ) : (
        toggle
      )}
    </div>
  );
  const cards = (n: number, cols: number) => (
    <Grid d={cols} t={2} gap="gap-x-6 gap-y-10">
      {all.slice(0, d ? n : 4).map((l, i) => (
        <PropCard
          key={i}
          l={l}
          {...(shortlet ? { shortlet: true } : {})}
          saved={i === 0 && v === "grid"}
          sponsored={v === "sponsored" && i === 0}
          tags={v === "sponsored" ? [] : i === 0 ? ["Pool", "New"] : i === 1 ? ["Serviced"] : []}
        />
      ))}
    </Grid>
  );
  return (
    <Site
      mode={shortlet ? "shortlet" : "rent"}
      {...u(rest)}
      {...(shortlet
        ? { values: ["Wuse II", "14 – 17 Dec", "2 guests"] }
        : { q: empty ? "Banana Island · 1 bed · under 1M" : "Search area · 3+ beds", filters: 3 })}
      foot={!map}
    >
      <FilterRow
        count={3}
        chips={
          empty
            ? ["Banana Island", "1 bedroom", "Under ₦1,000,000"]
            : shortlet
              ? ["Wuse II", "2 guests", "Verified only"]
              : ["3+ bedrooms", "Apartment", "Verified only"]
        }
      />
      {empty ? (
        <section className={cn("flex min-h-[620px] flex-col gap-10 bg-background py-10", pad(d))}>
          {count}
          <div className="mx-auto flex max-w-[520px] flex-col items-center gap-6 py-10 text-center">
            <span className="grid size-20 place-items-center rounded-[8px] bg-paper text-ink">
              <SearchX className="size-9" strokeWidth={1.6} />
            </span>
            <div className="flex flex-col gap-2">
              <H2>No homes match yet</H2>
              <P>Try a wider price range or a nearby area. We'll alert you when one appears.</P>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Chip>Remove price limit</Chip>
              <Chip>Try Ikoyi</Chip>
              <Chip>Any beds</Chip>
            </div>
            <B v="line">Save this search</B>
          </div>
        </section>
      ) : map ? (
        <section
          className={cn(
            "grid gap-8 bg-background py-8",
            pad(d),
            d ? "grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : "",
          )}
        >
          {!d && <MapBox h={420} preview={v === "pin"} />}
          <div className="flex flex-col gap-8">
            {count}
            {cards(6, 2)}
          </div>
          {d && <MapBox h={1180} preview={v === "pin"} />}
        </section>
      ) : (
        <section className={cn("flex flex-col gap-8 bg-background py-10", pad(d))}>
          {count}
          {cards(8, 4)}
          <div className="flex items-center justify-center gap-2 pt-4">
            {["‹", "1", "2", "3", "…", "16", "›"].map((x, i) => (
              <span
                key={i}
                className={cn(
                  "tnum grid size-10 place-items-center rounded-[6px] text-[14px] font-semibold",
                  i === 1 ? "bg-ink text-primary-foreground" : "text-ink",
                )}
              >
                {x}
              </span>
            ))}
          </div>
        </section>
      )}
    </Site>
  );
}
/* 4 */ export const BrowseYearly = (p: U = {}) => <Results {...p} />;
/* 5 */ export const BrowseShortlets = (p: U = {}) => <Results v="map" shortlet {...p} />;

/** The mobile fee breakdown (screen 14c). */
export const feeRows: [string, string][] = [
  ["Annual rent", "8,500,000"],
  ["Caution deposit (refundable)", "500,000"],
  ["Service charge", "350,000"],
  ["Legal / agreement fee", "250,000"],
];
export function FeeTable() {
  return (
    <div className="flex flex-col rounded-[8px] border border-hairline">
      {feeRows.map(([k, v]) => (
        <div
          key={k}
          className="flex items-center justify-between border-b border-hairline px-5 py-4 text-[15px]"
        >
          <span className="text-stone">{k}</span>
          <Price value={v} size="text-[15px]" />
        </div>
      ))}
      <div className="flex items-center justify-between border-b border-hairline px-5 py-4 text-[15px]">
        <span className="text-stone">Agency fee</span>
        <span className="font-semibold text-success">None</span>
      </div>
      <div className="flex items-center justify-between px-5 py-4">
        <span className="text-[16px] font-semibold">Total to move in</span>
        <Price value="9,600,000" size="text-[18px]" />
      </div>
    </div>
  );
}
export const stay = { t: "Ocean View Serviced Loft", a: "Wuse II, Abuja", img: l2.image };
export const stayBreakdown: [ReactNode, ReactNode][] = [
  [
    <span key="k">
      <Price value="85,000" size="text-[15px]" /> × 3 nights
    </span>,
    <Price key="a" value={totalPrice} size="text-[15px]" />,
  ],
];

/** Airbnb-style booking card on a shortlet page: dates, guests, price breakdown, Reserve. Figures from mobile screens 14b and 62. */
function BookCard() {
  const cell = (k: string, v: string, cls?: string) => (
    <span className={cn("flex flex-col gap-0.5 px-4 py-3", cls)}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-stone">{k}</span>
      <span className="text-[15px] font-medium text-ink">{v}</span>
    </span>
  );
  return (
    <div className="flex flex-col gap-5 rounded-[8px] border border-hairline bg-background p-6 shadow-float">
      <span className="flex items-baseline justify-between">
        <span className="flex items-baseline gap-1.5">
          <Price value="85,000" size="text-[28px]" />
          <span className="text-[15px] text-stone">night</span>
        </span>
        <span className="flex items-center gap-1 text-[14px] font-semibold">
          <Star className="size-4 fill-ink" />
          4.92 · 61 reviews
        </span>
      </span>
      <div className="flex flex-col rounded-[6px] border border-stone/50">
        <div className="grid grid-cols-2">
          {cell("Check-in", "Sat 14 Dec")}
          {cell("Check-out", "Tue 17 Dec", "border-l border-stone/50")}
        </div>
        <span className="flex items-center justify-between border-t border-stone/50 pr-4">
          {cell("Guests", "2 adults")}
          <ChevronDown className="size-5 text-stone" />
        </span>
      </div>
      <Deposit />
      <ReserveLink>
        <B className="w-full">Reserve</B>
      </ReserveLink>
      <span className="text-center text-[14px] text-stone">
        3 nights · you're only charged if the host confirms
      </span>
      <div className="flex flex-col gap-3 border-t border-hairline pt-5 text-[15px]">
        {stayBreakdown.map(([k, v], i) => (
          <span key={i} className="flex justify-between">
            <span className="text-stone underline decoration-hairline underline-offset-4">{k}</span>
            {v}
          </span>
        ))}
        <span className="flex justify-between border-t border-hairline pt-4 text-[16px] font-semibold">
          <span>Total</span>
          <Price value={totalPrice} size="text-[18px]" />
        </span>
      </div>
    </div>
  );
}

/* 6 */ export function PropertyDetails({
  shortlet,
  owner = false,
  ...rest
}: U & { owner?: boolean; shortlet?: boolean } = {}) {
  const d = useD();
  const L = shortlet ? l2 : l1;
  const title = shortlet ? stay.t : L.title;
  const amen: [typeof Wifi, string][] = shortlet
    ? [
        [KeyRound, "Self check-in"],
        [Zap, "24h power"],
        [Wifi, "Fibre"],
        [Snowflake, "AC"],
        [Tv, "Smart TV"],
      ]
    : [
        [Zap, "24h power"],
        [Droplets, "Borehole"],
        [ShieldCheck, "Security"],
        [Car, "2 parking"],
        [Wifi, "Fibre"],
      ];
  const host: [string, string, string] = shortlet
    ? ["AK", "Adaeze · Shortlet agent", "Superhost · 3 years hosting"]
    : ["OB", "Olumide Bakare", "Yearly agent · property owner"];
  const sec = "flex flex-col gap-5 border-b border-hairline py-8";
  return (
    <Site mode={shortlet ? "shortlet" : "rent"} {...u(rest)}>
      <section className={cn("flex items-end justify-between gap-6 bg-background pt-8", pad(d))}>
        <div className="flex min-w-0 flex-col gap-2">
          <H2>{title}</H2>
          <MarketNotice />
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-ink">
            {shortlet && (
              <span className="flex items-center gap-1 font-semibold">
                <Star className="size-4 fill-ink" />
                4.92 · 61 reviews
              </span>
            )}
            <span className="flex items-center gap-1 text-stone">
              <MapPin className="size-4" />
              {shortlet ? `${stay.a} · 2 guests · 1 bedroom` : L.area}
            </span>
            <IdVerified />
          </span>
        </div>
        <span className="flex shrink-0 gap-1">
          <B sm v="ghost" icon={Share2}>
            Share
          </B>
          {!owner && (
            <B sm v="ghost" icon={Heart}>
              Save
            </B>
          )}
        </span>
      </section>
      <section
        className={cn(
          "grid items-start gap-14 bg-background pb-16 pt-6",
          pad(d),
          d ? "grid-cols-[minmax(0,1fr)_400px]" : "",
        )}
      >
        <div className="flex min-w-0 flex-col">
          <div
            className={cn(
              "grid gap-2 overflow-hidden rounded-[8px]",
              d
                ? "h-[460px] grid-cols-[2fr_1fr] grid-rows-2"
                : "h-[380px] grid-cols-[2fr_1fr] grid-rows-2",
            )}
          >
            <img src={L.image} alt={title} className="row-span-2 size-full object-cover" />
            {gallery.slice(0, 2).map((src, i) => (
              <div key={i} className="relative min-h-0">
                <img src={src} alt="" className="size-full object-cover" />
                {i === 1 && (
                  <span className="absolute bottom-3 right-3">
                    <B sm v="paper" icon={Grid3x3}>
                      Show all 14 photos
                    </B>
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between gap-6 border-b border-hairline py-8">
            <div className="flex gap-10">
              {(
                [
                  [BedDouble, shortlet ? "1" : `${L.beds}`, "Beds"],
                  [Bath, shortlet ? "1" : `${L.baths}`, "Baths"],
                  [Ruler, shortlet ? "64" : `${L.sqm}`, "m²"],
                ] as const
              ).map(([I, val, k]) => (
                <span key={k} className="flex items-center gap-3">
                  <I className="size-6 text-stone" strokeWidth={1.6} />
                  <span className="tnum text-[20px] font-semibold text-ink">
                    {val} <span className="text-[15px] font-normal text-stone">{k}</span>
                  </span>
                </span>
              ))}
            </div>
          </div>
          <div className={sec}>
            <H3>What this place offers</H3>
            <div className="flex flex-wrap gap-2">
              {amen.map(([I, t]) => (
                <Chip key={t} icon={I}>
                  {t}
                </Chip>
              ))}
            </div>
          </div>
          <div className={sec}>
            <div className="flex items-center gap-4">
              <Avatar initials={host[0]} size={56} />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[17px] font-semibold text-ink">{host[1]}</span>
                <span className="text-[14px] text-stone">{host[2]}</span>
              </div>
              {!owner && (
                <B sm v="line" icon={MessageSquare}>
                  Message
                </B>
              )}
            </div>
          </div>
          {shortlet ? (
            <div className={sec}>
              <H3>Things to know</H3>
              <PolicyCard />
            </div>
          ) : (
            <div className={sec}>
              <div className="flex flex-col gap-1">
                <H3>What you'll pay</H3>
                <span className="text-[14px] text-stone">{L.title} · first year</span>
              </div>
              <FeeTable />
              <Note>
                Fees are set by the agent and shown before you enquire. No hidden charges.
              </Note>
            </div>
          )}
          <div className="flex flex-col gap-5 pt-8">
            <H3>Where it is</H3>
            <MapBox h={340} />
            <span className="text-[14px] text-stone">
              The exact address is shared only after{" "}
              {shortlet ? "your booking is confirmed" : "the agent accepts your enquiry"}.
            </span>
          </div>
        </div>
        <aside className={cn("flex flex-col gap-4", d && "sticky top-6")}>
          {owner ? (
            <OwnerActions yearly={!shortlet} />
          ) : shortlet ? (
            <BookCard />
          ) : (
            <div className="flex flex-col gap-5 rounded-[8px] border border-hairline bg-background p-6 shadow-float">
              <div className="flex flex-col gap-1">
                <span className="flex items-baseline gap-1.5">
                  <Price value={L.price} size="text-[30px]" />
                  <span className="text-[15px] text-stone">per year</span>
                </span>
                <span className="text-[14px] font-semibold text-success">No agency fee</span>
              </div>
              <B className="w-full">Enquire</B>
              <B v="line" className="w-full">
                See fee breakdown
              </B>
              <div className="flex items-center justify-between border-t border-hairline pt-5 text-[15px]">
                <span className="text-stone">Total to move in</span>
                <Price value="9,600,000" size="text-[16px]" />
              </div>
            </div>
          )}
          {!owner && (
            <span className="flex items-center justify-center gap-2 text-[14px] font-semibold text-stone underline underline-offset-4">
              <Flag className="size-4" />
              Report this listing
            </span>
          )}
        </aside>
      </section>
    </Site>
  );
}

/* ---------- Home services (mobile flow 05) ---------- */
export const proOf = (i: string) => webProviders.find((p) => p.i === i) ?? webProviders[0]!;
/* 7 */ export function ProvidersDirectory({
  v = "home",
  ...props
}: U & { v?: "home" | "results" } = {}) {
  const d = useD();
  const res = v === "results";
  const list = res ? ["CO", "MP", "EW"].map(proOf) : ["CO", "SH", "BV", "IN"].map(proOf);
  return (
    <Site
      mode="services"
      search={res ? "inline" : "big"}
      {...(res ? { values: ["Plumbing", "Within 10 km"] } : {})}
      {...u(props)}
    >
      <section className={cn("flex flex-col gap-8 bg-background", pad(d), res ? "py-10" : "pb-16")}>
        {res ? (
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              <Chip on>Within 10 km</Chip>
              <Chip>Top rated</Chip>
              <Chip>Available today</Chip>
            </div>
            <B sm v="line">
              Filters
            </B>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {serviceTiles.map(([I, t], i) => (
              <Chip key={t} on={i === 0}>
                <ServiceArt name={t} size={26} />
                {t}
              </Chip>
            ))}
          </div>
        )}
        <span className="flex items-center gap-2 text-[16px] text-ink">
          {res ? (
            <>
              <b className="tnum">48</b> plumbers near you
            </>
          ) : (
            <>
              <MapPin className="size-4 text-stone" />
              Near {market.current.toLowerCase()}
            </>
          )}
        </span>
        <Grid d={res ? 3 : 4} t={2} gap="gap-6">
          {list.map((p, i) => (
            <ProviderCard key={p.i} p={res ? p : { ...p, sponsored: false }} saved={i === 1} />
          ))}
        </Grid>
      </section>
    </Site>
  );
}

/* 8 */ export function ProviderProfile({ preview, ...props }: U & { preview?: boolean } = {}) {
  const d = useD();
  const p = proOf("CO");
  const sec = "flex flex-col gap-5 border-b border-hairline py-8";
  return (
    <Site mode="services" {...u(props)}>
      {preview && (
        <div className={cn("bg-primary-soft py-3 text-[14px] font-semibold text-primary", pad(d))}>
          <span className="flex items-center gap-2">
            <Eye className="size-4" />
            This is how customers see your profile.
          </span>
        </div>
      )}
      <section
        className={cn(
          "grid items-start gap-14 bg-background py-10",
          pad(d),
          d ? "grid-cols-[minmax(0,1fr)_400px]" : "",
        )}
      >
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-5 pb-8">
            <Avatar initials={p.i} size={88} />
            <div className="flex min-w-0 flex-col gap-1.5">
              <H2>{p.name}</H2>
              <span className="text-[16px] text-stone">
                {preview ? "Plumbing · Electrical · 8 years" : "Plumber · 8 years"}
              </span>
              <IdVerified />
            </div>
          </div>
          <div className="grid grid-cols-3 rounded-[8px] border border-hairline">
            {[
              ["4.9", "Rating"],
              ["212", "Jobs"],
              ["1 hr", "Replies"],
            ].map(([val, k], i) => (
              <div
                key={k}
                className={cn("flex flex-col gap-1 p-5", i > 0 && "border-l border-hairline")}
              >
                <span className="tnum font-price text-[26px] font-semibold text-ink">{val}</span>
                <span className="text-[14px] text-stone">{k}</span>
              </div>
            ))}
          </div>
          <div className={sec}>
            <H3>Services</H3>
            <div className="flex flex-wrap gap-2">
              {["Leak repair", "Borehole pumps", "Bathroom fitting", "Water heaters"].map((x) => (
                <Chip key={x}>{x}</Chip>
              ))}
            </div>
          </div>
          <div className={sec}>
            <H3>About</H3>
            <P>
              Licensed plumber with 8 years across Lagos. Leaks, borehole pumps, water heaters and
              full bathroom fittings. Same-day call-outs.
            </P>
          </div>
          <div className={sec}>
            <div className="flex items-center justify-between">
              <H3>Past work · 24</H3>
              <span className="text-[15px] font-semibold underline underline-offset-4">
                See all
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[ph.kitchen, ph.interior, ph.living].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="aspect-[4/3] w-full rounded-[8px] object-cover"
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-5 pt-8">
            <H3>Reviews</H3>
            <Card className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Who i="AE" name="Amaka E." size={40} />
                <span className="flex items-center gap-1 text-[15px] font-semibold">
                  <Star className="size-4 fill-ink" />
                  5.0
                </span>
              </div>
              <P className="text-ink">
                Came the same day, fixed the leak under the sink and cleaned up after. Fair price.
              </P>
            </Card>
          </div>
        </div>
        <aside
          className={cn(
            "flex flex-col gap-5 rounded-[8px] border border-hairline bg-background p-6 shadow-float",
            d && "sticky top-6",
          )}
        >
          <span className="flex flex-col gap-1">
            <span className="text-[14px] text-stone">Starting price</span>
            <Price value="5,000" period=" call-out" size="text-[28px]" />
          </span>
          {preview ? (
            <>
              <B className="w-full">Publish profile</B>
              <B v="line" className="w-full">
                Edit
              </B>
            </>
          ) : (
            <>
              <B className="w-full">Request</B>
              <div className="grid grid-cols-2 gap-3">
                <B v="line" icon={Phone}>
                  Call
                </B>
                <a href="#providerEnquiry">
                  <B className="w-full" v="line" icon={MessageSquare}>
                    Message
                  </B>
                </a>
              </div>
            </>
          )}
          <span className="flex items-center gap-2 border-t border-hairline pt-5 text-[14px] text-stone">
            <Clock className="size-4" />
            Usually replies within 1 hour
          </span>
        </aside>
      </section>
    </Site>
  );
}

/** Basic and Pro plan cards (mobile screens 140 and 140c). */
export function PlanCards({ yearly }: { yearly?: boolean }) {
  return (
    <Grid d={2} t={2}>
      <div className="flex flex-col gap-3 rounded-[8px] border border-hairline bg-background p-7">
        <Eyebrow>Basic</Eyebrow>
        <span className="text-[34px] font-semibold tracking-[-0.03em] text-ink">Free</span>
        <span className="text-[15px] text-stone">3 leads a month</span>
        <span className="mt-auto inline-flex h-7 w-fit items-center rounded-[4px] bg-paper-deep px-2.5 text-[12px] font-semibold text-stone">
          Current
        </span>
      </div>
      <div
        data-selected="true"
        className="relative flex flex-col gap-3 rounded-[8px] border-2 border-ink bg-primary-soft p-7"
      >
        <span className="absolute right-5 top-5 inline-flex h-7 items-center rounded-[4px] bg-ink px-2.5 text-[12px] font-semibold text-primary-foreground">
          Recommended
        </span>
        <span className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">
          <Gem className="size-4" />
          Pro
        </span>
        {yearly ? (
          <>
            <Price value="35,520" period="/yr" size="text-[34px]" />
            <span className="text-[14px] text-stone">
              <span className="line-through">
                <Price value="44,400" size="text-[14px]" className="text-stone" />
              </span>{" "}
              · ≈ <Price value="2,960" size="text-[14px]" />
              /mo
            </span>
            <span className="text-[15px] font-semibold text-success">
              Save <Price value="8,880" size="text-[15px]" className="text-success" /> (20%)
            </span>
          </>
        ) : (
          <>
            <Price value="3,700" period="/mo" size="text-[34px]" />
            <span className="text-[15px] text-stone">Unlimited leads</span>
          </>
        )}
      </div>
    </Grid>
  );
}
export const leadNote =
  "A lead is each new enquiry you view or reply to. Your 3 free leads reset every month.";
/** Basic vs Pro table (mobile Compare): first three rows, or all seven. */
export function Compare({ all: full }: { all?: boolean }) {
  const rows = full ? proBenefits : proBenefits.slice(0, 3);
  const mark = (v: string | boolean, pro?: boolean) =>
    typeof v === "string" ? (
      <span className={cn("text-[14px] font-semibold", pro ? "text-ink" : "text-stone")}>{v}</span>
    ) : v ? (
      <Check className="size-5 text-success" strokeWidth={2.6} />
    ) : (
      <X className="size-4 text-stone/50" />
    );
  return (
    <div className="flex flex-col rounded-[8px] border border-hairline bg-background">
      <div className="grid grid-cols-[minmax(0,1fr)_140px_140px] items-center border-b border-hairline px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-stone">
        <span>Benefits</span>
        <span className="text-center">Basic</span>
        <span className="flex justify-center">
          <ProBadge size="sm" />
        </span>
      </div>
      {rows.map((r) => (
        <div
          key={r.t}
          className="grid grid-cols-[minmax(0,1fr)_140px_140px] items-center border-b border-hairline px-6 py-4"
        >
          <span className="flex flex-col gap-0.5">
            <span className="text-[15px] font-medium text-ink">{r.t}</span>
            {r.s && full && <span className="text-[13px] text-stone">{r.s}</span>}
          </span>
          <span className="flex justify-center text-center">{mark(r.basic)}</span>
          <span className="flex justify-center text-center">{mark(r.pro, true)}</span>
        </div>
      ))}
      <span className="flex items-center justify-center gap-2 py-4 text-[15px] font-semibold text-ink">
        {full ? "Show fewer" : "See all Pro benefits"}
        <ChevronDown className={cn("size-4", full && "rotate-180")} />
      </span>
    </div>
  );
}
/* 9 */ export function Pricing() {
  return (
    <Site search="none">
      <Hero
        eyebrow="Pricing · Yearly agents & service providers"
        title="Choose a plan"
        text="For yearly agents and service providers. Cancel anytime. Posting is free for everyone; tenants and Shortlet agents never pay a subscription."
      />
      <Wrap>
        <div className="mx-auto flex max-w-[880px] flex-col gap-8">
          <Seg items={["Monthly", "Yearly · save 20%"]} className="mx-auto" />
          <PlanCards />
          <P className="text-center text-[15px]">{leadNote}</P>
          <Compare all />
          <B className="mx-auto">Continue with Pro</B>
        </div>
      </Wrap>
    </Site>
  );
}

/* 10 */ export function Referral() {
  const rw: [typeof Gift, string, ReactNode, string][] = [
    [
      BadgeCheck,
      "Agent or service provider subscribes",
      <Price key="a" value="700" size="text-[24px]" />,
      "Fixed ₦700 once per person after their first Pro payment. Pending 14 days.",
    ],
    [
      Gift,
      "Agent refers another agent",
      <span key="b" className="text-[20px] font-semibold text-ink">
        1 free month
      </span>,
      "1 free Pro month (credit, not cash; outside the cap). Yearly agents only.",
    ],
    [
      CalendarDays,
      "Tenant books a shortlet",
      <Price key="c" value="1,000" size="text-[24px]" />,
      "₦1,000 per booking of ₦80,000 or more (first 3 bookings). Pending 14 days.",
    ],
    [
      Building2,
      "Host gets bookings",
      <span key="d" className="text-[20px] font-semibold text-ink">
        Per booking
      </span>,
      "Earned on the host's first 10 completed bookings. Credited after check-in.",
    ],
  ];
  return (
    <Site search="none">
      <Hero
        eyebrow="Refer & earn"
        title="Invite and earn"
        text="Share your link or code. New users enter it on the sign-up page during registration."
      >
        <B>Get my referral link</B>
      </Hero>
      <Wrap>
        <Head e="Rewards" t="How rewards work" />
        <Grid d={4} t={2}>
          {rw.map(([I, t, val, s]) => (
            <Card key={t} className="flex flex-col gap-4 p-7">
              <span className="grid size-12 place-items-center rounded-[8px] bg-primary-soft text-primary">
                <I className="size-6" strokeWidth={1.6} />
              </span>
              <span className="text-[16px] font-semibold text-ink">{t}</span>
              {val}
              <span className="text-[14px] leading-6 text-stone">
                <NairaText>{s}</NairaText>
              </span>
            </Card>
          ))}
        </Grid>
      </Wrap>
      <Wrap className="border-t border-hairline">
        <Head e="Rules" t="General rules" />
        <Grid d={3} t={1} gap="gap-12">
          <Feature
            icon={Hourglass}
            t="14-day hold"
            s="New cash rewards stay pending for 14 days before you can withdraw."
          />
          <Feature
            icon={ShieldCheck}
            t={"Monthly cap ₦35,000"}
            s="Earnings above the cap release next month. Free Pro months are excluded."
          />
          <Feature
            icon={Building2}
            t={"Minimum withdrawal ₦5,000"}
            s="Withdraw to a verified bank account. Payouts are processed weekly."
          />
        </Grid>
      </Wrap>
    </Site>
  );
}

/* 11 */ export function Advertise() {
  return (
    <Site search="none">
      <Hero
        eyebrow="Advertise with us"
        title="Put your listing or profile in front of the right people"
        text="Sponsored listings appear first in matching searches and are clearly labelled Sponsored."
      >
        <B>Promote a listing</B>
      </Hero>
      <Wrap>
        <Head e="Sponsored listings & profiles" t="How long?" />
        <Grid d={3} t={3}>
          {[
            ["7 days", "7,000", "About 1,500 extra views"],
            ["14 days", "12,000", "About 3,400 extra views"],
            ["30 days", "22,000", "About 8,000 extra views"],
          ].map(([t, pr, s], i) => (
            <div
              key={t}
              data-selected={i === 1 ? "true" : undefined}
              className={cn(
                "flex flex-col gap-3 rounded-[8px] border-2 p-7",
                i === 1 ? "border-ink bg-primary-soft" : "border-hairline",
              )}
            >
              <span className="text-[16px] font-semibold text-ink">{t}</span>
              <Price value={pr!} size="text-[32px]" />
              <span className="text-[14px] text-stone">{s}</span>
            </div>
          ))}
        </Grid>
      </Wrap>
      <Wrap className="border-t border-hairline">
        <Grid d={2} t={1} gap="gap-16">
          <div className="flex flex-col gap-4">
            <Eyebrow>Banner advertising</Eyebrow>
            <H2>Brand banners</H2>
            <P>
              For brands that want placement across the website and app: banks, movers, furniture
              and appliance stores, internet providers and insurers.
            </P>
            <Rows
              items={[
                {
                  icon: Megaphone,
                  t: "Home page banner",
                  s: "Shown above the listing rows",
                  chevron: false,
                },
                {
                  icon: Search,
                  t: "Search results banner",
                  s: "Shown between results, labelled Sponsored",
                  chevron: false,
                },
                {
                  icon: Smartphone,
                  t: "In-app banner",
                  s: "Shown on the iOS and Android home screens",
                  chevron: false,
                },
              ]}
            />
          </div>
          <Card className="flex flex-col gap-4 p-8">
            <H3>Talk to our ads team</H3>
            <F label="Company name" value="Meridian Movers Ltd" />
            <F label="Work email" value="ads@meridianmovers.ng" icon={Mail} />
            <F
              label="What would you like to promote?"
              value="A 30-day home page banner for our moving service."
              area
            />
            <B className="w-fit">Contact our ads team</B>
          </Card>
        </Grid>
      </Wrap>
    </Site>
  );
}

/* 12 */ export function Safety() {
  const tips: [string, string][] = [
    [
      "Never pay before you inspect",
      "View the home in person, with the agent, before any money changes hands.",
    ],
    [
      "Keep chats and shortlet payments on the platform",
      "Messages are saved and shortlet payments are held until check-in.",
    ],
    ["Check the marks", "Look for the ID verified mark on the person, not only on the listing."],
    [
      "Report anything that feels wrong",
      "Use Report on any listing, profile or chat. Reports are anonymous.",
    ],
  ];
  return (
    <Site search="none">
      <Hero
        eyebrow="Safety & verification"
        title="How we keep people and homes honest"
        text="Verification steps every account goes through, and what we check before a listing goes live."
      />
      <Wrap>
        <Grid d={4} t={2} gap="gap-12">
          <Feature icon={Mail} t="Email" s="Every account confirms its email." />
          <Feature
            icon={Fingerprint}
            t={market.idName}
            s="Tenants can browse freely and verify later with NIN from Settings or Profile."
          />
          <Feature
            icon={FileCheck2}
            t="Agents, hosts & providers"
            s="Individuals submit NIN. Businesses add CAC registration and the RC number."
          />
          <Feature
            icon={Lock}
            t="Secure payments"
            s="Shortlet payments stay in the app; payouts follow check-in."
          />
        </Grid>
      </Wrap>
      <Wrap className="border-t border-hairline">
        <Head e="Badges" t="What the marks mean" />
        <Grid d={2} t={1}>
          <Card className="flex flex-col gap-4 p-7">
            <IdVerified />
            <P>Identity verified. Free for every user who completes ID verification.</P>
          </Card>
          <Card className="flex flex-col gap-4 p-7">
            <ProBadge />
            <P>A paid plan for Yearly agents and Service providers. Never a sign of identity.</P>
          </Card>
        </Grid>
      </Wrap>
      <Wrap className="border-t border-hairline">
        <Head e="Stay safe" t="Safety tips" />
        <Grid d={2} t={1} gap="gap-x-16 gap-y-0">
          {tips.map(([t, s], i) => (
            <div key={t} className="flex gap-5 border-b border-hairline py-6">
              <span className="tnum grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-[17px] font-semibold text-ink">{t}</span>
                <P className="text-[15px] leading-6">{s}</P>
              </div>
            </div>
          ))}
        </Grid>
      </Wrap>
    </Site>
  );
}

/* 13 */ export function Download() {
  const d = useD();
  return (
    <Site search="none">
      <section
        className={cn(
          "grid items-center gap-16 bg-background py-20",
          pad(d),
          d ? "grid-cols-2" : "",
        )}
      >
        <div className="flex flex-col gap-6">
          <Eyebrow>Download the app</Eyebrow>
          <H1>{brand.name} in your pocket</H1>
          <P className="text-[18px] leading-[30px]">
            Search homes, chat with agents, book shortlets and request home services.
          </P>
          <StoreBadges h={52} />
          <div className="flex items-center gap-4 pt-4">
            <span className="grid size-28 place-items-center rounded-[8px] border border-hairline bg-background">
              <QrCode className="size-20 text-ink" strokeWidth={1.2} />
            </span>
            <span className="max-w-[200px] text-[15px] leading-6 text-stone">
              Scan with your phone camera to download.
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={ph.living} alt="" className="aspect-[3/4] w-full rounded-[8px] object-cover" />
          <img
            src={ph.bedroom}
            alt=""
            className="mt-12 aspect-[3/4] w-full rounded-[8px] object-cover"
          />
        </div>
      </section>
      <Wrap className="border-t border-hairline">
        <Grid d={3} t={3} gap="gap-12">
          <Feature icon={Search} t="Search & save" s="Filters, map view and saved homes." />
          <Feature icon={Mail} t="One inbox" s="Messages for homes and services." />
          <Feature icon={CalendarDays} t="Book shortlets" s="Dates, guests and secure checkout." />
        </Grid>
      </Wrap>
    </Site>
  );
}

/* 14 */ export function Contact() {
  const d = useD();
  return (
    <Site search="none">
      <Hero
        eyebrow="Contact"
        title="We're here to help"
        text="Send us a message and our support team will reply by email, usually within one working day."
      />
      <Wrap>
        <div className={cn("grid gap-16", d ? "grid-cols-[minmax(0,1fr)_400px]" : "")}>
          <div className="flex flex-col gap-5">
            <Grid d={2} t={2} gap="gap-4">
              <F label="Full name" value="Tunde Adeyemi" />
              <F label="Email" value="tunde.a@gmail.com" icon={Mail} />
            </Grid>
            <F label="Topic" value="Account & verification" select />
            <F
              label="Message"
              value="My ID check has been pending since yesterday. Could you take a look?"
              area
            />
            <B className="w-fit">Send message</B>
          </div>
          <Rows
            items={[
              {
                icon: Mail,
                t: "Email",
                s: `support@${brand.name.toLowerCase()}.app`,
                chevron: false,
              },
              {
                icon: Phone,
                t: "Phone",
                s: `${market.dialCode} 700 274 2229 · Mon–Sat, 8am–6pm`,
                chevron: false,
              },
              {
                icon: MapPin,
                t: "Office",
                s: "4th Floor, 21 Marina Road · visits by appointment",
                chevron: false,
              },
              {
                icon: ShieldCheck,
                t: "Safety team",
                s: "Reports are reviewed within 24 hours",
                chevron: false,
              },
            ]}
            className="h-fit"
          />
        </div>
      </Wrap>
    </Site>
  );
}

/* 15 */ export function Faq() {
  const d = useD();
  const qs: [string, string][] = [
    [
      "How do I verify my ID?",
      "Go to Settings or Profile after sign-up. Tenants and individuals use NIN only. Registered agents, hosts and service businesses add a CAC certificate and RC number. Hosts use the owner’s or representative’s NIN.",
    ],
    [
      "Can I always send an enquiry?",
      "Yes. An agent’s plan never prevents you from sending an enquiry.",
    ],
    [
      "Who pays for a subscription?",
      "Only Yearly agents and Service providers. Basic is free with 3 leads a month; Pro is ₦3,700 a month. Tenants and Shortlet agents never pay a subscription.",
    ],
    [
      "How do shortlet payments and refunds work?",
      "You pay in the app through Paystack. See the selected cancellation policy before booking. Refund rules are pending confirmation.",
    ],
    [
      "When can I withdraw referral earnings?",
      "Cash rewards become available 14 days after they are earned. The minimum withdrawal is ₦5,000 and payouts are processed weekly.",
    ],
    [
      "How do I report a listing or a person?",
      "Use Report on any listing, profile or chat. Reports are anonymous and reviewed by our safety team within 24 hours.",
    ],
  ];
  return (
    <Site search="none">
      <Hero
        eyebrow="Help centre"
        title="Questions, answered"
        text="Search help articles or browse by topic."
      >
        <span className="flex h-[60px] max-w-[560px] items-center gap-3 rounded-[6px] border border-hairline bg-background px-5 text-[16px] text-stone">
          <Search className="size-5" />
          Search help
        </span>
      </Hero>
      <Wrap>
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Account", "Verification", "Listings", "Shortlets", "Payments", "Referrals"].map(
            (x, i) => (
              <Chip key={x} on={i === 0}>
                {x}
              </Chip>
            ),
          )}
        </div>
        <div className={cn("flex flex-col border-t border-hairline", d && "max-w-[880px]")}>
          {qs.map(([q, a], i) => (
            <div key={q} className="flex flex-col gap-3 border-b border-hairline py-6">
              <span className="flex items-center justify-between gap-6 text-[18px] font-semibold text-ink">
                {q}
                <ChevronDown className={cn("size-5 shrink-0", i === 0 && "rotate-180")} />
              </span>
              {i === 0 && (
                <P>
                  <NairaText>{a}</NairaText>
                </P>
              )}
            </div>
          ))}
        </div>
      </Wrap>
    </Site>
  );
}

/* 19 */ export function NotFound() {
  return (
    <Site search="none">
      <section className="flex min-h-[620px] flex-col items-center justify-center gap-6 bg-background px-10 py-24 text-center">
        <span className="tnum font-price text-[120px] font-semibold leading-none tracking-[-0.05em] text-ink">
          404
        </span>
        <H2>This page has moved out</H2>
        <P className="max-w-[440px]">
          The link may be broken or the listing may no longer be available.
        </P>
        <span className="flex gap-3">
          <B>Go to home</B>
          <B v="line">Browse rentals</B>
        </span>
      </section>
    </Site>
  );
}
