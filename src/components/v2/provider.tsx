import { ServiceArt } from "../ServiceArt";
import {
  Wrench,
  Plug,
  Brush,
  Paintbrush,
  Hammer,
  Bug,
  Eye,
  MapPin,
  Camera,
  Plus,
  MessageSquare,
  Phone,
  Clock,
  Calendar,
  BadgeCheck,
  Send,
  ChevronRight,
  Briefcase,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/kit/ui";
import { photos } from "@/lib/listings";
import { Btn, Eyebrow, Input, Phone as P, Price, Tag, Round, IdVerified } from "./kit";
import { Area, Form, Note, Pill, Rows, Seg, Stat, Panel, Stars, proTabs } from "./parts";

export function ProDash() {
  return (
    <Form n="120" label="Provider dashboard" dock={{ items: proTabs, active: 0 }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar initials="CO" />
          <div className="flex flex-col">
            <Eyebrow>Provider</Eyebrow>
            <span className="text-[17px] font-semibold">Okafor Plumbing</span>
          </div>
        </div>
        <Pill tone="success">Available</Pill>
      </div>
      <Panel k="Requests this month" v="14" sub="2 free leads left on Basic">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn("h-1.5 flex-1 rounded-full", i < 1 ? "bg-background" : "bg-ink-2")}
            />
          ))}
        </div>
      </Panel>
      <div className="grid grid-cols-3 gap-2">
        <Stat v="4.9" k="Rating" />
        <Stat v="212" k="Jobs" />
        <Stat v="1 hr" k="Reply time" />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-[17px] font-semibold">New requests</span>
        <span className="text-[14px] font-semibold text-primary">See all</span>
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
    </Form>
  );
}

export function ProCategories() {
  const c = [
    [Wrench, "Plumbing", true],
    [Plug, "Electrical", true],
    [Brush, "Cleaning", false],
    [Paintbrush, "Painting", false],
    [Hammer, "Carpentry", false],
    [Bug, "Pest control", false],
  ] as const;
  return (
    <Form
      n="121"
      label="Provider · service categories"
      nav="Edit profile"
      steps={[1, 4]}
      title="Your services"
      sub="Pick 1 or 2. Customers search by these."
      foot={<Btn>Next</Btn>}
    >
      <div className="grid grid-cols-2 gap-2">
        {c.map(([I, t, on]) => (
          <div
            key={t}
            className={cn(
              "flex flex-col gap-5 rounded-[8px] bg-background p-4",
              on && "ring-2 ring-ink",
            )}
          >
            <div className="flex items-center justify-between">
              <ServiceArt name={t} size={42} />
              {on && (
                <span className="grid size-6 place-items-center rounded-[4px] bg-ink text-primary-foreground">
                  <BadgeCheck className="size-4" />
                </span>
              )}
            </div>
            <span className="text-[15px] font-semibold">{t}</span>
          </div>
        ))}
      </div>
    </Form>
  );
}

export function ServiceArea() {
  return (
    <P n="122" label="Provider · service area">
      <div className="absolute inset-0 bg-map">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 400 900"
          preserveAspectRatio="none"
        >
          <path
            d="M-10 300 L410 260 M90 -10 L140 910 M-10 560 L410 520 M290 -10 L320 910"
            className="stroke-map-road"
            strokeWidth="12"
            fill="none"
          />
        </svg>
        <span className="absolute left-1/2 top-[34%] size-[260px] -translate-1/2 rounded-full border-2 border-primary bg-primary/10" />
        <span className="absolute left-1/2 top-[34%] size-4 -translate-1/2 rounded-full border-4 border-background bg-ink" />
      </div>
      <div className="relative z-10 px-5 pt-2">
        <div className="flex h-11 items-center rounded-[6px] bg-background px-4 text-[15px] shadow-float">
          <MapPin className="mr-2 size-4 text-stone" />
          Ikeja, Lagos
        </div>
      </div>
      <div className="relative z-10 mt-auto flex flex-col gap-4 rounded-t-[10px] bg-paper px-5 pb-12 pt-5">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">
          How far will you travel?
        </span>
        <div className="flex flex-col gap-2">
          <div className="relative h-1 rounded-full bg-paper-deep">
            <div className="absolute inset-y-0 left-0 w-[45%] rounded-full bg-ink" />
            <span className="absolute left-[45%] top-1/2 size-6 -translate-1/2 rounded-full border-2 border-ink bg-background" />
          </div>
          <div className="tnum flex justify-between text-[13px] text-stone">
            <span>2 km</span>
            <span className="font-semibold text-ink">15 km</span>
            <span>40 km</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Tag tone="ink">Ikeja</Tag>
          <Tag tone="ink">Maryland</Tag>
          <Tag tone="ink">Ogba</Tag>
          <Tag tone="line">+ Add area</Tag>
        </div>
        <Btn>Save area</Btn>
      </div>
    </P>
  );
}

export function ProBio() {
  return (
    <Form
      n="123"
      label="Provider · experience & bio"
      nav="Edit profile"
      steps={[3, 4]}
      title="About your work"
      foot={<Btn>Next</Btn>}
    >
      <Input label="Business name" value="Okafor Plumbing Works" icon={Briefcase} />
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Years of experience</span>
        <Seg items={["1–2", "3–5", "6–10", "10+"]} at={2} />
      </div>
      <Area
        label="Bio"
        text="Licensed plumber with 8 years across Lagos. Leaks, borehole pumps, water heaters and full bathroom fittings. Same-day call-outs."
        h={150}
      />
      <div className="flex items-center justify-between rounded-[8px] bg-background p-4">
        <span className="text-[14px] font-medium">Starting price</span>
        <Price value="5,000" period=" call-out" size="text-[15px]" />
      </div>
    </Form>
  );
}

export function ProPortfolio() {
  return (
    <Form
      n="124"
      label="Provider · portfolio upload"
      nav="Edit profile"
      steps={[4, 4]}
      title="Show your best work"
      sub="Add 4 to 12 photos. Before-and-after works well."
      foot={<Btn>Preview profile</Btn>}
    >
      <div className="grid grid-cols-3 gap-2">
        {[photos.home4, photos.home2, photos.home3, photos.home1].map((p, i) => (
          <img key={i} src={p} alt="" className="aspect-square w-full rounded-[6px] object-cover" />
        ))}
        <div className="grid aspect-square place-items-center rounded-[6px] border-2 border-dashed border-stone/40">
          <Plus className="size-6 text-stone" />
        </div>
        <div className="grid aspect-square place-items-center rounded-[6px] border-2 border-dashed border-stone/40">
          <Camera className="size-6 text-stone" />
        </div>
      </div>
      <span className="tnum text-[13px] text-stone">4 of 12 photos</span>
    </Form>
  );
}

export function ProPreview() {
  return (
    <Form
      n="124b"
      label="Provider · public profile preview"
      nav="Preview"
      foot={
        <>
          <Btn variant="line" className="w-[120px]">
            Edit
          </Btn>
          <Btn className="flex-1">Publish profile</Btn>
        </>
      }
    >
      <Note icon={Eye}>This is how customers see your profile.</Note>
      <div className="flex items-center gap-4">
        <Avatar initials="CO" size={72} />
        <div className="flex flex-col gap-1">
          <span className="text-[22px] font-semibold tracking-[-0.02em]">Chinedu Okafor</span>
          <span className="text-[14px] text-stone">Plumbing · Electrical · 8 years</span>
          <span className="self-start">
            <IdVerified />
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[photos.home4, photos.home2, photos.home3].map((p, i) => (
          <img key={i} src={p} alt="" className="aspect-square w-full rounded-[6px] object-cover" />
        ))}
      </div>
      <p className="text-[14px] leading-6 text-stone">
        Licensed plumber with 8 years across Lagos. Same-day call-outs.
      </p>
    </Form>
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
    <Form n="126" label="Provider · request inbox" dock={{ items: proTabs, active: 1 }}>
      <span className="text-[34px] font-semibold leading-[40px] tracking-[-0.035em]">Requests</span>
      <div className="flex items-center gap-3 rounded-[6px] bg-warning-soft p-3.5">
        <span className="tnum text-[20px] font-semibold">1</span>
        <span className="flex-1 text-[13px] leading-5">free lead left this month</span>
        <span className="text-[13px] font-semibold text-primary">Upgrade</span>
      </div>
      <Seg items={["New", "Quoted", "Booked", "Done"]} />
      <div className="flex flex-col gap-2">
        {rq.map(([n, t, d, s, tone]) => (
          <div
            key={n}
            className={cn(
              "flex items-center gap-3 rounded-[8px] bg-background p-4",
              s === "Locked" && "opacity-60",
            )}
          >
            <Avatar
              initials={n
                .split(" ")
                .map((x) => x[0])
                .join("")}
              size={44}
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[15px] font-semibold">{n}</span>
              <span className="truncate text-[13px] text-stone">
                {t} · {d}
              </span>
            </div>
            <Pill tone={tone}>{s}</Pill>
          </div>
        ))}
      </div>
    </Form>
  );
}

export function ProRequest() {
  return (
    <Form
      n="127"
      label="Provider · request details"
      nav="#SR-3381"
      foot={
        <>
          <Btn variant="line" className="w-[120px]" icon={Phone}>
            Call
          </Btn>
          <Btn className="flex-1">Send quote</Btn>
        </>
      }
    >
      <div className="flex flex-col gap-1">
        <Pill tone="info">New request</Pill>
        <span className="mt-2 text-[24px] font-semibold tracking-[-0.025em]">Leaking sink</span>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
        <Avatar initials="TA" size={44} />
        <div className="flex flex-1 flex-col">
          <span className="text-[15px] font-semibold">Tunde Adeyemi</span>
          <span className="flex items-center gap-1 text-[12px] text-stone">
            <BadgeCheck className="size-3.5 text-primary" />
            ID verified customer
          </span>
        </div>
        <Round icon={MessageSquare} tone="line" />
      </div>
      <Rows
        items={[
          { icon: Calendar, t: "Thu 14 Nov · morning", chevron: false },
          { icon: MapPin, t: "12 Admiralty Way, Lekki", s: "9.4 km from you", chevron: false },
        ]}
      />
      <p className="text-[15px] leading-6">
        "Kitchen sink is leaking from the pipe joint underneath. Water on the floor every morning."
      </p>
      <div className="grid grid-cols-2 gap-2">
        <img src={photos.home4} alt="" className="h-24 w-full rounded-[6px] object-cover" />
        <img src={photos.home2} alt="" className="h-24 w-full rounded-[6px] object-cover" />
      </div>
    </Form>
  );
}

export function ProRespond() {
  return (
    <Form
      n="128"
      label="Provider · respond with quote"
      nav="Send quote"
      foot={<Btn icon={Send}>Send to Tunde</Btn>}
    >
      <div className="grid grid-cols-2 gap-2">
        <Input label="Call-out" value="5,000" />
        <Input label="Labour" value="15,000" />
      </div>
      <Input label="Parts (estimate)" value="8,500" />
      <div className="flex items-center justify-between rounded-[8px] bg-primary-soft p-4">
        <span className="text-[14px] font-semibold">Total quote</span>
        <Price value="28,500" size="text-[20px]" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">Visit time</span>
        <div className="flex gap-2">
          <Tag tone="ink" icon={Clock}>
            Thu 09:00
          </Tag>
          <Tag tone="line">Thu 11:00</Tag>
          <Tag tone="line">Fri 09:00</Tag>
        </div>
      </div>
      <Area
        label="Message"
        text="I can come Thursday at 9. Price includes a new compression joint."
        h={100}
      />
    </Form>
  );
}

export function ProReviews() {
  return (
    <Form n="129" label="Provider · reviews on profile" nav="Reviews">
      <div className="flex items-center gap-5 rounded-[8px] bg-background p-5">
        <div className="flex flex-col items-center">
          <span className="tnum text-[44px] font-semibold leading-none tracking-[-0.04em]">
            4.9
          </span>
          <Stars size="size-3.5" />
          <span className="mt-1 text-[12px] text-stone">186 reviews</span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          {[92, 6, 1, 1, 0].map((v, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="tnum w-2 text-[11px] text-stone">{5 - i}</span>
              <span className="h-1.5 flex-1 rounded-full bg-paper-deep">
                <span className="block h-full rounded-full bg-ink" style={{ width: `${v}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      {[
        [
          "AE",
          "Amaka E.",
          "Came the same day, fixed the leak and cleaned up after. Fair price.",
          "2 days ago",
        ],
        ["BL", "Bayo L.", "Installed our water heater neatly. Explained everything.", "1 week ago"],
      ].map(([i, n, t, d]) => (
        <div key={n} className="flex flex-col gap-2 rounded-[8px] bg-background p-4">
          <div className="flex items-center gap-3">
            <Avatar initials={i!} size={36} />
            <div className="flex flex-1 flex-col">
              <span className="text-[14px] font-semibold">{n}</span>
              <span className="text-[12px] text-stone">{d}</span>
            </div>
            <Stars size="size-3" />
          </div>
          <p className="text-[14px] leading-5 text-stone">{t}</p>
        </div>
      ))}
      <span className="flex items-center gap-1 text-[14px] font-semibold text-primary">
        See all 186
        <ChevronRight className="size-4" />
      </span>
    </Form>
  );
}
