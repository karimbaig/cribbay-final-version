import { usePreviewRole, GuestReviews } from "../revision";
import type { ReactNode } from "react";
import {
  Users,
  Gem,
  Megaphone,
  BarChart3,
  BellRing,
  Lock,
  CreditCard,
  Landmark,
  Plus,
  BadgeCheck,
  CircleX,
  Receipt,
  Link2,
  Gift,
  X,
  Copy,
  Share2,
  Hourglass,
  Calendar,
  Building2,
  ChevronDown,
  TriangleAlert,
  Pencil,
  ShieldCheck,
  Wallet,
  Star,
  Info,
  Eye,
  MousePointerClick,
  MessageSquare,
  MessageCircle,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { listings } from "@/lib/listings";
import { Avatar } from "@/components/kit/ui";
import { canSubscribe } from "@/lib/account-role";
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
  IdVerified,
  ProBadge,
  NairaText,
  Eyebrow,
  roleCtx,
  useD,
  pad,
  type WebRole,
} from "./kit";
import {
  AccountPage,
  DashPage,
  Result,
  Modal,
  Note,
  Rows,
  KV,
  Seg,
  Chip,
  Pill,
  ListRow,
  Panel,
  Bars,
  MiniStat,
  Stars,
} from "./frames";
import { PlanCards, Compare, leadNote } from "./public";
import { Messages } from "./f06";

const [l1, l2, l3] = listings;
const mc = (
  <span className="flex items-center gap-2">
    <PayLogos only={["mastercard"]} />
    Mastercard •• 2041
  </span>
);

/* ---------- Flow 12 · Subscriptions (Yearly agents and Service providers only) ---------- */
const plan = { user: "yearly" as WebRole, active: "Plan · Pro" };
function Plans({ yearly, provider = false }: { yearly?: boolean; provider?: boolean }) {
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      title="Choose a plan"
      sub="For yearly agents and service providers. Cancel anytime."
      foot={
        <a href={provider ? "#providerSubCheckout" : "#subCheckout"}>
          <B>Continue with Pro</B>
        </a>
      }
    >
      <Seg items={["Monthly", "Yearly · save 20%"]} at={yearly ? 1 : 0} />
      <PlanCards {...(yearly ? { yearly } : {})} />
      <P className="text-[15px] leading-6">{leadNote}</P>
      {yearly ? (
        <KV
          rows={[
            [
              <span key="a">
                12 months at <Price value="3,700" size="text-[15px]" />
              </span>,
              <Price key="b" value="44,400" size="text-[15px]" />,
            ],
            [
              "Save 20% yearly",
              <span key="c">
                − <Price value="8,880" size="text-[15px]" />
              </span>,
            ],
            [
              "Monthly equivalent",
              <span key="d">
                ≈ <Price value="2,960" size="text-[15px]" />
                /mo
              </span>,
            ],
          ]}
          total={["Due today", <Price key="t" value="35,520" size="text-[20px]" />]}
        />
      ) : (
        <Compare />
      )}
    </AccountPage>
  );
}
function PlansAll({ provider = false }: { provider?: boolean }) {
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      crumb="Plan · Compare plans"
      title="Compare plans"
      foot={
        <a href={provider ? "#providerSubCheckout" : "#subCheckout"}>
          <B>Continue with Pro</B>
        </a>
      }
    >
      <Card className="flex items-center justify-between">
        <span className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-[18px] font-semibold text-ink">
            Pro plan <ProBadge size="sm" />
          </span>
          <span className="text-[14px] text-stone">Everything in Basic, plus</span>
        </span>
        <Price value="3,700" period="/mo" size="text-[24px]" />
      </Card>
      <Compare all />
    </AccountPage>
  );
}
function PlanDetail({ provider = false }: { provider?: boolean }) {
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      crumb="Plan · Pro plan"
      title="Pro plan"
      side={
        <>
          <Panel
            k="Pro"
            v={
              <Price
                value="3,700"
                period="/month"
                size="text-[40px]"
                className="text-primary-foreground"
              />
            }
            sub="Cancel anytime. Renews 13 Dec."
          />
          <B className="w-full">
            Upgrade for{" "}
            <Price value="3,700" size="text-[16px]" className="text-primary-foreground" />
            /mo
          </B>
        </>
      }
    >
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
    </AccountPage>
  );
}
function SubCheckout({ provider = false }: { provider?: boolean }) {
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      crumb="Plan · Upgrade"
      title="Upgrade"
      side={
        <>
          <KV
            rows={[
              ["Pro plan · monthly", <Price key="a" value="3,700" size="text-[15px]" />],
              ["Billed", "Monthly · cancel anytime"],
            ]}
            total={["Due today", <Price key="t" value="3,700" size="text-[20px]" />]}
          />
          <a href={provider ? "#providerSubSuccess" : "#subSuccess"}>
            <B icon={Lock} className="w-full">
              Pay <Price value="3,700" size="text-[16px]" className="text-primary-foreground" />
            </B>
          </a>
          <Paystack>Secured by</Paystack>
          <span className="text-center text-[13px] text-stone">Renews monthly</span>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <Choice
          icon={CreditCard}
          t="Mastercard •• 2041"
          s="Expires 08/28"
          on
          right={<PayLogos only={["mastercard"]} />}
        />
        <Choice icon={Landmark} t="Bank transfer" />
        <Choice icon={Plus} t="Add a new card" right={<PayLogos />} />
      </div>
    </AccountPage>
  );
}
function SubActive({ provider = false }: { provider?: boolean }) {
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      title="Subscription"
      side={
        <Grid d={1} t={2}>
          <MiniStat v="18" k="Leads this month" />
          <MiniStat v={provider ? "0" : "1"} k="Free Pro months" />
        </Grid>
      }
    >
      <div className="flex flex-col gap-6 rounded-[8px] bg-ink p-7 text-primary-foreground">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[20px] font-semibold">
            <Gem className="size-5" />
            Pro
          </span>
          <span className="rounded-[4px] bg-success px-2.5 py-1 text-[12px] font-semibold">
            Active
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span className="text-[15px] text-primary-foreground/70">Renews 13 Dec 2026</span>
          <Price
            value="3,700"
            period="/mo"
            size="text-[28px]"
            className="text-primary-foreground"
          />
        </div>
      </div>
      <Rows
        items={[
          { icon: CreditCard, t: "Payment method", s: "Mastercard •• 2041" },
          {
            icon: Receipt,
            t: <a href={provider ? "#providerSubHistory" : "#subHistory"}>Payment history</a>,
          },
          {
            icon: Link2,
            t: <a href={provider ? "#providerBadge" : "#proProfile"}>Pro profile page</a>,
            s: provider ? "cribbay.app/okafor" : "cribbay.app/keystone",
          },
          {
            icon: Gift,
            t: <a href={provider ? "#providerSubCredit" : "#subCredit"}>Subscription credit</a>,
            s: provider ? "Plan credits" : "From agent referrals",
          },
          { icon: X, t: "Cancel subscription", danger: true },
        ]}
      />
    </AccountPage>
  );
}
function SubHistory({ provider = false }: { provider?: boolean }) {
  const r: [string, string, string, "success" | "error", string][] = [
    ["13 Nov 2026", "0", "Free month", "success", "Agent referral"],
    ["13 Oct 2026", "3,700", "Paid", "success", "Mastercard •• 2041"],
    ["13 Sep 2026", "3,700", "Failed", "error", "Retried 14 Sep"],
    ["14 Sep 2026", "3,700", "Paid", "success", "Bank transfer"],
  ];
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      crumb="Plan · Payment history"
      title="Payment history"
      narrow
    >
      <Rows
        items={(provider ? r.slice(1) : r).map(([dt, v, s, tone, sub]) => ({
          icon: Receipt,
          t: <Price value={v} size="text-[16px]" className="whitespace-nowrap" />,
          s: `${dt} · ${sub}`,
          r: <Pill tone={tone}>{s}</Pill>,
        }))}
      />
    </AccountPage>
  );
}
function SubCredit({ provider = false }: { provider?: boolean }) {
  const m = (x: string, c: string) => (
    <span className={cn("text-[15px] font-semibold", c)}>{x}</span>
  );
  if (provider)
    return (
      <AccountPage user="provider" active="Plan · Pro" title="Subscription credit">
        <Panel k="Available credit" v="0 months" />
        <P>No credits applied.</P>
      </AccountPage>
    );
  return (
    <AccountPage
      {...plan}
      user={provider ? "provider" : "yearly"}
      crumb="Plan · Subscription credit"
      title="Subscription credit"
      narrow
    >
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
            r: m("+1 month", "text-success"),
          },
          {
            t: "Applied to Pro renewal",
            s: "13 Oct · invoice credit",
            r: m("−1 month", "text-stone"),
          },
        ]}
      />
    </AccountPage>
  );
}
function ProProfile() {
  const d = useD();
  return (
    <Site user="yearly" search="none" foot={false}>
      <section
        className={cn(
          "grid items-start gap-14 bg-background py-12",
          pad(d),
          d ? "grid-cols-[380px_minmax(0,1fr)]" : "",
        )}
      >
        <aside className="flex flex-col gap-5 rounded-[8px] border border-hairline bg-background p-7 shadow-float">
          <Avatar initials="KR" size={72} />
          <div className="flex flex-col gap-1">
            <H2 className="text-[26px] leading-[34px]">Keystone Realty</H2>
            <span className="text-[15px] text-stone">Adaeze Kalu · Agent · Lekki, Lagos</span>
          </div>
          <div className="flex items-center gap-2">
            <IdVerified />
            <ProBadge />
          </div>
          <P className="text-[15px] leading-6">
            Family homes and serviced flats across Lekki and Ikoyi. Viewings within 48 hours.
          </P>
          <div className="grid grid-cols-3 rounded-[8px] border border-hairline">
            {[
              ["4.9", "Rating"],
              ["32", "Reviews"],
              ["9", "Listings"],
            ].map(([v, k], i) => (
              <div
                key={k}
                className={cn("flex flex-col gap-1 p-4", i > 0 && "border-l border-hairline")}
              >
                <span className="tnum font-price text-[22px] font-semibold text-ink">{v}</span>
                <span className="text-[13px] text-stone">{k}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip icon={MessageCircle}>WhatsApp</Chip>
            <Chip icon={Share2}>Instagram</Chip>
            <Chip icon={Link2}>Website</Chip>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-hairline pt-5">
            <B v="line" icon={Link2}>
              Copy link
            </B>
            <B icon={Share2}>Share profile</B>
          </div>
        </aside>
        <div className="flex min-w-0 flex-col gap-10">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <H3 className="text-[22px]">Listings</H3>
              <span className="text-[15px] font-semibold underline underline-offset-4">
                See all 9
              </span>
            </div>
            <Grid d={3} t={2} gap="gap-x-6 gap-y-10">
              {[l1, l2, l3].map((l) => (
                <PropCard key={l.id} l={l} pro />
              ))}
            </Grid>
          </div>
          <div className="flex flex-col gap-4 border-t border-hairline pt-8">
            <H3 className="text-[22px]">Reviews</H3>
            <Card className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Stars size="size-4" />
                <span className="text-[15px] font-semibold text-ink">Tunde A.</span>
              </div>
              <P className="text-ink">"Quick replies and the flat was exactly as shown."</P>
            </Card>
          </div>
        </div>
      </section>
    </Site>
  );
}
function ProListing() {
  const d = useD();
  return (
    <Site user="tenant" q="Lekki" foot={false}>
      <section className={cn("flex min-h-[760px] flex-col gap-8 bg-background py-10", pad(d))}>
        <div className="flex flex-col gap-2">
          <Eyebrow>Search results</Eyebrow>
          <H2>Homes in Lekki</H2>
        </div>
        <div className="max-w-[720px]">
          <Note icon={Info}>
            The ID verified mark belongs to the person. The Pro badge shows they're on the paid
            plan.
          </Note>
        </div>
        <Grid d={4} t={2} gap="gap-x-6 gap-y-10">
          <PropCard l={l3} pro tags={["Priority"]} />
          <PropCard l={l1} />
          <PropCard l={l2} />
          <PropCard l={listings[3]} />
        </Grid>
      </section>
    </Site>
  );
}

/* ---------- Flow 13 · Referrals & earnings ---------- */
const ref = (user: WebRole) => ({ user, active: "Refer & earn" });
function Referrals({ low, user = "tenant" }: { low?: boolean; user?: WebRole }) {
  const eligible = canSubscribe(roleCtx[user]);
  const cell = (k: string, v: string, cls?: string) => (
    <div className={cn("flex min-w-0 flex-col gap-2 p-5", cls)}>
      <span className="text-[14px] text-primary-foreground/60">{k}</span>
      <Price value={v} size="text-[24px]" className="whitespace-nowrap text-primary-foreground" />
    </div>
  );
  return (
    <AccountPage
      {...ref(user)}
      title="Invite and earn"
      side={
        <>
          <Card className="flex flex-col gap-4">
            <Eyebrow>Your link</Eyebrow>
            <div className="flex items-center gap-3">
              <span className="flex h-12 min-w-0 flex-1 items-center truncate rounded-[6px] bg-paper px-4 text-[15px] font-semibold text-ink">
                cribbay.app/r/tunde24
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-[6px] border border-hairline">
                <Copy className="size-5" />
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-[6px] bg-ink text-primary-foreground">
                <Share2 className="size-5" />
              </span>
            </div>
          </Card>
          <Rows
            items={[
              { icon: Gift, t: "How rewards work" },
              { icon: Users, t: "Referral history" },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col rounded-[8px] bg-ink text-primary-foreground">
        <div className="grid grid-cols-3">
          {cell("Pending", "6,000")}
          {cell("Available", low ? "3,000" : "12,500", "border-l border-background/15")}
          {cell("Total earned", low ? "9,000" : "18,500", "border-l border-background/15")}
        </div>
        <div className="flex flex-wrap items-center gap-5 border-t border-background/15 p-6">
          <span
            aria-disabled={low || undefined}
            className={cn(
              "inline-flex h-12 items-center rounded-[6px] bg-background px-7 text-[16px] font-semibold text-ink",
              low && "opacity-40",
            )}
          >
            Withdraw
          </span>
          <span className="text-[14px] text-primary-foreground/75">
            {low ? (
              <>
                Withdraw unlocks at{" "}
                <Price value="5,000" size="text-[14px]" className="text-primary-foreground" />{" "}
                available. You need{" "}
                <Price value="2,000" size="text-[14px]" className="text-primary-foreground" /> more.
              </>
            ) : (
              <>
                Min withdrawal{" "}
                <Price value="5,000" size="text-[14px]" className="text-primary-foreground" /> ·
                Payouts are processed weekly
              </>
            )}
          </span>
        </div>
      </div>
      {eligible && (
        <Card className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-primary-soft text-primary">
            <Gem className="size-6" />
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-[16px] font-semibold text-ink">Free Pro credits</span>
            <span className="text-[14px] text-stone">Separate from cash cap</span>
          </span>
          <span className="text-[16px] font-semibold text-ink">1 free month</span>
        </Card>
      )}
      <Card className="flex flex-col gap-4">
        <div className="flex items-center justify-between text-[15px]">
          <span className="font-semibold text-ink">Monthly cap</span>
          <span className="text-stone">
            <Price value="18,500" size="text-[15px]" /> of{" "}
            <Price value="35,000" size="text-[15px]" /> this month
          </span>
        </div>
        <span className="h-2 rounded-full bg-hairline">
          <span className="block h-full w-[53%] rounded-full bg-ink" />
        </span>
      </Card>
    </AccountPage>
  );
}
function ReferralHistory() {
  const r: [string, string, string, ReactNode, string, "success" | "wait" | "muted"][] = [
    [
      "Kemi Ojo",
      "Host booking · #BK-7720 (3 nights)",
      "12 Nov",
      <Price key="a" value="1,500" size="text-[16px]" />,
      "Pending · 9d left",
      "wait",
    ],
    [
      "Sola B.",
      "Tenant shortlet · #BK-7614 (4 nights)",
      "6 Nov",
      <Price key="b" value="1,000" size="text-[16px]" />,
      "Available",
      "success",
    ],
    [
      "Ifeanyi M.",
      "Agent subscribed to Pro",
      "2 Nov",
      <Price key="c" value="700" size="text-[16px]" />,
      "Paid",
      "success",
    ],
    ["Dayo A.", "Signed up · ID pending", "28 Oct", null, "Waiting", "muted"],
  ];
  return (
    <AccountPage {...ref("tenant")} crumb="Refer & earn · Referrals" title="Referral history">
      <Seg items={["All", "Pending", "Available", "Paid"]} />
      <Card p={false} className="divide-y divide-hairline">
        {r.map(([n, s, dt, v, st, tone]) => (
          <div key={n} className="flex items-center gap-4 px-5 py-4">
            <Avatar
              initials={n
                .split(" ")
                .map((x) => x[0])
                .join("")}
              size={44}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-ink">{n}</span>
              <span className="truncate text-[14px] text-stone">{s}</span>
              <span className="text-[13px] text-stone">{dt}</span>
            </div>
            <div className="flex items-center gap-4">
              {v ?? <span className="text-stone">—</span>}
              <Pill tone={tone}>{st}</Pill>
            </div>
          </div>
        ))}
      </Card>
    </AccountPage>
  );
}
const rewards: [typeof Users, string, ReactNode, string, string][] = [
  [
    BadgeCheck,
    "Agent or service provider subscribes",
    <Price key="a" value="700" size="text-[17px]" />,
    "Tenants invite an agent or provider who signs up, verifies ID and subscribes to Pro.",
    "Fixed ₦700 once per person after first Pro payment. Pending 14 days.",
  ],
  [
    Gift,
    "Agent refers another agent",
    <span key="b" className="text-[16px] font-semibold text-ink">
      1 free month
    </span>,
    "Yearly agents invite another Yearly agent who signs up, verifies ID and subscribes to Pro.",
    "1 free Pro month (credit, not cash; outside cap). Not for providers.",
  ],
  [
    Calendar,
    "Tenant books a shortlet",
    <Price key="c" value="1,000" size="text-[17px]" />,
    "Invite a tenant who verifies ID and books a shortlet of ₦80,000 or more.",
    "₦1,000 per booking (first 3 bookings). Below ₦80,000 earns nothing. Pending 14 days.",
  ],
  [
    Building2,
    "Host gets bookings",
    <span key="d" className="text-[16px] font-semibold text-ink">
      Per booking
    </span>,
    "Invite a Shortlet agent who verifies ID and documents and lists a shortlet.",
    "Earned on their first 10 completed bookings. Credited after check-in; pending 14 days.",
  ],
];
function RewardInfo({ open = 0, user = "yearly" }: { open?: number; user?: WebRole }) {
  const eligible = canSubscribe(roleCtx[user]);
  const step = (n: number, b: string, t: string) => (
    <div className="flex gap-3">
      <span className="tnum grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[12px] font-semibold text-primary-foreground">
        {n}
      </span>
      <p className="text-[14px] leading-6 text-stone">
        <b className="text-ink">{b}</b> <NairaText>{t}</NairaText>
      </p>
    </div>
  );
  return (
    <AccountPage
      {...ref(user)}
      crumb="Refer & earn · How rewards work"
      title="How rewards work"
      side={
        <Card className="flex flex-col gap-5">
          <span className="flex items-center gap-2 text-[16px] font-semibold text-ink">
            <Hourglass className="size-5 text-stone" />
            General rules
          </span>
          <div className="flex flex-col gap-2">
            <span className="relative h-2 rounded-full bg-hairline">
              <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-warning" />
              <span className="absolute inset-y-0 right-0 w-1/2 rounded-r-full bg-success" />
            </span>
            <span className="flex justify-between text-[12px] font-semibold text-stone">
              <span>Earned</span>
              <span>Day 7</span>
              <span>Day 14: Available</span>
            </span>
          </div>
          <ul className="flex flex-col gap-3 text-[14px] leading-6 text-stone">
            <li>• 14-day hold on all new cash rewards before withdrawal.</li>
            <li>
              • Monthly cap <Price value="35,000" size="text-[14px]" /> (excess releases next month;
              free Pro months excluded).
            </li>
            <li>
              • Min withdrawal <Price value="5,000" size="text-[14px]" /> · Payouts are processed
              weekly.
            </li>
            <li>• Rewards are per person you refer.</li>
            <li>
              • Paid only after ID check and first payment or booking; abuse forfeits rewards.
            </li>
          </ul>
        </Card>
      }
    >
      <div className="flex flex-col gap-3">
        {rewards.map(([I, t, v, how, when], i) => {
          if (!eligible && i === 1) return null;
          const on = i === open;
          return (
            <div
              key={t}
              data-selected={on ? "true" : undefined}
              className={cn(
                "flex flex-col rounded-[8px] border-2 bg-background",
                on ? "border-ink" : "border-hairline",
              )}
            >
              <div className="flex items-center gap-4 p-5">
                <span
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-[6px]",
                    on ? "bg-ink text-primary-foreground" : "bg-paper text-ink",
                  )}
                >
                  <I className="size-5" />
                </span>
                <span className="min-w-0 flex-1 text-[16px] font-semibold text-ink">{t}</span>
                {v}
                <ChevronDown className={cn("size-5 text-stone", on && "rotate-180")} />
              </div>
              {on && (
                <div className="flex flex-col gap-3 border-t border-hairline p-5">
                  {step(1, "What they do.", how)}
                  {step(2, "When you're paid.", when)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AccountPage>
  );
}
function BankAccounts() {
  const row = (n: string, right: ReactNode) => (
    <Card className="flex items-center gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-[8px] bg-paper text-ink">
        <Landmark className="size-6" />
      </span>
      <span className="flex flex-1 flex-col">
        <span className="text-[16px] font-semibold text-ink">{n}</span>
        <span className="text-[13px] text-stone">TUNDE ADEYEMI</span>
      </span>
      {right}
    </Card>
  );
  return (
    <AccountPage
      {...ref("tenant")}
      crumb="Refer & earn · Bank accounts"
      title="Bank accounts"
      narrow
      foot={
        <B v="line" icon={Plus}>
          Add bank account
        </B>
      }
    >
      {row("GTBank •• 4471", <Pill tone="info">Default</Pill>)}
      {row("Kuda •• 0912", <Pencil className="size-5 text-stone" />)}
      <Note icon={ShieldCheck}>Accounts must be in your verified name.</Note>
    </AccountPage>
  );
}
function Withdraw({ error }: { error?: boolean }) {
  return (
    <AccountPage
      {...ref("tenant")}
      crumb="Refer & earn · Withdraw"
      title="Withdraw"
      narrow
      foot={<B className={cn(error && "opacity-40")}>Withdraw</B>}
    >
      <div
        className={cn(
          "flex flex-col items-center gap-2 rounded-[8px] border-2 bg-background py-10",
          error ? "border-destructive" : "border-primary",
        )}
      >
        <Eyebrow>Amount</Eyebrow>
        <Price value={error ? "3,000" : "12,500"} size="text-[52px]" />
        {error ? (
          <span className="text-[14px] font-semibold text-destructive">
            Minimum withdrawal is{" "}
            <Price value="5,000" size="text-[14px]" className="text-destructive" />
          </span>
        ) : (
          <span className="text-[14px] text-stone">
            Available <Price value="12,500" size="text-[14px]" />
          </span>
        )}
      </div>
      <div className="flex gap-2">
        {["5,000", "10,000", "Max"].map((v, i) => (
          <Chip key={v} on={!error && i === 2}>
            {v === "Max" ? v : <Price value={v} size="text-[14px]" />}
          </Chip>
        ))}
      </div>
      <Rows items={[{ icon: Landmark, t: "GTBank •• 4471", s: "TUNDE ADEYEMI" }]} />
      <Note>Payouts are processed weekly to your verified bank account.</Note>
    </AccountPage>
  );
}
function WithdrawHistory() {
  const r: [string, string, string, "wait" | "success" | "error"][] = [
    ["13 Nov", "12,500", "Processing", "wait"],
    ["28 Oct", "8,000", "Paid", "success"],
    ["10 Oct", "5,000", "Paid", "success"],
    ["2 Oct", "6,500", "Reversed", "error"],
  ];
  return (
    <AccountPage {...ref("tenant")} crumb="Refer & earn · Withdrawals" title="Withdrawals" narrow>
      <Rows
        items={r.map(([dt, v, s, tone]) => ({
          icon: Wallet,
          t: <Price value={v} size="text-[16px]" className="whitespace-nowrap" />,
          s: `${dt} · GTBank •• 4471`,
          r: <Pill tone={tone}>{s}</Pill>,
        }))}
      />
      <Note>Reversed transfers return to your available balance automatically.</Note>
    </AccountPage>
  );
}
const refKinds = {
  sub: {
    who: "Any user who refers an agent or service provider",
    reward: "₦700 per Pro subscription",
    rows: [
      ["Chidi N. · agent", "12 Nov", "700", "Pending", "wait", "14-day hold · releases 26 Nov"],
      ["Bola A. · cleaner", "2 Nov", "700", "Available", "success", "Hold released 16 Nov"],
      ["Kemi O. · agent", "18 Oct", "700", "Withdrawn", "info", "Sent to GTBank •• 4471"],
    ],
  },
  agent: {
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
    who: "Any user who refers a tenant",
    reward: "₦1,000 per completed shortlet booking",
    rows: [
      ["Ngozi K. · tenant", "10 Nov", "1,000", "Pending", "wait", "14-day hold · after check-out"],
      ["Tobi L. · tenant", "25 Oct", "1,000", "Available", "success", "Hold released 8 Nov"],
      ["Musa I. · tenant", "4 Oct", "0", "Cancelled", "error", "Booking cancelled · no reward"],
    ],
  },
  host: {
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
function RefPay({ kind }: { kind: keyof typeof refKinds }) {
  const k = refKinds[kind];
  return (
    <AccountPage
      {...ref(kind === "agent" ? "yearly" : "tenant")}
      crumb="Refer & earn · Payment history"
      title="Payment history"
      narrow
    >
      <Card className="flex flex-col gap-1 bg-paper">
        <span className="text-[14px] text-stone">{k.who}</span>
        <span className="text-[17px] font-semibold text-ink">
          <NairaText>{k.reward}</NairaText>
        </span>
      </Card>
      <Rows
        items={k.rows.map(([who, dt, v, s, tone, sub]) => ({
          icon: kind === "agent" ? Gift : Receipt,
          t: /^[\d,]+$/.test(v) ? (
            <Price value={v} size="text-[16px]" className="whitespace-nowrap" />
          ) : (
            <span className="whitespace-nowrap">{v}</span>
          ),
          s: <NairaText>{`${dt} · ${who} · ${sub}`}</NairaText>,
          r: <Pill tone={tone}>{s}</Pill>,
        }))}
      />
      <Note>
        <NairaText>
          {kind === "agent"
            ? "Free months are subscription credit, not cash, and don't count toward the ₦35,000 monthly cap."
            : "Cash rewards count toward the ₦35,000 monthly cap. Minimum withdrawal is ₦5,000."}
        </NairaText>
      </Note>
    </AccountPage>
  );
}

/* ---------- Flow 14 · Reviews & ratings ---------- */
function WriteReview({ agent }: { agent?: boolean }) {
  const tags = agent
    ? ["Paid on time", "Kept it clean", "Respectful", "Good communication"]
    : ["Accurate listing", "Responsive", "Fair fees", "Easy viewing"];
  return (
    <AccountPage
      user={agent ? "yearly" : "tenant"}
      active="Reviews"
      crumb="Reviews · Write a review"
      title="Review"
      narrow
      foot={<B>Submit review</B>}
    >
      <Card className="flex items-center gap-5">
        <Avatar initials={agent ? "TA" : "OB"} size={56} />
        <span className="flex flex-col gap-1">
          <span className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
            {agent ? "How was your tenant?" : "How was your agent?"}
          </span>
          <span className="text-[15px] text-stone">
            {agent ? "Tunde Adeyemi" : "Olumide Bakare"}
          </span>
        </span>
      </Card>
      <div className="flex items-center gap-4">
        <Stars n={4} size="size-10" />
        <span className="text-[17px] font-semibold text-ink">Good</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <Chip key={t} on={i < 2}>
            {t}
          </Chip>
        ))}
      </div>
      <F
        label="Your review"
        value={
          agent
            ? "Tunde paid on time and left the flat in great shape."
            : "The duplex matched the photos and Olumide was quick to fix the gate."
        }
        area
      />
    </AccountPage>
  );
}
function ReviewsReceived() {
  return (
    <AccountPage user={usePreviewRole() ?? "yearly"} active="Reviews" title="My reviews">
      <h2 className="text-lg font-semibold">Reviews as a host</h2>
      <Card className="flex items-center gap-6">
        <span className="tnum font-price text-[56px] font-semibold leading-none tracking-[-0.03em] text-ink">
          4.8
        </span>
        <span className="flex flex-col gap-2">
          <Stars />
          <span className="text-[14px] text-stone">From 34 renters</span>
        </span>
      </Card>
      <Seg items={["Received", "Written", "Pending"]} />
      <Grid d={2} t={1}>
        {(
          [
            [
              "TA",
              "Tunde A.",
              "Responsive and honest about the fees. Smooth move-in.",
              "Published",
              "success",
              5,
            ],
            ["CN", "Chioma N.", "Water pressure was low on the top floor.", "In review", "wait", 3],
          ] as const
        ).map(([i, n, t, s, tone, st]) => (
          <Card key={n} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar initials={i} size={40} />
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-[15px] font-semibold text-ink">{n}</span>
                <Stars size="size-3.5" n={st} />
              </span>
              <Pill tone={tone}>{s}</Pill>
            </div>
            <P className="text-[15px] leading-6 text-ink">{t}</P>
            <span className="text-[14px] font-semibold text-primary">Reply publicly</span>
          </Card>
        ))}
      </Grid>
      <GuestReviews />
    </AccountPage>
  );
}

/* ---------- Flow 15 · Sponsored listings & promotions ---------- */
const promo = { role: "yearly" as WebRole, active: "Promotions" };
function PromoteSelect() {
  return (
    <DashPage
      {...promo}
      crumb="Promote"
      title="What do you want to promote?"
      narrow
      foot={<B>Next</B>}
    >
      <Seg items={["Listings", "Provider profile"]} />
      <div className="flex flex-col gap-3">
        {[l1, l2, l3].map((l, i) => (
          <div
            key={l.id}
            data-selected={i === 0 ? "true" : undefined}
            className={cn(
              "flex items-center gap-4 rounded-[8px] border-2 bg-background p-3 pr-5",
              i === 0 ? "border-ink bg-primary-soft" : "border-hairline",
            )}
          >
            <img src={l.image} alt="" className="size-[72px] rounded-[6px] object-cover" />
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="truncate text-[15px] font-semibold text-ink">{l.title}</span>
              <span className="tnum text-[13px] text-stone">
                {[842, 516, 230][i]} views · 14 days
              </span>
            </span>
            <span
              className={cn(
                "grid size-6 place-items-center rounded-full border-2",
                i === 0 ? "border-ink bg-ink text-primary-foreground" : "border-stone/40",
              )}
            >
              {i === 0 && <Check className="size-3.5" strokeWidth={3} />}
            </span>
          </div>
        ))}
      </div>
    </DashPage>
  );
}
function PromoteDuration() {
  return (
    <DashPage
      {...promo}
      crumb="Promote"
      title="How long?"
      sub="Sponsored listings appear first in matching searches."
      narrow
      foot={
        <>
          <span className="mr-4 flex flex-col">
            <Price value="12,000" size="text-[22px]" />
            <span className="text-[13px] text-stone">14 days</span>
          </span>
          <B>Review</B>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <Choice
          icon={Calendar}
          t="7 days"
          s="About 1,500 extra views"
          right={<Price value="7,000" size="text-[17px]" />}
        />
        <Choice
          icon={Calendar}
          t="14 days"
          s="About 3,400 extra views"
          right={<Price value="12,000" size="text-[17px]" />}
          on
        />
        <Choice
          icon={Calendar}
          t="30 days"
          s="About 8,000 extra views"
          right={<Price value="22,000" size="text-[17px]" />}
        />
      </div>
    </DashPage>
  );
}
function PromoteSummary() {
  return (
    <DashPage
      {...promo}
      crumb="Promote"
      title="Checkout"
      side={
        <>
          <KV
            rows={[
              ["Campaign", "14 days · 14 – 28 Nov"],
              ["Shown in", "Lekki, Victoria Island, Ikoyi"],
              ["Payment", mc],
            ]}
            total={["Total", <Price key="t" value="12,000" size="text-[20px]" />]}
          />
          <B icon={Lock} className="w-full">
            Pay <Price value="12,000" size="text-[16px]" className="text-primary-foreground" />
          </B>
          <Paystack />
        </>
      }
    >
      <div className="max-w-[360px]">
        <PropCard l={l1} sponsored />
      </div>
    </DashPage>
  );
}
function Campaign() {
  return (
    <DashPage
      {...promo}
      crumb="Promotions"
      title="Campaign"
      side={
        <Rows
          items={[
            { t: "Pause campaign" },
            { t: "Extend by 7 days", s: <Price value="7,000" size="text-[13px]" /> },
          ]}
        />
      }
    >
      <ListRow
        img={l1.image}
        t="4-Bed Semi-Detached Duplex"
        s="Day 7 of 14 · ends 28 Nov"
        right={<Pill tone="success">Running</Pill>}
      />
      <span className="h-2 rounded-full bg-hairline">
        <span className="block h-full w-1/2 rounded-full bg-success" />
      </span>
      <Panel k="Views from sponsorship" v="1,962">
        <Bars v={[40, 55, 48, 70, 82, 76, 90]} hi={6} ink h={120} />
      </Panel>
      <Grid d={3} t={3}>
        <MiniStat icon={Eye} v="1.9k" k="Views" />
        <MiniStat icon={MousePointerClick} v="214" k="Clicks" />
        <MiniStat icon={MessageSquare} v="9" k="Enquiries" />
      </Grid>
    </DashPage>
  );
}

type Map = Record<string, [string, ReactNode]>;
export const s12: Map = {
  plans: ["Subscription plans · monthly", <Plans key="a" />],
  plansYearly: ["Subscription plans · yearly price", <Plans key="b" yearly />],
  plansAll: ["Subscription plans · all Pro benefits", <PlansAll key="c" />],
  planDetail: ["Pro plan details", <PlanDetail key="d" />],
  subCheckout: ["Upgrade · Paystack checkout", <SubCheckout key="e" />],
  subSuccess: [
    "Subscription · success",
    <Result
      key="f"
      user="yearly"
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
          ["Paid", <Price key="p" value="3,700" size="text-[15px]" />],
          ["Next renewal", "13 Dec 2026"],
        ]}
      />
    </Result>,
  ],
  subFailed: [
    "Subscription · failed",
    <Result
      key="g"
      user="yearly"
      tone="error"
      icon={CircleX}
      title="Upgrade didn't go through"
      text="The card was declined. You're still on Basic and nothing was charged."
      primary="Try again"
      secondary="Use another card"
    />,
  ],
  subActive: ["Active subscription", <SubActive key="h" />],
  subHistory: ["Subscription · payment records", <SubHistory key="i" />],
  subCredit: ["Subscription credit · agent referrals", <SubCredit key="j" />],
  proProfile: ["Pro profile page · shareable", <ProProfile key="k" />],
  proListing: ["Pro badge · listing card", <ProListing key="l" />],
  proChat: ["Pro badge · chat", <Messages key="m" open pro />],
};
export const s13: Map = {
  referrals: ["Referral dashboard", <Referrals key="a" user="yearly" />],
  referralsShortlet: ["Referral dashboard · Shortlet agent", <Referrals key="b" user="shortlet" />],
  rewardShortletAccount: [
    "Reward details · Shortlet agent account",
    <RewardInfo key="c" user="shortlet" open={3} />,
  ],
  referralsLow: ["Referral dashboard · below minimum", <Referrals key="d" user="yearly" low />],
  referralHistory: ["Referral history", <ReferralHistory key="e" />],
  rewardInfo: ["Reward details & 14-day hold", <RewardInfo key="f" />],
  rewardAgent: ["Reward details · agent referral open", <RewardInfo key="g" open={1} />],
  rewardShortlet: ["Reward details · shortlet booking open", <RewardInfo key="h" open={2} />],
  rewardHost: ["Reward details · host bookings open", <RewardInfo key="i" open={3} />],
  rewardCap: [
    "Monthly reward cap reached",
    <Modal key="j" top={170} w={480} behind={<Referrals user="yearly" />}>
      <span className="grid size-16 place-items-center rounded-[8px] bg-warning-soft text-warning">
        <TriangleAlert className="size-8" strokeWidth={1.6} />
      </span>
      <div className="flex flex-col gap-2">
        <H3 className="text-[24px] leading-[32px]">Monthly limit reached</H3>
        <P className="text-[15px] leading-6">
          You've earned the <Price value="35,000" size="text-[15px]" /> maximum for November. New
          referrals still count and pay from 1 December.
        </P>
      </div>
      <B className="w-full">Got it</B>
    </Modal>,
  ],
  bankAccounts: ["Saved bank accounts", <BankAccounts key="k" />],
  withdraw: ["Withdrawal request", <Withdraw key="l" />],
  withdrawError: ["Withdrawal · minimum not met", <Withdraw key="m" error />],
  withdrawDone: [
    "Withdrawal confirmed",
    <Result
      key="n"
      tone="success"
      title="Withdrawal requested"
      text="Payouts are processed weekly. You'll get a notification once your transfer is sent."
      primary="Done"
      secondary="View history"
    >
      <KV
        rows={[
          ["Amount", <Price key="a" value="12,500" size="text-[15px]" />],
          ["To", "GTBank •• 4471"],
          ["Reference", "WD-40218"],
        ]}
      />
    </Result>,
  ],
  withdrawHistory: ["Withdrawal history", <WithdrawHistory key="o" />],
  refPaySub: ["Payment history · agent or provider subscribes", <RefPay key="p" kind="sub" />],
  refPayAgent: ["Payment history · agent refers an agent", <RefPay key="q" kind="agent" />],
  refPayShortlet: ["Payment history · tenant books a shortlet", <RefPay key="r" kind="shortlet" />],
  refPayHost: ["Payment history · host gets bookings", <RefPay key="s" kind="host" />],
};
export const s14: Map = {
  writeReview: ["Write a review", <WriteReview key="a" />],
  writeReviewAgent: ["Review · agent rates tenant", <WriteReview key="b" agent />],
  reviewDone: [
    "Review submitted",
    <Result
      key="c"
      tone="success"
      icon={Star}
      title="Thanks for the review"
      text="It goes live after a quick check, usually within a few hours. Both reviews show once each side has written one."
      primary="Done"
    />,
  ],
  reviewsReceived: ["Reviews received", <ReviewsReceived key="d" />],
  reviewModeration: [
    "Review · moderation feedback",
    <Result
      key="e"
      tone="wait"
      icon={Info}
      title="Your review needs a change"
      text="Reviews can't include phone numbers or personal details. Edit it and we'll publish it right away."
      primary="Edit review"
      secondary="Delete review"
    >
      <div className="rounded-[8px] bg-paper p-5 text-[15px] leading-7 text-ink">
        "Great agent, call him on{" "}
        <span className="rounded-[4px] bg-warning-soft px-1.5 py-0.5 font-semibold text-warning">
          0803 ••• ••••
        </span>{" "}
        for viewings."
      </div>
    </Result>,
  ],
};
export const s15: Map = {
  promoteSelect: ["Promote · select listing", <PromoteSelect key="a" />],
  promoteDuration: ["Promote · duration & price", <PromoteDuration key="b" />],
  promoteSummary: ["Promote · summary & checkout", <PromoteSummary key="c" />],
  promoteResult: [
    "Advert payment · success",
    <Result
      key="d"
      shell="app"
      user="yearly"
      active="Promotions"
      tone="success"
      icon={Megaphone}
      title="Your listing is sponsored"
      text="It starts showing first in matching searches within 15 minutes."
      primary="View campaign"
      secondary="Done"
    />,
  ],
  promoteFailed: [
    "Advert payment · failed",
    <Result
      key="e"
      shell="app"
      user="yearly"
      active="Promotions"
      tone="error"
      icon={CircleX}
      title="Payment failed"
      text="We couldn't charge your card, so the campaign hasn't started."
      primary="Try again"
      secondary="Change payment method"
    />,
  ],
  campaign: ["Campaign status & performance", <Campaign key="f" />],
};
export const providerPlans: Map = {
  providerPlans: ["Provider · Choose a plan", <Plans provider />],
  providerPlansYearly: ["Provider · Yearly billing", <Plans yearly provider />],
  providerPlansAll: ["Provider · All benefits", <PlansAll provider />],
  providerPlanDetail: ["Provider · Plan details", <PlanDetail provider />],
  providerSubCheckout: ["Provider · Upgrade checkout", <SubCheckout provider />],
  providerSubActive: ["Provider · Active plan", <SubActive provider />],
  providerSubHistory: ["Provider · Payment history", <SubHistory provider />],
  providerSubCredit: ["Provider · Subscription credit", <SubCredit provider />],
  providerSubSuccess: [
    "Provider · You're on Pro",
    <Result
      user="provider"
      tone="success"
      title="You're on Pro"
      text="Your Pro badge is live. You can now respond to unlimited service requests."
      primary="See my requests"
      secondary="View receipt"
    />,
  ],
  providerSubFailed: [
    "Provider · Upgrade failed",
    <Result
      user="provider"
      tone="error"
      title="Upgrade failed"
      text="You are still on Basic. Nothing was charged."
      primary="Try again"
      secondary="Use another card"
    />,
  ],
};
