import { ProviderChat, Deposit, OwnerActions } from "../revision";
import { ServiceArt } from "../ServiceArt";
import { policyById } from "@/lib/policies";
import { MarketNotice, PolicyContext } from "./trust";
import { useContext } from "react";
import {
  Search,
  Clock,
  MapPin,
  X,
  SlidersHorizontal,
  Heart,
  Share,
  Star,
  Calendar,
  Wifi,
  Zap,
  Snowflake,
  Tv,
  KeyRound,
  Check,
  Wrench,
  Brush,
  Plug,
  Paintbrush,
  Hammer,
  Bug,
  Sofa,
  Droplets,
  ArrowUpRight,
  Camera,
  ChevronRight,
  MessageSquare,
  SearchX,
  Megaphone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/kit/ui";
import { listings, photos } from "@/lib/listings";
import { market } from "@/lib/brand";
import {
  Dock as D,
  Back,
  Btn,
  Eyebrow,
  Feed,
  Phone as P,
  Price,
  Round,
  Row,
  Tag,
  Trust,
  Input,
} from "./kit";
import { tabs, ModeSwitch } from "./app";
import { Area, Form, KV, Note, Pill, Rows, Sheet, Stars, Status, Seg } from "./parts";

export function SearchScreen() {
  return (
    <Form n="10c" label="Search" dock={{ items: tabs, active: 1 }}>
      <div className="flex h-12 items-center gap-3 rounded-[6px] bg-background px-4 ring-2 ring-primary">
        <Search className="size-5 text-stone" />
        <span className="flex-1 text-[15px] font-medium">Lekki</span>
        <X className="size-5 text-stone" />
      </div>
      <ModeSwitch />
      <Rows
        items={[
          { icon: MapPin, t: "Lekki Phase 1", s: "Eti-Osa, Lagos", chevron: false },
          { icon: MapPin, t: "Lekki Gardens", s: "Ajah, Lagos", chevron: false },
          { icon: MapPin, t: "Lekki County Homes", s: "Ikota, Lagos", chevron: false },
        ]}
      />
      <div className="flex items-center justify-between">
        <Eyebrow>Recent</Eyebrow>
        <span className="text-[13px] font-semibold text-primary">Clear</span>
      </div>
      <Rows
        items={[
          { icon: Clock, t: "Wuse II · 3+ beds", s: "Rent · up to 7M", chevron: false },
          { icon: Clock, t: "Ikeja GRA · shortlet", s: "14–17 Dec · 2 guests", chevron: false },
        ]}
      />
    </Form>
  );
}

export function EmptyResults() {
  return (
    <Form n="11b" label="No results" dock={{ items: tabs, active: 1 }}>
      <div className="flex gap-2">
        <div className="flex h-12 flex-1 items-center gap-3 rounded-[6px] bg-background px-4">
          <Search className="size-5 text-stone" />
          <span className="truncate text-[15px] text-stone">Banana Island · 1 bed · under 1M</span>
        </div>
        <span className="grid size-12 place-items-center rounded-[6px] bg-background">
          <SlidersHorizontal className="size-5" />
        </span>
      </div>
      <div className="mt-10 flex flex-col items-center gap-5 text-center">
        <span className="grid size-24 place-items-center rounded-[8px] bg-background">
          <SearchX className="size-9 text-stone" />
        </span>
        <div className="flex flex-col gap-2">
          <span className="text-[22px] font-semibold tracking-[-0.02em]">No homes match yet</span>
          <p className="mx-auto max-w-[270px] text-[15px] leading-6 text-stone">
            Try a wider price range or a nearby area. We'll alert you when one appears.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Tag tone="line">Remove price limit</Tag>
        <Tag tone="line">Try Ikoyi</Tag>
        <Tag tone="line">Any beds</Tag>
      </div>
      <Btn variant="line">Save this search</Btn>
    </Form>
  );
}

export function PinPreview() {
  const l = listings[1];
  return (
    <P n="13b" label="Map · pin preview">
      <div className="absolute inset-0 bg-map">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 400 900"
          preserveAspectRatio="none"
        >
          <rect x="40" y="380" width="140" height="120" rx="20" className="fill-map-park" />
          <path
            d="M-10 250 L410 210 M120 -10 L160 910 M-10 600 L410 560 M300 -10 L330 910"
            className="stroke-map-road"
            strokeWidth="14"
            fill="none"
          />
        </svg>
        {(
          [
            ["6.2M", 46, 34, true],
            ["4.1M", 22, 20],
            ["9.8M", 74, 46],
            ["3.2M", 30, 52],
          ] as const
        ).map(([v, x, y, on]) => (
          <span
            key={v}
            className={cn(
              "absolute -translate-x-1/2 rounded-[4px] px-3 py-1.5 shadow-float",
              on ? "scale-110 bg-ink text-primary-foreground" : "bg-background",
            )}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <Price value={v} size="text-[13px]" />
          </span>
        ))}
      </div>
      <div className="relative z-10 flex items-center gap-3 px-5 pt-1">
        <Back tone="paper" />
        <div className="flex h-11 flex-1 items-center rounded-[6px] bg-background px-4 text-[15px] shadow-float">
          Wuse II, Abuja
        </div>
      </div>
      <div className="relative z-10 mt-auto px-3 pb-[118px]">
        <div className="flex flex-col overflow-hidden rounded-[8px] bg-background shadow-float">
          <div className="relative h-[150px]">
            <img src={l.image} alt={l.title} className="size-full object-cover" />
            <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95">
              <Heart className="size-[18px]" />
            </span>
            <span className="absolute left-3 top-3">
              <Trust l={l} onPhoto />
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 flex-col gap-1">
              <Price value={l.price} period="/year" size="text-[18px]" />
              <span className="truncate text-[13px] text-stone">{l.title}</span>
            </div>
            <Round icon={ArrowUpRight} tone="ink" />
          </div>
        </div>
      </div>
      <D items={tabs} active={1} />
    </P>
  );
}

export function ShortletDetails({ owner = false }: { owner?: boolean } = {}) {
  const { selected } = useContext(PolicyContext);
  const l = listings[1];
  return (
    <P n="14b" label="Shortlet details">
      <div className="absolute inset-x-0 top-0 h-[320px]">
        <img src={photos.home2} alt="" className="size-full object-cover" />
      </div>
      <div className="relative z-10 flex items-center justify-between px-5 pt-1">
        <Back tone="paper" />
        <div className="flex gap-2">
          <Round icon={Share} tone="paper" />
          {!owner && <Round icon={Heart} tone="paper" />}
        </div>
      </div>
      <div className="relative z-10 mt-[160px] flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto no-scrollbar rounded-t-[10px] bg-paper px-5 pt-6 *:shrink-0">
        <div className="flex flex-col items-start gap-2">
          <div className="flex items-center gap-2">
            <Trust l={l} />
            <span className="tnum flex items-center gap-1 text-[13px] font-semibold">
              <Star className="size-3.5 fill-ink" />
              4.92 · 61 reviews
            </span>
          </div>
          <span className="text-[24px] font-semibold leading-8 tracking-[-0.03em]">
            Ocean View Serviced Loft
          </span>
          <span className="text-[14px] text-stone">Wuse II, Abuja · 2 guests · 1 bedroom</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-3 rounded-[6px] bg-background p-3">
            <Calendar className="size-5 text-stone" />
            <div className="flex flex-col">
              <Eyebrow className="text-[10px]">Check-in</Eyebrow>
              <span className="text-[14px] font-semibold">Sat 14 Dec</span>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-[6px] bg-background p-3">
            <Calendar className="size-5 text-stone" />
            <div className="flex flex-col">
              <Eyebrow className="text-[10px]">Check-out</Eyebrow>
              <span className="text-[14px] font-semibold">Tue 17 Dec</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              [KeyRound, "Self check-in"],
              [Zap, "24h power"],
              [Wifi, "Fibre"],
              [Snowflake, "AC"],
              [Tv, "Smart TV"],
            ] as const
          ).map(([I, t]) => (
            <Tag key={t} tone="line" icon={I}>
              {t}
            </Tag>
          ))}
        </div>
        <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
          <Avatar initials="AK" size={44} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[15px] font-semibold">Adaeze · Shortlet agent</span>
            <span className="text-[13px] text-stone">Superhost · 3 years hosting</span>
          </div>
          {!owner && <Round icon={MessageSquare} tone="line" />}
        </div>
      </div>
      <span
        data-destination="bookingPolicies"
        className="relative bg-paper px-5 pt-2 text-sm font-semibold underline"
      >
        Cancellation policy · {policyById(selected).t}
      </span>
      <div className="relative bg-paper px-5">
        <Deposit />
      </div>
      <MarketNotice className="relative bg-paper px-5 py-2" />
      <div className="relative z-10 flex items-center gap-4 border-t border-hairline bg-paper px-5 pb-11 pt-4">
        {owner ? (
          <OwnerActions />
        ) : (
          <>
            <div className="flex flex-col">
              <Price value="85,000" period="/night" size="text-[20px]" />
              <span className="text-[12px] font-semibold text-primary underline">
                3 nights · ₦255,000
              </span>
            </div>
            <Btn className="flex-1">Reserve</Btn>
          </>
        )}
      </div>
    </P>
  );
}

export function Fees() {
  return (
    <Sheet n="14c" label="Fee breakdown" behind={<Feed l={listings[0]} />}>
      <div className="flex flex-col gap-1">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">What you'll pay</span>
        <span className="text-[14px] text-stone">4-Bed Semi-Detached Duplex · first year</span>
      </div>
      <KV
        rows={[
          ["Annual rent", <Price key="a" value="8,500,000" size="text-[14px]" />],
          ["Caution deposit (refundable)", <Price key="b" value="500,000" size="text-[14px]" />],
          ["Service charge", <Price key="c" value="350,000" size="text-[14px]" />],
          ["Legal / agreement fee", <Price key="d" value="250,000" size="text-[14px]" />],
          ["Agency fee", "None"],
        ]}
        total={["Total to move in", <Price key="t" value="9,600,000" size="text-[18px]" />]}
      />
      <Note>Fees are set by the agent and shown before you enquire. No hidden charges.</Note>
      <Btn>Enquire about this home</Btn>
    </Sheet>
  );
}

export function SavedToast() {
  return (
    <P n="14d" label="Saved · interaction">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-5 pt-3">
        <Feed l={listings[0]} saved />
        <Feed l={listings[3]} compact />
      </div>
      <div className="absolute inset-x-4 bottom-[110px] z-30 flex items-center gap-3 rounded-[8px] bg-ink p-3 pl-4 text-primary-foreground shadow-float">
        <Heart className="size-5 fill-primary-foreground" />
        <span className="flex-1 text-[14px] font-medium">Saved to your list</span>
        <span className="rounded-[4px] bg-background/10 px-3 py-1.5 text-[13px] font-semibold">
          Undo
        </span>
      </div>
      <D items={tabs} active={0} />
    </P>
  );
}

const cats = [
  [Wrench, "Plumbing", 48],
  [Brush, "Cleaning", 112],
  [Plug, "Electrical", 63],
  [Paintbrush, "Painting", 37],
  [Hammer, "Carpentry", 29],
  [Bug, "Pest control", 18],
  [Sofa, "Moving", 24],
  [Droplets, "Borehole", 12],
] as const;

export function Categories() {
  return (
    <Form
      n="29b"
      label="Service categories"
      nav=""
      title="What do you need?"
      sub={`Verified providers near ${market.current.toLowerCase()}.`}
      dock={{ items: tabs, active: 0 }}
    >
      <div className="flex h-12 items-center gap-3 rounded-[6px] bg-background px-4">
        <Search className="size-5 text-stone" />
        <span className="text-[15px] text-stone">Search a service</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {cats.map(([I, t, c], i) => (
          <div
            key={t}
            className={cn(
              "flex flex-col gap-3 rounded-[8px] bg-background p-4",
              i === 0 && "ring-2 ring-ink",
            )}
          >
            <ServiceArt name={t} size={42} />
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold">{t}</span>
              <span className="tnum text-[12px] text-stone">{c} providers</span>
            </div>
          </div>
        ))}
      </div>
    </Form>
  );
}

const pros = [
  ["Chinedu Okafor", "CO", "4.9", 212, "2.1 km", true],
  ["Musa Plumbing Ltd", "MP", "4.8", 140, "3.4 km"],
  ["Emeka Waterworks", "EW", "4.7", 88, "5.0 km"],
] as const;

export function ProviderResults() {
  return (
    <Form
      n="29c"
      label="Provider results"
      nav="Plumbing"
      navRight={<Round icon={SlidersHorizontal} tone="line" />}
      dock={{ items: tabs, active: 0 }}
    >
      <div className="flex gap-2">
        <Tag tone="ink">Within 10 km</Tag>
        <Tag tone="line">Top rated</Tag>
        <Tag tone="line">Available today</Tag>
      </div>
      <span className="tnum text-[14px] text-stone">
        <b className="font-semibold text-ink">48</b> plumbers near you
      </span>
      {pros.map(([n, i, r, j, d, ad]) => (
        <div key={n} className="flex flex-col gap-3 rounded-[8px] bg-background p-4">
          <div className="flex items-center gap-3">
            <Avatar initials={i} size={52} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-center gap-2 truncate text-[15px] font-semibold">
                {n}
              </span>
              <span className="tnum flex items-center gap-1 text-[13px] text-stone">
                <Star className="size-3.5 fill-ink text-ink" />
                <b className="font-semibold text-ink">{r}</b> · {j} jobs · {d}
              </span>
            </div>
            {ad ? <Pill tone="muted">Sponsored</Pill> : <Pill tone="info">ID verified</Pill>}
          </div>
          <div className="flex gap-2">
            <Btn variant="line" className="h-11 flex-1 text-[14px]">
              Profile
            </Btn>
            <Btn className="h-11 flex-1 text-[14px]">Request</Btn>
          </div>
        </div>
      ))}
    </Form>
  );
}

export function ProviderFilters() {
  return (
    <Sheet
      n="29d"
      label="Provider filters"
      behind={<Rows items={[{ t: "Chinedu Okafor" }, { t: "Musa Plumbing" }]} />}
    >
      <div className="flex items-center justify-between">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">Filters</span>
        <span className="text-[14px] font-semibold text-primary">Reset</span>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Category</span>
        <div className="flex flex-wrap gap-2">
          <Tag tone="ink">Plumbing</Tag>
          <Tag tone="line">Electrical</Tag>
          <Tag tone="line">Cleaning</Tag>
          <Tag tone="line">Painting</Tag>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Service area</span>
        <Seg items={["5 km", "10 km", "25 km", "City"]} at={1} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Rating</span>
        <Seg items={["Any", "4.0+", "4.5+"]} at={2} />
      </div>
      <Btn>Show 31 providers</Btn>
    </Sheet>
  );
}

export function Portfolio() {
  return (
    <Form n="30b" label="Provider portfolio" nav="Past work · 24">
      <Seg items={["All", "Bathrooms", "Kitchens", "Pumps"]} />
      <div className="grid grid-cols-2 gap-2" style={{ height: 520 }}>
        <img
          src={photos.home4}
          alt=""
          className="row-span-2 size-full rounded-[8px] object-cover"
        />
        <img src={photos.home2} alt="" className="size-full rounded-[8px] object-cover" />
        <img src={photos.home3} alt="" className="size-full rounded-[8px] object-cover" />
        <img
          src={photos.home1}
          alt=""
          className="col-span-2 size-full rounded-[8px] object-cover"
        />
      </div>
    </Form>
  );
}

export function ServiceRequest() {
  return (
    <Form
      n="30c"
      label="Service request"
      nav="Request"
      title="Describe the job"
      foot={<Btn icon={ArrowUpRight}>Send request</Btn>}
    >
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
        <Avatar initials="CO" size={44} />
        <div className="flex flex-col">
          <span className="text-[15px] font-semibold">Chinedu Okafor</span>
          <span className="text-[13px] text-stone">Plumbing · replies in 1 hr</span>
        </div>
      </div>
      <Area
        label="The problem"
        text="Kitchen sink is leaking from the pipe joint underneath. Water on the floor every morning."
        h={120}
      />
      <div className="grid grid-cols-2 gap-2">
        <Input label="Preferred day" value="Thu 14 Nov" icon={Calendar} />
        <Input label="Time" value="Morning" />
      </div>
      <Input label="Address" value="12 Admiralty Way, Lekki" icon={MapPin} />
      <div className="flex items-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40 p-4">
        <Camera className="size-5 text-stone" />
        <span className="text-[14px] font-semibold">Add photos (2)</span>
      </div>
    </Form>
  );
}

export function RequestSent() {
  return (
    <Status
      n="30d"
      label="Request sent"
      tone="success"
      title="Request sent to Chinedu"
      text="He usually responds within an hour with a visit time and a quote."
      primary="View request"
      secondary="Back to services"
    >
      <KV
        rows={[
          ["Job", "Leaking sink"],
          ["When", "Thu 14 Nov · morning"],
          ["Reference", "#SR-3381"],
        ]}
      />
    </Status>
  );
}

const reqs = [
  ["Leaking sink", "Chinedu Okafor", "Quote received", "info"],
  ["Deep clean · 3 bed", "Sparkle Home Co.", "Booked Fri", "success"],
  ["Socket repair", "Bright Volt Ltd", "Waiting", "wait"],
  ["Repaint bedroom", "Ifeoma Nwosu", "Completed", "muted"],
] as const;

export function MyRequests() {
  return (
    <Form
      n="30e"
      label="My service requests"
      nav=""
      title="My requests"
      dock={{ items: tabs, active: 4 }}
    >
      <Seg items={["Active", "Completed"]} />
      <div className="flex flex-col gap-2">
        {reqs.map(([t, p, s, tone]) => (
          <div key={t} className="flex items-center gap-3 rounded-[8px] bg-background p-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-paper-deep">
              <ServiceArt name="Plumbing" size={36} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[15px] font-semibold">{t}</span>
              <span className="truncate text-[13px] text-stone">{p}</span>
            </div>
            <Pill tone={tone}>{s}</Pill>
          </div>
        ))}
      </div>
    </Form>
  );
}

export function RequestDetail() {
  const steps = [
    ["Request sent", "13 Nov, 08:40", true],
    ["Quote received", "13 Nov, 09:15", true],
    ["Visit booked", "Accept quote to book", false],
    ["Job completed", "", false],
  ] as const;
  return (
    <Form
      n="30f"
      label="Request details"
      nav="#SR-3381"
      foot={
        <>
          <Btn variant="line" className="w-[120px]" icon={MessageSquare}>
            Chat
          </Btn>
          <Btn className="flex-1">Accept quote</Btn>
        </>
      }
    >
      <div className="flex flex-col gap-1">
        <Pill tone="info">Quote received</Pill>
        <span className="mt-2 text-[24px] font-semibold tracking-[-0.025em]">Leaking sink</span>
        <span className="text-[14px] text-stone">Chinedu Okafor · Thu 14 Nov, morning</span>
      </div>
      <KV
        rows={[
          ["Call-out", <Price key="a" value="5,000" size="text-[14px]" />],
          ["Labour", <Price key="b" value="15,000" size="text-[14px]" />],
          ["Parts (estimate)", <Price key="c" value="8,500" size="text-[14px]" />],
        ]}
        total={["Quote", <Price key="t" value="28,500" size="text-[18px]" />]}
      />
      <div className="flex flex-col gap-0 rounded-[8px] bg-background p-4">
        {steps.map(([t, s, done], i) => (
          <div key={t} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-full",
                  done ? "bg-ink text-primary-foreground" : "border-2 border-hairline",
                )}
              >
                {done && <Check className="size-3.5" strokeWidth={3} />}
              </span>
              {i < 3 && (
                <span
                  className={cn("w-0.5 flex-1", done ? "bg-ink" : "bg-hairline")}
                  style={{ minHeight: 20 }}
                />
              )}
            </div>
            <div className="flex flex-col pb-3">
              <span className={cn("text-[14px] font-semibold", !done && "text-stone")}>{t}</span>
              {s && <span className="text-[12px] text-stone">{s}</span>}
            </div>
          </div>
        ))}
      </div>
    </Form>
  );
}

export function ProviderEnquiry({ example = false }: { example?: boolean } = {}) {
  return (
    <Form n={example ? "30h" : "30g"} label="Provider chat" nav="Messages">
      <ProviderChat example={example} />
    </Form>
  );
}

export function Sponsored() {
  return (
    <Form n="11c" label="Sponsored in results" dock={{ items: tabs, active: 1 }}>
      <div className="flex items-center justify-between">
        <span className="tnum text-[14px] text-stone">
          <b className="font-semibold text-ink">128</b> verified homes
        </span>
        <span className="flex items-center gap-1 text-[12px] text-stone">
          <Megaphone className="size-3.5" />
          Sponsored first
        </span>
      </div>
      <div className="relative">
        <Feed l={listings[3]} tags={["Sponsored"]} />
      </div>
      <Row l={listings[1]} right={<ChevronRight className="size-5 text-stone" />} />
    </Form>
  );
}
