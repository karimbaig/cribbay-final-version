import { agreement, DepositSetup } from "../revision";
import { useState, createContext, useContext } from "react";
export type PolicyId = CancellationPolicy["id"];
export const PolicyContext = createContext<{ selected: PolicyId; choose: (id: PolicyId) => void }>({
  selected: "moderate",
  choose: () => {},
});
import type { ReactNode } from "react";
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  CalendarX,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  CircleHelp,
  CreditCard,
  FileText,
  FileX,
  Gem,
  Gift,
  Handshake,
  Hourglass,
  IdCard,
  Info,
  Lock,
  LogOut,
  MessageSquare,
  Pencil,
  Phone,
  Receipt,
  ScrollText,
  Settings,
  ShieldCheck,
  Star,
  Upload,
  User,
  UserX,
  Wallet,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { roleLabels, useAccountRole } from "@/lib/account-role";
import { Avatar, NairaText } from "@/components/kit/ui";
import { listings } from "@/lib/listings";
import { hostEarnings, money, useFee } from "@/lib/platform-settings";
import {
  accountTypes,
  docInfo,
  requiredDocs,
  stateLabel,
  stateTone,
  verifyCopy,
  type DocKind,
  type VerifyRole,
  type VerifyState,
} from "@/lib/verification";
import {
  cancellationPolicies,
  damageRules,
  marketplaceNotice,
  policyById,
  type CancellationPolicy,
} from "@/lib/policies";
import { roleAgreement } from "@/lib/legal";
import { Btn, Eyebrow, IdVerified, Input, Price, ProBadge, Tag } from "./kit";
import { Form, KV, Note, Pick, Pill, Rows, Seg, Sheet, Status, proTabs, yearlyTabs } from "./parts";

const l = listings[0];
const draft = (
  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-success">
    <Check className="size-4" />
    Draft saved
  </span>
);
const wizFoot = (t = "Next") => (
  <>
    <Btn variant="line" className="w-[120px]">
      Back
    </Btn>
    <Btn className="flex-1">{t}</Btn>
  </>
);

/* ---------- Host earnings breakdown (Airbnb base-price layout) ---------- */
/** Host-only breakdown shown during shortlet setup. */
export function Earnings({
  guest,
  open: initialOpen = true,
  label = "Guest price",
}: {
  guest: number;
  open?: boolean;
  label?: string;
}) {
  const [open, toggle] = useState(initialOpen);
  const e = hostEarnings(guest, useFee());
  const row = (k: ReactNode, v: ReactNode, bold?: boolean) => (
    <div
      className={cn("flex items-center justify-between gap-3 text-[15px]", bold && "font-semibold")}
    >
      <span>{k}</span>
      <span className="tnum">{v}</span>
    </div>
  );
  return (
    <div data-earnings className="flex flex-col gap-3">
      <div className="flex flex-col gap-3.5 rounded-[8px] border border-hairline bg-background p-4">
        {open && (
          <>
            {row(
              label,
              <Price value={money(e.guestPrice)} size="text-[15px]" className="font-medium" />,
            )}
            {row(
              `${brand.name} commission (${e.percent}%)`,
              <span>
                -<Price value={money(e.fee)} size="text-[15px]" className="font-medium" />
              </span>,
            )}
            <span className="h-px bg-hairline" />
          </>
        )}
        {row("You earn", <Price value={money(e.earn)} size="text-[16px]" />, true)}
      </div>
      <button
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          toggle(!open);
        }}
        className="flex items-center justify-center gap-1 text-[14px] font-semibold"
      >
        {open ? "Show less" : "Show more"}
        {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
      </button>
      <span className="flex items-center justify-center gap-1.5 text-[13px] text-stone">
        <CalendarCheck className="size-4" />
        Paid after guest check-in.
      </span>
    </div>
  );
}

/** Large nightly price with the edit icon beside it. */
export function NightPrice({ value, onEdit }: { value: string; onEdit?: () => void }) {
  return (
    <div className="flex items-center justify-center gap-3 py-1">
      <Price value={value} size="text-[52px]" className="leading-none tracking-[-0.04em]" />
      <button
        aria-label="Edit nightly price"
        className="grid size-9 shrink-0 place-items-center rounded-full border border-hairline bg-background"
        onClick={(e) => {
          e.stopPropagation();
          onEdit?.();
        }}
      >
        <Pencil className="size-4" />
      </button>
    </div>
  );
}
export function PriceEditor({
  initial = 85000,
  editingListing = false,
  open = true,
}: {
  initial?: number;
  editingListing?: boolean;
  open?: boolean;
}) {
  const [draft, change] = useState(String(initial));
  const [editing, edit] = useState(false);
  const value = Number(draft);
  return (
    <div className="flex flex-col gap-5">
      {editing ? (
        <div
          className="flex items-center gap-2 rounded-md border bg-background p-3"
          onClick={(e) => e.stopPropagation()}
        >
          <span>₦</span>
          <input
            type="text"
            inputMode="numeric"
            autoFocus
            aria-label="Guest price per night"
            className="min-w-0 flex-1 text-3xl font-semibold"
            value={draft}
            onKeyDown={(e) => {
              if (e.key === "Enter" && value > 0) edit(false);
            }}
            onChange={(e) => {
              if (/^\d{0,10}$/.test(e.target.value)) change(e.target.value);
            }}
          />
          <button
            className="rounded-md bg-ink px-4 py-2 text-white"
            disabled={!value}
            onClick={() => edit(false)}
          >
            Apply
          </button>
        </div>
      ) : (
        <NightPrice value={money(value)} onEdit={() => edit(true)} />
      )}
      {!editingListing && <Earnings guest={value} open={open} />}
    </div>
  );
}
export function ShortletPrice({ open = true }: { open?: boolean }) {
  return (
    <Form
      n={open ? "82a" : "82a2"}
      label={open ? "Shortlet · nightly price & earnings" : "Shortlet · earnings, show less"}
      nav="New listing"
      navRight={draft}
      steps={[3, 7]}
      title="Price per night"
      foot={wizFoot()}
    >
      <PriceEditor open={open} />
      <DepositSetup example={!open} />
      {open ? (
        <span className="text-center text-[13px] text-stone">
          Similar homes nearby: <Price lead value="70,000" size="text-[13px]" />–
          <Price value="95,000" size="text-[13px]" />
        </span>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <span className="text-[14px] font-semibold">Minimum stay</span>
            <div className="flex gap-2">
              <Tag tone="line">1 night</Tag>
              <Tag tone="ink">2 nights</Tag>
              <Tag tone="line">3 nights</Tag>
              <Tag tone="line">1 week</Tag>
            </div>
          </div>
        </>
      )}
    </Form>
  );
}

/** Edit listing: changing the nightly price shows the same breakdown before saving. */
export function EditPrice() {
  return (
    <Sheet
      n="88b"
      label="Edit listing · nightly price"
      behind={
        <Rows
          items={[
            { t: "Title and type", s: "Ocean View Serviced Loft" },
            { t: "Nightly price", s: "85,000 per night" },
            { t: "House rules", s: "Check-in from 2:00 pm" },
            { t: "Cancellation policy", s: "Moderate" },
          ]}
        />
      }
    >
      <div className="flex items-center justify-between">
        <CircleHelp className="size-5 text-stone" />
        <span className="text-[16px] font-semibold">Nightly price</span>
        <X className="size-5" />
      </div>
      <PriceEditor initial={90000} editingListing />
      <DepositSetup />
      <Note>The new price applies to new bookings. Confirmed bookings keep their price.</Note>
      <Btn>Done</Btn>
    </Sheet>
  );
}

/* ---------- Shortlet cancellation policy ---------- */
export function PolicyCard({ id }: { id?: CancellationPolicy["id"] }) {
  const { selected } = useContext(PolicyContext);
  const p = policyById(id ?? selected);
  return (
    <div className="flex items-start gap-3 rounded-[8px] bg-background p-4">
      <CalendarX className="mt-0.5 size-5 shrink-0 text-stone" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] font-semibold">Cancellation policy · {p.t}</span>
        <span className="text-[13px] leading-5 text-stone">{p.s}</span>
      </div>
    </div>
  );
}
export function MarketNotice({ className }: { className?: string }) {
  return (
    <p
      data-market-notice
      className={cn("flex items-start gap-2 text-[12px] leading-4 text-stone", className)}
    >
      <Handshake className="mt-px size-3.5 shrink-0" />
      <span>{marketplaceNotice}</span>
    </p>
  );
}
export function CancelPolicy() {
  const { selected, choose } = useContext(PolicyContext);
  return (
    <Form
      n="82c"
      label="Shortlet · cancellation policy"
      nav="New listing"
      navRight={draft}
      steps={[4, 7]}
      title="Cancellation policy"
      sub="Choose how refunds work when a guest cancels."
      foot={wizFoot()}
    >
      <div className="flex flex-col gap-2">
        {cancellationPolicies.map((p) => (
          <button
            className="text-left"
            key={p.id}
            onClick={(e) => {
              e.stopPropagation();
              choose(p.id);
            }}
          >
            <Pick t={p.t} s={p.s} on={p.id === selected} />
          </button>
        ))}
      </div>
      <Note>Guests see this policy on your listing and again before they pay.</Note>
    </Form>
  );
}
export function BookingPolicies() {
  return (
    <Form
      n="62b"
      label="Booking · cancellation, damage & deposit"
      nav="Policies"
      title="Before you book"
      foot={<Btn>Got it</Btn>}
    >
      <PolicyCard />
      <div className="flex flex-col gap-2">
        <span className="text-[15px] font-semibold">Damage and deposit rules</span>
        <Rows
          items={damageRules.map(([t, s]) => ({
            t,
            s: (
              <span className="whitespace-normal leading-5">
                <NairaText>{s}</NairaText>
              </span>
            ),
            chevron: false,
          }))}
        />
      </div>
      <Note icon={Hourglass}>
        The host confirms within 12 hours. You're only charged if they confirm.
      </Note>
      <MarketNotice />
    </Form>
  );
}

/* ---------- Identity: account type, CAC and the six states of each document ---------- */
const roleMeta: Record<VerifyRole, [string, string]> = {
  agent: ["34", "Yearly agent"],
  shortlet: ["37", "Shortlet host"],
  pro: ["35c", "Service provider"],
};
export function DocList({ docs, business }: { docs: DocKind[]; business?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <Eyebrow>Documents you'll need</Eyebrow>
      <Rows
        items={docs.map((d) => ({
          icon: d === "nin" ? IdCard : FileText,
          t: docInfo[d].t,
          s: business ? docInfo[d].business : docInfo[d].s,
          chevron: false,
        }))}
      />
    </div>
  );
}
/** The first verification question for agents, hosts and providers. The document list follows the answer. */
export function AccountType({ role, business = false }: { role: VerifyRole; business?: boolean }) {
  const target = { agent: "agentType", shortlet: "hostAuth", pro: "providerVerify" }[role];
  const m = accountTypes[role];
  const docs = requiredDocs(role, business ? "business" : "individual");
  const [n, who] = roleMeta[role];
  return (
    <Form
      n={business ? `${n}b` : n}
      label={`${who} · account type, ${(business ? m.business : m.individual)[0]}`}
      nav="Verification"
      steps={[1, docs.length + 1]}
      title={m.question}
      foot={<Btn>Continue</Btn>}
    >
      <div className="flex flex-col gap-2">
        <div data-destination={target}>
          <Pick icon={User} t={m.individual[0]} s={m.individual[1]} on={!business} />
        </div>
        <div data-destination={target + "Business"}>
          <Pick icon={Building2} t={m.business[0]} s={m.business[1]} on={business} />
        </div>
      </div>
      <DocList docs={docs} business={business} />
      {role === "shortlet" && (
        <Note icon={FileX}>Use the owner’s or representative’s NIN for a registered business.</Note>
      )}
    </Form>
  );
}
export function Cac() {
  return (
    <Form
      n="38"
      label="CAC verification"
      nav="Verification"
      steps={[3, 3]}
      title="CAC registration"
      sub="Enter the RC number exactly as it appears on your certificate."
      foot={wizFoot("Submit")}
    >
      <Input
        label="RC number"
        value="RC 1823407"
        icon={Building2}
        state="focus"
        hint="On your CAC registration certificate"
      />
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-semibold">CAC registration certificate</span>
        <div className="flex items-center gap-3 rounded-[6px] bg-background p-4">
          <FileText className="size-5 text-stone" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[14px] font-semibold">CAC certificate.pdf</span>
            <span className="text-[12px] text-stone">1.2 MB · uploaded</span>
          </div>
          <Check className="size-5 text-success" />
        </div>
        <div className="flex h-[72px] items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40">
          <Upload className="size-5 text-stone" />
          <span className="text-[15px] font-semibold">Upload CAC certificate</span>
        </div>
      </div>
      <Note icon={Lock}>Checked privately with the Corporate Affairs Commission register.</Note>
    </Form>
  );
}
const stateIcon: Record<VerifyState, LucideIcon> = {
  received: FileText,
  review: Hourglass,
  approved: BadgeCheck,
  rejected: CircleAlert,
  unclear: FileX,
  duplicate: UserX,
};
export function VerifyStatus({ doc, s }: { doc: DocKind; s: VerifyState }) {
  const role = useAccountRole();
  const kind =
    doc === "cac"
      ? role === "renter"
        ? "Registered business"
        : accountTypes[role].business[0]
      : role === "renter"
        ? "Tenant"
        : accountTypes[role].individual[0];
  const c = verifyCopy[doc][s];
  const i = ["received", "review", "approved", "rejected", "unclear", "duplicate"].indexOf(s);
  const pill = <Pill tone={stateTone[s]}>{stateLabel[s]}</Pill>;
  return (
    <Status
      n={`${doc === "nin" ? "25" : "39"}${"abcdef"[i]}`}
      label={`${doc === "nin" ? "NIN" : "CAC"} · ${stateLabel[s].toLowerCase()}`}
      tone={stateTone[s]}
      icon={stateIcon[s]}
      title={c.title}
      text={c.text}
      primary={c.primary}
      secondary={c.secondary}
    >
      <span className="text-sm text-stone">{kind}</span>
      <Rows
        items={
          doc === "nin"
            ? [{ icon: IdCard, t: "NIN", s: "•••• ••• 7716", r: pill }]
            : [
                {
                  icon: IdCard,
                  t: "NIN",
                  s: "•••• ••• 7716",
                  r: <Pill tone="success">Approved</Pill>,
                },
                { icon: FileText, t: "CAC registration", s: "RC 1823407", r: pill },
              ]
        }
      />
      {s === "duplicate" && (
        <Note tone="wait">
          If you didn't create the other account, report it and we'll review within 48 hours.
        </Note>
      )}
    </Status>
  );
}

/* ---------- Role agreement at sign-up ---------- */
export function RoleAgreement({ role }: { role: VerifyRole }) {
  const doc = roleAgreement[role];
  const [accepted, accept] = useState(false);
  return (
    <Form
      n={role === "agent" ? "04c" : role === "shortlet" ? "04d" : "04e"}
      label={`Sign-up · ${doc}, ${roleLabels[role].toLowerCase()}`}
      nav=""
      eyebrow="Sign-up agreement"
      title={doc}
      sub={`One more agreement for ${roleLabels[role]}s, on top of the general Terms.`}
      foot={
        <div
          aria-disabled={!accepted}
          className={accepted ? "w-full" : "w-full opacity-50"}
          onClick={(e) => {
            if (!accepted) e.stopPropagation();
          }}
        >
          <Btn>Agree and continue</Btn>
        </div>
      }
    >
      <div className="flex flex-col gap-3 rounded-[8px] bg-background p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary">
            <ScrollText className="size-5" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[15px] font-semibold">{doc}</span>
            <span className="text-[13px] text-stone">
              Draft · Final wording pending legal review
            </span>
          </div>
        </div>
        {role === "shortlet" && <p className="text-sm leading-5">{agreement}</p>}
        {[92, 84, 70].map((w) => (
          <span key={w} className="h-2 rounded-full bg-paper-deep" style={{ width: `${w}%` }} />
        ))}
        <span
          data-destination={role === "pro" ? "legalProvider" : "legalAgentHost"}
          className="flex items-center gap-1 text-[14px] font-semibold text-primary"
        >
          Read the full terms
          <ChevronRight className="size-4" />
        </span>
      </div>
      <div className="flex flex-col gap-3 text-[13px] leading-5 text-stone">
        <span className="flex items-start gap-3">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[4px] bg-ink text-primary-foreground">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span>
            I agree to the <b className="font-semibold text-ink">Terms</b> and{" "}
            <b className="font-semibold text-ink">Privacy Policy</b>
          </span>
        </span>
        <label className="flex items-start gap-3" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            className="size-5 accent-ink"
            checked={accepted}
            onChange={(e) => accept(e.target.checked)}
          />
          I agree to the {doc}
        </label>
      </div>
    </Form>
  );
}

/* ---------- Agent side: enquiries stay locked when free leads are used ---------- */
const locked = [
  ["New enquiry", "4-Bed Semi-Detached Duplex", "12m"],
  ["New enquiry", "2-Bed Flat, The Verdant", "3h"],
] as const;
export function LeadsLocked() {
  return (
    <Form n="93b" label="Yearly agent · locked enquiries" dock={{ items: yearlyTabs, active: 2 }}>
      <span className="text-[34px] font-semibold leading-[40px] tracking-[-0.035em]">Leads</span>
      <div className="flex items-center gap-4 rounded-[8px] bg-background p-4">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-9 w-2.5 rounded-[3px] bg-hairline" />
          ))}
        </div>
        <div className="flex flex-1 flex-col">
          <span className="text-[15px] font-semibold">0 free leads left</span>
          <span className="text-[13px] text-stone">Resets next month · Basic plan</span>
        </div>
        <span className="text-[14px] font-semibold text-primary">Upgrade</span>
      </div>
      <Seg items={["New 2", "Replied", "Archived"]} />
      <div className="flex flex-col rounded-[8px] bg-background px-4">
        {locked.map(([n, m, t], k) => (
          <div
            data-destination="leadLocked"
            key={m}
            className={cn("flex items-center gap-3 py-3.5", k > 0 && "border-t border-hairline")}
          >
            <span className="grid size-[46px] shrink-0 place-items-center rounded-full bg-paper-deep text-stone">
              <Lock className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[15px] font-semibold">{n}</span>
              <span className="truncate text-[13px] text-stone">{m}</span>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-[12px] text-stone">{t}</span>
              <Pill tone="muted">Locked</Pill>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3 border-t border-hairline py-3.5">
          <Avatar initials="IB" size={46} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[15px] font-semibold">Ibrahim Bello</span>
            <span className="truncate text-[13px] text-stone">Can I move in December?</span>
          </div>
          <span className="text-[12px] text-stone">Yesterday</span>
        </div>
      </div>
      <Note icon={Lock}>
        Tenants can still enquire. New enquiries unlock next month, or now with Pro.
      </Note>
    </Form>
  );
}
export function LeadLocked() {
  return (
    <Form
      n="94b"
      label="Lead locked · until next month or Pro"
      nav="Lead"
      foot={
        <div className="flex w-full flex-col gap-2">
          <Btn>Upgrade to Pro</Btn>
          <Btn variant="ghost">Wait until next month</Btn>
        </div>
      }
    >
      <div className="flex items-center gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-paper-deep text-stone">
          <Lock className="size-6" />
        </span>
        <div className="flex flex-col gap-1">
          <span className="text-[20px] font-semibold">New enquiry</span>
          <Pill tone="muted">Locked</Pill>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4">
        <img src={l.image} alt="" className="size-12 rounded-[6px] object-cover" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold">{l.title}</span>
      </div>
      <div className="flex flex-col gap-2.5 rounded-[8px] bg-background p-4">
        {[88, 96, 62].map((w) => (
          <span key={w} className="h-2.5 rounded-full bg-paper-deep" style={{ width: `${w}%` }} />
        ))}
        <span className="pt-1 text-[13px] text-stone">
          Name, message and contact details are hidden.
        </span>
      </div>
      <Note icon={Lock}>
        You've used your 3 free leads this month. This enquiry was received and stays locked until{" "}
        <b>next month</b>, or until you upgrade to Pro.
      </Note>
    </Form>
  );
}

/* ---------- Listing wizard step 7: no property documents ---------- */
export function ListingVerify() {
  return (
    <Form
      n="33"
      label="Add property · verification"
      nav="New listing"
      navRight={draft}
      steps={[7, 7]}
      title="You're cleared to publish"
      sub="Your account verification covers every listing you post."
      foot={wizFoot()}
    >
      <Rows
        items={[
          { icon: User, t: "Account type", s: "Private Individual", chevron: false },
          { icon: IdCard, t: "NIN", s: "•••• ••• 7716", r: <Pill tone="success">Approved</Pill> },
        ]}
      />
      <Note icon={FileX}>Use the owner’s or representative’s NIN for a registered business.</Note>
      <Note icon={ShieldCheck}>
        Listings can still be reported and reviewed by our safety team.
      </Note>
    </Form>
  );
}

/* ---------- Service provider: profile hub and the Pro badge ---------- */
export function ProAccount() {
  return (
    <Form n="127" label="Provider · profile & plan" dock={{ items: proTabs, active: 3 }}>
      <div className="flex items-center gap-4 rounded-[8px] bg-background p-4">
        <Avatar initials="CO" size={60} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="truncate text-[18px] font-semibold">Chinedu Okafor</span>
          <span className="text-[13px] text-stone">Service provider · Okafor Plumbing</span>
          <IdVerified plain />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-ink p-4 text-primary-foreground">
        <Gem className="size-5 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] font-semibold">Basic plan</span>
          <span className="text-[13px] text-primary-foreground/70">
            2 of 3 free leads left this month
          </span>
        </div>
        <span className="inline-flex h-9 items-center rounded-[6px] bg-background px-3.5 text-[14px] font-semibold text-ink">
          Choose a plan
        </span>
      </div>
      <Rows
        items={[
          { icon: CreditCard, t: "Subscription", s: "Plan, payment method and renewal" },
          { icon: Receipt, t: "Payment history" },
          { icon: Gift, t: "Subscription credit" },
          { icon: ShieldCheck, t: "Verification", r: <Pill tone="success">Approved</Pill> },
          { icon: Wallet, t: "Refer & earn" },
          { icon: Settings, t: "Settings" },
          { icon: LogOut, t: "Sign out", danger: true, chevron: false },
        ]}
        dense
      />
    </Form>
  );
}
export function ProviderBadge() {
  return (
    <Form
      n="149b"
      label="Pro badge · service provider"
      nav=""
      eyebrow="Plumbing near you"
      title="Providers in Lekki"
      foot={
        <>
          <Btn variant="line" className="w-[120px]" icon={Phone}>
            Call
          </Btn>
          <Btn className="flex-1" icon={MessageSquare}>
            Message
          </Btn>
        </>
      }
    >
      <Note icon={Info}>
        The ID verified mark belongs to the person. The Pro badge shows they're on the paid plan.
      </Note>
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-3 ring-2 ring-ink">
        <Avatar initials="CO" size={52} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex items-center gap-2 text-[15px] font-semibold">
            <span className="truncate">Chinedu Okafor</span>
            <ProBadge size="sm" />
          </span>
          <span className="text-[13px] text-stone">
            Plumbing · <span className="tnum">212</span> jobs
          </span>
          <span className="flex items-center gap-2">
            <span className="tnum flex items-center gap-1 text-[13px] font-semibold">
              <Star className="size-3.5 fill-ink" />
              4.9
            </span>
            <IdVerified plain />
          </span>
        </div>
        <Tag tone="blue">Priority</Tag>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
        <Avatar initials="MP" size={52} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="truncate text-[15px] font-semibold">Musa Plumbing Ltd</span>
          <span className="text-[13px] text-stone">
            Plumbing · <span className="tnum">140</span> jobs
          </span>
          <span className="flex items-center gap-2">
            <span className="tnum flex items-center gap-1 text-[13px] font-semibold">
              <Star className="size-3.5 fill-ink" />
              4.8
            </span>
            <IdVerified plain />
          </span>
        </div>
      </div>
      <KV
        rows={[
          [
            "On the profile",
            <span key="a" className="flex items-center gap-1.5">
              <IdVerified plain />
              <ProBadge size="sm" />
            </span>,
          ],
          ["In chats", <ProBadge key="b" size="sm" />],
          ["In search", "Shown above Basic providers"],
        ]}
      />
    </Form>
  );
}
