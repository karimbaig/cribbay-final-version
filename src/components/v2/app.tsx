import { DashboardLinks, OwnerActions } from "../revision";
import { Star } from "lucide-react";
import { ServiceArt } from "../ServiceArt";
import { MarketNotice, PolicyContext } from "./trust";
import { useContext } from "react";
import {
  Search,
  SlidersHorizontal,
  Bell,
  Compass,
  Heart,
  MessageSquare,
  User,
  MessagesSquare,
  CircleUser,
  Map as MapIcon,
  List,
  Share,
  BedDouble,
  Bath,
  Ruler,
  Wifi,
  Zap,
  Droplets,
  Car,
  ShieldCheck,
  Calendar,
  Check,
  Plus,
  Camera,
  ArrowUpRight,
  Eye,
  ChevronRight,
  LayoutGrid,
  Settings,
  LogOut,
  Bookmark,
  Building2,
  Pencil,
  MapPin,
  MessageSquareOff,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/kit/ui";
import { listings, photos } from "@/lib/listings";
import { roleLabels, useAccountRole, type Role } from "@/lib/account-role";
import { market } from "@/lib/brand";
import { Feed } from "./kit";
import { hostTabs, yearlyTabs } from "./parts";
import {
  Gift,
  Wrench,
  Plug,
  Paintbrush,
  Brush,
  Users,
  ChevronDown,
  X,
  FileText,
  Upload,
} from "lucide-react";
import {
  Back,
  Btn,
  Display,
  Dock,
  Eyebrow,
  Input,
  Nav,
  Phone as P,
  Price,
  Round,
  Row,
  Specs,
  Stack,
  Steps,
  Switch,
  Tag,
  Trust,
} from "./kit";

export const tabs = [
  { icon: Compass, label: "Home" },
  { icon: Search, label: "Search" },
  { icon: MessagesSquare, label: "Messages" },
  { icon: Heart, label: "Saved" },
  { icon: CircleUser, label: "Profile" },
];
const lTabs = [
  { icon: LayoutGrid, label: "Overview" },
  { icon: Building2, label: "Listings" },
  { icon: MessagesSquare, label: "Messages" },
  { icon: CircleUser, label: "Profile" },
];

export function SearchPill({ text = "Where do you want to live?" }: { text?: string }) {
  return (
    <div className="flex h-14 items-center gap-3 rounded-[6px] bg-background pl-4 pr-1.5 shadow-float">
      <Search className="size-5 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-[15px] text-stone">{text}</span>
      <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-ink text-primary-foreground">
        <SlidersHorizontal className="size-[18px]" />
      </span>
    </div>
  );
}

export function ModeSwitch({ shortlet }: { shortlet?: boolean }) {
  return (
    <div className="flex rounded-[6px] bg-paper-deep p-1">
      {["Rent", "Shortlet"].map((t, i) => (
        <span
          key={t}
          className={cn(
            "flex h-10 flex-1 items-center justify-center rounded-[4px] text-[14px] font-semibold",
            (shortlet ? i === 1 : i === 0) ? "bg-background text-ink shadow-float" : "text-stone",
          )}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/** Version 1 filter style: one search field plus a filter button with active count. */
export function FilterBar({ text }: { text: string }) {
  return (
    <div className="flex gap-2">
      <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-[6px] bg-background px-4">
        <Search className="size-5 shrink-0 text-stone" />
        <span className="truncate text-[15px] text-stone">{text}</span>
      </div>
      <span className="relative grid size-12 shrink-0 place-items-center rounded-[6px] bg-background">
        <SlidersHorizontal className="size-5" />
        <span className="tnum absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-primary-foreground">
          3
        </span>
      </span>
    </div>
  );
}

export const services: [typeof Wrench, string][] = [
  [Wrench, "Plumbing"],
  [Brush, "Cleaning"],
  [Plug, "Electrical"],
  [Paintbrush, "Painting"],
];

export function Discover({ shortlet, undated }: { shortlet?: boolean; undated?: boolean }) {
  const role = useAccountRole();
  const name = role === "shortlet" ? "Adaeze" : role === "agent" ? "Olumide" : "Tunde";
  return (
    <P n={shortlet ? "10b" : "10"} label={shortlet ? "Home · shortlet" : "Home · rent"}>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto no-scrollbar px-5 pt-2 *:shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="flex items-center gap-1 text-[13px] font-medium text-stone">
              <MapPin className="size-3.5" />
              {market.current}
              <ChevronDown className="size-3.5" />
            </span>
            <span className="text-[22px] font-semibold tracking-[-0.02em]">Evening, {name}</span>
          </div>
          <Round icon={Bell} tone="line" />
        </div>
        <ModeSwitch shortlet={!!shortlet} />
        <FilterBar text={shortlet ? "Where are you staying?" : "City, area or estate"} />
        {shortlet && (
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-3 rounded-[6px] bg-background p-3">
              <Calendar className="size-5 text-stone" />
              <div className="flex flex-col">
                <Eyebrow className="text-[10px]">Dates</Eyebrow>
                <span
                  data-destination={undated ? "discoverShortlet" : "undated"}
                  className="text-[14px] font-semibold"
                >
                  {undated ? "Add dates" : "14 – 17 Dec"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-[6px] bg-background p-3">
              <Users className="size-5 text-stone" />
              <div className="flex flex-col">
                <Eyebrow className="text-[10px]">Guests</Eyebrow>
                <span className="text-[14px] font-semibold">2 adults</span>
              </div>
            </div>
          </div>
        )}
        {!shortlet && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[17px] font-semibold tracking-[-0.02em]">Home services</span>
              <span className="text-[14px] font-semibold text-primary">See all</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {services.map(([I, t]) => (
                <div
                  key={t}
                  className="flex flex-col items-center gap-2 rounded-[8px] bg-background py-3"
                >
                  <ServiceArt name={t} size={42} />
                  <span className="text-[12px] font-semibold">{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <span className="text-[17px] font-semibold tracking-[-0.02em]">
          {shortlet
            ? undated
              ? "Popular shortlets"
              : "Shortlets for your dates"
            : "Yearly rentals: new and verified"}
        </span>
        <div data-destination={shortlet ? "shortletDetails" : "details"}>
          <Feed
            owner={shortlet ? role === "shortlet" : role === "agent"}
            l={shortlet ? listings[1] : listings[0]}
            night={!!shortlet}
            tags={shortlet ? ["Self check-in"] : ["24h power"]}
          />
        </div>
      </div>
      <Dock items={tabs} active={0} />
    </P>
  );
}

export function Results() {
  return (
    <P n="11" label="Search results">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto no-scrollbar px-5 pt-2 *:shrink-0">
        <FilterBar text="Search area · 3+ beds" />
        <div className="flex items-center justify-between">
          <span className="tnum text-[14px] text-stone">
            <span className="font-semibold text-ink">128</span> verified homes
          </span>
          <div className="flex rounded-[6px] bg-background p-1">
            <span className="grid h-8 w-10 place-items-center rounded-[4px] bg-ink text-primary-foreground">
              <List className="size-4" />
            </span>
            <span className="grid h-8 w-10 place-items-center">
              <MapIcon className="size-4" />
            </span>
          </div>
        </div>
        <Feed l={listings[3]} saved tags={["Pool", "New"]} />
        <Feed l={listings[1]} tags={["Serviced"]} />
      </div>
      <Dock items={tabs} active={1} />
    </P>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex h-[60px] flex-1 items-center justify-between rounded-[6px] bg-paper px-4">
      <div className="flex flex-col">
        <Eyebrow className="text-[10px]">{label}</Eyebrow>
        <span className="text-[15px] font-semibold">{value}</span>
      </div>
      <ChevronDown className="size-5 text-stone" />
    </div>
  );
}

/** Version 1 filter sheet in Version 2 styling. */
export function Filters() {
  return (
    <P n="12" label="Filters">
      <div className="absolute inset-0 overflow-hidden px-5 pt-16 opacity-50">
        <Feed l={listings[0]} />
      </div>
      <div className="absolute inset-0 bg-ink/40" />
      <div className="relative z-10 mt-auto flex h-[88%] flex-col rounded-t-[10px] bg-background">
        <div className="flex justify-center pt-2.5">
          <span className="h-1 w-10 rounded-full bg-hairline" />
        </div>
        <div className="flex items-center justify-between px-5 py-3">
          <X className="size-6" />
          <span className="text-[17px] font-semibold">Filters</span>
          <span className="text-[14px] font-semibold text-primary">Reset</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-hidden border-t border-hairline px-5 pt-5 *:shrink-0">
          <ModeSwitch />
          <div className="flex gap-3">
            <Field label="Region" value="Any" />
            <Field label="Area" value="Any" />
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[14px] font-semibold">Price per year</span>
            <div className="relative h-1 rounded-full bg-paper-deep">
              <div className="absolute inset-y-0 left-[18%] right-[30%] rounded-full bg-ink" />
              <span className="absolute left-[18%] top-1/2 size-6 -translate-1/2 rounded-full border-2 border-ink bg-background" />
              <span className="absolute left-[70%] top-1/2 size-6 -translate-1/2 rounded-full border-2 border-ink bg-background" />
            </div>
            <div className="flex justify-between pt-1">
              <Price value="2,000,000" size="text-[14px]" />
              <Price value="10,000,000" size="text-[14px]" />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[14px] font-semibold">Bedrooms</span>
            <div className="flex gap-2">
              {["Any", "1", "2", "3", "4+"].map((b, i) => (
                <span
                  key={b}
                  className={cn(
                    "tnum grid h-11 flex-1 place-items-center rounded-[6px] text-[14px] font-semibold",
                    i === 2 ? "bg-ink text-primary-foreground" : "bg-paper",
                  )}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-[14px] font-semibold">Property type</span>
            <div className="flex flex-wrap gap-2">
              <Tag tone="ink">Apartment</Tag>
              <Tag tone="line">Duplex</Tag>
              <Tag tone="line">Self-contain</Tag>
              <Tag tone="line">Terrace</Tag>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-[8px] bg-paper p-4">
            <ShieldCheck className="size-5 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <div className="text-[15px] font-semibold">Verified listings only</div>
              <div className="text-[12px] text-stone">Yearly and Shortlet agents checked by us</div>
            </div>
            <Switch on />
          </div>
        </div>
        <div className="border-t border-hairline px-5 pb-11 pt-4">
          <Btn>Show 128 homes</Btn>
        </div>
      </div>
    </P>
  );
}

export function MapScreen() {
  const pins: [string, number, number, boolean?][] = [
    ["6.2M", 18, 26],
    ["8.5M", 52, 40, true],
    ["3.5M", 28, 58],
    ["12M", 70, 22],
    ["4.8M", 66, 66],
  ];
  return (
    <P n="13" label="Map">
      <div className="absolute inset-0 bg-map">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 400 900"
          preserveAspectRatio="none"
        >
          <path d="M0 640 C120 600 220 700 400 620 L400 900 L0 900Z" className="fill-map-water" />
          <rect x="230" y="120" width="120" height="110" rx="20" className="fill-map-park" />
          <path
            d="M-10 300 L410 260 M80 -10 L140 910 M-10 520 L410 470 M270 -10 L300 910"
            className="stroke-map-road"
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M-10 420 L410 380 M200 -10 L210 910"
            className="stroke-map-road"
            strokeWidth="6"
            fill="none"
          />
        </svg>
        {pins.map(([v, x, y, on]) => (
          <span
            key={v}
            className={cn(
              "absolute -translate-x-1/2 rounded-[4px] px-3 py-1.5 shadow-float",
              on ? "bg-ink text-primary-foreground" : "bg-background text-ink",
            )}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <Price value={v} size="text-[13px]" />
          </span>
        ))}
      </div>
      <div className="relative z-10 flex flex-col gap-3 px-5 pt-1">
        <SearchPill text="Search this area" />
      </div>
      <div className="relative z-10 mt-auto flex flex-col gap-3 px-3 pb-[118px]">
        <div className="flex justify-end px-2">
          <Round icon={MapPin} tone="paper" />
        </div>
        <Row l={listings[0]} right={<Round icon={ArrowUpRight} tone="ink" />} />
      </div>
      <Dock items={tabs} active={0} />
    </P>
  );
}

export function Details({ owner = false }: { owner?: boolean } = {}) {
  const am: [typeof Wifi, string][] = [
    [Zap, "24h power"],
    [Droplets, "Borehole"],
    [ShieldCheck, "Security"],
    [Car, "2 parking"],
    [Wifi, "Fibre"],
  ];
  const l = listings[0];
  return (
    <P n="14" label="Property details">
      <div className="absolute inset-x-0 top-0 h-[340px]">
        <img src={l.image} alt={l.title} className="size-full object-cover" />
      </div>
      <div className="relative z-10 flex items-center justify-between px-5 pt-1">
        <Back tone="paper" />
        <div className="flex gap-2">
          <Round icon={Share} tone="paper" />
          {!owner && <Round icon={Heart} tone="paper" />}
        </div>
      </div>
      <div className="relative z-10 mt-[175px] flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto no-scrollbar rounded-t-[10px] bg-paper px-5 pt-6 *:shrink-0">
        <div className="flex flex-col items-start gap-2">
          <Trust l={l} />
          <span className="text-[26px] font-semibold leading-8 tracking-[-0.03em]">{l.title}</span>
          <span className="text-[14px] text-stone">{l.area}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              [BedDouble, `${l.beds}`, "Beds"],
              [Bath, `${l.baths}`, "Baths"],
              [Ruler, `${l.sqm}`, "m²"],
            ] as const
          ).map(([I, v, k]) => (
            <div key={k} className="flex flex-col gap-3 rounded-[8px] bg-background p-3.5">
              <I className="size-5 text-stone" />
              <span className="tnum text-[20px] font-semibold">
                {v}
                <span className="ml-1 text-[13px] font-medium text-stone">{k}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="no-scrollbar flex gap-2 overflow-hidden">
          {am.map(([I, t]) => (
            <Tag key={t} tone="line" icon={I}>
              {t}
            </Tag>
          ))}
        </div>
        <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
          <Avatar initials="OB" size={44} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[15px] font-semibold">Olumide Bakare</span>
            <span className="text-[13px] text-stone">Yearly agent · property owner</span>
          </div>
          {!owner && <Round icon={MessageSquare} tone="line" />}
        </div>
      </div>
      <MarketNotice className="relative bg-paper px-5 py-2" />
      <div className="relative z-10 flex items-center gap-4 border-t border-hairline bg-paper px-5 pb-11 pt-4">
        {owner ? (
          <OwnerActions yearly />
        ) : (
          <>
            <div className="flex flex-col">
              <Price value={l.price} size="text-[20px]" />
              <span className="text-[12px] text-stone">per year · no agency fee</span>
            </div>
            <Btn className="flex-1">Enquire</Btn>
          </>
        )}
      </div>
    </P>
  );
}

export function Gallery() {
  return (
    <P n="15" label="Photo gallery" ink>
      <div className="flex items-center justify-between px-5 pt-1">
        <span className="text-primary-foreground [&>span]:border-ink-line [&>span]:text-primary-foreground">
          <Back />
        </span>
        <span className="tnum text-[14px] font-semibold">2 / 14</span>
        <Round icon={Share} tone="line" className="border-ink-line text-primary-foreground" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 px-3">
        <img
          src={photos.home2}
          alt="Living room"
          className="h-[360px] w-full rounded-[8px] object-cover"
        />
        <div className="grid grid-cols-2 gap-3">
          <img
            src={photos.home4}
            alt="Kitchen"
            className="h-[150px] w-full rounded-[6px] object-cover"
          />
          <img
            src={photos.home1}
            alt="Front"
            className="h-[150px] w-full rounded-[6px] object-cover"
          />
        </div>
      </div>
      <div className="flex gap-2 overflow-hidden px-5 pb-12">
        {["Living room", "Kitchen", "Bedrooms", "Exterior"].map((t, i) => (
          <span
            key={t}
            className={cn(
              "h-9 shrink-0 whitespace-nowrap rounded-[4px] px-4 py-2 text-[13px] font-semibold",
              i === 0 ? "bg-background text-ink" : "border border-ink-line",
            )}
          >
            {t}
          </span>
        ))}
      </div>
    </P>
  );
}

export function Enquiry() {
  return (
    <P n="16" label="Send enquiry">
      <Nav title="Enquiry" />
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-5 pt-2 *:shrink-0">
        <Row l={listings[0]} />
        <div className="flex flex-col gap-3">
          <span className="text-[15px] font-semibold">Preferred viewing</span>
          <div className="grid grid-cols-4 gap-2">
            {[
              ["Thu", "14"],
              ["Fri", "15"],
              ["Sat", "16"],
              ["Mon", "18"],
            ].map(([d, n], i) => (
              <div
                key={n}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-[6px] py-3",
                  i === 2 ? "bg-ink text-primary-foreground" : "bg-background",
                )}
              >
                <span className="text-[12px] opacity-60">{d}</span>
                <span className="tnum text-[20px] font-semibold">{n}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Tag tone="ink">10:00</Tag>
          <Tag>12:30</Tag>
          <Tag>15:00</Tag>
        </div>
        <div className="flex h-[140px] flex-col gap-2 rounded-[6px] bg-background p-4">
          <Eyebrow>Message</Eyebrow>
          <p className="text-[15px] leading-6">
            Hello Olumide, I'd like to view the duplex on Saturday. I work in Victoria Island and
            can move in from January.
          </p>
        </div>
      </div>
      <div className="px-5 pb-12 pt-4">
        <Btn icon={ArrowUpRight}>Send enquiry</Btn>
      </div>
    </P>
  );
}

/** A tenant's view when the agent behind a listing has used all their free leads. */
export function Sent() {
  return (
    <P n="17" label="Enquiry sent">
      <div className="flex flex-1 flex-col px-7 pb-12 pt-16">
        <span className="grid size-20 place-items-center rounded-[8px] bg-success-soft text-success">
          <Check className="size-9" strokeWidth={2.4} />
        </span>
        <div className="mt-10 flex flex-col gap-3">
          <Display className="text-[40px] leading-[46px]">Sent to Olumide</Display>
          <p className="text-[16px] leading-6 text-stone">
            He usually replies within 2 hours. We'll notify you the moment he does.
          </p>
        </div>
        <div className="mt-8 flex items-center gap-3 rounded-[8px] bg-background p-4">
          <Calendar className="size-5 text-stone" />
          <span className="text-[15px]">
            Viewing requested · <span className="font-semibold">Sat 16 Nov, 10:00</span>
          </span>
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <Btn>View conversation</Btn>
          <span className="text-center text-[15px] font-semibold text-stone">Keep browsing</span>
        </div>
      </div>
    </P>
  );
}

export function Saved({ empty }: { empty?: boolean }) {
  return (
    <P n={empty ? "19" : "18"} label={empty ? "Saved · empty" : "Saved"}>
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto no-scrollbar px-5 pt-3 *:shrink-0">
        <div className="flex items-end justify-between">
          <Display>Saved</Display>
          {!empty && <span className="tnum pb-1 text-[14px] text-stone">3 homes</span>}
        </div>
        {empty ? (
          <div className="mt-16 flex flex-col items-center gap-5 text-center">
            <span className="grid size-24 place-items-center rounded-[8px] bg-background">
              <Bookmark className="size-9 text-stone" />
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-[22px] font-semibold tracking-[-0.02em]">
                Nothing saved yet
              </span>
              <p className="mx-auto max-w-[260px] text-[15px] leading-6 text-stone">
                Tap the heart on any home to keep it here and get price updates.
              </p>
            </div>
            <Btn className="w-auto px-8">Start exploring</Btn>
          </div>
        ) : (
          <>
            <div className="flex gap-2">
              <Tag tone="ink">All</Tag>
              <Tag>Rent</Tag>
              <Tag>Shortlet</Tag>
            </div>
            <Feed l={listings[0]} saved compact />
            {[listings[2], listings[3]].map((l) => (
              <Row
                key={l.id}
                l={l}
                right={<Heart className="size-5 shrink-0 fill-primary text-primary" />}
              />
            ))}
          </>
        )}
      </div>
      <Dock items={tabs} active={3} />
    </P>
  );
}

export function Overview() {
  const bars = [30, 45, 38, 62, 54, 80, 70];
  return (
    <P n="20" label="Shortlet agent overview">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto no-scrollbar px-5 pt-2 *:shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar initials="AK" />
            <div className="flex flex-col">
              <Eyebrow>Shortlet agent</Eyebrow>
              <span className="text-[17px] font-semibold">Adaeze Kalu</span>
            </div>
          </div>
          <Round icon={Bell} tone="line" />
        </div>
        <DashboardLinks />
        <div className="flex flex-col gap-5 rounded-[8px] bg-ink p-5 text-primary-foreground">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-primary-foreground/60">Listing views · 7 days</span>
              <span className="tnum text-[40px] font-semibold leading-none tracking-[-0.04em]">
                2,418
              </span>
            </div>
            <span className="rounded-[4px] bg-background/10 px-2.5 py-1 text-[12px] font-semibold">
              +18%
            </span>
          </div>
          <div className="flex h-20 items-end gap-2">
            {bars.map((b, i) => (
              <span
                key={i}
                className={cn("flex-1 rounded-[3px]", i === 5 ? "bg-background" : "bg-ink-2")}
                style={{ height: `${b}%` }}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-6 rounded-[8px] bg-background p-4">
            <Calendar className="size-5 text-stone" />
            <div>
              <span className="tnum text-[26px] font-semibold">12</span>
              <div className="text-[13px] text-stone">Upcoming bookings</div>
            </div>
          </div>
          <div className="flex flex-col gap-6 rounded-[8px] bg-background p-4">
            <Building2 className="size-5 text-stone" />
            <div>
              <span className="tnum text-[26px] font-semibold">3</span>
              <div className="text-[13px] text-stone">Live listings</div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-[8px] border border-dashed border-stone/40 p-4">
          <span className="grid size-11 place-items-center rounded-[6px] bg-primary text-primary-foreground">
            <Plus className="size-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold">List a new property</span>
            <span className="text-[13px] text-stone">Takes about 6 minutes</span>
          </div>
        </div>
      </div>
      <Dock items={hostTabs} active={0} />
    </P>
  );
}

export function Listings() {
  const role = useAccountRole();
  const st = [
    ["Live", "success"],
    ["In review", "blue"],
    ["Live", "success"],
  ] as const;
  return (
    <P n="21" label="My listings">
      <div className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-hidden px-5 pt-2 *:shrink-0">
        <div className="flex items-end justify-between">
          <Display>Listings</Display>
          <Round icon={Plus} tone="ink" />
        </div>
        <div className="flex gap-2">
          <Tag tone="ink">All 3</Tag>
          <Tag>Live 2</Tag>
          <Tag>In review 1</Tag>
        </div>
        {[listings[0], listings[1]].map((l, i) => (
          <div
            key={l.id}
            data-destination={role === "shortlet" ? "ownerListing" : "ownerYearly"}
            className="overflow-hidden rounded-[8px] bg-background"
          >
            <div className="relative h-[152px] w-full">
              <img src={l.image} alt={l.title} className="size-full object-cover" />
              <div className="absolute left-3 top-3">
                <Tag tone={st[i]?.[1] ?? "success"}>{st[i]?.[0] ?? "Live"}</Tag>
              </div>
              <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95 text-ink">
                <Pencil className="size-4" />
              </span>
            </div>
            <div className="flex flex-col gap-2 p-3.5">
              <div className="flex items-baseline justify-between gap-2">
                <Price value={l.price} period={l.period} size="text-[18px]" />
                <span className="tnum text-[12px] text-stone">
                  {l.beds} bd · {l.baths} ba
                </span>
              </div>
              <span className="truncate text-[14px] text-stone">
                <span className="font-semibold text-ink">{l.title}</span> · {l.area}
              </span>
              <div className="flex items-center gap-4 border-t border-hairline pt-2.5 text-[12px] text-stone">
                <span className="tnum flex items-center gap-1.5">
                  <Eye className="size-3.5" />
                  {[842, 0][i]} views
                </span>
                <span className="tnum flex items-center gap-1.5">
                  <MessageSquare className="size-3.5" />
                  {[7, 0][i]} enquiries
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Dock items={role === "shortlet" ? hostTabs : yearlyTabs} active={1} />
    </P>
  );
}

export function AddProperty() {
  return (
    <P n="22" label="Add property · photos">
      <Nav
        title="New listing"
        right={<span className="text-[14px] font-semibold text-stone">Save</span>}
      />
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-5 pt-1 *:shrink-0">
        <div className="flex flex-col gap-3">
          <Steps total={7} at={4} />
          <Eyebrow>Step 5 of 7</Eyebrow>
          <Display>Add photos</Display>
          <p className="text-[14px] leading-5 text-stone">
            At least 5 clear photos. The first one becomes your cover.
          </p>
        </div>
        <div className="grid grid-cols-3 grid-rows-2 gap-2" style={{ height: 250 }}>
          <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[8px]">
            <img src={photos.home1} alt="" className="size-full object-cover" />
            <span className="absolute left-2.5 top-2.5 rounded-[4px] bg-background px-2.5 py-1 text-[12px] font-semibold">
              Cover
            </span>
          </div>
          <img src={photos.home2} alt="" className="size-full rounded-[6px] object-cover" />
          <img src={photos.home4} alt="" className="size-full rounded-[6px] object-cover" />
        </div>
        <div className="flex h-[96px] items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40">
          <Camera className="size-5 text-stone" />
          <span className="text-[15px] font-semibold">Add more photos</span>
          <span className="tnum text-[13px] text-stone">3 / 5</span>
        </div>
        <Input label="Property title" value="4-Bed Semi-Detached Duplex" />
      </div>
      <div className="flex gap-3 px-5 pb-12 pt-4">
        <Btn variant="line" className="w-[120px]">
          Back
        </Btn>
        <Btn className="flex-1">Next</Btn>
      </div>
    </P>
  );
}

export function Me({ account }: { account?: Role } = {}) {
  const currentRole = useAccountRole();
  const role = account ?? currentRole;
  const items: [typeof User, string, string?][] = [
    [User, "Personal details"],
    [ShieldCheck, "Identity", "ID verified"],
    [Star, "Reviews"],
    [Bell, "Notifications"],
    [Gift, "Refer & earn"],
    [Settings, "Settings"],
    [LogOut, "Sign out"],
  ];
  return (
    <P n="23" label={role === "shortlet" ? "Profile · Shortlet agent" : "Profile"}>
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto no-scrollbar px-5 pt-3 *:shrink-0">
        <div className="flex flex-col items-center gap-3 rounded-[8px] bg-background px-5 py-7">
          <Avatar
            initials={role === "shortlet" ? "AK" : role === "agent" ? "OB" : "TA"}
            size={76}
          />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[22px] font-semibold tracking-[-0.02em]">
              {role === "shortlet"
                ? "Adaeze Kalu"
                : role === "agent"
                  ? "Olumide Bakare"
                  : "Tunde Adeyemi"}
            </span>
            <span className="text-[14px] text-stone">{roleLabels[role]} · since Oct 2026</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-success/10 px-3 py-1.5 text-[13px] font-semibold text-ink">
            <ShieldCheck className="size-4 text-success" />
            ID verified
          </span>
        </div>
        <div className="flex flex-col rounded-[8px] bg-background px-4">
          {items.map(([I, t, v], i) => (
            <div
              key={t}
              className={cn(
                "flex h-[60px] items-center gap-4",
                i > 0 && "border-t border-hairline",
              )}
            >
              <I className={cn("size-5", t === "Sign out" ? "text-destructive" : "text-stone")} />
              <span
                className={cn(
                  "flex-1 text-[15px] font-medium",
                  t === "Sign out" && "text-destructive",
                )}
              >
                {t}
              </span>
              {v && (
                <span className="rounded-[4px] bg-success/10 px-2.5 py-1 text-[12px] font-semibold text-ink">
                  {v}
                </span>
              )}
              {t !== "Sign out" && <ChevronRight className="size-5 text-stone" />}
            </div>
          ))}
        </div>
      </div>
      <Dock items={tabs} active={4} />
    </P>
  );
}
