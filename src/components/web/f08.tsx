import { useInvalidDeposit, DashboardLinks, DepositSetup, NetPayout } from "../revision";
import { ServiceArt } from "../ServiceArt";
import { PriceEditor, MarketNotice } from "../v2/trust";
import { hostEarnings, money, useFee } from "@/lib/platform-settings";
import type { ReactNode } from "react";
import {
  Home,
  CalendarDays,
  Lock,
  Landmark,
  FileText,
  Upload,
  BedDouble,
  Bath,
  Ruler,
  Calendar,
  MapPin,
  Camera,
  Check,
  Pencil,
  Trash2,
  Handshake,
  Megaphone,
  Eye,
  MessageSquare,
  Plus,
  Building2,
  Users,
  ArrowUpRight,
  Clock,
  Cigarette,
  PartyPopper,
  Moon,
  Phone,
  Mail,
  Hourglass,
  BadgeCheck,
  ChevronRight,
  Wrench,
  Plug,
  Brush,
  Paintbrush,
  Hammer,
  Bug,
  Briefcase,
  Send,
  Crosshair,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { listings } from "@/lib/listings";
import { Avatar } from "@/components/kit/ui";
import {
  B,
  F,
  Card,
  Grid,
  H3,
  P,
  Price,
  PropCard,
  Choice,
  Sw,
  IdVerified,
  ProBadge,
  Eyebrow,
  webPhotos,
  useD,
} from "./kit";
import {
  DashPage,
  Result,
  Modal,
  Note,
  Rows,
  KV,
  Seg,
  Chip,
  Pill,
  Timeline,
  ListRow,
  Drop,
  FileRow,
  Panel,
  Bars,
  MiniStat,
  Stars,
  Wiz,
} from "./frames";
import { MapBox, ProviderProfile } from "./public";

const [l1, l2, l3] = listings;
const ph = webPhotos;
const Field = ({ t, children }: { t: string; children: ReactNode }) => (
  <div className="flex flex-col gap-3">
    <span className="text-[16px] font-semibold text-ink">{t}</span>
    {children}
  </div>
);
const Quote = ({ children }: { children: ReactNode }) => (
  <div className="rounded-[8px] bg-paper p-5 text-[15px] leading-7 text-ink">{children}</div>
);

/* ---------- Flow 08 · Yearly & Shortlet agents · listings ---------- */
function ShortletToday() {
  return (
    <DashPage
      role="shortlet"
      active="Overview"
      title="Welcome back, Adaeze"
      sub="Shortlet agent"
      actions={
        <B sm icon={Plus}>
          List a new property
        </B>
      }
      side={
        <Card className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-ink text-primary-foreground">
            <Plus className="size-6" />
          </span>
          <span className="flex flex-col">
            <span className="text-[16px] font-semibold text-ink">List a new property</span>
            <span className="text-[14px] text-stone">Takes about 6 minutes</span>
          </span>
        </Card>
      }
    >
      <DashboardLinks />
      <Panel
        k="Listing views · 7 days"
        v="2,418"
        badge={
          <span className="rounded-[4px] bg-background/10 px-2.5 py-1 text-[13px] font-semibold">
            +18%
          </span>
        }
      >
        <Bars v={[30, 45, 38, 62, 54, 80, 70]} hi={5} ink h={120} />
      </Panel>
      <Grid d={2} t={2}>
        <MiniStat icon={Calendar} v="12" k="Upcoming bookings" />
        <MiniStat icon={Building2} v="3" k="Live listings" />
      </Grid>
    </DashPage>
  );
}
function YearlyToday() {
  return (
    <DashPage
      role="yearly"
      active="Overview"
      title="Welcome back, Olumide"
      sub="Yearly agent · Keystone Realty"
      actions={
        <span className="flex items-center gap-2">
          <IdVerified />
          <ProBadge />
        </span>
      }
    >
      <DashboardLinks yearly />
      <Panel k="New leads this month" v="18" sub="Pro plan · unlimited leads" />
      <Grid d={4} t={2}>
        <MiniStat icon={Building2} v="9" k="Live listings" />
        <MiniStat icon={Eye} v="5.2k" k="Views · 30 days" />
        <MiniStat icon={Users} v="6" k="Viewings booked" />
        <MiniStat icon={ArrowUpRight} v="2" k="Deals closed" />
      </Grid>
    </DashPage>
  );
}
export function ListingsPage() {
  const st: [string, "success" | "info"][] = [
    ["Live", "success"],
    ["In review", "info"],
  ];
  return (
    <DashPage
      role="yearly"
      active="Listings"
      title="Listings"
      actions={
        <B sm icon={Plus}>
          List a property
        </B>
      }
    >
      <div className="flex gap-2">
        <Chip on>All 3</Chip>
        <Chip>Live 2</Chip>
        <Chip>In review 1</Chip>
      </div>
      <Grid d={3} t={2}>
        {[l1, l2].map((l, i) => (
          <Card key={l.id} p={false} className="overflow-hidden">
            <div className="relative">
              <img src={l.image} alt={l.title} className="aspect-[16/10] w-full object-cover" />
              <span className="absolute left-3 top-3">
                <Pill tone={st[i]?.[1] ?? "success"}>{st[i]?.[0]}</Pill>
              </span>
              <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95">
                <Pencil className="size-4" />
              </span>
            </div>
            <div className="flex flex-col gap-2 p-5">
              <div className="flex items-baseline justify-between">
                <Price value={l.price} period={l.period} size="text-[20px]" />
                <span className="tnum text-[14px] text-stone">
                  {l.beds} bd · {l.baths} ba
                </span>
              </div>
              <span className="truncate text-[14px] text-stone">
                <a href="#ownerYearly" className="font-semibold text-ink">
                  {l.title}
                </a>{" "}
                · {l.area}
              </span>
              <div className="flex gap-5 border-t border-hairline pt-3 text-[14px] text-stone">
                <span className="tnum flex items-center gap-1.5">
                  <Eye className="size-4" />
                  {[842, 0][i]} views
                </span>
                <span className="tnum flex items-center gap-1.5">
                  <MessageSquare className="size-4" />
                  {[7, 0][i]} enquiries
                </span>
              </div>
            </div>
          </Card>
        ))}
      </Grid>
    </DashPage>
  );
}
function ListingType({ shortlet }: { shortlet?: boolean }) {
  return (
    <Wiz
      role={shortlet ? "shortlet" : "yearly"}
      at={0}
      total={7}
      draft
      back={false}
      title={shortlet ? "List a shortlet" : "List a yearly rental"}
      sub="List your own property or a property you manage for someone else."
    >
      <Choice
        icon={shortlet ? CalendarDays : Home}
        t={shortlet ? "Shortlet agent" : "Yearly agent"}
        s={
          shortlet ? "Nightly stays · guests book dates" : "Yearly rentals · tenants send enquiries"
        }
        on
      />
      <Note icon={Lock}>Your permanent agent type determines the listing type.</Note>
      <Note>Your progress saves automatically. Leave any time and pick up where you stopped.</Note>
    </Wiz>
  );
}
function ShortletSetup() {
  return (
    <Wiz
      role="shortlet"
      at={-1}
      total={7}
      draft
      eyebrow="One time only"
      title="Get paid for bookings"
      sub="Needed once, the first time you list a shortlet."
      next="Save and continue"
    >
      <div className="flex gap-2">
        <Chip on icon={Landmark}>
          1. Payout
        </Chip>
        <Chip icon={FileText}>2. Verification</Chip>
      </div>
      <F label="Bank" value="Guaranty Trust Bank" icon={Landmark} select />
      <F
        label="Account number"
        value="0123 4471 98"
        state="focus"
        hint="Name confirmed: TUNDE ADEYEMI"
      />
      <Rows
        items={[
          { t: <a href="#hostAuth">Individual host</a>, s: "NIN only" },
          {
            t: <a href="#hostAuthBusiness">Registered business</a>,
            s: "CAC registration and NIN of the owner or representative",
          },
        ]}
      />
      <Note icon={Lock}>Checked privately and never shown to guests.</Note>
    </Wiz>
  );
}
const Stepper = ({ icon: I, v, k }: { icon: typeof BedDouble; v: string; k: string }) => (
  <div className="flex items-center gap-4 rounded-[8px] border border-hairline p-4">
    <I className="size-6 text-stone" strokeWidth={1.6} />
    <span className="tnum flex-1 text-[20px] font-semibold text-ink">
      {v} <span className="text-[14px] font-normal text-stone">{k}</span>
    </span>
    <span className="grid size-9 place-items-center rounded-full border border-hairline text-[18px]">
      −
    </span>
    <span className="grid size-9 place-items-center rounded-full border border-stone/60 text-[18px]">
      +
    </span>
  </div>
);
function Basics() {
  return (
    <Wiz at={1} total={7} draft title="Tell us about the place">
      <F label="Listing title" value="4-Bed Semi-Detached Duplex" state="focus" />
      <Field t="Property type">
        <div className="flex flex-wrap gap-2">
          {["Apartment", "Duplex", "Self-contain", "Terrace", "Bungalow"].map((x, i) => (
            <Chip key={x} on={i === 1}>
              {x}
            </Chip>
          ))}
        </div>
      </Field>
      <div className="grid grid-cols-1 gap-3">
        <Stepper icon={BedDouble} v="4" k="Beds" />
        <Stepper icon={Bath} v="5" k="Baths" />
        <Stepper icon={Ruler} v="320" k="m²" />
      </div>
      <Field t="Furnishing">
        <Seg items={["Unfurnished", "Semi", "Furnished"]} at={1} />
      </Field>
    </Wiz>
  );
}
const BigPrice = ({ k, v, children }: { k: string; v: string; children?: ReactNode }) => (
  <div className="flex flex-col items-center gap-2 rounded-[8px] border-2 border-primary bg-background py-10">
    <Eyebrow>{k}</Eyebrow>
    <Price value={v} size="text-[52px]" />
    {children}
  </div>
);
function Pricing() {
  return (
    <Wiz at={2} total={7} draft title="Rent per year">
      <BigPrice k="Rent per year" v="8,500,000" />
      <Field t="Minimum term">
        <Seg items={["1 year", "2 years", "3 years"]} />
      </Field>
      <Field t="Amenities">
        <div className="flex flex-wrap gap-2">
          {["24h power", "Borehole", "Security", "Pool", "Gym", "Parking"].map((x, i) => (
            <Chip key={x} on={i < 3}>
              {x}
            </Chip>
          ))}
        </div>
      </Field>
      <F label="Available from" value="1 January 2027" icon={Calendar} />
    </Wiz>
  );
}
function ShortletPrice() {
  const invalid = useInvalidDeposit();
  return (
    <Wiz
      role="shortlet"
      at={2}
      total={7}
      draft
      title="Price per night"
      foot={
        <>
          <a href="#newBasics">Back</a>
          <a
            aria-disabled={invalid}
            className={invalid ? "opacity-40" : ""}
            href={invalid ? undefined : "#houseRules"}
          >
            <B>Next</B>
          </a>
        </>
      }
    >
      <PriceEditor />
      <DepositSetup />
      <Field t="Minimum stay">
        <div className="flex flex-wrap gap-2">
          {["1 night", "2 nights", "3 nights", "1 week"].map((x, i) => (
            <Chip key={x} on={i === 1}>
              {x}
            </Chip>
          ))}
        </div>
      </Field>
    </Wiz>
  );
}
function HouseRules() {
  return (
    <Wiz role="shortlet" at={3} total={7} draft title="House rules">
      <div className="grid grid-cols-2 gap-3">
        <F label="Check-in" value="From 2:00 pm" icon={Clock} />
        <F label="Check-out" value="By 12:00 pm" icon={Clock} />
      </div>
      <Rows
        items={(
          [
            [Cigarette, "Smoking allowed", false],
            [PartyPopper, "Parties or events", false],
            [Moon, "Quiet hours after 10 pm", true],
            [Users, "Max 4 guests", true],
          ] as const
        ).map(([icon, t, on]) => ({ icon, t, r: <Sw on={on} /> }))}
      />
    </Wiz>
  );
}
function Fees() {
  const f: [string, string][] = [
    ["Caution deposit (refundable)", "500,000"],
    ["Service charge / year", "350,000"],
    ["Legal / agreement fee", "250,000"],
  ];
  return (
    <Wiz at={3} total={7} draft title="Other fees" sub="Renters see every fee before they enquire.">
      <Card p={false} className="divide-y divide-hairline">
        {f.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between px-5 py-4 text-[15px]">
            <span className="text-ink">{k}</span>
            <Price value={v} size="text-[16px]" />
          </div>
        ))}
        <div className="flex items-center justify-between px-5 py-4 text-[15px]">
          <span className="text-ink">Agency fee</span>
          <Pill tone="success">None</Pill>
        </div>
      </Card>
      <span className="text-[15px] font-semibold text-primary">+ Add a fee</span>
      <div className="flex items-center justify-between rounded-[8px] bg-ink px-6 py-5 text-primary-foreground">
        <span className="text-[15px]">Total to move in</span>
        <Price value="9,600,000" size="text-[24px]" className="text-primary-foreground" />
      </div>
    </Wiz>
  );
}
function Photos() {
  return (
    <Wiz
      at={4}
      total={7}
      draft
      wide
      title="Add photos"
      sub="At least 5 clear photos. The first one becomes your cover."
    >
      <div className="grid h-[380px] grid-cols-[2fr_1fr] grid-rows-2 gap-3">
        <div className="relative row-span-2">
          <img src={l1.image} alt="" className="size-full rounded-[8px] object-cover" />
          <span className="absolute left-3 top-3 inline-flex h-7 items-center rounded-[4px] bg-background/95 px-2.5 text-[12px] font-semibold text-ink">
            Cover
          </span>
        </div>
        <img src={ph.living} alt="" className="size-full min-h-0 rounded-[8px] object-cover" />
        <img src={ph.kitchen} alt="" className="size-full min-h-0 rounded-[8px] object-cover" />
      </div>
      <div className="flex items-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40 px-5 py-5">
        <Camera className="size-5 text-stone" />
        <span className="flex-1 text-[15px] font-semibold text-ink">Add more photos</span>
        <span className="tnum text-[14px] text-stone">3 / 5</span>
      </div>
      <F label="Property title" value="4-Bed Semi-Detached Duplex" />
    </Wiz>
  );
}
function Address() {
  return (
    <Wiz
      at={5}
      total={7}
      draft
      title="Where is it?"
      sub="The exact address is shared only after you accept an enquiry."
    >
      <div className="grid grid-cols-2 gap-4">
        <F label="State" value="Lagos" select />
        <F label="Area" value="Lekki Phase 1" icon={MapPin} />
      </div>
      <F label="Street address" value="12 Admiralty Way" state="focus" />
      <F label="Landmark (optional)" placeholder="Near Circle Mall" />
    </Wiz>
  );
}
function PinDrop() {
  return (
    <Wiz
      at={5}
      total={7}
      draft
      wide
      title="Is the pin on the gate?"
      sub="Renters use this for directions after you accept."
      next="Confirm location"
    >
      <div className="relative">
        <MapBox h={440} />
        <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
          <span className="rounded-[6px] bg-ink px-3 py-1.5 text-[13px] font-semibold text-primary-foreground">
            Drag to adjust
          </span>
          <span className="h-6 w-0.5 bg-ink" />
          <span className="size-4 rounded-full border-4 border-ink bg-background" />
        </span>
        <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-[6px] bg-background shadow-float">
          <Crosshair className="size-5" />
        </span>
      </div>
      <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
        <MapPin className="size-5 text-stone" />
        12 Admiralty Way
      </span>
    </Wiz>
  );
}
function Ownership() {
  return (
    <Wiz
      at={6}
      total={7}
      draft
      title="Account verification"
      sub="Your account verification covers every listing."
    >
      <Rows
        items={[{ t: "NIN", s: "Identity verified", r: <Pill tone="success">Approved</Pill> }]}
      />
    </Wiz>
  );
}
function Preview() {
  return (
    <Wiz
      at={-1}
      total={7}
      eyebrow="Review & publish"
      title="Looks good?"
      foot={
        <>
          <B v="line" icon={Pencil}>
            Edit
          </B>
          <B>Publish</B>
        </>
      }
    >
      <div className="max-w-[360px]">
        <PropCard l={l1} tags={["24h power"]} />
      </div>
      <Rows
        items={[
          {
            icon: Check,
            t: "Account verification",
            s: "NIN",
            r: <Pill tone="success">Approved</Pill>,
          },
        ]}
      />
      <MarketNotice />
    </Wiz>
  );
}
const listingHead = (right: ReactNode, sub = "Live · 14 days") => (
  <ListRow img={l1.image} t={l1.title} s={sub} right={right} />
);
export function Performance() {
  return (
    <DashPage
      role="yearly"
      active="Listings"
      crumb="Listings"
      title="Performance"
      actions={
        <B sm v="line" icon={Share2}>
          Share
        </B>
      }
      side={
        <>
          <Card className="flex flex-col gap-4">
            <H3>Where leads come from</H3>
            {[
              ["Search", 62],
              ["Profile", 24],
              ["Map", 14],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-2">
                <span className="flex justify-between text-[14px] text-stone">
                  {k}
                  <b className="tnum text-ink">{v}%</b>
                </span>
                <span className="h-1.5 rounded-full bg-hairline">
                  <span className="block h-full rounded-full bg-ink" style={{ width: `${v}%` }} />
                </span>
              </div>
            ))}
          </Card>
          <Rows
            items={[
              { icon: Handshake, t: "Change status", s: "Available" },
              { icon: Megaphone, t: "Promote this listing", s: "Show it first in search" },
            ]}
          />
        </>
      }
    >
      {listingHead(<Pill tone="success">Available</Pill>)}
      <Panel k="Views · 14 days" v="842" sub="+24% vs previous 14 days">
        <Bars v={[22, 35, 30, 48, 62, 55, 80, 66, 72, 58, 90, 76, 84, 70]} hi={10} ink h={120} />
      </Panel>
      <Grid d={3} t={3}>
        <MiniStat v="7" k="Contacts" />
        <MiniStat v="41" k="Saves" />
        <MiniStat v="3" k="Viewings" />
      </Grid>
    </DashPage>
  );
}
function EditListing() {
  return (
    <DashPage
      role="yearly"
      active="Listings"
      crumb="Listings"
      title="Edit listing"
      actions={<B sm>Save</B>}
      side={
        <>
          <div className="grid grid-cols-2 gap-3">
            {[l1.image, ph.living, ph.kitchen, l3.image].map((p, i) => (
              <img
                key={i}
                src={p}
                alt=""
                className="aspect-square w-full rounded-[8px] object-cover"
              />
            ))}
          </div>
          <Rows items={[{ icon: Trash2, t: "Delete listing", danger: true }]} />
        </>
      }
    >
      <Rows
        items={[
          { t: "Title and type", s: "4-Bed Semi-Detached Duplex" },
          { t: "Rent and fees", s: <Price value="8,500,000" period="/year" size="text-[13px]" /> },
          { t: "Address and pin", s: "12 Admiralty Way, Lekki" },
          { t: "Amenities", s: "24h power, borehole, security" },
          { t: "Account verification", s: "Approved", r: <Pill tone="success">Approved</Pill> },
        ]}
      />
    </DashPage>
  );
}
const ModalIcon = ({ icon: I, danger }: { icon: typeof Trash2; danger?: boolean }) => (
  <span
    className={cn(
      "grid size-16 place-items-center rounded-[8px]",
      danger ? "bg-destructive-soft text-destructive" : "bg-primary-soft text-primary",
    )}
  >
    <I className="size-8" strokeWidth={1.6} />
  </span>
);
const ModalText = ({ t, s }: { t: string; s: string }) => (
  <div className="flex flex-col gap-2">
    <H3 className="text-[24px] leading-[32px]">{t}</H3>
    <P className="text-[15px] leading-6">{s}</P>
  </div>
);

/* ---------- Flow 09 · Yearly leads & Shortlet bookings ---------- */
const leads = [
  ["TA", "Tunde Adeyemi", "Viewing Sat 10:00", "2m", true],
  ["CN", "Chioma Nnaji", "Is the price negotiable?", "1h", true],
  ["IB", "Ibrahim Bello", "Can I move in December?", "Yesterday", false],
] as const;
const Meter = ({ t, s }: { t: string; s: string }) => (
  <div className="flex items-center gap-5 rounded-[8px] bg-ink p-5 text-primary-foreground">
    <span className="flex gap-1.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cn("h-2 w-8 rounded-full", i < 2 ? "bg-background" : "bg-background/25")}
        />
      ))}
    </span>
    <span className="flex flex-1 flex-col">
      <span className="text-[16px] font-semibold">{t}</span>
      <span className="text-[13px] text-primary-foreground/70">{s}</span>
    </span>
    <B sm v="paper">
      Upgrade
    </B>
  </div>
);
export function LeadsPage() {
  return (
    <DashPage role="yearly" active="Leads" title="Leads">
      <Meter t="1 free lead left" s="Resets next month · Basic plan" />
      <Seg items={["New 2", "Replied", "Archived"]} />
      <Card p={false} className="divide-y divide-hairline">
        {leads.map(([i, n, m, t, unread]) => (
          <div key={n} className="flex items-center gap-4 px-5 py-4">
            <Avatar initials={i} size={46} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-ink">{n}</span>
              <span
                className={cn(
                  "truncate text-[14px]",
                  unread ? "font-medium text-ink" : "text-stone",
                )}
              >
                {m}
              </span>
            </div>
            <span className="flex items-center gap-3 text-[13px] text-stone">
              {t}
              {unread && <span className="size-2 rounded-full bg-primary" />}
              <ChevronRight className="size-5" />
            </span>
          </div>
        ))}
      </Card>
    </DashPage>
  );
}
function LeadDetail() {
  return (
    <DashPage
      role="yearly"
      active="Leads"
      crumb="Leads"
      title="Lead"
      side={
        <>
          <KV
            rows={[
              ["Viewing", "Sat 16 Nov, 10:00"],
              ["Move-in", "January 2027"],
              ["Occupation", "Software engineer"],
            ]}
          />
          <Rows
            items={[
              { icon: Phone, t: "+234 803 412 7790", chevron: false },
              { icon: Mail, t: "tunde.a@gmail.com", chevron: false },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <B v="line" icon={Phone}>
              Call
            </B>
            <B icon={MessageSquare}>Reply</B>
          </div>
        </>
      }
    >
      <Card className="flex items-center gap-5">
        <Avatar initials="TA" size={64} />
        <div className="flex flex-col gap-1.5">
          <span className="text-[22px] font-semibold tracking-[-0.02em] text-ink">
            Tunde Adeyemi
          </span>
          <IdVerified plain />
        </div>
      </Card>
      <ListRow img={l1.image} t={l1.title} s={l1.area} />
      <Quote>
        "Hello Olumide, I'd like to view the duplex on Saturday. I can move in from January."
      </Quote>
    </DashPage>
  );
}
function Paywall({ who = "agent" }: { who?: "agent" | "provider" }) {
  return (
    <Modal top={150} w={520} behind={who === "agent" ? <LeadsPage /> : <ProInbox />}>
      <span className="flex items-center justify-between">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-10 rounded-full bg-ink" />
          ))}
        </span>
        <Lock className="size-6 text-ink" />
      </span>
      <ModalText
        t="You've used your 3 free leads"
        s={`2 new ${who === "agent" ? "tenant enquiries" : "customer enquiries"} are locked. They unlock next month or as soon as you upgrade to Pro.`}
      />
      <div className="flex items-center justify-between rounded-[8px] border-2 border-ink bg-primary-soft p-5">
        <span className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-[16px] font-semibold text-ink">
            Pro plan <ProBadge size="sm" />
          </span>
          <span className="text-[14px] text-stone">Unlimited leads · priority · alerts</span>
        </span>
        <Price value="3,700" period="/mo" size="text-[22px]" />
      </div>
      <div className="flex flex-col gap-2">
        <a href={who === "agent" ? "#plans" : "#providerPlans"}>
          <B className="w-full">Upgrade to Pro</B>
        </a>
        <a href={who === "agent" ? "#leadsLocked" : "#proInbox"}>
          <B v="ghost" className="w-full">
            Wait until next month
          </B>
        </a>
      </div>
    </Modal>
  );
}
const hostReqs = [
  [l2.image, "Tunde Adeyemi", "14 – 17 Dec · 2 guests", "11h to respond", "wait"],
  [l2.image, "Amaka Eze", "20 – 23 Dec · 3 guests", "Confirmed", "success"],
  [l3.image, "Kola Ade", "2 – 4 Jan · 1 guest", "Declined", "muted"],
] as const;
function HostRequests() {
  return (
    <DashPage role="shortlet" active="Bookings" title="Bookings">
      <Seg items={["Requests 1", "Upcoming", "Past"]} />
      <div className="flex flex-col gap-3">
        {hostReqs.map(([img, n, dt, s, tone]) => (
          <ListRow
            key={n}
            img={img}
            t={n}
            s={dt}
            right={
              <span className="flex items-center gap-4">
                <Pill tone={tone}>{s}</Pill>
                <ChevronRight className="size-5 text-stone" />
              </span>
            }
          />
        ))}
      </div>
    </DashPage>
  );
}
function HostRequest() {
  return (
    <DashPage
      role="shortlet"
      active="Bookings"
      crumb="Bookings"
      title="Booking request"
      side={
        <>
          <KV
            rows={[
              ["Stay", "Ocean View Serviced Loft"],
              ["Dates", "Sat 14 – Tue 17 Dec"],
              ["Guests", "2 adults"],
              ["Arrival", "Around 15:00"],
            ]}
          />
          <NetPayout />
          <div className="grid grid-cols-2 gap-3">
            <B v="line">Decline</B>
            <B>Confirm booking</B>
          </div>
        </>
      }
    >
      <Note tone="wait" icon={Hourglass}>
        Respond within <b>11 hours</b> or the request expires and the guest is refunded.
      </Note>
      <Card className="flex items-center gap-5">
        <Avatar initials="TA" size={56} />
        <div className="flex flex-col gap-1">
          <span className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
            Tunde Adeyemi
          </span>
          <span className="flex items-center gap-1.5 text-[14px] text-stone">
            <BadgeCheck className="size-4 text-primary" />
            ID verified · 4 stays · 5.0
          </span>
        </div>
      </Card>
      <Quote>"Hi Adaeze, visiting Abuja for a wedding with my wife. Quiet guests."</Quote>
    </DashPage>
  );
}
function HostBookingStatus() {
  return (
    <DashPage
      role="shortlet"
      active="Bookings"
      crumb="Bookings · #BK-7720"
      title="Tunde arrives Saturday"
      actions={<Pill tone="success">Confirmed</Pill>}
      side={
        <Rows
          items={[
            { icon: Lock, t: "Arrival instructions", s: "Blue gate, opposite the pharmacy" },
            { icon: MapPin, t: "Address shown to guest", s: "Flat 6B, 14 Aminu Kano Cres." },
            { icon: MessageSquare, t: "Message guest" },
          ]}
        />
      }
    >
      <NetPayout />
      <Timeline
        tone="success"
        steps={[
          ["Paid", "13 Nov", true],
          ["Confirmed by you", "13 Nov", true],
          ["Check-in details sent", "13 Dec, 14:00", false],
          ["Payout", "48 hrs after check-in", false],
        ]}
      />
    </DashPage>
  );
}

/* ---------- Flow 10 · Shortlet payouts ---------- */
function BankSetup() {
  return (
    <DashPage
      role="shortlet"
      active="Payouts"
      crumb="Payouts · Payout account"
      title="Where should we pay you?"
      sub="Account name must match your verified ID."
      narrow
      foot={<B>Verify account</B>}
    >
      <F label="Bank" value="Guaranty Trust Bank" icon={Landmark} select />
      <F label="Account number" value="0123 4471 98" state="focus" hint="10-digit NUBAN" />
      <Note icon={Lock}>Bank details are checked with Paystack and encrypted.</Note>
    </DashPage>
  );
}
function BankResolved() {
  return (
    <DashPage
      role="shortlet"
      active="Payouts"
      crumb="Payouts · Payout account"
      title="Is this you?"
      narrow
      foot={
        <>
          <B>Yes, save account</B>
          <B v="ghost">No, edit details</B>
        </>
      }
    >
      <Card className="flex flex-col items-center gap-3 py-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-success-soft text-success">
          <Check className="size-7" strokeWidth={2.6} />
        </span>
        <span className="text-[24px] font-semibold tracking-[-0.02em] text-ink">
          ADAEZE NKEM KALU
        </span>
        <span className="tnum text-[15px] text-stone">Guaranty Trust Bank · 0123447198</span>
      </Card>
      <Note tone="success" icon={BadgeCheck}>
        Name matches your verified identity.
      </Note>
    </DashPage>
  );
}
function Payouts() {
  const rate = useFee();
  const p: [string, string, string, "success" | "wait" | "error"][] = [
    ["18 Nov", "340,000", "Scheduled", "wait"],
    ["4 Nov", money(hostEarnings(255000, rate).earn), "Paid", "success"],
    ["21 Oct", "161,500", "Paid", "success"],
    ["7 Oct", "95,000", "Failed · retried", "error"],
  ];
  return (
    <DashPage role="shortlet" active="Payouts" title="Payouts">
      <Seg items={["All", "Paid", "Scheduled"]} />
      <Rows
        items={p.map(([dt, v, s, tone]) => ({
          icon: Landmark,
          t: <Price value={v} size="text-[16px]" />,
          s: `${dt} · GTBank •• 4471`,
          r: (
            <span className="flex items-center gap-4">
              <Pill tone={tone}>{s}</Pill>
              <ChevronRight className="size-5 text-stone" />
            </span>
          ),
        }))}
      />
    </DashPage>
  );
}
function PayoutDetail() {
  const rate = useFee();
  return (
    <DashPage
      role="shortlet"
      active="Payouts"
      crumb="Payouts"
      title="Payout"
      side={
        <KV
          rows={[
            ["To", "GTBank •• 4471"],
            ["Account name", "Adaeze N. Kalu"],
            ["Reference", "PO-88310"],
            ["Bookings", "1"],
          ]}
        />
      }
    >
      <Card className="flex flex-col items-start gap-3 p-8">
        <Pill tone="success">Paid</Pill>
        <Price value={money(hostEarnings(255000, rate).earn)} size="text-[48px]" />
        <span className="text-[15px] text-stone">Sent 4 Nov 2026, 10:12</span>
      </Card>
      <NetPayout />
      <Rows
        items={[
          {
            icon: CalendarDays,
            t: "Amaka E. · 2–5 Nov",
            r: <Price value={money(hostEarnings(255000, rate).earn)} size="text-[16px]" />,
          },
        ]}
      />
    </DashPage>
  );
}

/* ---------- Flow 11 · Service provider ---------- */
function ProDash() {
  return (
    <DashPage
      role="provider"
      active="Dashboard"
      title="Okafor Plumbing"
      sub="Provider"
      actions={<Pill tone="success">Available</Pill>}
      side={
        <>
          <div className="flex items-center justify-between">
            <H3>New requests</H3>
            <span className="text-[15px] font-semibold underline underline-offset-4">See all</span>
          </div>
          <Rows
            items={[
              {
                icon: Wrench,
                t: "Leaking sink · Lekki",
                s: "Tunde A. · Thu morning",
                r: <Pill tone="info">New</Pill>,
              },
              {
                icon: Wrench,
                t: "Borehole pump · Ajah",
                s: "Kemi O. · Today",
                r: <Pill tone="wait">Quote sent</Pill>,
              },
            ]}
          />
        </>
      }
    >
      <Panel k="Requests this month" v="14" sub="2 free leads left on Basic">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn("h-2 w-12 rounded-full", i < 1 ? "bg-background/25" : "bg-background")}
            />
          ))}
        </span>
      </Panel>
      <Grid d={3} t={3}>
        <MiniStat v="4.9" k="Rating" />
        <MiniStat v="212" k="Jobs" />
        <MiniStat v="1 hr" k="Reply time" />
      </Grid>
    </DashPage>
  );
}
function ProCategories() {
  const c = [
    [Wrench, "Plumbing", true],
    [Plug, "Electrical", true],
    [Brush, "Cleaning", false],
    [Paintbrush, "Painting", false],
    [Hammer, "Carpentry", false],
    [Bug, "Pest control", false],
  ] as const;
  return (
    <Wiz
      role="provider"
      at={0}
      total={4}
      back={false}
      wide
      title="Your services"
      sub="Pick 1 or 2. Customers search by these."
    >
      <div className="grid grid-cols-3 gap-4">
        {c.map(([I, t, on]) => (
          <div
            key={t}
            data-selected={on ? "true" : undefined}
            className={cn(
              "relative flex flex-col gap-8 rounded-[8px] border-2 p-6",
              on ? "border-ink bg-primary-soft" : "border-hairline",
            )}
          >
            <ServiceArt name={t} size={54} />
            {on && (
              <span className="absolute right-4 top-4 grid size-6 place-items-center rounded-full bg-ink text-primary-foreground">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
            )}
            <span className="text-[17px] font-semibold text-ink">{t}</span>
          </div>
        ))}
      </div>
    </Wiz>
  );
}
function ServiceArea() {
  return (
    <Wiz role="provider" at={1} total={4} wide title="How far will you travel?" next="Save area">
      <div className="relative">
        <MapBox h={380} />
        <span className="absolute left-1/2 top-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-primary/10" />
        <span className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-primary" />
        <span className="absolute left-4 top-4 flex h-10 items-center gap-2 rounded-[6px] bg-background px-4 text-[14px] font-semibold shadow-float">
          <MapPin className="size-4" />
          Ikeja, Lagos
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="relative mx-2 h-1.5 rounded-full bg-hairline">
          <div className="absolute inset-y-0 left-0 w-[38%] rounded-full bg-ink" />
          <span className="absolute left-[38%] top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-background shadow-elevated" />
        </div>
        <div className="tnum flex justify-between text-[14px] text-stone">
          <span>2 km</span>
          <b className="text-ink">15 km</b>
          <span>40 km</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip on>Ikeja</Chip>
        <Chip on>Maryland</Chip>
        <Chip on>Ogba</Chip>
        <Chip>+ Add area</Chip>
      </div>
    </Wiz>
  );
}
function ProBio() {
  return (
    <Wiz role="provider" at={2} total={4} title="About your work">
      <F label="Business name" value="Okafor Plumbing Works" icon={Briefcase} />
      <Field t="Years of experience">
        <Seg items={["1–2", "3–5", "6–10", "10+"]} at={2} />
      </Field>
      <F
        label="Bio"
        value="Licensed plumber with 8 years across Lagos. Leaks, borehole pumps, water heaters and full bathroom fittings. Same-day call-outs."
        area
      />
      <div className="flex items-center justify-between rounded-[8px] border border-hairline px-5 py-4">
        <span className="text-[15px] font-semibold text-ink">Starting price</span>
        <Price value="5,000" period=" call-out" size="text-[20px]" />
      </div>
    </Wiz>
  );
}
function ProPortfolio() {
  return (
    <Wiz
      role="provider"
      at={3}
      total={4}
      wide
      title="Show your best work"
      sub="Add 4 to 12 photos. Before-and-after works well."
      next="Preview profile"
    >
      <div className="grid grid-cols-3 gap-3">
        {[ph.kitchen, ph.interior, l3.image, ph.living].map((p, i) => (
          <img key={i} src={p} alt="" className="aspect-square w-full rounded-[8px] object-cover" />
        ))}
        <div className="grid aspect-square place-items-center rounded-[8px] border-2 border-dashed border-stone/40 text-stone">
          <Plus className="size-7" />
        </div>
        <div className="grid aspect-square place-items-center rounded-[8px] border-2 border-dashed border-stone/40 text-stone">
          <Camera className="size-7" />
        </div>
      </div>
      <span className="tnum text-[14px] text-stone">4 of 12 photos</span>
    </Wiz>
  );
}
const rq = [
  ["Tunde Adeyemi", "Leaking sink · Lekki", "Thu morning", "New", "info"],
  ["Kemi Ojo", "Borehole pump · Ajah", "Today", "Quote sent", "wait"],
  ["Bayo Lawal", "Water heater · Ikeja", "Fri", "Booked", "success"],
  ["Femi D.", "Locked · upgrade to view", "Today", "Locked", "muted"],
] as const;
export function ProInbox() {
  return (
    <DashPage role="provider" active="Requests" title="Requests">
      <Meter t="1 free lead left this month" s="Basic plan · resets next month" />
      <Seg items={["New", "Quoted", "Booked", "Done"]} />
      <Card p={false} className="divide-y divide-hairline">
        {rq.map(([n, t, dt, s, tone]) => (
          <div
            key={n}
            className={cn("flex items-center gap-4 px-5 py-4", tone === "muted" && "opacity-60")}
          >
            <Avatar
              initials={n
                .split(" ")
                .map((x) => x[0])
                .join("")}
              size={44}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-ink">{n}</span>
              <span className="truncate text-[14px] text-stone">
                {t} · {dt}
              </span>
            </div>
            <Pill tone={tone}>{s}</Pill>
            <ChevronRight className="size-5 text-stone" />
          </div>
        ))}
      </Card>
    </DashPage>
  );
}
function ProRequest() {
  return (
    <DashPage
      role="provider"
      active="Requests"
      crumb="Requests · #SR-3381"
      title="Leaking sink"
      actions={<Pill tone="info">New request</Pill>}
      side={
        <>
          <Card className="flex items-center gap-4">
            <Avatar initials="TA" size={44} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[15px] font-semibold text-ink">Tunde Adeyemi</span>
              <span className="flex items-center gap-1.5 text-[13px] text-stone">
                <BadgeCheck className="size-4 text-primary" />
                ID verified customer
              </span>
            </span>
            <span className="grid size-10 place-items-center rounded-[6px] border border-hairline">
              <MessageSquare className="size-[18px]" />
            </span>
          </Card>
          <div className="grid grid-cols-2 gap-3">
            <B v="line" icon={Phone}>
              Call
            </B>
            <B>Send quote</B>
          </div>
        </>
      }
    >
      <Rows
        items={[
          { icon: Calendar, t: "Thu 14 Nov · morning", chevron: false },
          { icon: MapPin, t: "12 Admiralty Way, Lekki", s: "9.4 km from you", chevron: false },
        ]}
      />
      <Quote>
        "Kitchen sink is leaking from the pipe joint underneath. Water on the floor every morning."
      </Quote>
      <div className="grid grid-cols-2 gap-3">
        <img src={ph.kitchen} alt="" className="aspect-[4/3] w-full rounded-[8px] object-cover" />
        <img src={ph.interior} alt="" className="aspect-[4/3] w-full rounded-[8px] object-cover" />
      </div>
    </DashPage>
  );
}
function ProRespond() {
  return (
    <DashPage
      role="provider"
      active="Requests"
      crumb="Requests · #SR-3381"
      title="Send quote"
      narrow
      foot={<B icon={Send}>Send to Tunde</B>}
    >
      <div className="grid grid-cols-3 gap-4">
        <F label="Call-out" value="5,000" />
        <F label="Labour" value="15,000" />
        <F label="Parts (estimate)" value="8,500" />
      </div>
      <div className="flex items-center justify-between rounded-[8px] bg-ink px-6 py-5 text-primary-foreground">
        <span className="text-[15px]">Total quote</span>
        <Price value="28,500" size="text-[24px]" className="text-primary-foreground" />
      </div>
      <Field t="Visit time">
        <div className="flex flex-wrap gap-2">
          <Chip on icon={Clock}>
            Thu 09:00
          </Chip>
          <Chip>Thu 11:00</Chip>
          <Chip>Fri 09:00</Chip>
        </div>
      </Field>
      <F
        label="Message"
        value="I can come Thursday at 9. Price includes a new compression joint."
        area
      />
    </DashPage>
  );
}
function ProReviews() {
  const d = useD();
  return (
    <DashPage role="provider" active="Reviews" title="Reviews">
      <Card
        className={cn(
          "grid items-center gap-10",
          d ? "grid-cols-[220px_1fr]" : "grid-cols-[160px_1fr]",
        )}
      >
        <div className="flex flex-col gap-2">
          <span className="tnum font-price text-[56px] font-semibold leading-none tracking-[-0.03em] text-ink">
            4.9
          </span>
          <Stars />
          <span className="text-[14px] text-stone">186 reviews</span>
        </div>
        <div className="flex flex-col gap-2">
          {[92, 6, 1, 1, 0].map((v, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="tnum w-3 text-[13px] text-stone">{5 - i}</span>
              <span className="h-1.5 flex-1 rounded-full bg-hairline">
                <span className="block h-full rounded-full bg-ink" style={{ width: `${v}%` }} />
              </span>
            </div>
          ))}
        </div>
      </Card>
      <Grid d={2} t={1}>
        {[
          [
            "AE",
            "Amaka E.",
            "Came the same day, fixed the leak and cleaned up after. Fair price.",
            "2 days ago",
          ],
          [
            "BL",
            "Bayo L.",
            "Installed our water heater neatly. Explained everything.",
            "1 week ago",
          ],
        ].map(([i, n, t, dt]) => (
          <Card key={n} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar initials={i!} size={40} />
              <span className="flex flex-1 flex-col">
                <span className="text-[15px] font-semibold text-ink">{n}</span>
                <span className="text-[13px] text-stone">{dt}</span>
              </span>
              <Stars size="size-3.5" />
            </div>
            <P className="text-[15px] leading-6 text-ink">{t}</P>
          </Card>
        ))}
      </Grid>
      <span className="flex items-center gap-1 text-[15px] font-semibold text-ink">
        See all 186
        <ChevronRight className="size-4" />
      </span>
    </DashPage>
  );
}

type Map = Record<string, [string, ReactNode]>;
export const s08: Map = {
  overview: ["Shortlet agent · today", <ShortletToday key="a" />],
  agentOverview: ["Yearly agent · today", <YearlyToday key="b" />],
  listings: ["My listings", <ListingsPage key="c" />],
  listingType: ["New listing · 1 Yearly agent", <ListingType key="d" />],
  listingTypeShortlet: ["New listing · 1 Shortlet agent", <ListingType key="e" shortlet />],
  shortletSetup: ["Shortlet · first-time setup", <ShortletSetup key="f" />],
  newBasics: ["New listing · 2 Tell us about the place", <Basics key="g" />],
  pricing: ["New listing · 3 Rent per year", <Pricing key="h" />],
  shortletPrice: ["New listing · 3 Price per night", <ShortletPrice key="i" />],
  houseRules: ["New listing · 4 House rules", <HouseRules key="j" />],
  propFees: ["New listing · 4 Other fees", <Fees key="k" />],
  addProperty: ["New listing · 5 Add photos", <Photos key="l" />],
  address: ["New listing · 6 Where is it", <Address key="m" />],
  pinDrop: ["New listing · 6 Map pin", <PinDrop key="n" />],
  ownership: ["New listing · 7 Account verification", <Ownership key="o" />],
  preview: ["New listing · review & publish", <Preview key="p" />],
  published: [
    "Listing published",
    <Result
      key="q"
      shell="app"
      user="yearly"
      active="Listings"
      tone="success"
      title="Your listing is live"
      text="It's visible to verified renters now. We'll notify you when the first enquiry arrives."
      primary="View listing"
      secondary="Share link"
    >
      {listingHead(<Pill tone="success">Live</Pill>, l1.area)}
    </Result>,
  ],
  editListing: ["Edit listing", <EditListing key="r" />],
  performance: ["Listing details & performance", <Performance key="s" />],
  statusSheet: [
    "Change listing status",
    <Modal
      key="t"
      title="Listing status"
      top={170}
      w={520}
      behind={<Performance />}
      foot={<B className="w-full">Update status</B>}
    >
      <div className="flex flex-col gap-3">
        <Choice t="Available" s="Visible and open to enquiries" />
        <Choice t="Under negotiation" s="Visible, marked as in talks" on />
        <Choice t="Rented" s="Hidden from search" />
      </div>
    </Modal>,
  ],
  markClosed: [
    "Mark deal as closed",
    <Modal key="u" top={170} w={480} behind={<Performance />}>
      <ModalIcon icon={Handshake} />
      <ModalText
        t="Mark as rented?"
        s="The listing moves to Rented and leaves search. There's no fee for closing a yearly deal."
      />
      <F label="Tenant (optional)" value="Tunde Adeyemi" />
      <div className="flex flex-col gap-2">
        <B className="w-full">Mark as rented</B>
        <B v="ghost" className="w-full">
          Cancel
        </B>
      </div>
    </Modal>,
  ],
  deleteListing: [
    "Delete listing",
    <Modal key="v" top={170} w={480} behind={<ListingsPage />}>
      <ModalIcon icon={Trash2} danger />
      <ModalText
        t="Delete this listing?"
        s="Photos, views and saved counts are removed. Conversations with renters stay in Messages."
      />
      <div className="flex flex-col gap-2">
        <B v="danger" className="w-full">
          Delete listing
        </B>
        <B v="ghost" className="w-full">
          Keep it
        </B>
      </div>
    </Modal>,
  ],
};
export const s09: Map = {
  leads: ["Yearly agent · leads inbox", <LeadsPage key="a" />],
  leadDetail: ["Lead details", <LeadDetail key="b" />],
  paywall: ["Yearly agent · free leads used", <Paywall key="c" />],
  hostRequests: ["Shortlet agent · booking requests", <HostRequests key="d" />],
  hostRequest: ["Shortlet agent · confirm or decline", <HostRequest key="e" />],
  hostBookingStatus: ["Shortlet agent · booking status", <HostBookingStatus key="f" />],
};
export const s10: Map = {
  bankSetup: ["Payout · add bank account", <BankSetup key="a" />],
  bankResolved: ["Payout · confirm account name", <BankResolved key="b" />],
  payouts: ["Payout history", <Payouts key="c" />],
  payoutDetail: ["Payout details", <PayoutDetail key="d" />],
};
export const s11: Map = {
  proDash: ["Provider dashboard", <ProDash key="a" />],
  proCategories: ["Provider · 1 Service categories", <ProCategories key="b" />],
  serviceArea: ["Provider · 2 Service area", <ServiceArea key="c" />],
  proBio: ["Provider · 3 Experience & bio", <ProBio key="d" />],
  proPortfolio: ["Provider · 4 Portfolio upload", <ProPortfolio key="e" />],
  proPreview: [
    "Provider · public profile preview",
    <ProviderProfile key="f" user="provider" preview />,
  ],
  proInbox: ["Provider · request inbox", <ProInbox key="g" />],
  proRequest: ["Provider · request details", <ProRequest key="h" />],
  proRespond: ["Provider · respond with quote", <ProRespond key="i" />],
  proPaywall: ["Provider · leads paywall", <Paywall key="j" who="provider" />],
  proReviews: ["Provider · reviews on profile", <ProReviews key="k" />],
};
