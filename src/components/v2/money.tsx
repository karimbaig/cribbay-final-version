import { GuestReviews } from "../revision";
import {
  Minus,
  Gem,
  BellRing,
  BarChart3,
  Link2,
  MessageCircle,
  Check,
  ChevronDown,
  X,
  BadgeCheck,
  Lock,
  CreditCard,
  Landmark,
  CircleX,
  Gift,
  Copy,
  Share2,
  Users,
  Hourglass,
  Wallet,
  Info,
  Star,
  Megaphone,
  Eye,
  MousePointerClick,
  MessageSquare,
  Building2,
  Receipt,
  TriangleAlert,
  ShieldCheck,
  Pencil,
  Plus,
  Calendar,
} from "lucide-react";
import type { ReactNode } from "react";
import { canSubscribe, useAccountRole } from "@/lib/account-role";
import { cn } from "@/lib/utils";
import { Avatar, NairaText } from "@/components/kit/ui";
import { listings, photos } from "@/lib/listings";
import { Btn, Eyebrow, Price, Tag, Feed, IdVerified, ProBadge } from "./kit";
import { tabs } from "./app";
import {
  Area,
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
  Stars,
  hostTabs,
} from "./parts";

/* ---------- Subscriptions (yearly agents and service providers only) ---------- */
type Cell = string | boolean;
/** Basic vs Pro benefits, in the client's order. Posting is free for everyone, so there is no listing row. */
export const proBenefits: { t: string; basic: Cell; pro: Cell; s?: string }[] = [
  { t: "Leads per month", basic: "3", pro: "Unlimited" },
  { t: "Pro badge", basic: false, pro: true },
  { t: "Priority placement in search", basic: false, pro: true },
  {
    t: "Performance insights",
    basic: "View count only",
    pro: "Full insights",
    s: "Views, saves, contacts and where leads come from",
  },
  { t: "Instant lead alerts", basic: false, pro: true, s: "Get notified about new enquiries" },
  {
    t: "Pro profile page",
    basic: false,
    pro: true,
    s: "Logo, bio, reviews and listings, shareable on WhatsApp and Instagram",
  },
  { t: "Early access to new features", basic: false, pro: true },
];

function CellMark({ v, pro }: { v: Cell; pro?: boolean }) {
  if (typeof v === "string")
    return (
      <span
        className={cn(
          "tnum text-right text-[12px] font-semibold leading-4",
          pro ? "text-primary" : "text-ink",
        )}
      >
        {v}
      </span>
    );
  return v ? (
    <Check className="size-4 text-primary" strokeWidth={2.6} />
  ) : (
    <Minus className="size-4 text-hairline" />
  );
}

export function Compare({ all }: { all?: boolean }) {
  const rows = all ? proBenefits : proBenefits.slice(0, 3);
  return (
    <div className="flex flex-col rounded-[8px] bg-background px-4">
      <div className="flex h-10 items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-stone">
        <span className="flex-1">Benefits</span>
        <span className="w-[68px] text-center">Basic</span>
        <span className="grid w-[68px] place-items-center">
          <ProBadge size="sm" />
        </span>
      </div>
      {rows.map((r) => (
        <div
          key={r.t}
          className={cn(
            "flex items-center gap-3 border-t border-hairline",
            r.s && all ? "py-2.5" : "h-12",
          )}
        >
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-[14px] font-medium leading-5">{r.t}</span>
            {r.s && all && <span className="text-[12px] leading-4 text-stone">{r.s}</span>}
          </span>
          <span className="grid w-[68px] place-items-center">
            <CellMark v={r.basic} />
          </span>
          <span className="grid w-[68px] place-items-center">
            <CellMark v={r.pro} pro />
          </span>
        </div>
      ))}
      <div className="flex h-12 items-center justify-center gap-1.5 border-t border-hairline text-[14px] font-semibold text-primary">
        {all ? "Show fewer" : "See all Pro benefits"}
        <ChevronDown className={cn("size-4", all && "rotate-180")} />
      </div>
    </div>
  );
}

export function PlanCards({ yearly }: { yearly?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="flex flex-col gap-3 rounded-[8px] bg-background p-4">
        <Eyebrow>Basic</Eyebrow>
        <span className="text-[28px] font-semibold tracking-[-0.03em]">Free</span>
        <span className="text-[13px] text-stone">3 leads a month</span>
        <Pill tone="muted">Current</Pill>
      </div>
      <div className="flex flex-col gap-2 rounded-[8px] bg-ink p-4 text-primary-foreground ring-2 ring-ink">
        <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground/70">
          <Gem className="size-3.5" />
          Pro
        </span>
        {yearly ? (
          <div className="flex flex-col gap-0.5">
            <Price value="35,520" period="/yr" size="text-[24px]" />
            <span className="tnum text-[12px] text-primary-foreground/60">
              <span className="line-through">
                <Price value="44,400" size="text-[12px]" />
              </span>{" "}
              · ≈ <Price value="2,960" size="text-[12px]" />
              /mo
            </span>
          </div>
        ) : (
          <Price value="3,700" period="/mo" size="text-[28px]" />
        )}
        <span className="text-[13px] text-primary-foreground/70">
          {yearly ? (
            <>
              Save{" "}
              <Price
                value="8,880"
                size="text-[13px]"
                className="font-semibold text-primary-foreground"
              />{" "}
              (20%)
            </>
          ) : (
            "Unlimited leads"
          )}
        </span>
        <span className="mt-auto inline-flex h-7 w-fit items-center rounded-[4px] bg-background px-2.5 text-[12px] font-semibold text-ink">
          Recommended
        </span>
      </div>
    </div>
  );
}

const leadNote =
  "A lead is each new enquiry you view or reply to. Your 3 free leads reset every month.";

export function Plans() {
  return (
    <Form
      n="140"
      label="Subscription plans · agents & providers"
      nav=""
      title="Choose a plan"
      sub="For yearly agents and service providers. Cancel anytime."
      foot={<Btn>Continue with Pro</Btn>}
    >
      <Seg items={["Monthly", "Yearly · save 20%"]} />
      <PlanCards />
      <p className="px-1 text-[12px] leading-4 text-stone">{leadNote}</p>
      <Compare />
    </Form>
  );
}

/** The Yearly tab, with the client's maths shown: ₦44,400 less 20% (₦8,880) = ₦35,520. */
export function PlansYearly() {
  return (
    <Form
      n="140c"
      label="Subscription plans · yearly price"
      nav=""
      title="Choose a plan"
      sub="For yearly agents and service providers. Cancel anytime."
      foot={<Btn>Continue with Pro</Btn>}
    >
      <Seg items={["Monthly", "Yearly · save 20%"]} at={1} />
      <PlanCards yearly />
      <p className="px-1 text-[12px] leading-4 text-stone">{leadNote}</p>
      <KV
        rows={[
          [
            <span key="k1">
              12 months at <Price lead value="3,700" size="text-[14px]" />
            </span>,
            <span key="v1" className="text-stone line-through">
              <Price value="44,400" size="text-[14px]" />
            </span>,
          ],
          [
            "Save 20% yearly",
            <span key="v2" className="text-success">
              − <Price value="8,880" size="text-[14px]" />
            </span>,
          ],
          [
            "Monthly equivalent",
            <span key="v3" className="text-stone">
              ≈ <Price value="2,960" size="text-[14px]" />
              /mo
            </span>,
          ],
        ]}
        total={["Due today", <Price key="t" value="35,520" size="text-[18px]" />]}
      />
    </Form>
  );
}

export function PlansAll() {
  return (
    <Form
      n="140b"
      label="Subscription plans · all Pro benefits"
      nav="Compare plans"
      foot={<Btn>Continue with Pro</Btn>}
    >
      <div className="flex items-center justify-between rounded-[8px] bg-background p-4">
        <div className="flex flex-col gap-0.5">
          <span className="flex items-center gap-2 text-[15px] font-semibold">
            Pro plan <ProBadge size="sm" />
          </span>
          <span className="text-[13px] text-stone">Everything in Basic, plus</span>
        </div>
        <Price value="3,700" period="/mo" size="text-[18px]" />
      </div>
      <Compare all />
    </Form>
  );
}

export function PlanDetail() {
  return (
    <Form
      n="141"
      label="Pro plan details"
      nav="Pro plan"
      foot={
        <Btn>
          Upgrade for
          <Price lead value="3,700" size="text-[16px]" />
          /mo
        </Btn>
      }
    >
      <Panel
        k="Pro"
        v={<Price value="3,700" period="/month" size="text-[36px]" />}
        sub="Cancel anytime. Renews 13 Dec."
      />
      <Rows
        items={[
          { icon: Users, t: "Unlimited leads", s: "Reply to every enquiry", chevron: false },
          { icon: Gem, t: "Pro badge", s: "On your profile and chats", chevron: false },
          {
            icon: Megaphone,
            t: "Priority placement",
            s: "Above Basic accounts in search",
            chevron: false,
          },
          {
            icon: BarChart3,
            t: "Full insights",
            s: "Views, saves, contacts and lead sources",
            chevron: false,
          },
          {
            icon: BellRing,
            t: "Instant lead alerts",
            s: "Know the moment a tenant enquires",
            chevron: false,
          },
        ]}
      />
      <Note>Your ID verified mark stays the same on every plan.</Note>
    </Form>
  );
}

export function SubCheckout() {
  return (
    <Form
      n="142"
      label="Upgrade · Paystack checkout"
      nav="Upgrade"
      foot={
        <Btn icon={Lock}>
          Pay
          <Price lead value="3,700" size="text-[16px]" />
        </Btn>
      }
    >
      <KV
        rows={[
          ["Pro plan · monthly", <Price key="a" value="3,700" size="text-[14px]" />],
          ["Billed", "Monthly · cancel anytime"],
        ]}
        total={["Due today", <Price key="t" value="3,700" size="text-[18px]" />]}
      />
      <div className="flex flex-col gap-2">
        <Pick icon={CreditCard} t="Mastercard •• 2041" s="Expires 08/28" on />
        <Pick icon={Landmark} t="Bank transfer" />
        <Pick icon={Plus} t="Add a new card" />
      </div>
      <span className="flex items-center justify-center gap-1.5 text-[12px] font-semibold text-stone">
        <Lock className="size-3.5" />
        Secured by Paystack · renews monthly
      </span>
    </Form>
  );
}

export function SubSuccess() {
  if (useAccountRole() === "pro")
    return (
      <Status
        n="143"
        label="Subscription · success"
        tone="success"
        icon={BadgeCheck}
        title="You're on Pro"
        text="Your Pro badge is live. You can now respond to unlimited service requests."
        primary="See my requests"
        secondary="View receipt"
      />
    );
  return (
    <Status
      n="143"
      label="Subscription · success"
      tone="success"
      icon={BadgeCheck}
      title="You're on Pro"
      text="Unlimited leads are unlocked and your Pro badge is live. Your 2 waiting tenant leads are ready to read."
      primary="See my leads"
      secondary="View receipt"
    >
      <KV
        rows={[
          ["Plan", "Pro · monthly"],
          ["Paid", <Price key="p" value="3,700" size="text-[14px]" />],
          ["Next renewal", "13 Dec 2026"],
        ]}
      />
    </Status>
  );
}

export function SubFailed() {
  return (
    <Status
      n="144"
      label="Subscription · failed"
      tone="error"
      icon={CircleX}
      title="Upgrade didn't go through"
      text="The card was declined. You're still on Basic and nothing was charged."
      primary="Try again"
      secondary="Use another card"
    />
  );
}

export function SubActive() {
  const provider = useAccountRole() === "pro";
  return (
    <Form n="145" label="Active subscription" nav="Subscription">
      <div className="flex flex-col gap-4 rounded-[8px] bg-ink p-5 text-primary-foreground">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[22px] font-semibold">
            <Gem className="size-5" />
            Pro
          </span>
          <span className="inline-flex h-7 items-center rounded-[4px] bg-success px-2.5 text-[12px] font-semibold">
            Active
          </span>
        </div>
        <div className="flex justify-between text-[13px] text-primary-foreground/70">
          <span>Renews 13 Dec 2026</span>
          <Price
            value="3,700"
            period="/mo"
            size="text-[14px]"
            className="text-primary-foreground"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Stat v="18" k="Leads this month" />
        <Stat v={provider ? "0" : "1"} k="Free Pro months" />
      </div>
      <Rows
        items={[
          { icon: CreditCard, t: "Payment method", s: "Mastercard •• 2041" },
          { icon: Receipt, t: "Payment history" },
          {
            icon: Link2,
            t: "Pro profile page",
            s: provider ? "cribbay.app/okafor" : "cribbay.app/keystone",
          },
          {
            icon: Gift,
            t: "Subscription credit",
            s: provider ? "Plan credits" : "From agent referrals",
          },
          { icon: X, t: "Cancel subscription", danger: true },
        ]}
      />
    </Form>
  );
}

export function SubHistory() {
  const provider = useAccountRole() === "pro";
  return (
    <Form n="146" label="Subscription · payment records" nav="Payment history">
      <Rows
        items={[
          ["13 Nov 2026", "0", "Free month", "success", "Agent referral"],
          ["13 Oct 2026", "3,700", "Paid", "success", "Mastercard •• 2041"],
          ["13 Sep 2026", "3,700", "Failed", "error", "Retried 14 Sep"],
          ["14 Sep 2026", "3,700", "Paid", "success", "Bank transfer"],
        ]
          .slice(provider ? 1 : 0)
          .map(([d, v, s, tone, sub]) => ({
            icon: Receipt,
            t: (
              <Price value={v!} size="text-[15px]" className="block w-[120px] whitespace-nowrap" />
            ),
            s: `${d} · ${sub}`,
            r: <Pill tone={tone as "success"}>{s}</Pill>,
          }))}
      />
    </Form>
  );
}

export function SubCredit() {
  if (useAccountRole() === "pro")
    return (
      <Form n="147" label="Subscription credit" nav="Subscription credit">
        <Panel k="Available credit" v="0 months" sub="No credits applied" />
      </Form>
    );
  return (
    <Form n="147" label="Subscription credit · agent referrals" nav="Subscription credit">
      <Panel
        k="Free Pro months"
        v="1 free month"
        sub="Applied automatically to your next Pro renewal"
      />
      <Note>
        Agents earn 1 free month of Pro when a referred agent subscribes. Subscription credits are
        separate from cash and don't count toward the monthly cap.
      </Note>
      <Rows
        items={[
          {
            t: "Chidi N. subscribed to Pro",
            s: "12 Nov · agent referral",
            r: <span className="text-[14px] font-semibold text-success">+1 month</span>,
          },
          {
            t: "Applied to Pro renewal",
            s: "13 Oct · invoice credit",
            r: <span className="text-[14px] font-semibold">−1 month</span>,
          },
        ]}
      />
    </Form>
  );
}

/* ---------- Referrals ---------- */
export function Referrals({ low = false }: { low?: boolean }) {
  const eligible = canSubscribe(useAccountRole());
  return (
    <Form
      n={low ? "150b" : "150"}
      label={low ? "Referral dashboard · below minimum" : "Referral dashboard"}
      nav=""
      title="Invite and earn"
      dock={{ items: tabs, active: 4 }}
    >
      <div className="flex flex-col gap-3 rounded-[8px] bg-ink p-4 text-primary-foreground">
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium text-primary-foreground/60">Pending</span>
            <Price value="6,000" size="text-[18px]" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium text-primary-foreground/60">Available</span>
            <Price value={low ? "3,000" : "12,500"} size="text-[18px]" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-medium text-primary-foreground/60">Total earned</span>
            <Price value={low ? "9,000" : "18,500"} size="text-[18px]" />
          </div>
        </div>
        <span
          aria-disabled={low || undefined}
          className={cn(
            "flex h-10 items-center justify-center rounded-[6px] text-[14px] font-semibold",
            low ? "bg-primary-foreground/15 text-primary-foreground/50" : "bg-background text-ink",
          )}
        >
          Withdraw
        </span>
        {low ? (
          <span className="text-center text-[11px] text-primary-foreground/75">
            Withdraw unlocks at{" "}
            <Price
              value="5,000"
              size="text-[11px]"
              className="font-semibold text-primary-foreground"
            />{" "}
            available. You need{" "}
            <Price
              value="2,000"
              size="text-[11px]"
              className="font-semibold text-primary-foreground"
            />{" "}
            more.
          </span>
        ) : (
          <span className="text-center text-[11px] text-primary-foreground/65">
            Min withdrawal <Price value="5,000" size="text-[11px]" /> · Payouts are processed weekly
          </span>
        )}
      </div>
      {eligible && (
        <div className="flex items-center justify-between rounded-[8px] bg-background px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-[6px] bg-primary-soft text-primary">
              <Gem className="size-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold">Free Pro credits</span>
              <span className="text-[11px] text-stone">Separate from cash cap</span>
            </div>
          </div>
          <span className="text-[13px] font-semibold text-primary">1 free month</span>
        </div>
      )}
      <div className="flex flex-col gap-2 rounded-[8px] bg-background p-3.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-semibold">Monthly cap</span>
          <span className="text-stone">
            <Price value="18,500" size="text-[13px]" className="font-semibold text-ink" /> of
            <Price lead value="35,000" size="text-[13px]" /> this month
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-hairline">
          <div className="h-full w-[53%] rounded-full bg-ink" />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-background px-4 py-3">
        <div className="flex min-w-0 flex-1 flex-col">
          <Eyebrow className="text-[10px]">Your link</Eyebrow>
          <span className="truncate text-[14px] font-semibold">cribbay.app/r/tunde24</span>
        </div>
        <span className="grid size-9 place-items-center rounded-[6px] border border-hairline">
          <Copy className="size-4" />
        </span>
        <span className="grid size-9 place-items-center rounded-[6px] bg-ink text-primary-foreground">
          <Share2 className="size-4" />
        </span>
      </div>
      <Rows
        items={[
          { icon: Gift, t: "How rewards work" },
          { icon: Users, t: "Referral history" },
        ]}
      />
    </Form>
  );
}

export function ReferralHistory() {
  const eligible = canSubscribe(useAccountRole());
  const r: [string, string, string, ReactNode, string, "success" | "wait" | "muted"][] = [
    [
      "Kemi Ojo",
      "Host booking · #BK-7720 (3 nights)",
      "12 Nov",
      <Price key="h1" value="1,500" size="text-[14px]" />,
      "Pending · 9d left",
      "wait",
    ],
    [
      "Sola B.",
      "Tenant shortlet · #BK-7614 (4 nights)",
      "6 Nov",
      <Price key="h2" value="1,000" size="text-[14px]" />,
      "Available",
      "success",
    ],
    [
      "Ifeanyi M.",
      "Agent subscribed to Pro",
      "2 Nov",
      <Price key="h3" value="700" size="text-[14px]" />,
      "Paid",
      "success",
    ],
    [
      "Chidi N.",
      "Agent referred agent · Pro credit",
      "30 Oct",
      <span key="h4" className="text-[13px] font-semibold text-primary">
        1 free month
      </span>,
      "Applied",
      "success",
    ],
    ["Dayo A.", "Signed up · ID pending", "28 Oct", null, "Waiting", "muted"],
  ];
  return (
    <Form n="151" label="Referral history" nav="Referrals">
      <Seg items={["All", "Pending", "Available", "Paid"]} />
      <div className="flex flex-col rounded-[8px] bg-background px-4">
        {r
          .filter((row) => eligible || !row[1].includes("Pro credit"))
          .map(([n, s, d, v, st, tone], i) => (
            <div
              key={n}
              className={cn("flex items-center gap-3 py-3", i > 0 && "border-t border-hairline")}
            >
              <Avatar
                initials={n
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
                size={40}
              />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-[14px] font-semibold">{n}</span>
                <span className="truncate text-[12px] text-stone">{s}</span>
                <span className="tnum text-[11px] text-stone">{d}</span>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                {v ?? <span className="text-[13px] text-stone">—</span>}
                <Pill tone={tone}>{st}</Pill>
              </div>
            </div>
          ))}
      </div>
    </Form>
  );
}

const rewards: [typeof Users, string, ReactNode, string, string][] = [
  [
    BadgeCheck,
    "Agent or service provider subscribes",
    <Price key="r1" value="700" size="text-[15px]" />,
    "Tenants invite an agent or provider who signs up, verifies ID and subscribes to Pro.",
    "Fixed ₦700 once per person after first Pro payment. Pending 14 days.",
  ],
  [
    Gift,
    "Agent refers another agent",
    <span key="r2" className="text-[13px] font-semibold">
      1 free month
    </span>,
    "Yearly agents invite another Yearly agent who signs up, verifies ID and subscribes to Pro.",
    "1 free Pro month (credit, not cash; outside cap). Not for providers.",
  ],
  [
    Calendar,
    "Tenant books a shortlet",
    <Price key="r3" value="1,000" size="text-[15px]" />,
    "Invite a tenant who verifies ID and books a shortlet of ₦80,000 or more.",
    "₦1,000 per booking (first 3 bookings). Below ₦80,000 earns nothing. Pending 14 days.",
  ],
  [
    Building2,
    "Host gets bookings",
    <span key="r4" className="text-[13px] font-semibold text-stone">
      Per booking
    </span>,
    "Invite a Shortlet agent who verifies ID and documents and lists a shortlet.",
    "Earned on their first 10 completed bookings. Credited after check-in; pending 14 days.",
  ],
];

export function RewardInfo({ open: openIdx = 0 }: { open?: number }) {
  const eligible = canSubscribe(useAccountRole());
  const variant = [
    "",
    " · subscription open",
    " · agent referral open",
    " · shortlet booking open",
    " · host bookings open",
  ];
  return (
    <Form
      n={openIdx ? `152${"abc"[openIdx - 1]}` : "152"}
      label={`Reward details & 14-day hold${openIdx ? variant[openIdx + 1] : ""}`}
      nav="How rewards work"
    >
      <div className="flex flex-col gap-2">
        {rewards.map(([I, t, v, how, when], i) => {
          if (!eligible && i === 1) return null;
          const open = i === openIdx;
          return (
            <div
              key={t}
              className={cn("flex flex-col rounded-[8px] bg-background", open && "ring-2 ring-ink")}
            >
              <div className="flex min-h-[56px] items-center gap-3 px-3.5 py-2">
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-[6px]",
                    open ? "bg-ink text-primary-foreground" : "bg-paper-deep",
                  )}
                >
                  <I className="size-4" />
                </span>
                <span className="flex-1 text-[14px] font-semibold leading-5">{t}</span>
                {v}
                <ChevronDown className={cn("size-4 shrink-0 text-stone", open && "rotate-180")} />
              </div>
              {open && (
                <div className="flex flex-col gap-2.5 border-t border-hairline px-3.5 pb-3.5 pt-3">
                  <div className="flex gap-2.5">
                    <span className="tnum grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-bold text-primary">
                      1
                    </span>
                    <p className="text-[13px] leading-5">
                      <b className="font-semibold">What they do.</b>{" "}
                      <span className="text-stone">
                        <NairaText>{how}</NairaText>
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-2.5">
                    <span className="tnum grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-bold text-primary">
                      2
                    </span>
                    <p className="text-[13px] leading-5">
                      <b className="font-semibold">When you're paid.</b>{" "}
                      <span className="text-stone">
                        <NairaText>{when}</NairaText>
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex flex-col gap-2.5 rounded-[8px] bg-background p-4">
        <div className="flex items-center gap-2">
          <Hourglass className="size-4 text-warning" />
          <span className="text-[14px] font-semibold">General rules</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 flex-1 rounded-full bg-ink" />
          <span className="h-1.5 flex-1 rounded-full bg-hairline" />
        </div>
        <div className="flex justify-between text-[11px] font-medium text-stone">
          <span>Earned</span>
          <span>Day 7</span>
          <span>Day 14: Available</span>
        </div>
        <ul className="flex flex-col gap-1 border-t border-hairline pt-2 text-[12px] leading-4 text-stone">
          <li>• 14-day hold on all new cash rewards before withdrawal.</li>
          <li>
            • Monthly cap
            <Price lead value="35,000" size="text-[12px]" className="font-semibold text-ink" />{" "}
            (excess releases next month; free Pro months excluded).
          </li>
          <li>
            • Min withdrawal
            <Price lead value="5,000" size="text-[12px]" className="font-semibold text-ink" /> ·
            Payouts are processed weekly.
          </li>
          <li>• Rewards are per person you refer.</li>
          <li>• Paid only after ID check and first payment or booking; abuse forfeits rewards.</li>
        </ul>
      </div>
    </Form>
  );
}

export function RewardCap() {
  return (
    <Sheet
      n="153"
      label="Monthly reward cap reached"
      behind={<Rows items={[{ t: "Referrals" }, { t: "History" }]} />}
    >
      <span className="grid size-14 place-items-center rounded-[8px] bg-warning-soft text-warning">
        <TriangleAlert className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">Monthly limit reached</span>
        <p className="text-[15px] leading-6 text-stone">
          You've earned the
          <Price lead value="35,000" size="text-[15px]" /> maximum for November. New referrals still
          count and pay from 1 December.
        </p>
      </div>
      <Btn>Got it</Btn>
    </Sheet>
  );
}

export function BankAccounts() {
  return (
    <Form
      n="154"
      label="Saved bank accounts"
      nav="Bank accounts"
      foot={
        <Btn variant="line" icon={Plus}>
          Add bank account
        </Btn>
      }
    >
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-4 ring-2 ring-ink">
        <span className="grid size-11 place-items-center rounded-[6px] bg-paper-deep">
          <Landmark className="size-5" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] font-semibold">GTBank •• 4471</span>
          <span className="text-[13px] text-stone">TUNDE ADEYEMI</span>
        </div>
        <Pill tone="info">Default</Pill>
      </div>
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-4">
        <span className="grid size-11 place-items-center rounded-[6px] bg-paper-deep">
          <Landmark className="size-5" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[15px] font-semibold">Kuda •• 0912</span>
          <span className="text-[13px] text-stone">TUNDE ADEYEMI</span>
        </div>
        <Pencil className="size-5 text-stone" />
      </div>
      <Note icon={ShieldCheck}>Accounts must be in your verified name.</Note>
    </Form>
  );
}

export function Withdraw({ error }: { error?: boolean }) {
  return (
    <Form
      n={error ? "156" : "155"}
      label={error ? "Withdrawal · minimum not met" : "Withdrawal request"}
      nav="Withdraw"
      foot={<Btn className={error ? "opacity-40" : ""}>Withdraw</Btn>}
    >
      <div className="flex flex-col items-center gap-2 py-6">
        <Eyebrow>Amount</Eyebrow>
        <Price
          value={error ? "3,000" : "12,500"}
          size="text-[52px]"
          className={error ? "text-destructive" : ""}
        />
        {error ? (
          <span className="text-[13px] font-semibold text-destructive">
            Minimum withdrawal is
            <Price lead value="5,000" size="text-[13px]" />
          </span>
        ) : (
          <span className="text-[13px] text-stone">
            Available
            <Price lead value="12,500" size="text-[13px]" />
          </span>
        )}
      </div>
      <div className="flex gap-2">
        {["5,000", "10,000", "Max"].map((v, i) => (
          <span
            key={v}
            className={cn(
              "tnum flex h-11 flex-1 items-center justify-center rounded-[6px] text-[14px] font-semibold",
              !error && i === 2 ? "bg-ink text-primary-foreground" : "bg-background",
            )}
          >
            {v === "Max" ? v : <Price lead value={v} size="text-[14px]" />}
          </span>
        ))}
      </div>
      <Rows items={[{ icon: Landmark, t: "GTBank •• 4471", s: "TUNDE ADEYEMI" }]} />
      <Note>Payouts are processed weekly to your verified bank account.</Note>
    </Form>
  );
}

export function WithdrawDone() {
  return (
    <Status
      n="157"
      label="Withdrawal confirmed"
      tone="success"
      title="Withdrawal requested"
      text="Payouts are processed weekly. You'll get a notification once your transfer is sent."
      primary="Done"
      secondary="View history"
    >
      <KV
        rows={[
          ["Amount", <Price key="a" value="12,500" size="text-[14px]" />],
          ["To", "GTBank •• 4471"],
          ["Reference", "WD-40218"],
        ]}
      />
    </Status>
  );
}

export function WithdrawHistory() {
  return (
    <Form n="158" label="Withdrawal history" nav="Withdrawals">
      <Rows
        items={[
          ["13 Nov", "12,500", "Processing", "wait"],
          ["28 Oct", "8,000", "Paid", "success"],
          ["10 Oct", "5,000", "Paid", "success"],
          ["2 Oct", "6,500", "Reversed", "error"],
        ].map(([d, v, s, tone]) => ({
          icon: Wallet,
          t: <Price value={v!} size="text-[15px]" className="block w-[120px] whitespace-nowrap" />,
          s: `${d} · GTBank •• 4471`,
          r: <Pill tone={tone as "success"}>{s}</Pill>,
        }))}
      />
      <Note>Reversed transfers return to your available balance automatically.</Note>
    </Form>
  );
}

/* ---------- Reviews ---------- */
export function WriteReview({ agent }: { agent?: boolean }) {
  return (
    <Form
      n={agent ? "161" : "160"}
      label={agent ? "Review · agent rates tenant" : "Write a review"}
      nav="Review"
      foot={<Btn>Submit review</Btn>}
    >
      <div className="flex items-center gap-3">
        <Avatar initials={agent ? "TA" : "OB"} size={56} />
        <div className="flex flex-col">
          <span className="text-[13px] text-stone">
            {agent ? "How was your tenant?" : "How was your agent?"}
          </span>
          <span className="text-[20px] font-semibold">
            {agent ? "Tunde Adeyemi" : "Olumide Bakare"}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 rounded-[8px] bg-background py-5">
        <Stars n={4} size="size-9" />
        <span className="text-[14px] font-semibold">Good</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {(agent
          ? ["Paid on time", "Kept it clean", "Respectful", "Good communication"]
          : ["Accurate listing", "Responsive", "Fair fees", "Easy viewing"]
        ).map((t, i) => (
          <Tag key={t} tone={i < 2 ? "ink" : "line"}>
            {t}
          </Tag>
        ))}
      </div>
      <Area
        label="Your review"
        text={
          agent
            ? "Tunde paid on time and left the flat in great shape."
            : "The duplex matched the photos and Olumide was quick to fix the gate."
        }
        h={110}
      />
    </Form>
  );
}

export function ReviewDone() {
  return (
    <Status
      n="162"
      label="Review submitted"
      tone="success"
      icon={Star}
      title="Thanks for the review"
      text="It goes live after a quick check, usually within a few hours. Both reviews show once each side has written one."
      primary="Done"
    />
  );
}

export function ReviewsReceived() {
  return (
    <Form n="163" label="Reviews received" nav="My reviews" dock={{ items: hostTabs, active: 4 }}>
      <h2 className="text-lg font-semibold">Reviews as a host</h2>
      <div className="flex items-center gap-4 rounded-[8px] bg-background p-5">
        <span className="tnum text-[44px] font-semibold leading-none tracking-[-0.04em]">4.8</span>
        <div className="flex flex-col gap-1">
          <Stars size="size-4" />
          <span className="text-[13px] text-stone">From 34 renters</span>
        </div>
      </div>
      <Seg items={["Received", "Written", "Pending"]} />
      {[
        [
          "TA",
          "Tunde A.",
          "Responsive and honest about the fees. Smooth move-in.",
          "Published",
          "success",
        ],
        ["CN", "Chioma N.", "Water pressure was low on the top floor.", "In review", "wait"],
      ].map(([i, n, t, s, tone]) => (
        <div key={n} className="flex flex-col gap-2 rounded-[8px] bg-background p-4">
          <div className="flex items-center gap-3">
            <Avatar initials={i!} size={36} />
            <div className="flex flex-1 flex-col">
              <span className="text-[14px] font-semibold">{n}</span>
              <Stars size="size-3" n={i === "CN" ? 3 : 5} />
            </div>
            <Pill tone={tone as "success"}>{s}</Pill>
          </div>
          <p className="text-[14px] leading-5 text-stone">{t}</p>
        </div>
      ))}
      <span className="text-[14px] font-semibold text-primary">Reply publicly</span>
      <GuestReviews />
    </Form>
  );
}

export function ReviewModeration() {
  return (
    <Status
      n="164"
      label="Review · moderation feedback"
      tone="wait"
      icon={Info}
      title="Your review needs a change"
      text="Reviews can't include phone numbers or personal details. Edit it and we'll publish it right away."
      primary="Edit review"
      secondary="Delete review"
    >
      <div className="rounded-[8px] bg-background p-4 text-[14px] leading-6 text-stone">
        "Great agent, call him on{" "}
        <span className="rounded-[4px] bg-warning-soft px-1 font-semibold text-ink">
          0803 ••• ••••
        </span>{" "}
        for viewings."
      </div>
    </Status>
  );
}

/* ---------- Ads / promotions ---------- */
export function PromoteSelect() {
  return (
    <Form
      n="170"
      label="Promote · select listing"
      nav="Promote"
      title="What do you want to promote?"
      foot={<Btn>Next</Btn>}
    >
      <Seg items={["Listings", "Provider profile"]} />
      {[listings[0], listings[1], listings[2]].map((l, i) => (
        <div
          key={l.id}
          className={cn(
            "flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4",
            i === 0 && "ring-2 ring-ink",
          )}
        >
          <img src={l.image} alt="" className="size-[64px] shrink-0 rounded-[6px] object-cover" />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate text-[15px] font-semibold">{l.title}</span>
            <span className="tnum text-[13px] text-stone">
              {[842, 516, 230][i]} views · 14 days
            </span>
          </div>
          <span
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-full border-2",
              i === 0 ? "border-ink bg-ink text-primary-foreground" : "border-hairline",
            )}
          >
            {i === 0 && <Check className="size-3.5" strokeWidth={3} />}
          </span>
        </div>
      ))}
    </Form>
  );
}

export function PromoteDuration() {
  return (
    <Form
      n="171"
      label="Promote · duration & price"
      nav="Promote"
      title="How long?"
      sub="Sponsored listings appear first in matching searches."
      foot={
        <div className="flex w-full items-center gap-4">
          <div className="flex flex-col">
            <Price value="12,000" size="text-[20px]" />
            <span className="text-[12px] text-stone">14 days</span>
          </div>
          <Btn className="flex-1">Review</Btn>
        </div>
      }
    >
      <div className="flex flex-col gap-2">
        <Pick
          icon={Calendar}
          t="7 days"
          s="About 1,500 extra views"
          right={<Price value="7,000" size="text-[15px]" />}
        />
        <Pick
          icon={Calendar}
          t="14 days"
          s="About 3,400 extra views"
          right={<Price value="12,000" size="text-[15px]" />}
          on
        />
        <Pick
          icon={Calendar}
          t="30 days"
          s="About 8,000 extra views"
          right={<Price value="22,000" size="text-[15px]" />}
        />
      </div>
    </Form>
  );
}

export function PromoteSummary() {
  return (
    <Form
      n="172"
      label="Promote · summary & checkout"
      nav="Checkout"
      foot={
        <Btn icon={Lock}>
          Pay
          <Price lead value="12,000" size="text-[16px]" />
        </Btn>
      }
    >
      <Feed l={listings[0]} compact tags={["Sponsored"]} />
      <KV
        rows={[
          ["Campaign", "14 days · 14 – 28 Nov"],
          ["Shown in", "Lekki, Victoria Island, Ikoyi"],
          ["Payment", "Mastercard •• 2041"],
        ]}
        total={["Total", <Price key="t" value="12,000" size="text-[18px]" />]}
      />
      <span className="flex items-center justify-center gap-1.5 text-[12px] font-semibold text-stone">
        <Lock className="size-3.5" />
        Secured by Paystack
      </span>
    </Form>
  );
}

export function PromoteResult({ failed }: { failed?: boolean }) {
  return failed ? (
    <Status
      n="174"
      label="Advert payment · failed"
      tone="error"
      icon={CircleX}
      title="Payment failed"
      text="We couldn't charge your card, so the campaign hasn't started."
      primary="Try again"
      secondary="Change payment method"
    />
  ) : (
    <Status
      n="173"
      label="Advert payment · success"
      tone="success"
      icon={Megaphone}
      title="Your listing is sponsored"
      text="It starts showing first in matching searches within 15 minutes."
      primary="View campaign"
      secondary="Done"
    />
  );
}

export function Campaign() {
  const bars = [40, 55, 48, 70, 82, 76, 90];
  return (
    <Form n="175" label="Campaign status & performance" nav="Campaign">
      <div className="flex items-center gap-3">
        <img src={photos.home1} alt="" className="size-14 rounded-[6px] object-cover" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[15px] font-semibold">4-Bed Semi-Detached Duplex</span>
          <span className="text-[13px] text-stone">Day 7 of 14 · ends 28 Nov</span>
        </div>
        <Pill tone="success">Running</Pill>
      </div>
      <div className="h-1.5 rounded-full bg-paper-deep">
        <div className="h-full w-1/2 rounded-full bg-ink" />
      </div>
      <Panel k="Views from sponsorship" v="1,962">
        <div className="flex h-16 items-end gap-2">
          {bars.map((b, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-[2px]", i === 6 ? "bg-background" : "bg-ink-2")}
              style={{ height: `${b}%` }}
            />
          ))}
        </div>
      </Panel>
      <div className="grid grid-cols-3 gap-2">
        <Stat icon={Eye} v="1.9k" k="Views" />
        <Stat icon={MousePointerClick} v="214" k="Clicks" />
        <Stat icon={MessageSquare} v="9" k="Enquiries" />
      </div>
      <Rows
        items={[
          { t: "Pause campaign" },
          {
            t: "Extend by 7 days",
            s: <Price lead value="7,000" size="text-[13px]" className="font-medium" />,
          },
        ]}
      />
    </Form>
  );
}

/* ---------- Pro badge in use ---------- */
/** Benefit 6: the shareable Pro profile page. */
export function ProProfile() {
  return (
    <Form
      n="147"
      label="Pro profile page · shareable"
      nav="Pro profile"
      foot={
        <>
          <Btn variant="line" className="w-[140px] whitespace-nowrap px-4" icon={Link2}>
            Copy link
          </Btn>
          <Btn className="flex-1" icon={Share2}>
            Share profile
          </Btn>
        </>
      }
    >
      <div className="flex flex-col items-center gap-2 rounded-[8px] bg-background px-5 py-4 text-center">
        <Avatar initials="KR" size={64} />
        <div className="flex flex-col items-center gap-1">
          <span className="text-[22px] font-semibold tracking-[-0.02em]">Keystone Realty</span>
          <span className="text-[14px] text-stone">Adaeze Kalu · Agent · Lekki, Lagos</span>
        </div>
        <div className="flex items-center gap-2">
          <IdVerified />
          <ProBadge />
        </div>
        <p className="text-[14px] leading-6 text-stone">
          Family homes and serviced flats across Lekki and Ikoyi. Viewings within 48 hours.
        </p>
        <div className="tnum grid w-full grid-cols-3 border-t border-hairline pt-3">
          {[
            ["4.9", "Rating"],
            ["32", "Reviews"],
            ["9", "Listings"],
          ].map(([v, k]) => (
            <div key={k} className="flex flex-col">
              <span className="text-[18px] font-semibold">{v}</span>
              <span className="text-[12px] text-stone">{k}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[17px] font-semibold">Listings</span>
          <span className="text-[13px] font-semibold text-primary">See all 9</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {listings.slice(0, 3).map((l) => (
            <img
              key={l.id}
              src={l.image}
              alt={l.title}
              className="h-[88px] w-full rounded-[6px] object-cover"
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-[8px] bg-background p-4">
        <div className="flex items-center gap-2">
          <Stars n={5} size="size-3.5" />
          <span className="text-[13px] font-semibold">Tunde A.</span>
        </div>
        <p className="text-[14px] leading-5 text-stone">
          "Quick replies and the flat was exactly as shown."
        </p>
      </div>
      <div className="flex gap-2">
        <Tag tone="line" icon={MessageCircle}>
          WhatsApp
        </Tag>
        <Tag tone="line" icon={Share2}>
          Instagram
        </Tag>
        <Tag tone="line" icon={Link2}>
          Website
        </Tag>
      </div>
    </Form>
  );
}

/** Pro badge on a listing card in search results. */
export function ProListing() {
  return (
    <Form
      n="148"
      label="Pro badge · listing card"
      nav=""
      eyebrow="Search results"
      title="Homes in Lekki"
      dock={{ items: tabs, active: 1 }}
    >
      <Note icon={Info}>
        The ID verified mark belongs to the person. The Pro badge shows they're on the paid plan.
      </Note>
      <Feed l={listings[2]} pro tags={["Priority"]} />
    </Form>
  );
}

/* ---------- Referral reward payment history, one variant per reward type ---------- */
const refKinds = {
  sub: {
    n: "158a",
    label: "Payment history · agent or provider subscribes",
    who: "Any user who refers an agent or service provider",
    reward: "₦700 per Pro subscription",
    rows: [
      ["Chidi N. · agent", "12 Nov", "700", "Pending", "wait", "14-day hold · releases 26 Nov"],
      ["Bola A. · cleaner", "2 Nov", "700", "Available", "success", "Hold released 16 Nov"],
      ["Kemi O. · agent", "18 Oct", "700", "Withdrawn", "info", "Sent to GTBank •• 4471"],
    ],
  },
  agent: {
    n: "158b",
    label: "Payment history · agent refers an agent",
    who: "Yearly agents on Pro",
    reward: "1 free month of Pro per referred agent",
    rows: [
      ["Chidi N. · agent", "12 Nov", "1 free month", "Applied", "success", "Next renewal: ₦0"],
      [
        "Femi D. · agent",
        "30 Oct",
        "1 free month",
        "Pending",
        "wait",
        "Waiting for first Pro payment",
      ],
      ["Ada E. · agent", "13 Sep", "1 free month", "Used", "info", "Covered 13 Oct renewal"],
    ],
  },
  shortlet: {
    n: "158c",
    label: "Payment history · tenant books a shortlet",
    who: "Any user who refers a tenant",
    reward: "₦1,000 per completed shortlet booking",
    rows: [
      ["Ngozi K. · tenant", "10 Nov", "1,000", "Pending", "wait", "14-day hold · after check-out"],
      ["Tobi L. · tenant", "25 Oct", "1,000", "Available", "success", "Hold released 8 Nov"],
      ["Musa I. · tenant", "4 Oct", "0", "Cancelled", "error", "Booking cancelled · no reward"],
    ],
  },
  host: {
    n: "158d",
    label: "Payment history · host gets bookings",
    who: "Any user who refers a Shortlet agent",
    reward: "Reward on each of the host's first 10 bookings",
    rows: [
      [
        "Sade B. · Shortlet agent",
        "11 Nov",
        "Booking 3 of 10",
        "Pending",
        "wait",
        "14-day hold · after check-out",
      ],
      [
        "Sade B. · Shortlet agent",
        "1 Nov",
        "Booking 2 of 10",
        "Available",
        "success",
        "Hold released 15 Nov",
      ],
      [
        "Sade B. · Shortlet agent",
        "20 Oct",
        "Booking 1 of 10",
        "Withdrawn",
        "info",
        "Sent to GTBank •• 4471",
      ],
    ],
  },
} as const;

export function RefPayHistory({ kind }: { kind: keyof typeof refKinds }) {
  const k = refKinds[kind];
  return (
    <Form n={k.n} label={k.label} nav="Payment history">
      <div className="flex flex-col gap-1 rounded-[8px] bg-ink p-4 text-primary-foreground">
        <span className="text-[11px] font-medium text-primary-foreground/60">{k.who}</span>
        <span className="text-[16px] font-semibold">
          <NairaText>{k.reward}</NairaText>
        </span>
      </div>
      <Rows
        items={k.rows.map(([who, d, v, s, tone, sub]) => ({
          icon: kind === "agent" ? Gift : Receipt,
          t: /^[\d,]+$/.test(v) ? (
            <Price value={v} size="text-[15px]" className="block w-[120px] whitespace-nowrap" />
          ) : (
            <span className="block w-[140px] whitespace-nowrap text-[15px] font-semibold">{v}</span>
          ),
          s: `${d} · ${who} · ${sub}`,
          r: <Pill tone={tone as "success"}>{s}</Pill>,
        }))}
      />
      <Note>
        {kind === "agent"
          ? "Free months are subscription credit, not cash, and don't count toward the ₦35,000 monthly cap."
          : "Cash rewards count toward the ₦35,000 monthly cap. Minimum withdrawal is ₦5,000."}
      </Note>
    </Form>
  );
}
