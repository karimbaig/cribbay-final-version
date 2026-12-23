import { DashboardLinks, NetPayout } from "../revision";
import { money, useFee, hostEarnings } from "@/lib/platform-settings";
import {
  Home,
  CalendarDays,
  MapPin,
  Crosshair,
  BedDouble,
  Bath,
  Ruler,
  Eye,
  MessageSquare,
  Pencil,
  Trash2,
  Check,
  Lock,
  Phone,
  Mail,
  Calendar,
  Users,
  Landmark,
  ChevronRight,
  ArrowUpRight,
  Wallet,
  BadgeCheck,
  Hourglass,
  Building2,
  Handshake,
  Megaphone,
  Share,
} from "lucide-react";
import { canSubscribe, useAccountRole } from "@/lib/account-role";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/kit/ui";
import { listings, photos } from "@/lib/listings";
import {
  Btn,
  Eyebrow,
  Input,
  Phone as P,
  Price,
  Tag,
  Feed,
  Trust,
  Back,
  Round,
  ProBadge,
  IdVerified,
} from "./kit";
import {
  Form,
  KV,
  Note,
  Pick,
  Pill,
  Rows,
  Seg,
  Sheet,
  Stat,
  Status,
  Panel,
  hostTabs,
  yearlyTabs,
} from "./parts";
import { PolicyCard, MarketNotice } from "./trust";

const l = listings[0];
const save = (
  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-success">
    <Check className="size-4" />
    Draft saved
  </span>
);
const nextFoot = (t = "Next") => (
  <>
    <Btn variant="line" className="w-[120px]">
      Back
    </Btn>
    <Btn className="flex-1">{t}</Btn>
  </>
);

export function NewBasics() {
  return (
    <Form
      n="80"
      label="Add property · basics"
      nav="New listing"
      navRight={save}
      steps={[2, 7]}
      title="Tell us about the place"
      foot={nextFoot()}
    >
      <Input label="Listing title" value="4-Bed Semi-Detached Duplex" state="focus" />
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Property type</span>
        <div className="flex flex-wrap gap-2">
          <Tag tone="line">Apartment</Tag>
          <Tag tone="ink">Duplex</Tag>
          <Tag tone="line">Self-contain</Tag>
          <Tag tone="line">Terrace</Tag>
          <Tag tone="line">Bungalow</Tag>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            [BedDouble, "4", "Beds"],
            [Bath, "5", "Baths"],
            [Ruler, "320", "m²"],
          ] as const
        ).map(([I, v, k]) => (
          <div key={k} className="flex flex-col gap-3 rounded-[8px] bg-background p-3.5">
            <I className="size-5 text-stone" />
            <span className="tnum text-[20px] font-semibold">
              {v}
              <span className="ml-1 text-[12px] font-medium text-stone">{k}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Furnishing</span>
        <Seg items={["Unfurnished", "Semi", "Furnished"]} at={1} />
      </div>
    </Form>
  );
}

export function Pricing() {
  return (
    <Form
      n="82"
      label="Add property · details & pricing"
      nav="New listing"
      navRight={save}
      steps={[3, 7]}
      title="Rent per year"
      foot={nextFoot()}
    >
      <div className="flex flex-col gap-1 rounded-[8px] bg-background p-4 ring-2 ring-primary">
        <Eyebrow className="text-[11px] text-primary">Rent per year</Eyebrow>
        <Price value="8,500,000" size="text-[32px]" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Minimum term</span>
        <Seg items={["1 year", "2 years", "3 years"]} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Amenities</span>
        <div className="flex flex-wrap gap-2">
          <Tag tone="ink">24h power</Tag>
          <Tag tone="ink">Borehole</Tag>
          <Tag tone="ink">Security</Tag>
          <Tag tone="line">Pool</Tag>
          <Tag tone="line">Gym</Tag>
          <Tag tone="line">Parking</Tag>
        </div>
      </div>
      <Input label="Available from" value="1 January 2027" icon={Calendar} />
    </Form>
  );
}

export function PropFees() {
  const f: [string, string][] = [
    ["Caution deposit (refundable)", "500,000"],
    ["Service charge / year", "350,000"],
    ["Legal / agreement fee", "250,000"],
  ];
  return (
    <Form
      n="83"
      label="Add property · fees"
      nav="New listing"
      navRight={save}
      steps={[4, 7]}
      title="Other fees"
      sub="Renters see every fee before they enquire."
      foot={nextFoot()}
    >
      <div className="flex flex-col gap-2">
        {f.map(([k, v]) => (
          <div
            key={k}
            className="flex items-center justify-between rounded-[8px] bg-background p-4"
          >
            <span className="text-[14px] font-medium">{k}</span>
            <Price value={v} size="text-[15px]" />
          </div>
        ))}
        <div className="flex items-center justify-between rounded-[8px] bg-background p-4">
          <span className="text-[14px] font-medium">Agency fee</span>
          <Tag tone="success">None</Tag>
        </div>
      </div>
      <span className="text-[14px] font-semibold text-primary">+ Add a fee</span>
      <div className="flex items-center justify-between rounded-[8px] bg-primary-soft p-4">
        <span className="text-[14px] font-semibold">Total to move in</span>
        <Price value="9,600,000" size="text-[18px]" />
      </div>
    </Form>
  );
}

export function Address() {
  return (
    <Form
      n="84"
      label="Add property · address"
      nav="New listing"
      navRight={save}
      steps={[6, 7]}
      title="Where is it?"
      sub="The exact address is shared only after you accept an enquiry."
      foot={nextFoot()}
    >
      <Input label="State" value="Lagos" />
      <Input label="Area" value="Lekki Phase 1" icon={MapPin} />
      <Input label="Street address" value="12 Admiralty Way" state="focus" />
      <Input label="Landmark (optional)" placeholder="Near Circle Mall" />
    </Form>
  );
}

export function PinDrop() {
  return (
    <P n="85" label="Add property · map pin">
      <div className="absolute inset-0 bg-map">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 400 900"
          preserveAspectRatio="none"
        >
          <path d="M0 700 C140 660 240 760 400 680 L400 900 L0 900Z" className="fill-map-water" />
          <rect x="250" y="160" width="110" height="120" rx="20" className="fill-map-park" />
          <path
            d="M-10 330 L410 290 M100 -10 L150 910 M-10 540 L410 500 M280 -10 L310 910"
            className="stroke-map-road"
            strokeWidth="14"
            fill="none"
          />
        </svg>
      </div>
      <div className="relative z-10 flex items-center gap-3 px-5 pt-1">
        <Back tone="paper" />
        <div className="flex h-11 flex-1 items-center rounded-[6px] bg-background px-4 text-[15px] shadow-float">
          12 Admiralty Way
        </div>
      </div>
      <div className="absolute left-1/2 top-[40%] z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center">
        <span className="rounded-[4px] bg-ink px-3 py-1.5 text-[13px] font-semibold text-primary-foreground shadow-float">
          Drag to adjust
        </span>
        <span className="h-6 w-0.5 bg-ink" />
        <span className="size-4 rounded-full border-4 border-background bg-ink shadow-float" />
      </div>
      <div className="relative z-10 mt-auto flex flex-col gap-3 px-3 pb-12">
        <div className="flex justify-end px-2">
          <Round icon={Crosshair} tone="paper" />
        </div>
        <div className="flex flex-col gap-4 rounded-[8px] bg-background p-5 shadow-float">
          <div className="flex flex-col gap-1">
            <span className="text-[17px] font-semibold">Is the pin on the gate?</span>
            <span className="text-[13px] text-stone">
              Renters use this for directions after you accept.
            </span>
          </div>
          <Btn>Confirm location</Btn>
        </div>
      </div>
    </P>
  );
}

export function Preview({ shortlet = false }: { shortlet?: boolean }) {
  return (
    <Form
      n="86"
      label="Add property · review"
      nav="Review"
      eyebrow="Review & publish"
      title="Looks good?"
      foot={
        <>
          <Btn variant="line" className="w-[120px]" icon={Pencil}>
            Edit
          </Btn>
          <Btn className="flex-1">Publish</Btn>
        </>
      }
    >
      <Feed l={shortlet ? listings[1] : l} tags={["24h power"]} night={shortlet} />
      {shortlet && <PolicyCard />}
      <MarketNotice />
      <Rows
        items={[
          {
            icon: Check,
            t: "Verification",
            s: "NIN · no property documents needed",
            r: <Pill tone="success">Approved</Pill>,
          },
        ]}
      />
    </Form>
  );
}

export function Published() {
  return (
    <Status
      n="87"
      label="Listing published"
      tone="success"
      title="Your listing is live"
      text="It's visible to renters now. We'll notify you when the first enquiry arrives."
      primary="View listing"
      secondary="Share link"
    >
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4">
        <img src={l.image} alt="" className="size-14 rounded-[6px] object-cover" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[14px] font-semibold">{l.title}</span>
          <span className="text-[12px] text-stone">{l.area}</span>
        </div>
        <Pill tone="success">Live</Pill>
      </div>
    </Status>
  );
}

export function EditListing() {
  return (
    <Form
      n="88"
      label="Edit listing"
      nav="Edit listing"
      navRight={<span className="text-[14px] font-semibold text-primary">Save</span>}
    >
      <div className="flex gap-2 overflow-hidden">
        {[photos.home1, photos.home2, photos.home4, photos.home3].map((p, i) => (
          <img key={i} src={p} alt="" className="size-[84px] shrink-0 rounded-[6px] object-cover" />
        ))}
      </div>
      <Rows
        items={[
          { t: "Title and type", s: "4-Bed Semi-Detached Duplex" },
          {
            t: "Rent and fees",
            s: (
              <Price
                lead
                value="8,500,000"
                period="/year"
                size="text-[13px]"
                className="font-medium"
              />
            ),
          },
          { t: "Address and pin", s: "12 Admiralty Way, Lekki" },
          { t: "Amenities", s: "24h power, borehole, security" },
          { t: "Verification", s: "NIN", r: <Pill tone="success">Approved</Pill> },
        ]}
      />
      <Rows items={[{ icon: Trash2, t: "Delete listing", danger: true }]} />
    </Form>
  );
}

export function Performance() {
  const bars = [22, 35, 30, 48, 62, 55, 80, 66, 72, 58, 90, 76, 84, 70];
  return (
    <Form
      n="89"
      label="Listing details & performance"
      nav="Performance"
      navRight={<Round icon={Share} tone="line" />}
    >
      <div className="flex items-center gap-3">
        <img src={l.image} alt="" className="size-14 rounded-[6px] object-cover" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[15px] font-semibold">{l.title}</span>
          <span className="text-[13px] text-stone">Live · 14 days</span>
        </div>
        <Pill tone="success">Available</Pill>
      </div>
      <Panel k="Views · 14 days" v="842" sub="+24% vs previous 14 days">
        <div className="flex h-16 items-end gap-1">
          {bars.map((b, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-[2px]", i === 12 ? "bg-background" : "bg-ink-2")}
              style={{ height: `${b}%` }}
            />
          ))}
        </div>
      </Panel>
      <div className="grid grid-cols-3 gap-2">
        <Stat v="7" k="Contacts" />
        <Stat v="41" k="Saves" />
        <Stat v="3" k="Viewings" />
      </div>
      <div className="flex flex-col gap-2 rounded-[8px] bg-background p-3.5">
        <span className="text-[13px] font-semibold">Where leads come from</span>
        <div className="tnum flex justify-between text-[12px] text-stone">
          <span>
            Search <b className="font-semibold text-ink">62%</b>
          </span>
          <span>
            Profile <b className="font-semibold text-ink">24%</b>
          </span>
          <span>
            Map <b className="font-semibold text-ink">14%</b>
          </span>
        </div>
      </div>
      <Rows
        items={[
          { icon: Handshake, t: "Change status", s: "Available" },
          { icon: Megaphone, t: "Promote this listing", s: "Show it first in search" },
        ]}
      />
    </Form>
  );
}

export function StatusSheet() {
  return (
    <Sheet n="90" label="Change listing status" behind={<Feed l={l} />}>
      <span className="text-[22px] font-semibold tracking-[-0.02em]">Listing status</span>
      <div className="flex flex-col gap-2">
        <Pick t="Available" s="Visible and open to enquiries" />
        <Pick t="Under negotiation" s="Visible, marked as in talks" on />
        <Pick t="Rented" s="Hidden from search" />
      </div>
      <Btn>Update status</Btn>
    </Sheet>
  );
}

export function MarkClosed() {
  return (
    <Sheet n="91" label="Mark deal as closed" behind={<Feed l={l} />}>
      <span className="grid size-14 place-items-center rounded-[8px] bg-success-soft text-success">
        <Handshake className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">Mark as rented?</span>
        <p className="text-[15px] leading-6 text-stone">
          The listing moves to Rented and leaves search. There's no fee for closing a yearly deal.
        </p>
      </div>
      <Input label="Tenant (optional)" value="Tunde Adeyemi" />
      <div className="flex flex-col gap-2">
        <Btn>Mark as rented</Btn>
        <Btn variant="ghost">Cancel</Btn>
      </div>
    </Sheet>
  );
}

export function DeleteListing() {
  return (
    <Sheet n="92" label="Delete listing" behind={<Feed l={l} />}>
      <span className="grid size-14 place-items-center rounded-[8px] bg-destructive-soft text-destructive">
        <Trash2 className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">Delete this listing?</span>
        <p className="text-[15px] leading-6 text-stone">
          Photos, views and saved counts are removed. Conversations with renters stay in Messages.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Btn className="bg-destructive">Delete listing</Btn>
        <Btn variant="ghost">Keep it</Btn>
      </div>
    </Sheet>
  );
}

const leads = [
  ["TA", "Tunde Adeyemi", "Viewing Sat 10:00", "2m", true],
  ["CN", "Chioma Nnaji", "Is the price negotiable?", "1h", true],
  ["IB", "Ibrahim Bello", "Can I move in December?", "Yesterday", false],
] as const;

export function Leads() {
  const eligible = canSubscribe(useAccountRole());
  return (
    <Form n="93" label="Yearly agent · leads inbox" dock={{ items: yearlyTabs, active: 2 }}>
      <span className="text-[34px] font-semibold leading-[40px] tracking-[-0.035em]">Leads</span>
      {eligible && (
        <div className="flex items-center gap-4 rounded-[8px] bg-background p-4">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn("h-9 w-2.5 rounded-[3px]", i < 2 ? "bg-ink" : "bg-hairline")}
              />
            ))}
          </div>
          <div className="flex flex-1 flex-col">
            <span className="text-[15px] font-semibold">1 free lead left</span>
            <span className="text-[13px] text-stone">Resets next month · Basic plan</span>
          </div>
          <span className="text-[14px] font-semibold text-primary">Upgrade</span>
        </div>
      )}
      <Seg items={["New 2", "Replied", "Archived"]} />
      <div className="flex flex-col rounded-[8px] bg-background px-4">
        {leads.map(([i, n, m, t, u], k) => (
          <div
            key={n}
            className={cn("flex items-center gap-3 py-3.5", k > 0 && "border-t border-hairline")}
          >
            <Avatar initials={i} size={46} />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[15px] font-semibold">{n}</span>
              <span className={cn("truncate text-[13px]", u ? "font-semibold" : "text-stone")}>
                {m}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-[12px] text-stone">{t}</span>
              {u && <span className="size-2 rounded-full bg-primary" />}
            </div>
          </div>
        ))}
      </div>
    </Form>
  );
}

export function LeadDetail() {
  return (
    <Form
      n="94"
      label="Lead details"
      nav="Lead"
      foot={
        <>
          <Btn variant="line" className="w-[120px]" icon={Phone}>
            Call
          </Btn>
          <Btn className="flex-1" icon={MessageSquare}>
            Reply
          </Btn>
        </>
      }
    >
      <div className="flex items-center gap-4">
        <Avatar initials="TA" size={64} />
        <div className="flex flex-col gap-1">
          <span className="text-[20px] font-semibold">Tunde Adeyemi</span>
          <IdVerified plain />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4">
        <img src={l.image} alt="" className="size-12 rounded-[6px] object-cover" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{l.title}</span>
      </div>
      <KV
        rows={[
          ["Viewing", "Sat 16 Nov, 10:00"],
          ["Move-in", "January 2027"],
          ["Occupation", "Software engineer"],
        ]}
      />
      <div className="rounded-[8px] bg-background p-4 text-[15px] leading-6">
        "Hello Olumide, I'd like to view the duplex on Saturday. I can move in from January."
      </div>
      <Rows
        items={[
          { icon: Phone, t: "+234 803 412 7790", chevron: false },
          { icon: Mail, t: "tunde.a@gmail.com", chevron: false },
        ]}
      />
    </Form>
  );
}

export function Paywall({ who = "agent" }: { who?: "agent" | "provider" }) {
  return (
    <P
      n={who === "agent" ? "95" : "125"}
      label={who === "agent" ? "Yearly agent · free leads used" : "Provider · leads paywall"}
    >
      <div className="flex flex-col gap-3 px-5 pt-3 opacity-40">
        <div className="h-20 rounded-[8px] bg-background" />
        <div className="h-40 rounded-[8px] bg-background" />
      </div>
      <div className="absolute inset-0 z-20 bg-ink/40" />
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-5 rounded-t-[10px] bg-paper px-5 pb-12 pt-3">
        <span className="mx-auto h-1 w-10 rounded-full bg-hairline" />
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-10 w-3 rounded-[3px] bg-ink" />
            ))}
          </div>
          <Lock className="ml-1 size-6" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[26px] font-semibold leading-8 tracking-[-0.025em]">
            You've used your 3 free leads
          </span>
          <p className="text-[15px] leading-6 text-stone">
            2 new {who === "agent" ? "tenant enquiries" : "customer enquiries"} have arrived and are
            locked. They unlock next month or as soon as you upgrade to Pro.
          </p>
        </div>
        <div className="flex items-center justify-between rounded-[8px] bg-background p-4 ring-2 ring-ink">
          <div className="flex flex-col">
            <span className="flex items-center gap-2 text-[15px] font-semibold">
              Pro plan <ProBadge size="sm" />
            </span>
            <span className="text-[13px] text-stone">Unlimited leads · priority · alerts</span>
          </div>
          <Price value="3,700" period="/mo" />
        </div>
        <div className="flex flex-col gap-2">
          <Btn>Upgrade to Pro</Btn>
          <Btn variant="ghost">Wait until next month</Btn>
        </div>
      </div>
    </P>
  );
}

const reqs = [
  [photos.home2, "Tunde Adeyemi", "14 – 17 Dec · 2 guests", "11h to respond", "wait"],
  [photos.home2, "Amaka Eze", "20 – 23 Dec · 3 guests", "Confirmed", "success"],
  [photos.home3, "Kola Ade", "2 – 4 Jan · 1 guest", "Declined", "muted"],
] as const;

export function HostRequests() {
  return (
    <Form n="96" label="Shortlet agent · booking requests" dock={{ items: hostTabs, active: 2 }}>
      <span className="text-[34px] font-semibold leading-[40px] tracking-[-0.035em]">Bookings</span>
      <Seg items={["Requests 1", "Upcoming", "Past"]} />
      <div className="flex flex-col gap-2">
        {reqs.map(([img, n, d, s, tone]) => (
          <div key={n} className="flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4">
            <img src={img} alt="" className="size-[68px] shrink-0 rounded-[6px] object-cover" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="truncate text-[15px] font-semibold">{n}</span>
              <span className="text-[13px] text-stone">{d}</span>
              <Pill tone={tone}>{s}</Pill>
            </div>
            <ChevronRight className="size-5 text-stone" />
          </div>
        ))}
      </div>
    </Form>
  );
}

export function HostRequest() {
  return (
    <Form
      n="97"
      label="Shortlet agent · confirm or decline"
      nav="Booking request"
      foot={
        <>
          <Btn variant="line" className="w-[130px]">
            Decline
          </Btn>
          <Btn className="flex-1">Confirm booking</Btn>
        </>
      }
    >
      <Note tone="wait" icon={Hourglass}>
        Respond within <b>11 hours</b> or the request expires and the guest is refunded.
      </Note>
      <div className="flex items-center gap-4">
        <Avatar initials="TA" size={56} />
        <div className="flex flex-col gap-0.5">
          <span className="text-[18px] font-semibold">Tunde Adeyemi</span>
          <span className="flex items-center gap-1 text-[13px] text-stone">
            <BadgeCheck className="size-4 text-primary" />
            ID verified · 4 stays · 5.0
          </span>
          <span className="truncate text-[13px] italic text-stone">
            "Visiting Abuja for a wedding. Quiet guests."
          </span>
        </div>
      </div>
      <KV
        rows={[
          ["Stay", "Ocean View Serviced Loft"],
          ["Dates", "Sat 14 – Tue 17 Dec · 3 nights"],
          ["Guests", "2 adults · arriving 15:00"],
        ]}
      />
      <NetPayout />
    </Form>
  );
}

export function HostBookingStatus() {
  return (
    <Form n="98" label="Shortlet agent · booking status" nav="#BK-7720">
      <div className="flex items-center justify-between">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">Tunde arrives Saturday</span>
        <Pill tone="success">Confirmed</Pill>
      </div>
      <div className="flex flex-col rounded-[8px] bg-background p-4">
        {(
          [
            ["Paid", "13 Nov", true],
            ["Confirmed by you", "13 Nov", true],
            ["Check-in details sent", "13 Dec, 14:00", false],
            ["Payout", "48 hrs after check-in", false],
          ] as const
        ).map(([t, d, done], i) => (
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
                  style={{ minHeight: 18 }}
                />
              )}
            </div>
            <div className="flex flex-col pb-3">
              <span className={cn("text-[14px] font-semibold", !done && "text-stone")}>{t}</span>
              <span className="text-[12px] text-stone">{d}</span>
            </div>
          </div>
        ))}
      </div>
      <NetPayout />
      <Rows
        items={[
          { icon: Lock, t: "Arrival instructions", s: "Blue gate, opposite the pharmacy" },
          { icon: MapPin, t: "Address shown to guest", s: "Flat 6B, 14 Aminu Kano Cres." },
          { icon: MessageSquare, t: "Message guest" },
        ]}
      />
    </Form>
  );
}

/* Shortlet payouts */
export function BankSetup() {
  return (
    <Form
      n="102"
      label="Payout · add bank account"
      nav="Payout account"
      title="Where should we pay you?"
      sub="Account name must match your verified ID."
      foot={<Btn>Verify account</Btn>}
    >
      <Input
        label="Bank"
        value="Guaranty Trust Bank"
        icon={Landmark}
        trailing={<ChevronRight className="size-5 rotate-90 text-stone" />}
      />
      <Input label="Account number" value="0123 4471 98" state="focus" hint="10-digit NUBAN" />
      <Note icon={Lock}>Bank details are checked with Paystack and encrypted.</Note>
    </Form>
  );
}

export function BankResolved() {
  return (
    <Form
      n="103"
      label="Payout · confirm account name"
      nav="Payout account"
      title="Is this you?"
      foot={
        <div className="flex w-full flex-col gap-2">
          <Btn>Yes, save account</Btn>
          <Btn variant="ghost">No, edit details</Btn>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-3 rounded-[8px] bg-background px-5 py-8 text-center">
        <span className="grid size-14 place-items-center rounded-[8px] bg-success-soft text-success">
          <Check className="size-7" strokeWidth={2.4} />
        </span>
        <span className="text-[22px] font-semibold tracking-[-0.02em]">ADAEZE NKEM KALU</span>
        <span className="tnum text-[14px] text-stone">Guaranty Trust Bank · 0123447198</span>
      </div>
      <Note tone="success" icon={BadgeCheck}>
        Name matches your verified identity.
      </Note>
    </Form>
  );
}

export function Payouts() {
  const rate = useFee();
  const p: [string, string, string, "success" | "wait" | "error"][] = [
    ["18 Nov", "340,000", "Scheduled", "wait"],
    ["4 Nov", money(hostEarnings(255000, rate).earn), "Paid", "success"],
    ["21 Oct", "161,500", "Paid", "success"],
    ["7 Oct", "95,000", "Failed · retried", "error"],
  ];
  return (
    <Form n="104" label="Payout history" nav="Payouts">
      <Seg items={["All", "Paid", "Scheduled"]} />
      <Rows
        items={p.map(([d, v, s, tone]) => ({
          icon: Landmark,
          t: <Price lead value={v} size="text-[15px]" />,
          s: `${d} · GTBank •• 4471`,
          r: <Pill tone={tone}>{s}</Pill>,
        }))}
      />
    </Form>
  );
}

export function PayoutDetail() {
  const rate = useFee();
  return (
    <Form n="105" label="Payout details" nav="Payout">
      <div className="flex flex-col items-center gap-2 py-4 text-center">
        <Pill tone="success">Paid</Pill>
        <Price value={money(hostEarnings(255000, rate).earn)} size="text-[40px]" />
        <span className="text-[14px] text-stone">Sent 4 Nov 2026, 10:12</span>
      </div>
      <KV
        rows={[
          ["To", "GTBank •• 4471"],
          ["Reference", "PO-88310"],
          ["Booking", "Amaka E. · 2–5 Nov"],
        ]}
      />
      <NetPayout />
    </Form>
  );
}

export function AgentOverview() {
  return (
    <Form n="20b" label="Yearly agent dashboard" dock={{ items: yearlyTabs, active: 0 }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar initials="OB" />
          <div className="flex flex-col">
            <Eyebrow>Yearly agent · Keystone Realty</Eyebrow>
            <span className="text-[17px] font-semibold">Olumide Bakare</span>
          </div>
        </div>
        <span className="flex items-center gap-1.5">
          <IdVerified />
          <ProBadge />
        </span>
      </div>
      <DashboardLinks yearly />
      <Panel k="New leads this month" v="18" sub="Pro plan · unlimited leads" />
      <div className="grid grid-cols-2 gap-2">
        <Stat icon={Building2} v="9" k="Live listings" />
        <Stat icon={Eye} v="5.2k" k="Views · 30 days" />
        <Stat icon={Users} v="6" k="Viewings booked" />
        <Stat icon={ArrowUpRight} v="2" k="Deals closed" />
      </div>
    </Form>
  );
}
