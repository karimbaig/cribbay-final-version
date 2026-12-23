import {
  Arrival,
  DepositSetup,
  SampleDeposit,
  OwnerActions,
  Accounts,
  GuestReviews,
  ProviderChat,
  Deposit,
} from "../revision";
import { ServiceArt } from "../ServiceArt";
import { ServiceDropdown, LettingChoice, ListingType } from "@/components/v2/revisions";
import { ChevronDown as DsChevronDown, Check as DsCheck } from "lucide-react";
import type { ReactNode } from "react";
import {
  Search,
  Heart,
  Bell,
  Mail,
  Lock,
  Eye,
  Plus,
  Share,
  ArrowUpRight,
  Building2,
  User,
  ShieldCheck,
  Wallet,
  Camera,
  Send,
  Hourglass,
  SearchX,
  List,
  Map as MapIcon,
  MessageSquare,
  BedDouble,
  Bath,
  Ruler,
  Wrench,
  Check,
  FileText,
  Upload,
  X,
  ChevronDown,
  SlidersHorizontal,
  MapPin,
  CreditCard,
  LoaderCircle,
  Pencil,
} from "lucide-react";
import { PlatformContext, usePlatform } from "@/lib/platform";
import {
  DEVICE,
  StatusBar,
  HomeIndicator,
  SystemTime,
  SystemIndicators,
} from "@/components/kit/Device";
import { Avatar, Naira } from "@/components/kit/ui";
import { listings, photos } from "@/lib/listings";
import {
  Btn,
  Dock,
  Input,
  Price,
  Round,
  Row,
  Steps,
  Switch,
  Tag,
  Trust,
  Feed,
  Nav,
  Back,
  Specs,
  Display,
  Eyebrow,
  IdVerified,
  ProBadge,
} from "@/components/v2/kit";
import { tabs, ModeSwitch, FilterBar, SearchPill } from "@/components/v2/app";
import {
  Area,
  KV,
  Month,
  Note,
  Panel,
  Pick,
  Pill,
  Rows,
  Seg,
  Stars,
  Stat,
  Form,
  Status,
  Sheet,
  hostTabs,
  yearlyTabs,
  proTabs,
} from "@/components/v2/parts";
import { Choice, ReferralInput } from "@/components/v2/onboarding";
import { Counter, StayRow } from "@/components/v2/booking";
import { Pro } from "@/components/v2/more";
import { Compare, PlanCards } from "@/components/v2/money";
import { cn } from "@/lib/utils";

export function Block({
  title,
  children,
  note,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6 border-t border-hairline py-12 first:border-t-0 first:pt-0">
      <div className="flex flex-col gap-2">
        <h2 className="text-[24px] font-bold text-ink">{title}</h2>
        {note && <p className="max-w-3xl text-[14px] leading-6 text-stone">{note}</p>}
      </div>
      {children}
    </section>
  );
}
export function Sample({
  label,
  children,
  inset = 20,
}: {
  label: string;
  children: ReactNode;
  inset?: 0 | 12 | 16 | 20 | 24;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-3" data-native-inset={inset}>
      <h3 className="text-[12px] font-semibold text-stone">{label}</h3>
      {children}
    </div>
  );
}
/** Each specimen has the same content width as its live mobile screen. */
export function NativePair({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-8 xl:grid-cols-2">
      {(["ios", "android"] as const).map((p) => (
        <PlatformContext.Provider value={p} key={p}>
          <div className="min-w-0">
            <div className="mb-5 flex items-center gap-3 border-b border-hairline pb-3">
              <span className="text-[16px] font-semibold text-ink">
                {p === "ios" ? "iOS" : "Android"}
              </span>
              <span className="text-[12px] text-stone">
                {DEVICE[p].w} {p === "ios" ? "pt" : "dp"}
              </span>
            </div>
            <div className="max-w-full overflow-x-auto pb-4">
              <div
                className="native-specimens flex flex-col items-start gap-6 text-ink"
                data-native-platform={p}
                style={{ width: DEVICE[p].w }}
              >
                {children}
              </div>
            </div>
          </div>
        </PlatformContext.Provider>
      ))}
    </div>
  );
}
function DockSample({ items, active }: { items: typeof tabs; active: number }) {
  return (
    <div className="relative h-[116px] bg-paper">
      <Dock items={items} active={active} />
      <HomeIndicator />
    </div>
  );
}
export function Catalog() {
  return (
    <>
      <Block title="Device chrome & system indicators">
        <NativePair>
          <Sample inset={0} label="Status bar · light surface">
            <div className="bg-paper">
              <StatusBar />
            </div>
          </Sample>
          <Sample inset={0} label="Status bar · inverse / on photo">
            <div className="bg-ink">
              <StatusBar dark />
            </div>
          </Sample>
          <Sample inset={0} label="Time · signal · Wi-Fi · full battery">
            <IndicatorsSample />
          </Sample>
          <Sample inset={0} label="Home / gesture indicator">
            <div className="relative h-[22px] bg-paper">
              <HomeIndicator />
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Buttons & actions">
        <NativePair>
          <Sample label="Primary · default / pressed / disabled / loading">
            <div className="flex flex-col gap-3">
              <Btn>Continue</Btn>
              <Btn state="pressed">Continue</Btn>
              <Btn state="disabled">Continue</Btn>
              <Btn state="loading">Continue</Btn>
            </div>
          </Sample>
          <Sample label="Blue · line · ghost · on-photo · destructive">
            <div className="flex flex-col gap-3">
              <Btn variant="blue" icon={Lock}>
                Pay securely
              </Btn>
              <Btn variant="line">Save search</Btn>
              <Btn variant="ghost">Skip for now</Btn>
              <Btn variant="paper" icon={ArrowUpRight}>
                Start exploring
              </Btn>
              <Btn className="bg-destructive">Delete listing</Btn>
            </div>
          </Sample>
          <Sample label="Icon buttons · 6px radius · paper / line / ink / on-photo">
            <div className="flex gap-3">
              <Round icon={Heart} />
              <Round icon={Share} tone="line" />
              <Round icon={Plus} tone="ink" />
              <Round icon={Camera} tone="glass" />
            </div>
          </Sample>
          <Sample label="Back action">
            <div className="flex gap-3">
              <Back />
              <Back tone="paper" />
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Fields & form states">
        <NativePair>
          <Sample label="Empty / filled / focus / error / disabled">
            <div className="flex flex-col gap-3">
              <Input label="Email" placeholder="you@example.com" icon={Mail} />
              <Input label="Full name" value="Tunde Adeyemi" icon={User} />
              <Input label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
              <Input label="Phone" value="0803 12" state="error" hint="Enter an 11-digit number" />
              <Input label="Email" value="tunde.a@gmail.com" state="disabled" />
            </div>
          </Sample>
          <Sample label="Password · hidden / visible / strength">
            <div className="flex flex-col gap-3">
              <Input
                label="Password"
                value="••••••••••"
                icon={Lock}
                trailing={<Eye className="size-5 text-stone" />}
              />
              <Input
                label="Password"
                value="Sample password"
                icon={Lock}
                trailing={<Eye className="size-5 text-stone" />}
              />
              <div className="flex gap-1.5 px-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn("h-1 flex-1 rounded-full", i < 3 ? "bg-success" : "bg-hairline")}
                  />
                ))}
              </div>
              <span className="px-1 text-[12px] font-semibold text-success">Strong password</span>
            </div>
          </Sample>
          <Sample label="Dropdown · date · currency">
            <div className="flex flex-col gap-3">
              <Input
                label="Bank"
                value="Guaranty Trust Bank"
                trailing={<ChevronDown className="size-5 text-stone" />}
              />
              <Input label="Available from" value="1 January 2027" />
              <div className="flex flex-col gap-1 rounded-[8px] bg-background p-4 ring-2 ring-primary">
                <Eyebrow className="text-[11px] text-primary">Rent per year</Eyebrow>
                <Price value="8,500,000" size="text-[32px]" />
              </div>
            </div>
          </Sample>
          <Sample label="Optional referral code · applied">
            <ReferralInput />
          </Sample>
          <Sample label="Text area">
            <Area label="Message" text="Hello, is the flat still available this week?" />
          </Sample>
          <Sample label="Email code · filled / focused / empty">
            <Code />
          </Sample>
        </NativePair>
      </Block>
      <Block title="Search & filters">
        <NativePair>
          <Sample label="Current home filter bar · active count">
            <FilterBar text="City, area or estate" />
          </Sample>
          <Sample label="Map search pill">
            <SearchPill text="Search this area" />
          </Sample>
          <Sample label="Search · typing / clear">
            <div className="flex h-12 items-center gap-3 rounded-[6px] bg-background px-4 ring-2 ring-primary">
              <Search className="size-5 text-stone" />
              <span className="flex-1 text-[15px] font-medium">Lekki</span>
              <X className="size-5 text-stone" />
            </div>
          </Sample>
          <Sample label="Rent / shortlet · both selected states">
            <div className="flex flex-col gap-3">
              <ModeSwitch />
              <ModeSwitch shortlet />
            </div>
          </Sample>
          <Sample label="List / map · both selected states">
            <div className="flex gap-4">
              {[0, 1].map((at) => (
                <div key={at} className="flex rounded-[6px] bg-background p-1">
                  {[List, MapIcon].map((Icon, i) => (
                    <span
                      key={i}
                      className={cn(
                        "grid h-8 w-10 place-items-center rounded-[4px]",
                        i === at && "bg-ink text-primary-foreground",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Bedrooms · unselected / selected">
            <div className="flex gap-2">
              {["Any", "1", "2", "3", "4+"].map((t, i) => (
                <span
                  key={t}
                  className={cn(
                    "tnum grid h-11 flex-1 place-items-center rounded-[6px] text-[14px] font-semibold",
                    i === 2 ? "bg-ink text-primary-foreground" : "bg-background",
                  )}
                >
                  {t}
                </span>
              ))}
            </div>
          </Sample>
          <Sample label="Price range · two thumbs">
            <div className="flex flex-col gap-3">
              <div className="relative h-1 rounded-full bg-paper-deep">
                <div className="absolute inset-y-0 left-[18%] right-[30%] rounded-full bg-ink" />
                {["left-[18%]", "left-[70%]"].map((c) => (
                  <span
                    key={c}
                    className={cn(
                      "absolute top-1/2 size-6 -translate-1/2 rounded-full border-2 border-ink bg-background",
                      c,
                    )}
                  />
                ))}
              </div>
              <div className="flex justify-between pt-1">
                <Price value="2,000,000" size="text-[14px]" />
                <Price value="10,000,000" size="text-[14px]" />
              </div>
            </div>
          </Sample>
          <Sample label="Map price marker · default / selected">
            <div className="flex gap-3">
              <span className="rounded-[4px] bg-background px-3 py-1.5 shadow-float">
                <Price value="6.2M" size="text-[13px]" />
              </span>
              <span className="rounded-[4px] bg-ink px-3 py-1.5 text-primary-foreground shadow-float">
                <Price value="8.5M" size="text-[13px]" />
              </span>
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Selection & controls">
        <NativePair>
          <Sample label="Segmented · every selected position">
            <div className="flex flex-col gap-3">
              {[0, 1, 2].map((at) => (
                <Seg key={at} items={["All", "Homes", "Services"]} at={at} />
              ))}
            </div>
          </Sample>
          <Sample label="Switch · on / off">
            <div className="flex items-center gap-6">
              <Switch on />
              <Switch />
            </div>
          </Sample>
          <Sample label="Pick card · selected / unselected">
            <div className="flex flex-col gap-3">
              <Pick icon={Building2} t="Agent" s="List my own or someone else’s property" on />
              <Pick icon={User} t="Tenant" s="Find a home" />
            </div>
          </Sample>
          <Sample label="Account choice · registration variant">
            <div className="flex flex-col gap-3">
              <Choice icon={User} title="Tenant" text="Find verified homes to rent" on />
              <Choice
                icon={Wrench}
                title="Service provider"
                text="Plumbing, cleaning, electrical…"
              />
            </div>
          </Sample>
          <Sample label="Checkbox · checked / unchecked">
            <div className="flex gap-4">
              <span className="grid size-5 place-items-center rounded-[4px] bg-ink text-primary-foreground">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span className="size-5 rounded-[4px] border border-hairline" />
            </div>
          </Sample>
          <Sample label="Guest counter · positive / zero">
            <div className="divide-y divide-hairline rounded-[8px] bg-background px-4">
              <Counter t="Adults" s="13 and over" v={2} />
              <Counter t="Children" s="2 – 12" v={0} />
            </div>
          </Sample>
          <Sample label="Tags · selected / default / outline / info / live">
            <div className="flex flex-wrap gap-2">
              <Tag tone="ink">Apartment</Tag>
              <Tag>Duplex</Tag>
              <Tag tone="line" icon={Building2}>
                Terrace
              </Tag>
              <Tag tone="blue">In review</Tag>
              <Tag tone="success">Live</Tag>
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block
        title="Property cards · current screen library"
        note="Feed variants lead the home, search, saved and promotion screens. Row variants remain in current screens."
      >
        <NativePair>
          <Sample label="Home / search feed · rent · unsaved">
            <Feed l={listings[0]} />
          </Sample>
          <Sample label="Shortlet feed · saved · per night">
            <Feed l={listings[1]} night saved tags={["Self check-in"]} />
          </Sample>
          <Sample label="Saved feed · compact">
            <Feed l={listings[0]} compact saved />
          </Sample>
          <Sample label="Promotion feed · sponsored">
            <Feed l={listings[3]} compact tags={["Sponsored"]} />
          </Sample>
          <Sample inset={12} label="Map preview card">
            <div className="overflow-hidden rounded-[8px] bg-background shadow-float">
              <div className="relative h-[150px]">
                <img
                  src={listings[1].image}
                  alt={listings[1].title}
                  className="size-full object-cover"
                />
                <span className="absolute left-3 top-3">
                  <Trust l={listings[1]} onPhoto />
                </span>
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-[6px] bg-background/95">
                  <Heart className="size-[18px]" />
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <Price value={listings[1].price} period="/year" size="text-[18px]" />
                  <span className="truncate text-[13px] text-stone">{listings[1].title}</span>
                </div>
                <Round icon={ArrowUpRight} tone="ink" />
              </div>
            </div>
          </Sample>
          <Sample label="Management card · status / views / enquiries">
            <div className="flex flex-col gap-3 rounded-[8px] bg-background p-2.5">
              <div className="flex items-center gap-3">
                <img
                  src={listings[0].image}
                  alt={listings[0].title}
                  className="size-[72px] rounded-[6px] object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="truncate text-[15px] font-semibold">{listings[0].title}</div>
                  <Price value={listings[0].price} period="/year" size="text-[14px]" />
                </div>
                <Tag tone="success">Live</Tag>
              </div>
              <div className="flex items-center justify-between border-t border-hairline px-2 pb-1 pt-3 text-[13px] text-stone">
                <span className="tnum flex items-center gap-1.5">
                  <Eye className="size-4" />
                  842 views
                </span>
                <span className="tnum flex items-center gap-1.5">
                  <MessageSquare className="size-4" />7 enquiries
                </span>
                <Pencil className="size-4" />
              </div>
            </div>
          </Sample>
          <Sample label="Property row · default / saved">
            <div className="flex flex-col gap-3">
              <Row l={listings[1]} right={<Round icon={ArrowUpRight} tone="ink" />} />
              <Row
                l={listings[2]}
                right={<Heart className="size-5 shrink-0 fill-primary text-primary" />}
              />
            </div>
          </Sample>
          <Sample label="Booking / stay row">
            <StayRow right={<Pill tone="wait">Pending</Pill>} />
          </Sample>
          <Sample label="Property metadata · verification / specifications">
            <div className="flex flex-col gap-3">
              <Trust l={listings[0]} />
              <Trust l={listings[2]} onPhoto />
              <Specs l={listings[0]} />
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block
        title="Identity & Pro badges"
        note="ID verified confirms a person's identity on every plan. Pro is a paid agent or service-provider plan; the shape, icon and wording are deliberately different."
      >
        <NativePair>
          <Sample label="ID verified · default / plain / on photo">
            <div className="flex flex-wrap items-center gap-3">
              <IdVerified />
              <IdVerified plain />
              <span className="rounded-[6px] bg-ink p-2">
                <IdVerified onPhoto />
              </span>
            </div>
          </Sample>
          <Sample label="Pro · regular / compact">
            <div className="flex items-center gap-3">
              <ProBadge />
              <ProBadge size="sm" />
            </div>
          </Sample>
          <Sample label="Both marks together · identity plus paid plan">
            <div className="flex items-center gap-2">
              <IdVerified />
              <ProBadge />
            </div>
          </Sample>
          <Sample label="Pro listing card · priority placement">
            <Feed l={listings[2]} pro tags={["Priority"]} />
          </Sample>
        </NativePair>
      </Block>
      <Block title="Navigation · complete selected states">
        <NativePair>
          <Sample inset={0} label="Top bar · back / title / trailing action">
            <Nav
              title="New listing"
              right={<span className="text-[14px] font-semibold text-stone">Save</span>}
            />
          </Sample>
          <Sample inset={0} label="Top bar · default">
            <Nav title="Settings" />
          </Sample>
          <Sample inset={0} label="Split footer / price + action">
            <div className="flex flex-col gap-4">
              <div className="flex gap-3 px-5 pb-12 pt-4">
                <Btn variant="line" className="w-[120px]">
                  Back
                </Btn>
                <Btn className="flex-1">Next</Btn>
              </div>
              <div className="flex items-center gap-4 border-t border-hairline bg-paper px-5 pb-11 pt-4">
                <div className="flex flex-col">
                  <Price value="85,000" period="/night" size="text-[20px]" />
                  <span className="text-[12px] font-semibold text-primary underline">
                    3 nights · see fees
                  </span>
                </div>
                <Btn className="flex-1">Reserve</Btn>
              </div>
            </div>
          </Sample>
          <Sample inset={0} label="Tenant menu · Home / Search / Messages / Saved / Profile">
            <div className="flex flex-col gap-3">
              {tabs.map((t, active) => (
                <Sample
                  inset={0}
                  key={t.label}
                  label={`${t.label} selected · remaining tabs unselected`}
                >
                  <DockSample items={tabs} active={active} />
                </Sample>
              ))}
            </div>
          </Sample>
          <Sample inset={0} label="Shortlet agent menu · no lead counter">
            <div className="flex flex-col gap-3">
              {hostTabs.map((t, active) => (
                <Sample inset={0} key={t.label} label={`${t.label} selected`}>
                  <DockSample items={hostTabs} active={active} />
                </Sample>
              ))}
            </div>
          </Sample>
          <Sample inset={0} label="Yearly agent menu · every selected state">
            <div className="flex flex-col gap-3">
              {yearlyTabs.map((t, active) => (
                <Sample inset={0} key={t.label} label={`${t.label} selected`}>
                  <DockSample items={yearlyTabs} active={active} />
                </Sample>
              ))}
            </div>
          </Sample>
          <Sample inset={0} label="Service-provider menu · every selected state">
            <div className="flex flex-col gap-3">
              {proTabs.map((t, active) => (
                <Sample inset={0} key={t.label} label={`${t.label} selected`}>
                  <DockSample items={proTabs} active={active} />
                </Sample>
              ))}
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Status & feedback">
        <NativePair>
          <Sample label="Pills · success / pending / error / info / muted">
            <div className="flex flex-wrap gap-2">
              <Pill tone="success">Approved</Pill>
              <Pill tone="wait">Pending</Pill>
              <Pill tone="error">Rejected</Pill>
              <Pill tone="info">In review</Pill>
              <Pill tone="muted">Draft</Pill>
            </div>
          </Sample>
          <Sample label="Notices · all tones">
            <div className="flex flex-col gap-3">
              <Note>Your ID is checked privately.</Note>
              <Note tone="success" icon={Check}>
                Name matches your verified identity.
              </Note>
              <Note tone="wait" icon={Hourglass}>
                Review in progress.
              </Note>
              <Note tone="error">Payment didn't go through.</Note>
            </div>
          </Sample>
          <Sample label="Progress · start / midway / complete">
            <div className="flex flex-col gap-3">
              <Steps total={6} at={0} />
              <Steps total={6} at={2} />
              <Steps total={6} at={5} />
            </div>
          </Sample>
          <Sample label="Loading / processing">
            <div className="flex flex-col items-center gap-6 text-center">
              <span className="relative grid size-24 place-items-center">
                <span className="absolute inset-0 rounded-full border-4 border-hairline" />
                <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-ink" />
                <Lock className="size-8" />
              </span>
              <span className="text-[26px] font-semibold">Confirming payment</span>
            </div>
          </Sample>
          <Sample inset={16} label="Saved toast · undo">
            <div className="flex items-center gap-3 rounded-[8px] bg-ink p-3 pl-4 text-primary-foreground shadow-float">
              <Heart className="size-5 fill-primary-foreground" />
              <span className="flex-1 text-[14px] font-medium">Saved to your list</span>
              <span className="rounded-[4px] bg-background/10 px-3 py-1.5 text-[13px] font-semibold">
                Undo
              </span>
            </div>
          </Sample>
          <Sample label="Empty state · icon / title / body / action">
            <div className="flex flex-col gap-5">
              <div className="mt-10 flex flex-col items-center gap-5 text-center">
                <span className="grid size-24 place-items-center rounded-[8px] bg-background">
                  <SearchX className="size-9 text-stone" />
                </span>
                <div className="flex flex-col gap-2">
                  <span className="text-[22px] font-semibold">No homes match yet</span>
                  <p className="mx-auto max-w-[270px] text-[15px] leading-6 text-stone">
                    Try a wider price range or a nearby area. We'll alert you when one appears.
                  </p>
                </div>
              </div>
              <Btn variant="line">Save this search</Btn>
            </div>
          </Sample>
          <Sample label="Timeline · completed / current / pending">
            <div className="flex flex-col gap-0 rounded-[8px] bg-background p-4">
              {[
                ["Request sent", "13 Nov, 08:40"],
                ["Quote received", "13 Nov, 09:15"],
                ["Visit booked", "Accept quote to book"],
                ["Job completed", ""],
              ].map(([t, s], i) => (
                <div key={t} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "grid size-6 place-items-center rounded-full",
                        i < 2 ? "bg-ink text-primary-foreground" : "border-2 border-hairline",
                      )}
                    >
                      {i < 2 && <Check className="size-3.5" strokeWidth={3} />}
                    </span>
                    {i < 3 && (
                      <span
                        className={cn("min-h-5 w-0.5 flex-1", i < 2 ? "bg-ink" : "bg-hairline")}
                      />
                    )}
                  </div>
                  <div className="flex flex-col pb-3">
                    <span className={cn("text-[14px] font-semibold", i >= 2 && "text-stone")}>
                      {t}
                    </span>
                    {s && <span className="text-[12px] text-stone">{s}</span>}
                  </div>
                </div>
              ))}
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Lists, people & service cards">
        <NativePair>
          <Sample label="Settings · chevron / status / switch / destructive">
            <Rows
              items={[
                { icon: ShieldCheck, t: "Identity", r: <IdVerified plain /> },
                { icon: Bell, t: "Notifications", r: <Switch on /> },
                { icon: Lock, t: "Password & security" },
                { icon: User, t: "Delete account", danger: true },
              ]}
            />
          </Sample>
          <Sample label="Avatar · photo sizes / initials fallback">
            <div className="flex flex-wrap items-center gap-3">
              <Avatar initials="TA" size={36} />
              <Avatar initials="OB" size={48} />
              <Avatar initials="CO" size={72} />
              <Avatar initials="AK" tone="muted" fallback />
            </div>
          </Sample>
          <Sample label="Provider row">
            <Pro p={{ n: "Chinedu Okafor", s: "Plumbing", r: "4.9", j: 212, i: "CO" }} />
          </Sample>
          <Sample label="Illustrated services">
            <div className="flex gap-2">
              {["Plumbing", "Cleaning", "Electrical", "Painting"].map((name) => (
                <ServiceArt key={name} name={name} />
              ))}
            </div>
          </Sample>
          <Sample label="Host setup · deposit enabled">
            <DepositSetup example />
          </Sample>
          <Sample label="Guest summary · separate deposit">
            <SampleDeposit.Provider value={50000}>
              <Deposit summary />
              <Arrival />
            </SampleDeposit.Provider>
          </Sample>
          <Sample label="Owner actions and account">
            <OwnerActions />
            <Accounts />
            <GuestReviews />
          </Sample>
          <Sample label="Provider conversation">
            <ProviderChat example />
          </Sample>
          <Sample label="Service category · selected / unselected">
            <div className="grid grid-cols-2 gap-2">
              {[true, false].map((on, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col gap-3 rounded-[8px] bg-background p-4",
                    on && "ring-2 ring-ink",
                  )}
                >
                  <ServiceArt name={on ? "Plumbing" : "Electrical"} />
                  <div className="flex flex-col">
                    <span className="text-[15px] font-semibold">
                      {on ? "Plumbing" : "Electrical"}
                    </span>
                    <span className="text-[12px] text-stone">48 providers</span>
                  </div>
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Property specifications / contact card">
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-2">
                {[BedDouble, Bath, Ruler].map((Icon, i) => (
                  <div key={i} className="flex flex-col gap-3 rounded-[8px] bg-background p-3.5">
                    <Icon className="size-5 text-stone" />
                    <span className="tnum text-[20px] font-semibold">
                      {["4", "5", "320"][i]}
                      <span className="ml-1 text-[13px] font-medium text-stone">
                        {["Beds", "Baths", "m²"][i]}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
                <Avatar initials="OB" size={44} />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="text-[15px] font-semibold">Olumide Bakare</div>
                  <div className="text-[13px] text-stone">Yearly agent · property owner</div>
                </div>
                <Round icon={MessageSquare} tone="line" />
              </div>
            </div>
          </Sample>
          <Sample label="Service request card">
            <div className="flex items-center gap-3 rounded-[8px] bg-background p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-[6px] bg-paper-deep">
                <ServiceArt name="Plumbing" size={36} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[15px] font-semibold">Leaking sink</div>
                <div className="truncate text-[13px] text-stone">Chinedu Okafor</div>
              </div>
              <Pill tone="info">Quote received</Pill>
            </div>
          </Sample>
          <Sample label="Notification · unread / read">
            <div className="flex flex-col rounded-[8px] bg-background px-4">
              {[true, false].map((unread, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex items-center gap-3 py-3.5",
                    i > 0 && "border-t border-hairline",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-[6px]",
                      unread ? "bg-primary-soft text-primary" : "bg-paper-deep text-stone",
                    )}
                  >
                    {unread ? (
                      <Bell className="size-[18px]" />
                    ) : (
                      <ShieldCheck className="size-[18px]" />
                    )}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-[15px] font-semibold">
                      {unread ? "Booking confirmed" : "You're verified"}
                    </span>
                    <span className="truncate text-[13px] text-stone">
                      {unread ? "Ocean View Loft · 14–17 Dec" : "Your NIN has been approved."}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[12px] text-stone">{unread ? "1h" : "Yesterday"}</span>
                    {unread && <span className="size-2 rounded-full bg-primary" />}
                  </div>
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Upload · empty / uploaded">
            <div className="flex flex-col gap-3">
              <div className="flex h-20 items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40">
                <Upload className="size-5 text-stone" />
                <span className="text-[15px] font-semibold">Add another file</span>
              </div>
              <div className="flex items-center gap-3 rounded-[8px] bg-background p-4">
                <span className="grid size-11 place-items-center rounded-[6px] bg-primary-soft text-primary">
                  <FileText className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-semibold">C-of-O_duplex.pdf</div>
                  <div className="text-[12px] text-stone">2.4 MB · uploaded</div>
                </div>
                <Check className="size-5 text-success" />
              </div>
            </div>
          </Sample>
          <Sample label="Photos · cover / thumbnails / add">
            <div className="flex flex-col gap-5">
              <div className="grid h-[250px] grid-cols-3 grid-rows-2 gap-2">
                <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[8px]">
                  <img src={photos.home1} alt="Property cover" className="size-full object-cover" />
                  <span className="absolute left-2.5 top-2.5 rounded-[4px] bg-background px-2.5 py-1 text-[12px] font-semibold">
                    Cover
                  </span>
                </div>
                <img
                  src={photos.home2}
                  alt="Interior"
                  className="size-full rounded-[6px] object-cover"
                />
                <img
                  src={photos.home4}
                  alt="Kitchen"
                  className="size-full rounded-[6px] object-cover"
                />
              </div>
              <div className="flex h-[96px] items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40">
                <Camera className="size-5 text-stone" />
                <span className="text-[15px] font-semibold">Add more photos</span>
                <span className="tnum text-[13px] text-stone">3 / 5</span>
              </div>
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Messaging">
        <NativePair>
          <Sample label="Inbox · unread / read">
            <div className="divide-y divide-hairline rounded-[8px] bg-background px-4">
              {[true, false].map((unread, i) => (
                <div key={i} className="flex items-center gap-3 py-3.5">
                  <Avatar initials={unread ? "OB" : "CO"} size={48} />
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="truncate text-[15px] font-semibold">
                      {unread ? "Olumide Bakare" : "Chinedu Okafor"}
                    </div>
                    <div
                      className={cn(
                        "truncate text-[13px]",
                        unread ? "font-semibold text-ink" : "text-stone",
                      )}
                    >
                      Saturday at 10:00 works for me.
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[12px] text-stone">2m</span>
                    {unread && (
                      <span className="tnum grid size-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-primary-foreground">
                        2
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Bubbles · outgoing / incoming">
            <div className="flex flex-col gap-3">
              <div className="max-w-[78%] self-end rounded-[8px] rounded-br-[2px] bg-ink px-4 py-2.5 text-[15px] leading-6 text-primary-foreground">
                Great. Saturday at 10:00?
              </div>
              <div className="max-w-[78%] self-start rounded-[8px] rounded-bl-[2px] bg-background px-4 py-2.5 text-[15px] leading-6">
                Saturday at 10:00 works for me.
              </div>
            </div>
          </Sample>
          <Sample inset={0} label="Composer">
            <div className="flex items-center gap-2 px-4 pb-11 pt-3">
              <Round icon={Camera} tone="line" />
              <div className="flex h-12 min-w-0 flex-1 items-center rounded-[6px] bg-background px-4 text-[15px] text-stone">
                Message
              </div>
              <Round icon={Send} tone="ink" />
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Money, metrics & calendars">
        <NativePair>
          <Sample label="Receipt · line items / total">
            <KV
              rows={[
                ["Annual rent", <Price key="r" value="8,500,000" size="text-[14px]" />],
                ["Caution deposit", <Price key="d" value="500,000" size="text-[14px]" />],
              ]}
              total={["Total", <Price key="t" value="9,000,000" />]}
            />
          </Sample>
          <Sample label="Balance panel · actions">
            <Panel
              k="Available for payout"
              v={<Price value="340,000" size="text-[36px]" />}
              sub="Next payout · Mon 18 Nov"
            >
              <div className="flex gap-2">
                <Btn variant="paper" className="h-11 text-[14px]">
                  Payout now
                </Btn>
                <Btn
                  variant="line"
                  className="h-11 border-ink-line text-[14px] text-primary-foreground"
                >
                  History
                </Btn>
              </div>
            </Panel>
          </Sample>
          <Sample label="Stat tiles">
            <div className="grid grid-cols-2 gap-3">
              <Stat icon={Eye} v="1,284" k="Views" />
              <Stat icon={Wallet} v="12" k="Leads" />
            </div>
          </Sample>
          <Sample label="Performance bars">
            <div className="flex flex-col gap-5 rounded-[8px] bg-ink p-5 text-primary-foreground">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] text-primary-foreground/60">
                    Listing views · 7 days
                  </span>
                  <span className="tnum text-[40px] font-semibold leading-none">2,418</span>
                </div>
                <span className="rounded-[4px] bg-background/10 px-2.5 py-1 text-[12px] font-semibold">
                  +18%
                </span>
              </div>
              <div className="flex h-20 items-end gap-2">
                {[30, 45, 38, 62, 54, 80, 70].map((v, i) => (
                  <span
                    key={i}
                    className={cn("flex-1 rounded-[3px]", i === 5 ? "bg-background" : "bg-ink-2")}
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
            </div>
          </Sample>
          <Sample label="Calendar · default / selected endpoints / range / unavailable">
            <Month title="December 2026" start={1} from={14} to={17} off={[5, 6, 7, 24, 25, 26]} />
          </Sample>
          <Sample label="Date tiles · selected / default">
            <div className="grid grid-cols-2 gap-2">
              {[true, false].map((on, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col rounded-[6px] bg-background p-3",
                    on && "ring-2 ring-ink",
                  )}
                >
                  <Eyebrow className="text-[10px]">{on ? "Check-in" : "Check-out"}</Eyebrow>
                  <span className="text-[15px] font-semibold">
                    {on ? "Sat 14 Dec" : "Tue 17 Dec"}
                  </span>
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Star rating · full / partial / empty">
            <div className="flex flex-col gap-3">
              <Stars n={4} size="size-9" />
              <Stars size="size-4" />
              <Stars size="size-3.5" />
              <Stars n={4} size="size-3" />
              <Stars empty size="size-9" />
            </div>
          </Sample>
          <Sample label="Subscription selection · Basic / Pro">
            <PlanCards />
          </Sample>
          <Sample label="Subscription selection · yearly price">
            <div className="flex flex-col gap-4">
              <PlanCards yearly />
              <KV
                rows={[
                  [
                    "12 months",
                    <span key="a" className="text-stone line-through">
                      <Price value="44,400" size="text-[14px]" />
                    </span>,
                  ],
                  [
                    "Save 20% yearly",
                    <span key="b" className="text-success">
                      − <Price value="8,880" size="text-[14px]" />
                    </span>,
                  ],
                  [
                    "Monthly equivalent",
                    <span key="c" className="text-stone">
                      ≈ <Price value="2,960" size="text-[14px]" />
                      /mo
                    </span>,
                  ],
                ]}
                total={["Due today", <Price key="t" value="35,520" size="text-[18px]" />]}
              />
            </div>
          </Sample>
          <Sample label="Basic vs Pro · first three benefits">
            <Compare />
          </Sample>
          <Sample label="Basic vs Pro · all seven benefits">
            <Compare all />
          </Sample>
          <Sample label="Payment method · selected / unselected">
            <div className="flex flex-col gap-3">
              <Pick icon={CreditCard} t="Mastercard •• 2041" s="Expires 08/28" on />
              <Pick icon={Plus} t="Add a new card" />
            </div>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Selection, disclosure & carousel">
        <NativePair>
          <Sample label="Service dropdown · empty / 2 of 2 selected">
            <div className="flex flex-col gap-3">
              <ServiceDropdown picked={[]} />
              <ServiceDropdown picked={["Plumbing", "Electrical"]} open />
            </div>
          </Sample>
          <Sample label="Expandable row · closed / open">
            <div className="flex flex-col gap-2">
              {[false, true].map((o) => (
                <div
                  key={String(o)}
                  className={cn(
                    "flex flex-col rounded-[8px] bg-background",
                    o && "ring-2 ring-ink",
                  )}
                >
                  <div className="flex min-h-[56px] items-center gap-3 px-4 py-2">
                    <span className="flex-1 text-[14px] font-semibold">
                      Agent or service provider subscribes
                    </span>
                    <Price value="700" size="text-[15px]" />
                    <DsChevronDown className={cn("size-4 text-stone", o && "rotate-180")} />
                  </div>
                  {o && (
                    <p className="border-t border-hairline px-4 pb-3.5 pt-3 text-[13px] leading-5 text-stone">
                      Fixed <Naira />
                      700 once per person after first Pro payment. Pending 14 days.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Carousel dots · current / other">
            <div className="flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "rounded-full bg-ink",
                    i === 0 ? "h-1.5 w-5" : "size-1.5 opacity-30",
                  )}
                />
              ))}
            </div>
          </Sample>
          <Sample label="Draft saved indicator">
            <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-success">
              <DsCheck className="size-4" />
              Draft saved
            </span>
          </Sample>
        </NativePair>
      </Block>
      <Block title="Agent registration & permanent listing type">
        <NativePair>
          <LettingChoice />
          <LettingChoice shortlet />
          <ListingType />
          <ListingType shortlet />
        </NativePair>
      </Block>
      <Block title="Screen templates">
        <NativePair>
          <Form
            n="T1"
            label="Form · progress / fields / pinned action"
            nav=""
            steps={[2, 3]}
            title="Create account"
            foot={<Btn className="flex-1">Continue</Btn>}
          >
            <Input label="Email" placeholder="you@example.com" icon={Mail} />
            <Input label="Password" value="••••••••" icon={Lock} />
          </Form>
          {(["success", "error", "wait", "info"] as const).map((tone, i) => (
            <Status
              key={tone}
              n={`T${i + 2}`}
              label={`Result · ${tone}`}
              tone={tone}
              title={
                tone === "success"
                  ? "You're verified"
                  : tone === "error"
                    ? "Payment failed"
                    : tone === "wait"
                      ? "Review in progress"
                      : "Documents received"
              }
              text="Your account status appears here."
              primary="Continue"
              secondary="Back to home"
            />
          ))}
          <Sheet n="T6" label="Bottom sheet · handle / scrim / actions">
            <Display className="text-[24px] leading-8">Verify to post a listing</Display>
            <Note>Confirm your identity to continue.</Note>
            <Btn>Verify now</Btn>
            <Btn variant="ghost">Not now</Btn>
          </Sheet>
        </NativePair>
      </Block>
    </>
  );
}
function IndicatorsSample() {
  const p = usePlatform();
  return (
    <div
      className={cn(
        "flex items-center justify-between",
        p === "ios" ? "h-[54px] px-8 pt-1" : "h-[40px] px-6",
      )}
    >
      <SystemTime />
      <SystemIndicators />
    </div>
  );
}
function Code() {
  const p = usePlatform();
  return (
    <div className="grid grid-cols-6 gap-2">
      {["4", "8", "2", "", "", ""].map((x, i) => (
        <span
          key={i}
          className={cn(
            "tnum grid h-16 place-items-center rounded-[6px] text-[26px] font-semibold",
            p === "ios" ? "bg-background" : "border border-hairline",
            i === 3 && (p === "ios" ? "ring-2 ring-primary" : "border-2 border-primary"),
          )}
        >
          {x}
        </span>
      ))}
    </div>
  );
}
