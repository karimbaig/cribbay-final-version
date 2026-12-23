import {
  BookingEmail,
  ProviderChat,
  SampleDeposit,
  Deposit,
  totalPrice,
  Arrival,
  ReportDeposit,
  PayGuard,
} from "../revision";
import { ServiceArt } from "../ServiceArt";
import { GuestPolicy } from "./december";
import type { ReactNode } from "react";
import {
  Heart,
  Bookmark,
  Calendar,
  MessageSquareOff,
  ArrowUpRight,
  CreditCard,
  Landmark,
  Smartphone,
  Lock,
  User,
  Phone,
  Clock,
  CalendarX,
  Hourglass,
  CircleX,
  CalendarCheck,
  KeyRound,
  MapPin,
  Navigation,
  Wifi,
  Receipt,
  Download,
  Search,
  Wrench,
  Brush,
  Plug,
  Paintbrush,
  Hammer,
  Bug,
  Sofa,
  Droplets,
  Camera,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { market } from "@/lib/brand";
import { listings } from "@/lib/listings";
import { Avatar } from "@/components/kit/ui";
import {
  B,
  F,
  Card,
  Grid,
  H2,
  H3,
  P,
  Price,
  PropCard,
  Choice,
  PayLogos,
  Paystack,
  Site,
  webPhotos,
  useD,
  pad,
} from "./kit";
import {
  SitePage,
  AccountPage,
  Result,
  Modal,
  Toast,
  Note,
  Rows,
  KV,
  Seg,
  Chip,
  Pill,
  Timeline,
  Counter,
  Month,
  ListRow,
  Drop,
} from "./frames";
import {
  HomePage,
  Results,
  PropertyDetails,
  FilterPanel,
  FeeTable,
  ProvidersDirectory,
  ProviderProfile,
  stay,
  stayBreakdown,
  proOf,
} from "./public";

const [l1, , l3, l4] = listings;
const ph = webPhotos;
const total = <Price value={totalPrice} size="text-[18px]" />;
const StayRow = ({ right }: { right?: ReactNode }) => (
  <ListRow img={stay.img} t={stay.t} s="14 – 17 Dec · 2 guests" {...(right ? { right } : {})} />
);
const StayCard = ({ children }: { children?: ReactNode }) => (
  <Card className="flex flex-col gap-5 shadow-float">
    <div className="flex items-center gap-4">
      <img src={stay.img} alt="" className="size-24 rounded-[6px] object-cover" />
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[16px] font-semibold text-ink">{stay.t}</span>
        <span className="text-[14px] text-stone">{stay.a}</span>
        <span className="text-[14px] text-stone">14 – 17 Dec · 2 guests</span>
      </div>
    </div>
    {children}
  </Card>
);
const PriceLines = () => (
  <div className="flex flex-col gap-3 border-t border-hairline pt-5 text-[15px]">
    {stayBreakdown.map(([k, v], i) => (
      <span key={i} className="flex justify-between">
        <span className="text-stone">{k}</span>
        {v}
      </span>
    ))}
    <span className="flex justify-between border-t border-hairline pt-4 text-[16px] font-semibold">
      <span>Total</span>
      {total}
    </span>
    <Deposit summary />
  </div>
);
const Empty = ({
  icon: I,
  t,
  s,
  children,
}: {
  icon: typeof Heart;
  t: string;
  s: string;
  children?: ReactNode;
}) => (
  <div className="flex flex-col items-center gap-6 rounded-[8px] border border-hairline px-10 py-20 text-center">
    <span className="grid size-20 place-items-center rounded-[8px] bg-paper text-ink">
      <I className="size-9" strokeWidth={1.6} />
    </span>
    <div className="flex max-w-[420px] flex-col gap-2">
      <H3 className="text-[22px] leading-[30px]">{t}</H3>
      <P className="text-[15px] leading-6">{s}</P>
    </div>
    {children}
  </div>
);

/* ---------- Flow 03 · Discover homes ---------- */
function Gallery() {
  const d = useD();
  return (
    <Site user="tenant" search="none" foot={false}>
      <section className={cn("flex min-h-[820px] flex-col gap-8 bg-background py-8", pad(d))}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[15px] font-semibold text-ink">
            <ChevronLeft className="size-5" />
            {l1.title}
          </span>
          <span className="tnum text-[15px] font-semibold text-stone">2 / 14</span>
          <B sm v="ghost" icon={Share2}>
            Share
          </B>
        </div>
        <div className="flex gap-2">
          {["Living room", "Kitchen", "Bedrooms", "Exterior"].map((t, i) => (
            <Chip key={t} on={i === 0}>
              {t}
            </Chip>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img
            src={ph.living}
            alt="Living room"
            className="col-span-2 aspect-[16/8] w-full rounded-[8px] object-cover"
          />
          <img
            src={ph.kitchen}
            alt="Kitchen"
            className="aspect-[4/3] w-full rounded-[8px] object-cover"
          />
          <img
            src={l1.image}
            alt="Front"
            className="aspect-[4/3] w-full rounded-[8px] object-cover"
          />
        </div>
      </section>
    </Site>
  );
}
function Saved({ empty }: { empty?: boolean }) {
  return (
    <AccountPage
      active="Saved"
      title="Saved"
      {...(empty ? {} : { right: <span className="text-[15px] text-stone">3 homes</span> })}
    >
      {empty ? (
        <Empty
          icon={Bookmark}
          t="Nothing saved yet"
          s="Tap the heart on any home to keep it here and get price updates."
        >
          <B>Start exploring</B>
        </Empty>
      ) : (
        <>
          <div className="flex gap-2">
            <Chip on>All</Chip>
            <Chip>Rent</Chip>
            <Chip>Shortlet</Chip>
          </div>
          <Grid d={3} t={2} gap="gap-x-6 gap-y-10">
            {[l1, l3, l4].map((l) => (
              <PropCard key={l.id} l={l} saved />
            ))}
          </Grid>
        </>
      )}
    </AccountPage>
  );
}
const listingSide = (
  <>
    <Card p={false} className="overflow-hidden shadow-float">
      <img src={l1.image} alt="" className="aspect-[16/10] w-full object-cover" />
      <div className="flex flex-col gap-1 p-5">
        <span className="text-[17px] font-semibold text-ink">{l1.title}</span>
        <span className="text-[14px] text-stone">{l1.area}</span>
        <span className="mt-2 flex items-baseline gap-1.5">
          <Price value={l1.price} size="text-[20px]" />
          <span className="text-[14px] text-stone">per year · no agency fee</span>
        </span>
      </div>
    </Card>
    <Card className="flex items-center gap-4">
      <Avatar initials="OB" size={44} />
      <span className="flex flex-col">
        <span className="text-[15px] font-semibold text-ink">Olumide Bakare</span>
        <span className="text-[13px] text-stone">Yearly agent · property owner</span>
      </span>
    </Card>
  </>
);
function Enquiry() {
  return (
    <SitePage
      crumb={l1.title}
      title="Enquiry"
      side={listingSide}
      foot={<B icon={ArrowUpRight}>Send enquiry</B>}
    >
      <div className="flex flex-col gap-4">
        <H3>Preferred viewing</H3>
        <div className="grid max-w-[520px] grid-cols-4 gap-3">
          {[
            ["Thu", "14"],
            ["Fri", "15"],
            ["Sat", "16"],
            ["Mon", "18"],
          ].map(([day, n], i) => (
            <span
              key={n}
              data-selected={i === 2 ? "true" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 rounded-[8px] border-2 py-4",
                i === 2 ? "border-ink bg-ink text-primary-foreground" : "border-hairline text-ink",
              )}
            >
              <span
                className={cn(
                  "text-[13px] font-semibold",
                  i === 2 ? "text-primary-foreground/70" : "text-stone",
                )}
              >
                {day}
              </span>
              <span className="tnum text-[22px] font-semibold">{n}</span>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Chip on>10:00</Chip>
          <Chip>12:30</Chip>
          <Chip>15:00</Chip>
        </div>
      </div>
      <F
        label="Message"
        value="Hello Olumide, I'd like to view the duplex on Saturday. I work in Victoria Island and can move in from January."
        area
      />
    </SitePage>
  );
}

/* ---------- Flow 04 · Shortlet booking & payments ---------- */
function Dates() {
  const d = useD();
  return (
    <SitePage
      crumb={stay.t}
      title="Select dates"
      side={
        <StayCard>
          <div className="flex items-center justify-between border-t border-hairline pt-5">
            <span className="flex flex-col">
              <span className="text-[17px] font-semibold text-ink">3 nights</span>
              <span className="text-[14px] text-stone">14 – 17 Dec</span>
            </span>
            <Price value="85,000" period="/night" size="text-[18px]" />
          </div>
          <a href="#guests">
            <B className="w-full">Continue</B>
          </a>
        </StayCard>
      }
    >
      <div className="grid max-w-[520px] grid-cols-2 gap-3">
        <F label="Check-in" value="Sat 14 Dec" icon={Calendar} state="focus" />
        <F label="Check-out" value="Tue 17 Dec" icon={Calendar} />
      </div>
      <Card className={cn("grid gap-12 p-8", d && "grid-cols-2")}>
        <Month title="December 2026" start={1} from={14} to={17} off={[5, 6, 7, 24, 25, 26]} big />
        {d && <Month title="January 2027" start={4} off={[1, 2]} big />}
      </Card>
      <span className="flex items-center gap-2 text-[14px] text-stone">
        <span className="h-px w-5 bg-stone" />
        Crossed-out dates are already booked
      </span>
    </SitePage>
  );
}
function Guests() {
  return (
    <SitePage
      crumb="Select dates"
      steps={[1, 3]}
      title="Who's staying?"
      side={
        <StayCard>
          <PriceLines />
        </StayCard>
      }
      foot={
        <a href="#summary">
          <B>Review booking</B>
        </a>
      }
    >
      <Card className="divide-y divide-hairline py-1">
        <Counter t="Adults" s="13 and over" v={2} />
        <Counter t="Children" s="2 – 12" v={0} />
      </Card>
      <Grid d={2} t={1} gap="gap-4">
        <F label="Lead guest" value="Tunde Adeyemi" icon={User} />
        <F label="Phone" value={`${market.dialCode}  803 412 7790`} icon={Phone} />
      </Grid>
      <F label="Arrival time" value="Around 15:00" icon={Clock} className="max-w-[340px]" />
    </SitePage>
  );
}
function Summary() {
  return (
    <SitePage
      crumb="Guests"
      steps={[2, 3]}
      title="Check and pay"
      side={
        <StayCard>
          <PriceLines />
          <PayGuard web>
            <B icon={Lock} className="w-full">
              Pay securely
            </B>
          </PayGuard>
        </StayCard>
      }
    >
      <Rows
        items={[
          {
            icon: Calendar,
            t: "Dates",
            s: "Sat 14 – Tue 17 Dec · 3 nights",
            r: (
              <span className="text-[14px] font-semibold underline underline-offset-4">Change</span>
            ),
          },
          {
            icon: User,
            t: "Guests",
            s: "2 adults · arriving around 15:00",
            r: (
              <span className="text-[14px] font-semibold underline underline-offset-4">Change</span>
            ),
          },
        ]}
      />
      <GuestPolicy />
    </SitePage>
  );
}
function Checkout() {
  const d = useD();
  return (
    <SitePage
      crumb="Check and pay"
      steps={[3, 3]}
      title="Payment"
      side={
        <StayCard>
          <div className="flex flex-col items-center gap-2 rounded-[8px] bg-paper py-6">
            <span className="text-[14px] text-stone">Pay Cribbay · booking #BK-7720</span>
            <Price value={totalPrice} size="text-[36px]" />
            <Paystack />
          </div>
          <PriceLines />
        </StayCard>
      }
    >
      <div className="flex flex-col gap-3">
        <Choice icon={CreditCard} t="Card" s="Visa, Mastercard, Verve" on right={<PayLogos />} />
        <Choice icon={Landmark} t="Bank transfer" />
        <Choice icon={Smartphone} t="USSD" />
      </div>
      <div className="flex flex-col gap-4">
        <F
          label="Card number"
          value="5399  8341  ••••  2041"
          icon={CreditCard}
          state="focus"
          trailing={<PayLogos only={["mastercard"]} />}
        />
        <div className={cn("grid grid-cols-2 gap-4", d && "max-w-[520px]")}>
          <F label="Expiry" value="08 / 28" />
          <F label="CVV" value="•••" />
        </div>
      </div>
      <B icon={Lock} className="w-fit">
        Pay <Price value={totalPrice} size="text-[16px]" className="text-primary-foreground" />
      </B>
    </SitePage>
  );
}
function Processing() {
  return (
    <Site user="tenant" search="none" foot={false}>
      <div className="flex min-h-[820px] items-start justify-center bg-paper px-10 py-24">
        <div className="flex w-full max-w-[520px] flex-col items-center gap-7 rounded-[8px] border border-hairline bg-background p-12 text-center shadow-float">
          <span className="relative grid size-24 place-items-center">
            <span className="absolute inset-0 rounded-full border-4 border-hairline" />
            <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-ink" />
            <Lock className="size-8 text-ink" />
          </span>
          <div className="flex flex-col gap-2">
            <H2>Confirming payment</H2>
            <P>This usually takes a few seconds. Please don't close this page.</P>
          </div>
          <Pill tone="wait">Waiting for your bank</Pill>
        </div>
      </div>
    </Site>
  );
}
function Bookings() {
  const b: [string, string, string, string, "success" | "muted" | "error"][] = [
    [stay.img, stay.t, "14 – 17 Dec", "Confirmed", "success"],
    [l3.image, "Garden Studio, Ikeja", "2 – 4 Nov", "Completed", "muted"],
    [l1.image, "Lekki Beach Flat", "20 – 22 Oct", "Refunded", "error"],
  ];
  return (
    <AccountPage active="Bookings" title="Bookings">
      <Seg items={["Upcoming", "Past", "Cancelled"]} />
      <div className="flex flex-col gap-3">
        {b.map(([img, t, dt, s, tone]) => (
          <ListRow
            key={t}
            img={img}
            t={t}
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
    </AccountPage>
  );
}
function BookingDetail() {
  return (
    <AccountPage
      active="Bookings"
      crumb="Bookings · #BK-7720"
      title={stay.t}
      sub={stay.a}
      right={<Pill tone="success">Confirmed</Pill>}
      side={
        <>
          <KV
            rows={[
              ["Check-in", "Sat 14 Dec · from 14:00"],
              ["Check-out", "Tue 17 Dec · by 11:00"],
              ["Guests", "2 adults"],
            ]}
            total={["Paid", total]}
          />
          <div className="grid grid-cols-2 gap-3">
            <B v="line">Message host</B>
            <a href="#checkIn">
              <B>Check-in</B>
            </a>
          </div>
        </>
      }
    >
      <img src={stay.img} alt="" className="aspect-[16/8] w-full rounded-[8px] object-cover" />
      <div className="flex flex-wrap gap-2">
        <Chip icon={Receipt}>Receipt</Chip>
        <Chip icon={Download}>Invoice</Chip>
        <Chip icon={CalendarX}>Cancel</Chip>
      </div>
      <Deposit />
      <BookingEmail />
      <ReportDeposit />
      <GuestPolicy />
    </AccountPage>
  );
}
function CheckIn() {
  return (
    <AccountPage active="Bookings" crumb="Bookings · #BK-7720" title="Check-in" narrow>
      <Arrival />
      <Rows
        items={[{ icon: Wifi, t: "Wi-Fi: LoftGuest", s: "Password: ocean2026", chevron: false }]}
      />
      <ReportDeposit />
    </AccountPage>
  );
}

/* ---------- Flow 05 · Home services ---------- */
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
function Categories() {
  return (
    <SitePage
      title="What do you need?"
      sub={`Verified providers near ${market.current.toLowerCase()}.`}
    >
      <span className="flex h-[60px] max-w-[560px] items-center gap-3 rounded-[6px] border border-hairline bg-background px-5 text-[16px] text-stone">
        <Search className="size-5" />
        Search a service
      </span>
      <Grid d={4} t={2} gap="gap-5">
        {cats.map(([I, t, c], i) => (
          <div
            key={t}
            data-selected={i === 0 ? "true" : undefined}
            className={cn(
              "flex flex-col gap-8 rounded-[8px] border-2 p-6",
              i === 0 ? "border-ink bg-primary-soft" : "border-hairline",
            )}
          >
            <ServiceArt name={t} size={54} />
            <span className="flex flex-col gap-1">
              <span className="text-[17px] font-semibold text-ink">{t}</span>
              <span className="tnum text-[14px] text-stone">{c} providers</span>
            </span>
          </div>
        ))}
      </Grid>
    </SitePage>
  );
}
const co = proOf("CO");
const proSide = (
  <Card className="flex items-center gap-4 shadow-float">
    <Avatar initials="CO" size={56} />
    <span className="flex flex-col gap-0.5">
      <span className="text-[16px] font-semibold text-ink">{co.name}</span>
      <span className="text-[14px] text-stone">Plumbing · replies in 1 hr</span>
    </span>
  </Card>
);
function ServiceRequest() {
  return (
    <SitePage
      crumb={co.name}
      title="Describe the job"
      side={proSide}
      foot={<B icon={ArrowUpRight}>Send request</B>}
    >
      <F
        label="The problem"
        value="Kitchen sink is leaking from the pipe joint underneath. Water on the floor every morning."
        area
      />
      <Grid d={2} t={2} gap="gap-4">
        <F label="Preferred day" value="Thu 14 Nov" icon={Calendar} />
        <F label="Time" value="Morning" select />
      </Grid>
      <F label="Address" value="12 Admiralty Way, Lekki" icon={MapPin} />
      <Drop icon={Camera} t="Add photos (2)" h={72} />
    </SitePage>
  );
}
const reqs = [
  ["Leaking sink", "Chinedu Okafor", "Quote received", "info"],
  ["Deep clean · 3 bed", "Sparkle Home Co.", "Booked Fri", "success"],
  ["Socket repair", "Bright Volt Ltd", "Waiting", "wait"],
  ["Repaint bedroom", "Ifeoma Nwosu", "Completed", "muted"],
] as const;
function MyRequests() {
  return (
    <AccountPage active="Service requests" title="My requests">
      <Seg items={["Active", "Completed"]} />
      <Rows
        items={reqs.map(([t, p, s, tone]) => ({
          icon: Wrench,
          t,
          s: p,
          r: (
            <span className="flex items-center gap-4">
              <Pill tone={tone}>{s}</Pill>
              <ChevronRight className="size-5 text-stone" />
            </span>
          ),
        }))}
      />
    </AccountPage>
  );
}
function RequestDetail() {
  return (
    <AccountPage
      active="Service requests"
      crumb="My requests · #SR-3381"
      title="Leaking sink"
      sub="Chinedu Okafor · Thu 14 Nov, morning"
      right={<Pill tone="info">Quote received</Pill>}
      side={
        <>
          <KV
            title="Quote"
            rows={[
              ["Call-out", <Price key="a" value="5,000" size="text-[15px]" />],
              ["Labour", <Price key="b" value="15,000" size="text-[15px]" />],
              ["Parts (estimate)", <Price key="c" value="8,500" size="text-[15px]" />],
            ]}
            total={["Quote", <Price key="t" value="28,500" size="text-[18px]" />]}
          />
          <div className="grid grid-cols-2 gap-3">
            <B v="line" icon={MessageSquare}>
              Chat
            </B>
            <B>Accept quote</B>
          </div>
        </>
      }
    >
      <Timeline
        steps={[
          ["Request sent", "13 Nov, 08:40", true],
          ["Quote received", "13 Nov, 09:15", true],
          ["Visit booked", "Accept quote to book", false],
          ["Job completed", "", false],
        ]}
      />
    </AccountPage>
  );
}
function Portfolio() {
  return (
    <SitePage crumb={co.name} title="Past work · 24">
      <Seg items={["All", "Bathrooms", "Kitchens", "Pumps"]} />
      <Grid d={3} t={2} gap="gap-4">
        {[ph.kitchen, ph.interior, ph.living, ph.bedroom, l3.image, l1.image].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="aspect-[4/3] w-full rounded-[8px] object-cover"
          />
        ))}
      </Grid>
    </SitePage>
  );
}

type Map = Record<string, [string, ReactNode]>;
export const s03: Map = {
  undated: ["Shortlets · no dates", <HomePage mode="shortlet" />],
  ownerListing: ["Your shortlet", <PropertyDetails user="shortlet" shortlet owner />],
  ownerYearly: ["Your yearly rental", <PropertyDetails user="yearly" owner />],
  listingDeposit: [
    "Shortlet · deposit",
    <SampleDeposit.Provider value={50000}>
      <PropertyDetails user="tenant" shortlet />
    </SampleDeposit.Provider>,
  ],

  discover: ["Home · rent", <HomePage key="a" user="tenant" />],
  discoverShortlet: ["Home · shortlet", <HomePage key="b" user="tenant" mode="shortlet" />],
  search: ["Search · suggestions and recent", <HomePage key="c" user="tenant" suggest />],
  results: ["Search results", <Results key="d" user="tenant" />],
  sponsored: ["Sponsored in results", <Results key="e" user="tenant" v="sponsored" />],
  emptyResults: ["No results", <Results key="f" user="tenant" v="empty" />],
  filters: [
    "Filters",
    <Modal
      key="g"
      title="Filters"
      top={60}
      w={620}
      behind={<Results user="tenant" />}
      foot={
        <>
          <span className="text-[15px] font-semibold underline underline-offset-4">Reset</span>
          <B>Show 128 homes</B>
        </>
      }
    >
      <FilterPanel />
    </Modal>,
  ],
  map: ["Map", <Results key="h" user="tenant" v="map" />],
  pinPreview: ["Map · pin preview", <Results key="i" user="tenant" v="pin" />],
  details: ["Property details", <PropertyDetails key="j" user="tenant" />],
  shortletDetails: ["Shortlet details", <PropertyDetails key="k" user="tenant" shortlet />],
  fees: [
    "Fee breakdown",
    <Modal
      key="l"
      title="What you'll pay"
      top={140}
      behind={<PropertyDetails user="tenant" />}
      foot={<B className="w-full">Enquire about this home</B>}
    >
      <span className="text-[15px] text-stone">{l1.title} · first year</span>
      <FeeTable />
      <Note>Fees are set by the agent and shown before you enquire. No hidden charges.</Note>
    </Modal>,
  ],
  gallery: ["Photo gallery", <Gallery key="m" />],
  savedToast: [
    "Saved · message",
    <Toast key="n" behind={<Results user="tenant" />} action="Undo">
      <Heart className="size-5 fill-primary-foreground" />
      <span className="text-[15px] font-semibold">Saved to your list</span>
    </Toast>,
  ],
  saved: ["Saved homes", <Saved key="o" />],
  savedEmpty: ["Saved · empty", <Saved key="p" empty />],
  enquiry: ["Send enquiry", <Enquiry key="q" />],

  sent: [
    "Enquiry sent",
    <Result
      key="s"
      tone="success"
      title="Sent to Olumide"
      text="He usually replies within 2 hours. We'll notify you the moment he does."
      primary="View conversation"
      secondary="Keep browsing"
    >
      <Note icon={Calendar}>
        Viewing requested · <b>Sat 16 Nov, 10:00</b>
      </Note>
    </Result>,
  ],
};
export const s04: Map = {
  summaryDeposit: [
    "Review · deposit",
    <SampleDeposit.Provider value={50000}>
      <Summary />
    </SampleDeposit.Provider>,
  ],
  arrivalDeposit: [
    "Arrival · deposit",
    <SampleDeposit.Provider value={50000}>
      <CheckIn />
    </SampleDeposit.Provider>,
  ],

  dates: ["Booking · dates", <Dates key="a" />],
  guests: ["Booking · guest details", <Guests key="b" />],
  summary: ["Booking · check and pay", <Summary key="c" />],
  checkout: ["Paystack checkout", <Checkout key="d" />],
  processing: ["Payment · processing", <Processing key="e" />],
  paySuccess: [
    "Payment · success & receipt",
    <Result
      key="f"
      tone="success"
      title="Payment received"
      text="We've sent your booking request to Adaeze. You'll hear back within 12 hours."
      primary="View booking"
      secondary="Download receipt"
    >
      <KV
        rows={[
          ["Receipt", "#RC-55102"],
          [
            "Paid with",
            <span key="p" className="flex items-center gap-2">
              <PayLogos only={["mastercard"]} />
              Mastercard •• 2041
            </span>,
          ],
          ["Date", "13 Nov 2026, 09:41"],
        ]}
        total={["Amount", total]}
      />
    </Result>,
  ],
  payFailed: [
    "Payment · failed",
    <Result
      key="g"
      tone="error"
      icon={CircleX}
      title="Payment didn't go through"
      text="Your bank declined the charge. No money was taken from your account."
      primary="Try again"
      secondary="Use another method"
    >
      <Note tone="error">Reason from bank: insufficient funds or daily limit reached.</Note>
    </Result>,
  ],
  awaitingHost: [
    "Booking · awaiting host",
    <Result
      key="h"
      tone="wait"
      icon={Hourglass}
      title="Waiting for Adaeze"
      text="Hosts confirm availability within 12 hours. Refund terms are pending confirmation."
      primary="Message host"
      secondary="Cancel request"
    >
      <StayRow right={<Pill tone="wait">11h left</Pill>} />
    </Result>,
  ],
  confirmed: [
    "Booking · confirmed",
    <Result
      key="i"
      tone="success"
      icon={CalendarCheck}
      title="You're booked"
      text="Adaeze confirmed your stay. Check-in details unlock 24 hours before arrival."
      primary="View check-in details"
      secondary="Add to calendar"
    >
      <StayRow right={<Pill tone="success">Confirmed</Pill>} />
      <Deposit />
    </Result>,
  ],
  rejected: [
    "Booking · declined / cancelled",
    <Result
      key="j"
      tone="error"
      icon={CalendarX}
      title="Host couldn't take this booking"
      text="The loft isn't available for those dates. Your full payment is being refunded."
      primary="Find similar stays"
      secondary="Track refund"
    >
      <KV
        rows={[
          ["Refund", <Price key="r" value={totalPrice} size="text-[15px]" />],
          ["To", "Mastercard •• 2041"],
          ["Expected", "3 – 5 working days"],
        ]}
      />
    </Result>,
  ],
  refund: [
    "Refund status",
    <AccountPage
      key="k"
      active="Bookings"
      crumb="Bookings · Refund"
      title={<Price value={totalPrice} size="text-[36px]" />}
      sub="Refund to Mastercard •• 2041 · #RF-1180"
      narrow
    >
      <Timeline
        tone="success"
        steps={[
          ["Refund started", "13 Nov", true],
          ["Sent to your bank", "14 Nov", true],
          ["In your account", "By 18 Nov", false],
        ]}
      />
      <Note>Refund timing is pending confirmation.</Note>
    </AccountPage>,
  ],
  bookings: ["Booking history", <Bookings key="l" />],
  bookingDetail: ["Booking details", <BookingDetail key="m" />],
  checkIn: ["Check-in instructions", <CheckIn key="n" />],
};
export const s05: Map = {
  services: ["Home services", <ProvidersDirectory key="a" user="tenant" />],
  categories: ["Service categories", <Categories key="b" />],
  providerResults: ["Provider results", <ProvidersDirectory key="c" user="tenant" v="results" />],
  providerFilters: [
    "Provider filters",
    <Modal
      key="d"
      title="Filters"
      top={140}
      behind={<ProvidersDirectory user="tenant" v="results" />}
      foot={
        <>
          <span className="text-[15px] font-semibold underline underline-offset-4">Reset</span>
          <B>Show 31 providers</B>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <H3>Category</H3>
        <div className="flex flex-wrap gap-2">
          <Chip on>Plumbing</Chip>
          <Chip>Electrical</Chip>
          <Chip>Cleaning</Chip>
          <Chip>Painting</Chip>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <H3>Service area</H3>
        <Seg items={["5 km", "10 km", "25 km", "City"]} at={1} />
      </div>
      <div className="flex flex-col gap-3">
        <H3>Rating</H3>
        <Seg items={["Any", "4.0+", "4.5+"]} at={2} />
      </div>
    </Modal>,
  ],
  provider: ["Service provider", <ProviderProfile key="e" user="tenant" />],
  portfolio: ["Provider portfolio", <Portfolio key="f" />],
  providerEnquiry: [
    "Provider chat",
    <AccountPage active="Messages" title="Messages" narrow>
      <ProviderChat />
    </AccountPage>,
  ],
  providerHistory: [
    "Provider chat · existing",
    <AccountPage active="Messages" title="Messages" narrow>
      <ProviderChat example />
    </AccountPage>,
  ],
  serviceRequest: ["Service request", <ServiceRequest key="h" />],
  requestSent: [
    "Request sent",
    <Result
      key="i"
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
    </Result>,
  ],
  myRequests: ["My service requests", <MyRequests key="j" />],
  requestDetail: ["Request details", <RequestDetail key="k" />],
};
