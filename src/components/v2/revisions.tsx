import { ServiceArt } from "../ServiceArt";
import {
  Check,
  ChevronDown,
  Search,
  Home,
  KeyRound,
  Briefcase,
  CalendarDays,
  Landmark,
  FileText,
  Upload,
  Clock,
  Moon,
  Cigarette,
  PartyPopper,
  Users,
  Lock,
  X,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatform } from "@/lib/platform";
import { Btn, Display, Eyebrow, Input, Nav, Phone as P, Price, Steps, Tag } from "./kit";
import { Form, Note, Pick, Sheet } from "./parts";
import { Choice } from "./onboarding";
import { brand } from "@/lib/brand";

/* ---------- Provider services: dropdown multi-select (max 2) ---------- */
export const serviceOptions = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Painting",
  "Carpentry",
  "AC repair & servicing",
  "Generator repair",
  "Tiling & flooring",
  "Pest control",
  "Moving & haulage",
  "Interior design",
  "Roofing",
  "Welding & fabrication",
  "POP & ceiling",
  "Solar installation",
  "Borehole & water",
  "Gardening",
  "Laundry",
  "CCTV & security",
  "Appliance repair",
];

/** Closed dropdown field showing picked services as removable chips. */
export function ServiceDropdown({ picked, open }: { picked: string[]; open?: boolean }) {
  const p = usePlatform();
  return (
    <div className="flex flex-col gap-2">
      <div
        className={cn(
          "flex min-h-[60px] items-center gap-3 rounded-[6px] px-4 py-3",
          p === "ios" ? "bg-background" : "border border-hairline",
          open && (p === "ios" ? "ring-2 ring-primary" : "border-2 border-primary"),
        )}
      >
        <Wrench className="size-5 shrink-0 text-stone" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-stone">
            Services you offer
          </span>
          {picked.length ? (
            <div className="flex flex-wrap gap-1.5">
              {picked.map((s) => (
                <span
                  key={s}
                  className="inline-flex h-7 items-center gap-1 rounded-[4px] bg-ink pl-2.5 pr-1.5 text-[12px] font-semibold text-primary-foreground"
                >
                  {s}
                  <X className="size-3.5" />
                </span>
              ))}
            </div>
          ) : (
            <span className="text-[15px] text-stone">Choose up to 2</span>
          )}
        </div>
        <ChevronDown className={cn("size-5 shrink-0 text-stone", open && "rotate-180")} />
      </div>
      <span className="tnum px-1 text-[12px] text-stone">{picked.length} of 2 selected</span>
    </div>
  );
}

function ServiceList({ picked, full }: { picked: string[]; full?: boolean | undefined }) {
  return (
    <div className="flex flex-col rounded-[8px] bg-background px-4">
      {serviceOptions.slice(0, 7).map((s, i) => {
        const on = picked.includes(s);
        const off = full && !on;
        return (
          <div
            key={s}
            className={cn(
              "flex h-[52px] items-center gap-3",
              i > 0 && "border-t border-hairline",
              off && "opacity-35",
            )}
          >
            <ServiceArt name={s} size={32} />
            <span className="flex-1 text-[15px] font-medium">{s}</span>
            <span
              className={cn(
                "grid size-6 place-items-center rounded-[4px] border-2",
                on ? "border-ink bg-ink text-primary-foreground" : "border-hairline",
              )}
            >
              {on && <Check className="size-3.5" strokeWidth={3} />}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function PickerSheet({
  n,
  label,
  picked,
  full,
}: {
  n: string;
  label: string;
  picked: string[];
  full?: boolean;
}) {
  return (
    <Sheet n={n} label={label} behind={<ServiceDropdown picked={picked} open />}>
      <div className="flex items-center justify-between">
        <span className="text-[20px] font-semibold tracking-[-0.02em]">Choose services</span>
        <span className="tnum text-[13px] font-semibold text-stone">{picked.length}/2</span>
      </div>
      <div className="flex h-11 items-center gap-2.5 rounded-[6px] bg-background px-3.5">
        <Search className="size-[18px] text-stone" />
        <span className="text-[15px] text-stone">Search {serviceOptions.length} services</span>
      </div>
      {full && (
        <Note tone="wait">You can offer up to 2 services. Remove one to choose another.</Note>
      )}
      <ServiceList picked={picked} full={full} />
      <Btn>Done</Btn>
    </Sheet>
  );
}

export const ProviderPicker = () => (
  <PickerSheet n="35a" label="Provider setup · choose services" picked={["Plumbing"]} />
);
export const ProviderLimit = () => (
  <PickerSheet
    n="35b"
    label="Provider setup · limit reached"
    picked={["Plumbing", "Electrical"]}
    full
  />
);

/* ---------- Permanent agent type chosen during registration ---------- */
export function LettingChoice({ shortlet = false }: { shortlet?: boolean }) {
  return (
    <Form
      n={shortlet ? "03b" : "03a"}
      label={shortlet ? "Agent type · Shortlet selected" : "Agent type · Yearly selected"}
      nav="Agent account"
      eyebrow="Step 1 of 3"
      title="Choose your agent type"
      sub="Listing your own property? Choose an agent type too."
      foot={<Btn>Continue</Btn>}
    >
      <div className="flex flex-col gap-3">
        <Pick icon={Home} t="Yearly agent" s="List homes for yearly rent" on={!shortlet} />
        <Pick
          icon={CalendarDays}
          t="Shortlet agent"
          s="List stays priced per night"
          on={shortlet}
        />
      </div>
      <Note icon={Lock}>
        Your agent type is permanent. It cannot be changed after registration.
      </Note>
      <p className="text-[14px] leading-6 text-stone">
        Whether you own the property or list it for someone else, choose Yearly or Shortlet.
      </p>
    </Form>
  );
}

/* ---------- Listing wizard: type first, shortlet extras on first shortlet ---------- */
const draft = (
  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-success">
    <Check className="size-4" />
    Draft saved
  </span>
);
const foot = (t = "Next") => (
  <>
    <Btn variant="line" className="w-[120px]">
      Back
    </Btn>
    <Btn className="flex-1">{t}</Btn>
  </>
);

export function ListingType({ shortlet = false }: { shortlet?: boolean }) {
  return (
    <Form
      n={shortlet ? "80c" : "80a"}
      label={shortlet ? "New listing · Shortlet agent" : "New listing · Yearly agent"}
      nav="New listing"
      navRight={draft}
      steps={[1, 7]}
      title={shortlet ? "List a shortlet" : "List a yearly rental"}
      sub="List your own property or a property you manage for someone else."
      foot={<Btn className="flex-1">Next</Btn>}
    >
      <Pick
        icon={shortlet ? CalendarDays : Home}
        t={shortlet ? "Shortlet agent" : "Yearly agent"}
        s={
          shortlet ? "Nightly stays · guests book dates" : "Yearly rentals · tenants send enquiries"
        }
        on
      />
      <Note icon={Lock}>Your permanent agent type determines the listing type.</Note>
      <Note>Your progress saves automatically. Leave any time and pick up where you stopped.</Note>
    </Form>
  );
}

export function ShortletSetup() {
  return (
    <Form
      n="80b"
      label="Shortlet · first-time setup"
      nav="Shortlet setup"
      navRight={draft}
      eyebrow="One time only"
      title="Get paid for bookings"
      sub="Needed once, the first time you list a shortlet."
      foot={<Btn className="flex-1">Save and continue</Btn>}
    >
      <div className="flex items-center gap-2">
        {["Payout", "Verification"].map((t, i) => (
          <span
            key={t}
            className={cn(
              "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[6px] text-[13px] font-semibold",
              i === 0 ? "bg-ink text-primary-foreground" : "bg-paper-deep text-stone",
            )}
          >
            {i === 0 ? <Landmark className="size-4" /> : <FileText className="size-4" />}
            {i + 1}. {t}
          </span>
        ))}
      </div>
      <Input
        label="Bank"
        value="Guaranty Trust Bank"
        icon={Landmark}
        trailing={<ChevronDown className="size-5 text-stone" />}
      />
      <Input
        label="Account number"
        value="0123 4471 98"
        state="focus"
        hint="Name confirmed: TUNDE ADEYEMI"
      />
      <div className="flex items-center gap-3 rounded-[6px] bg-background p-4">
        <FileText className="size-5 text-stone" />
        <div className="flex flex-1 flex-col">
          <span className="text-[14px] font-semibold">Individual Host · NIN only</span>
          <span className="text-[12px] text-stone">
            Registered businesses add CAC registration · next step
          </span>
        </div>
      </div>
      <Note icon={Lock}>Use the owner’s or representative’s NIN for registered businesses.</Note>
    </Form>
  );
}

export function HouseRules() {
  return (
    <Form
      n="82b"
      label="Shortlet · house rules & check-in"
      nav="New listing"
      navRight={draft}
      steps={[4, 7]}
      title="House rules"
      foot={foot()}
    >
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            [Clock, "Check-in", "From 2:00 pm"],
            [Clock, "Check-out", "By 12:00 pm"],
          ] as const
        ).map(([I, k, v]) => (
          <div key={k} className="flex flex-col gap-3 rounded-[8px] bg-background p-4">
            <I className="size-5 text-stone" />
            <div className="flex flex-col">
              <span className="text-[12px] text-stone">{k}</span>
              <span className="text-[15px] font-semibold">{v}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-[8px] bg-background px-4">
        {(
          [
            [Cigarette, "Smoking allowed", false],
            [PartyPopper, "Parties or events", false],
            [Moon, "Quiet hours after 10 pm", true],
            [Users, "Max 4 guests", true],
          ] as const
        ).map(([I, t, on], i) => (
          <div
            key={t}
            className={cn("flex h-[56px] items-center gap-3", i > 0 && "border-t border-hairline")}
          >
            <I className="size-5 text-stone" />
            <span className="flex-1 text-[15px] font-medium">{t}</span>
            <span
              className={cn(
                "flex h-7 w-12 items-center rounded-full p-0.5",
                on ? "justify-end bg-ink" : "bg-hairline",
              )}
            >
              <span className="size-6 rounded-full bg-background" />
            </span>
          </div>
        ))}
      </div>
    </Form>
  );
}

export const brandTagline = () => brand.signInTagline;
