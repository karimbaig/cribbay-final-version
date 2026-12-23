import { ProviderThread } from "../revision";
import { ServiceArt } from "../ServiceArt";
import {
  Phone as PhoneIcon,
  MessageSquare,
  Star,
  Search,
  Camera,
  Send,
  FileText,
  Upload,
  Check,
  Building2,
  User,
  Briefcase,
  Wrench,
  Brush,
  Plug,
  Paintbrush,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/kit/ui";
import { listings } from "@/lib/listings";
import { market } from "@/lib/brand";
import {
  Back,
  Btn,
  Display,
  Dock,
  Eyebrow,
  Input,
  Nav,
  Phone as P,
  Round,
  Row,
  Steps,
  Tag,
  Trust,
  IdVerified,
  ProBadge,
} from "./kit";
import { tabs } from "./app";
import { ServiceDropdown } from "./revisions";

const pros = [
  { n: "Chinedu Okafor", s: "Plumbing", r: "4.9", j: 212, i: "CO" },
  { n: "Sparkle Home Co.", s: "Cleaning", r: "4.8", j: 540, i: "SH" },
  { n: "Bright Volt Ltd", s: "Electrical", r: "4.7", j: 168, i: "BV" },
  { n: "Ifeoma Nwosu", s: "Painting", r: "4.9", j: 94, i: "IN" },
];

export function Pro({ p }: { p: (typeof pros)[number] }) {
  return (
    <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
      <Avatar initials={p.i} size={52} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-[15px] font-semibold">{p.n}</span>
        <span className="text-[13px] text-stone">
          {p.s} · <span className="tnum">{p.j}</span> jobs
        </span>
        <span className="tnum flex items-center gap-1 text-[13px] font-semibold">
          <Star className="size-3.5 fill-ink" />
          {p.r}
        </span>
      </div>
      <Round icon={MessageSquare} tone="line" />
    </div>
  );
}

export function Services() {
  return (
    <P n="29" label="Home services">
      <Nav title="Home services" />
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-5 pt-1 *:shrink-0">
        <div className="flex h-12 items-center gap-3 rounded-[6px] bg-background px-4">
          <Search className="size-5 text-stone" />
          <span className="text-[15px] text-stone">Search a service</span>
        </div>
        <div className="grid grid-cols-4 gap-1">
          {["Plumbing", "Cleaning", "Electrical", "Painting"].map((name) => (
            <span key={name} className="flex flex-col items-center gap-1 text-xs font-semibold">
              <ServiceArt name={name} size={40} />
              {name}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1 text-[13px] text-stone">
          <MapPin className="size-3.5" />
          Near {market.current.toLowerCase()}
        </span>
        {pros.map((p) => (
          <Pro key={p.n} p={p} />
        ))}
      </div>
      <Dock items={tabs} active={0} />
    </P>
  );
}

export function Provider() {
  return (
    <P n="30" label="Service provider">
      <Nav right={<Round icon={PhoneIcon} tone="line" />} />
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-5 pt-1 *:shrink-0">
        <div className="flex items-center gap-4">
          <Avatar initials="CO" size={72} />
          <div className="flex flex-col gap-1">
            <span className="text-[22px] font-semibold tracking-[-0.02em]">Chinedu Okafor</span>
            <span className="text-[14px] text-stone">Plumber · 8 years</span>
            <span className="self-start">
              <Trust l={listings[0]} />
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["4.9", "Rating"],
            ["212", "Jobs"],
            ["1 hr", "Replies"],
          ].map(([v, k]) => (
            <div key={k} className="flex flex-col gap-1 rounded-[8px] bg-background p-3.5">
              <span className="tnum text-[20px] font-semibold">{v}</span>
              <span className="text-[12px] text-stone">{k}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold">Services</span>
          <div className="flex flex-wrap gap-2">
            <Tag tone="line">Leak repair</Tag>
            <Tag tone="line">Borehole pumps</Tag>
            <Tag tone="line">Bathroom fitting</Tag>
            <Tag tone="line">Water heaters</Tag>
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-[8px] bg-background p-4">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold">Amaka E.</span>
            <span className="tnum flex items-center gap-1 text-[13px] font-semibold">
              <Star className="size-3.5 fill-ink" />
              5.0
            </span>
          </div>
          <p className="text-[14px] leading-5 text-stone">
            Came the same day, fixed the leak under the sink and cleaned up after. Fair price.
          </p>
        </div>
      </div>
      <div className="flex gap-3 px-5 pb-12 pt-4">
        <Btn variant="line" className="w-[120px]" icon={PhoneIcon}>
          Call
        </Btn>
        <div className="flex-1" data-destination="providerEnquiry">
          <Btn icon={MessageSquare}>Message</Btn>
        </div>
      </div>
    </P>
  );
}

export function Inbox() {
  const t: [string, string, string, string, number?][] = [
    ["OB", "Olumide Bakare", "Saturday at 10:00 works for me.", "2m", 2],

    ["AK", "Adaeze Kalu · Agent", "The serviced flat is still available.", "Tue"],
    ["SH", "Sparkle Home Co.", "Your cleaning is booked for Friday.", "Mon"],
  ];
  return (
    <P n="31" label="Messages">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-5 pt-3 *:shrink-0">
        <Display>Messages</Display>
        <div className="flex gap-2">
          <Tag tone="ink">All</Tag>
          <Tag>Homes</Tag>
          <Tag>Services</Tag>
        </div>
        <div className="flex flex-col rounded-[8px] bg-background px-4">
          <ProviderThread />
          {t.map(([i, n, m, time, u], k) => (
            <div
              key={n}
              className={cn("flex items-center gap-3 py-3.5", k > 0 && "border-t border-hairline")}
            >
              <Avatar initials={i} size={48} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-[15px] font-semibold">{n}</span>
                <span className="w-fit rounded bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                  {i === "SH" ? "Your booking" : "Lead"}
                </span>
                <span
                  className={cn(
                    "truncate text-[13px]",
                    u ? "font-semibold text-ink" : "text-stone",
                  )}
                >
                  {m}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="tnum text-[12px] text-stone">{time}</span>
                {u && (
                  <span className="tnum grid size-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-primary-foreground">
                    {u}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Dock items={tabs} active={2} />
    </P>
  );
}

export function Chat({ pro }: { pro?: boolean }) {
  const b = (me: boolean, text: string) => (
    <div
      className={cn(
        "max-w-[78%] rounded-[8px] px-4 py-2.5 text-[15px] leading-6",
        me
          ? "self-end rounded-br-[2px] bg-ink text-primary-foreground"
          : "self-start rounded-bl-[2px] bg-background",
      )}
    >
      {text}
    </div>
  );
  return (
    <P n={pro ? "149" : "32"} label={pro ? "Pro badge · chat" : "Conversation"}>
      <div className="flex h-14 shrink-0 items-center gap-3 px-5">
        <Back />
        <Avatar initials={pro ? "KR" : "OB"} size={40} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="flex items-center gap-1.5 text-[15px] font-semibold">
            {pro ? "Adaeze Kalu" : "Olumide Bakare"}
            <span className="rounded bg-primary-soft px-2 py-1 text-[11px] text-primary">Lead</span>
            {pro && <ProBadge size="sm" />}
          </span>
          <span className="flex items-center gap-2 text-[12px]">
            <IdVerified plain />
            <span className="text-success">online</span>
          </span>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-5 pt-3">
        <Row l={listings[0]} />
        <span className="self-center text-[12px] text-stone">Today</span>
        {b(true, "Hello, is the duplex still available for viewing this week?")}
        {b(false, "Yes it is. I can show you around on Saturday.")}
        {b(true, "Great. Saturday at 10:00?")}
        {b(false, "Saturday at 10:00 works for me.")}
      </div>
      <div className="flex items-center gap-2 px-4 pb-11 pt-3">
        <Round icon={Camera} tone="line" />
        <div className="flex h-12 flex-1 items-center rounded-[6px] bg-background px-4 text-[15px] text-stone">
          Message
        </div>
        <Round icon={Send} tone="ink" />
      </div>
    </P>
  );
}

export function ProviderSetup() {
  return (
    <P n="35" label="Service provider · setup">
      <Nav />
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-5 pt-1 *:shrink-0">
        <div className="flex flex-col gap-2">
          <Eyebrow>Provider setup</Eyebrow>
          <Display>What do you offer?</Display>
          <p className="text-[15px] leading-6 text-stone">
            Pick 1 or 2 services. Clients find you by these.
          </p>
        </div>
        <ServiceDropdown picked={["Plumbing", "Electrical"]} />
        <Input label="Business name" value="Okafor Plumbing Works" icon={Briefcase} />
        <div className="flex items-center justify-between rounded-[8px] bg-background p-4">
          <div className="flex flex-col">
            <Eyebrow className="text-[10px]">Coverage area</Eyebrow>
            <span className="text-[15px] font-semibold">Within 15 km</span>
          </div>
          <ChevronRight className="size-5 text-stone" />
        </div>
      </div>
      <div className="px-5 pb-12 pt-4">
        <Btn>Continue</Btn>
      </div>
    </P>
  );
}
