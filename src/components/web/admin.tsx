import { ReportQueue } from "../revision";
import { useState, type ReactNode } from "react";
import {
  Users,
  Building2,
  CalendarDays,
  ShieldCheck,
  CreditCard,
  Gift,
  Wallet,
  Download,
  Plus,
  FileText,
  Image as ImageIcon,
  Send,
  Smartphone,
  KeyRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { listings } from "@/lib/listings";
import { Logo, Avatar } from "@/components/kit/ui";
import {
  Site,
  Admin,
  Block,
  Table,
  Stat,
  S,
  B,
  F,
  Card,
  Grid,
  Ph,
  Who,
  Price,
  Tabs,
  Chips,
  Sw,
  Check as Tick,
  H2,
  P,
  useD,
  IdVerified,
  NairaText,
} from "./kit";

const N = (v: string) => <Price value={v} size="text-[14px]" className="font-medium" />;
const exp = (
  <B sm v="line" icon={Download}>
    Export
  </B>
);
const acts = (...xs: [string, "line" | "danger" | "success" | "ink"][]) => (
  <span className="flex gap-1.5">
    {xs.map(([t, v]) => (
      <B key={t} sm v={v}>
        {t}
      </B>
    ))}
  </span>
);

/* Admin access */
function AdminAuth({ children }: { children: ReactNode }) {
  const d = useD();
  return (
    <div
      className={cn(
        "relative flex min-h-[900px] items-center justify-center overflow-hidden bg-ink",
        d ? "py-20" : "py-16",
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--background) 1px, transparent 1px), linear-gradient(90deg, var(--background) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <Card className="relative flex w-[460px] flex-col gap-6 p-10 shadow-float">
        <span className="flex items-center gap-2.5">
          <Logo size={30} />
          <span className="text-[16px] font-bold uppercase tracking-[0.12em]">{brand.name}</span>
          <S tone="ink">Admin</S>
        </span>
        {children}
      </Card>
    </div>
  );
}
export const AdminLogin = () => (
  <AdminAuth>
    <div className="flex flex-col gap-2">
      <H2>Admin sign in</H2>
      <P className="text-[14px]">Staff accounts only.</P>
    </div>
    <F label="Work email" value="olumide.bello@cribbay.admin" />
    <F label="Password" value="••••••••••••" />
    <span className="flex justify-between">
      <Tick on>Remember this device</Tick>
      <span className="text-[14px] font-semibold text-primary">Forgot password?</span>
    </span>
    <B className="w-full">Continue</B>
  </AdminAuth>
);
export const AdminTwoFactor = () => (
  <AdminAuth>
    <span className="grid size-12 place-items-center rounded-[6px] bg-primary-soft text-primary">
      <Smartphone className="size-6" />
    </span>
    <div className="flex flex-col gap-2">
      <H2>Two-factor authentication</H2>
      <P className="text-[14px]">Enter the 6-digit code from your authenticator app.</P>
    </div>
    <div className="flex gap-2">
      {["4", "8", "1", "", "", ""].map((x, i) => (
        <span
          key={i}
          className={cn(
            "tnum grid h-14 flex-1 place-items-center rounded-[6px] border text-[22px] font-semibold",
            i === 3 ? "border-primary ring-2 ring-primary/15" : "border-hairline",
          )}
        >
          {x}
        </span>
      ))}
    </div>
    <B className="w-full">Verify</B>
    <span className="text-center text-[13px] text-stone">Use a backup code instead</span>
  </AdminAuth>
);
export const AdminForgot = () => (
  <AdminAuth>
    <span className="grid size-12 place-items-center rounded-[6px] bg-primary-soft text-primary">
      <KeyRound className="size-6" />
    </span>
    <div className="flex flex-col gap-2">
      <H2>Reset admin password</H2>
      <P className="text-[14px]">
        We'll email a reset link to your staff address. A super admin is notified.
      </P>
    </div>
    <F label="Work email" value="olumide.bello@cribbay.admin" />
    <B className="w-full">Send reset link</B>
    <span className="text-center text-[14px] font-semibold">Back to sign in</span>
  </AdminAuth>
);
export const AdminProfile = () => (
  <Admin active="Dashboard overview" sub="Admin profile">
    <Grid d={3} t={1}>
      <Card className="flex flex-col items-center gap-3 text-center">
        <Avatar initials="OB" size={88} />
        <span className="text-[18px] font-semibold">Olumide Bello</span>
        <S tone="ink">Super admin</S>
        <span className="text-[13px] text-stone">olumide.bello@cribbay.admin</span>
      </Card>
      <Card className="col-span-2 flex flex-col gap-5">
        <span className="text-[16px] font-semibold">Details</span>
        <Grid d={2} t={2} gap="gap-4">
          <F label="Full name" value="Olumide Bello" />
          <F label="Work email" value="olumide.bello@cribbay.admin" />
          <F label="Phone" value="+234 802 555 0192" />
          <F label="Role" value="Super admin" />
        </Grid>
        <span className="text-[16px] font-semibold">Security</span>
        <div className="flex items-center justify-between rounded-[6px] border border-hairline p-4">
          <span className="flex flex-col">
            <b className="text-[14px]">Two-factor authentication</b>
            <span className="text-[13px] text-stone">Authenticator app</span>
          </span>
          <S tone="success">On</S>
        </div>
        <div className="flex items-center justify-between rounded-[6px] border border-hairline p-4">
          <span className="flex flex-col">
            <b className="text-[14px]">Password</b>
            <span className="text-[13px] text-stone">Changed 32 days ago</span>
          </span>
          <B sm v="line">
            Change
          </B>
        </div>
        <B className="w-fit">Save changes</B>
      </Card>
    </Grid>
  </Admin>
);

function AreaChart({ h = 260 }: { h?: number }) {
  const a = [42, 48, 45, 58, 62, 57, 70, 74, 68, 82, 88, 94];
  const b = [20, 24, 22, 30, 28, 34, 38, 36, 44, 46, 50, 56];
  const w = 720,
    pt = (v: number[]) =>
      v.map((y, i) => `${(i / (v.length - 1)) * w},${h - (y / 100) * (h - 20)}`).join(" ");
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className="w-full"
      style={{ height: h }}
    >
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1="0"
          x2={w}
          y1={h * f}
          y2={h * f}
          stroke="var(--border)"
          strokeDasharray="4 6"
        />
      ))}
      <polygon points={`0,${h} ${pt(a)} ${w},${h}`} fill="var(--primary)" opacity="0.08" />
      <polyline points={pt(a)} fill="none" stroke="var(--primary)" strokeWidth="2.5" />
      <polyline
        points={pt(b)}
        fill="none"
        stroke="var(--subtle)"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <circle
        cx={(10 / 11) * w}
        cy={h - 0.88 * (h - 20)}
        r="5"
        fill="var(--background)"
        stroke="var(--primary)"
        strokeWidth="2.5"
      />
    </svg>
  );
}
/* 1 */ export const Overview = () => {
  const d = useD();
  return (
    <Admin
      active="Dashboard overview"
      actions={
        <>
          <span className="flex h-10 items-center gap-2 rounded-[6px] border border-hairline bg-background px-3.5 text-[14px] font-semibold">
            <CalendarDays className="size-4" />
            Last 30 days
          </span>
          {exp}
        </>
      }
    >
      <Grid d={4} t={2} gap="gap-4">
        <Stat
          icon={Users}
          label="Total users"
          value="12,480"
          delta="+8.2%"
          pts={[4, 5, 5, 6, 7, 6, 8, 9]}
          note="Sample figure"
        />
        <Stat
          icon={Building2}
          label="Active listings"
          value="3,214"
          delta="+4.1%"
          pts={[5, 5, 6, 6, 6, 7, 7, 8]}
          note="Yearly & shortlet"
        />
        <Stat
          icon={CalendarDays}
          label="Shortlet bookings"
          value="486"
          delta="+12.6%"
          pts={[2, 3, 3, 5, 4, 6, 7, 8]}
          note="This month"
        />
        <Stat
          icon={ShieldCheck}
          label="Verifications waiting"
          value="38"
          delta="-6.0%"
          pts={[8, 7, 7, 6, 6, 5, 5, 4]}
          note="Avg. review 6h"
        />
      </Grid>
      <div className={cn("grid gap-4", d ? "grid-cols-[1fr_380px]" : "")}>
        <Card className="flex flex-col gap-5">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[14px] text-stone">Subscription & booking revenue</span>
              <span className="flex items-baseline gap-3">
                <Price value="18,420,000" size="text-[30px]" />
                <S tone="success">+14.2%</S>
              </span>
            </div>
            <Tabs items={["12 months", "30 days", "7 days"]} />
          </div>
          <AreaChart h={d ? 260 : 200} />
          <div className="flex justify-between text-[12px] text-stone">
            {[
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <span className="flex gap-5 text-[13px]">
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-4 bg-primary" />
              Revenue
            </span>
            <span className="flex items-center gap-2 text-stone">
              <span className="h-0.5 w-4 border-t-2 border-dashed border-subtle" />
              Last year
            </span>
            <span className="ml-auto text-stone">Sample figures</span>
          </span>
        </Card>
        <Card className="flex flex-col gap-4">
          <span className="flex items-center justify-between">
            <span className="text-[16px] font-semibold">Needs attention</span>
            <span className="text-[13px] font-semibold text-primary">View all</span>
          </span>
          {(
            [
              ["ID verifications", "38", "warning", ShieldCheck],
              ["CAC certificates", "14", "warning", FileText],
              ["Open disputes", "6", "error", CreditCard],
              ["Payout queue · this week", "52", "info", Wallet],
              ["Reported content", "9", "error", ImageIcon],
            ] as const
          ).map(([t, n, tone, I]) => (
            <div key={t} className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-[6px] bg-paper">
                <I className="size-[18px] text-ink" />
              </span>
              <span className="flex-1 text-[14px] font-medium">{t}</span>
              <S tone={tone}>{n}</S>
            </div>
          ))}
        </Card>
      </div>
      <div className={cn("grid gap-4", d ? "grid-cols-[380px_1fr]" : "")}>
        <Card className="flex flex-col gap-5">
          <span className="text-[16px] font-semibold">Sign-ups by account type</span>
          <div className="flex h-4 overflow-hidden rounded-[4px]">
            {[
              ["bg-ink", 52],
              ["bg-primary-bright", 22],
              ["bg-subtle", 14],
              ["bg-primary-soft", 12],
            ].map(([c, w]) => (
              <span key={c} className={String(c)} style={{ width: `${w}%` }} />
            ))}
          </div>
          {(
            [
              ["bg-ink", "Tenant", "52%"],
              ["bg-primary-bright", "Yearly agent", "22%"],
              ["bg-subtle", "Shortlet agent", "14%"],
              ["bg-primary-soft", "Service provider", "12%"],
            ] as const
          ).map(([c, t, v]) => (
            <span key={t} className="flex items-center gap-3 text-[14px]">
              <span className={cn("size-2.5 rounded-[2px]", c)} />
              <span className="flex-1">{t}</span>
              <b className="tnum">{v}</b>
            </span>
          ))}
        </Card>
        <Block
          title="Recent activity"
          right={<span className="text-[13px] font-semibold text-primary">Audit log</span>}
        >
          <Table
            cols={["Event", "Account", "Area", "Time"]}
            t={[0, 1, 3]}
            rows={[
              [
                <span key="e" className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-success" />
                  Listing published
                </span>,
                <Who key="a" i="TA" name="Tunde Adeyemi" sub="Yearly agent" />,
                "Listings",
                "2 min ago",
              ],
              [
                <span key="e" className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary" />
                  Booking confirmed
                </span>,
                <Who key="b" i="CO" name="Chinedu Okafor" sub="Shortlet agent" />,
                "Bookings",
                "14 min ago",
              ],
              [
                <span key="e" className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-warning" />
                  Pro subscription
                </span>,
                <Who key="c" i="BL" name="Bayo Lawal" sub="Service provider" />,
                "Payments",
                "1 h ago",
              ],
            ]}
          />
        </Block>
      </div>
    </Admin>
  );
};

/* 2 */ export const UserMgmt = () => {
  const d = useD();
  return (
    <Admin active="User management" actions={exp}>
      <Block
        title="Platform users"
        note="Tenants, agents and service providers"
        right={
          <Chips items={["All", "Tenant", "Yearly agent", "Shortlet agent", "Service provider"]} />
        }
      >
        <Table
          cols={["User", "Account type", "ID", "Joined", "Status", ""]}
          t={[0, 1, 4]}
          rows={[
            [
              <Who key="1" i="AE" name="Amaka Eze" sub="amaka.eze@email.com" />,
              "Tenant",
              <IdVerified key="v" plain />,
              "12 Nov",
              <S key="s" tone="success">
                Active
              </S>,
              acts(["View", "line"]),
            ],
            [
              <Who key="2" i="TA" name="Tunde Adeyemi" sub="tunde@email.com" />,
              "Yearly agent",
              <IdVerified key="v" plain />,
              "3 Nov",
              <S key="s" tone="success">
                Active
              </S>,
              acts(["View", "line"]),
            ],
            [
              <Who key="3" i="CO" name="Chinedu Okafor" sub="chinedu@email.com" />,
              "Shortlet agent",
              <S key="v" tone="warning">
                Pending
              </S>,
              "1 Nov",
              <S key="s" tone="warning">
                Limited
              </S>,
              acts(["View", "line"]),
            ],
            [
              <Who key="4" i="BL" name="Bayo Lawal" sub="bayo@email.com" />,
              "Service provider",
              <IdVerified key="v" plain />,
              "28 Oct",
              <S key="s" tone="error">
                Suspended
              </S>,
              acts(["View", "line"]),
            ],
          ]}
        />
      </Block>
      <Block
        title="Admin roles & permissions"
        note="Staff accounts are separate from platform users"
        right={
          <B sm icon={Plus}>
            Invite staff
          </B>
        }
      >
        <Grid d={2} t={1}>
          <Table
            cols={["Staff", "Role", "2FA"]}
            rows={[
              [
                <Who key="1" i="OB" name="Olumide Bello" sub="Staff" />,
                <S key="r" tone="ink">
                  Super admin
                </S>,
                <S key="f" tone="success">
                  On
                </S>,
              ],
              [
                <Who key="2" i="AK" name="Adaeze Kalu" sub="Staff" />,
                <S key="r" tone="info">
                  Support
                </S>,
                <S key="f" tone="success">
                  On
                </S>,
              ],
              [
                <Who key="3" i="CN" name="Chioma Nwosu" sub="Staff" />,
                <S key="r" tone="info">
                  Finance
                </S>,
                <S key="f" tone="success">
                  On
                </S>,
              ],
              [
                <Who key="4" i="OB" name="Ola Bankole" sub="Staff" />,
                <S key="r" tone="info">
                  Verification officer
                </S>,
                <S key="f" tone="warning">
                  Off
                </S>,
              ],
            ]}
          />
          <div className="flex flex-col gap-3">
            <Table
              cols={["Area", "Super admin", "Support", "Finance", "Verification officer"]}
              rows={[
                "Users",
                "Verification",
                "Payments & payouts",
                "Moderation",
                "Platform settings",
              ].map((a) => [a, "—", "—", "—", "—"])}
            />
            <span className="text-[12px] text-stone">
              Placeholder · Per-role permissions await the client's rules.
            </span>
          </div>
        </Grid>
      </Block>
      <Block title="Activity / audit log">
        <Table
          cols={["When", "Staff", "Action", "Target"]}
          t={[0, 1, 2]}
          rows={[
            ["Today 10:42", "Ola Bankole", "Approved ID verification", "Tunde Adeyemi"],
            ["Today 09:15", "Chioma Nwosu", "Approved payout batch", "Week 49"],
            ["Yesterday", "Adaeze Kalu", "Suspended account", "Bayo Lawal"],
            ["Yesterday", "Olumide Bello", "Changed setting", "Minimum withdrawal"],
          ]}
        />
      </Block>
      {!d && null}
    </Admin>
  );
};

/* 3 */ export const PropertyMgmt = () => (
  <Admin active="Property management" actions={exp}>
    <Block
      title="Listings"
      right={<Chips items={["All", "Yearly", "Shortlet", "Pending review", "Closed"]} />}
    >
      <Table
        cols={["Listing", "Type", "Agent", "Price", "Status", ""]}
        t={[0, 1, 4]}
        rows={listings.map((l, i) => [
          <span key="l" className="flex items-center gap-3">
            <img src={l.image} alt="" className="size-10 rounded-[4px] object-cover" />
            <span className="truncate font-semibold">{l.title}</span>
          </span>,
          i % 2 ? "Shortlet" : "Yearly",
          ["Tunde Adeyemi", "Chinedu Okafor"][i % 2],
          N(i % 2 ? "85,000" : l.price),
          <S key="s" tone={(["success", "warning", "success", "neutral"] as const)[i]!}>
            {["Live", "Pending review", "Live", "Closed"][i]}
          </S>,
          acts(["Review", "line"]),
        ])}
      />
    </Block>
    <Block
      title="Shortlet bookings"
      note="All bookings, commission, host payout status and payment records"
    >
      <Table
        cols={[
          "Booking",
          "Guest · host",
          "Dates",
          "Total",
          "Commission",
          "Booking status",
          "Host payout",
          "Payment",
        ]}
        t={[0, 3, 5, 6]}
        rows={[
          [
            "BK-20418",
            "Amaka E. · Chinedu O.",
            "12–15 Dec",
            N("255,000"),
            N("25,500"),
            <S key="a" tone="success">
              Confirmed
            </S>,
            <S key="b" tone="warning">
              After check-in
            </S>,
            "Paystack ref ••8812",
          ],
          [
            "BK-20397",
            "Tobi L. · Sade B.",
            "4–6 Dec",
            N("170,000"),
            N("17,000"),
            <S key="a" tone="info">
              Completed
            </S>,
            <S key="b" tone="success">
              Paid
            </S>,
            "Paystack ref ••7710",
          ],
          [
            "BK-20381",
            "Musa I. · Chinedu O.",
            "1–2 Dec",
            N("85,000"),
            N("0"),
            <S key="a" tone="error">
              Cancelled
            </S>,
            <S key="b" tone="neutral">
              None
            </S>,
            "Refunded",
          ],
        ]}
      />
    </Block>
    <Grid d={3} t={1}>
      {(
        [
          ["Property types", ["Apartment", "Duplex", "Self-contain", "Detached", "Studio"]],
          ["Amenities", ["24h power", "Borehole water", "Parking", "Gated", "Pool"]],
          ["Locations", ["States", "Areas", "Estates"]],
        ] as const
      ).map(([t, xs]) => (
        <Block
          key={t}
          title={t}
          right={
            <B sm v="line" icon={Plus}>
              Add
            </B>
          }
        >
          <Card p={false} className="divide-y divide-hairline">
            {xs.map((x) => (
              <div key={x} className="flex h-12 items-center justify-between px-4 text-[14px]">
                <span>{x}</span>
                <Sw on />
              </div>
            ))}
          </Card>
        </Block>
      ))}
    </Grid>
  </Admin>
);

/* 4 */ export const ProviderMgmt = () => (
  <Admin active="Service provider management" actions={exp}>
    <Grid d={4} t={2}>
      <Stat label="Providers" value="1,186" />
      <Stat label="On Pro" value="312" />
      <Stat label="Verification waiting" value="11" />
      <Stat label="Requests this month" value="2,940" />
    </Grid>
    <Block title="Providers">
      <Table
        cols={["Provider", "Services", "Plan", "Rating", "Status", ""]}
        t={[0, 1, 4]}
        rows={[
          [
            <Who key="1" i="BL" name="Bayo Lawal" sub="4 areas" />,
            "Electrical, AC repair",
            <S key="p" tone="ink">
              Pro
            </S>,
            "4.9",
            <S key="s" tone="success">
              Active
            </S>,
            acts(["View", "line"]),
          ],
          [
            <Who key="2" i="AK" name="Adaeze Kalu" sub="2 areas" />,
            "Cleaning",
            <S key="p" tone="neutral">
              Basic
            </S>,
            "4.8",
            <S key="s" tone="success">
              Active
            </S>,
            acts(["View", "line"]),
          ],
          [
            <Who key="3" i="CN" name="Chioma Nwosu" sub="3 areas" />,
            "Painting",
            <S key="p" tone="neutral">
              Basic
            </S>,
            "4.7",
            <S key="s" tone="warning">
              ID pending
            </S>,
            acts(["View", "line"]),
          ],
        ]}
      />
    </Block>
    <Block
      title="Service categories"
      note="Providers pick 1 or 2 · shown in the public directory"
      right={
        <B sm icon={Plus}>
          Add category
        </B>
      }
    >
      <Grid d={4} t={2} gap="gap-3">
        {[
          "Cleaning",
          "Electrical",
          "Plumbing",
          "Moving",
          "Painting",
          "AC repair",
          "Carpentry",
          "Fumigation",
        ].map((c) => (
          <Card key={c} className="flex items-center justify-between p-4">
            <span className="text-[14px] font-semibold">{c}</span>
            <Sw on />
          </Card>
        ))}
      </Grid>
    </Block>
  </Admin>
);

/* 5 */ export const Verification = () => {
  return (
    <Admin active="Verification & trust">
      <Block title="Document review" note="Review NIN and CAC separately. Use sample data only.">
        <Grid d={2} t={1}>
          {[
            ["Tunde Adeyemi", "Tenant · Individual"],
            ["Chioma Nwosu", "Yearly agent · Registered company"],
            ["Chinedu Okafor", "Shortlet host · Registered business"],
            ["Okafor Plumbing", "Service provider · Business owner"],
          ].map(([name, role], i) => (
            <Card key={name}>
              <b>{name}</b>
              <p className="mb-5 text-stone">{role}</p>
              <ReviewDoc doc={"NIN · •••• " + [7716, 2295, 3201, 9004][i]} />
              {i > 0 && <ReviewDoc doc={"CAC certificate · RC " + (1823407 + i)} />}
            </Card>
          ))}
        </Grid>
      </Block>
      <Block title="Block a NIN or CAC/RC number">
        <Blacklist />
      </Block>
      <Block title="Blacklist & fraud">
        <div className="min-w-0 max-w-full [&>div]:flex-wrap">
          <Tabs
            items={[
              "Blocked IDs",
              "Suspicious accounts",
              "Duplicate accounts",
              "Flagged referrals",
              "Flagged withdrawals",
            ]}
          />
        </div>
        <Grid d={5} t={2} gap="gap-3">
          {[
            ["Blocked IDs", "24"],
            ["Suspicious accounts", "7"],
            ["Duplicate accounts", "3"],
            ["Flagged referrals", "5"],
            ["Flagged withdrawals", "2"],
          ].map(([t, n]) => (
            <Card key={t} className="flex flex-col gap-1 p-4">
              <span className="text-[12px] text-stone">{t}</span>
              <span className="tnum text-[24px] font-semibold">{n}</span>
            </Card>
          ))}
        </Grid>
        <Table
          cols={["Case", "Reason", "Account", "Flagged", ""]}
          t={[0, 1, 4]}
          rows={[
            [
              "Blocked ID",
              "ID used on a banned account",
              "•••••••3380",
              "2 Dec",
              acts(["Unblock", "line"]),
            ],
            [
              "Duplicate account",
              "Same ID as existing tenant",
              "Ngozi K.",
              "1 Dec",
              acts(["Merge", "line"], ["Suspend", "danger"]),
            ],
            [
              "Flagged referral",
              "6 sign-ups from one device",
              "Kemi O.",
              "30 Nov",
              acts(["Hold rewards", "danger"]),
            ],
            [
              "Flagged withdrawal",
              "New bank account, same day",
              "Tobi L.",
              "29 Nov",
              acts(["Hold", "danger"]),
            ],
          ]}
        />
      </Block>
    </Admin>
  );
};

/* 6 */ export const SubsPayments = () => (
  <Admin
    active="Subscriptions & payments"
    sub="Subscriptions apply to Yearly agents and Service providers only"
    actions={exp}
  >
    <Grid d={4} t={2}>
      <Stat icon={CreditCard} label="Pro · Yearly agents" value="684" />
      <Stat icon={CreditCard} label="Pro · Service providers" value="312" />
      <Stat label="Renewals this week" value="92" />
      <Stat label="Failed payments" value="7" />
    </Grid>
    <Block
      title="Subscriptions"
      right={<Chips items={["All", "Yearly agents", "Service providers"]} />}
    >
      <Table
        cols={["Account", "Type", "Plan", "Billing", "Renews", "Status"]}
        t={[0, 2, 5]}
        rows={[
          [
            <Who key="1" i="TA" name="Tunde Adeyemi" />,
            "Yearly agent",
            "Pro",
            N("3,700"),
            "3 Jan",
            <S key="s" tone="success">
              Active
            </S>,
          ],
          [
            <Who key="2" i="BL" name="Bayo Lawal" />,
            "Service provider",
            "Pro · yearly",
            N("35,520"),
            "28 Oct",
            <S key="s" tone="success">
              Active
            </S>,
          ],
          [
            <Who key="3" i="AK" name="Adaeze Kalu" />,
            "Service provider",
            "Basic",
            "Free",
            "—",
            <S key="s" tone="neutral">
              3 leads / month
            </S>,
          ],
        ]}
      />
    </Block>
    <Block title="Payment records">
      <Table
        cols={["Reference", "Account", "For", "Amount", "Method", "Status"]}
        t={[0, 2, 3, 5]}
        rows={[
          [
            "PAY-88120",
            "Tunde Adeyemi",
            "Pro monthly",
            N("3,700"),
            "Card ••2041",
            <S key="s" tone="success">
              Paid
            </S>,
          ],
          [
            "PAY-88104",
            "Amaka Eze",
            "Shortlet BK-20418",
            N("255,000"),
            "Transfer",
            <S key="s" tone="success">
              Paid
            </S>,
          ],
          [
            "PAY-88093",
            "Kemi Ola",
            "Pro monthly",
            N("3,700"),
            "Card ••1180",
            <S key="s" tone="error">
              Failed
            </S>,
          ],
        ]}
      />
    </Block>
    <Block title="Platform settings" note="Field designs only" right={<B sm>Save settings</B>}>
      <Card>
        <Grid d={3} t={2} gap="gap-5">
          <a href="#platform">
            <F label="1. Commission rate" value="10% · Host only" hint="Open Platform Settings" />
          </a>
          <F label="2. Subscription price · Pro monthly" value="₦3,700" />
          <F label="2. Subscription price · Pro yearly" value="₦35,520 (₦44,400 less 20%)" />
          <F label="3. Reward · agent or provider subscribes" value="₦700" />
          <F label="3. Reward · agent refers agent" value="1 free month of Pro" />
          <F label="3. Reward · tenant books a shortlet" value="₦1,000" />
          <F
            label="3. Reward · host gets bookings"
            placeholder="Placeholder · per booking, first 10"
          />
          <F label="4. Monthly reward cap" value="₦35,000" />
          <F label="5. Reward hold period" value="14 days" />
          <F label="6. Minimum withdrawal amount" value="₦5,000" />
        </Grid>
      </Card>
    </Block>
  </Admin>
);

/* 7 */ export const Refunds = () => (
  <Admin active="Refunds & booking disputes" actions={exp}>
    <Grid d={4} t={2}>
      <Stat label="Open disputes" value="6" />
      <Stat label="Refunds requested" value="11" />
      <Stat label="In review" value="4" />
      <Stat label="Resolved this month" value="23" />
    </Grid>
    <Block
      title="Cases"
      right={<Chips items={["All", "Refund requests", "Disputes", "Resolved"]} />}
    >
      <Table
        cols={["Case", "Booking", "Raised by", "Reason", "Amount", "Status"]}
        t={[0, 2, 5]}
        rows={[
          [
            "RF-1042",
            "BK-20381",
            "Musa I. · tenant",
            "Host cancelled",
            N("85,000"),
            <S key="s" tone="warning">
              In review
            </S>,
          ],
          [
            "DS-0217",
            "BK-20302",
            "Sade B. · host",
            "Damage claim",
            N("40,000"),
            <S key="s" tone="error">
              Open
            </S>,
          ],
          [
            "RF-1039",
            "BK-20288",
            "Ngozi K. · tenant",
            "Not as listed",
            N("170,000"),
            <S key="s" tone="success">
              Refunded
            </S>,
          ],
        ]}
      />
    </Block>
    <Block title="Case DS-0217" note="Case information inside this page">
      <Grid d={3} t={1}>
        <Card className="col-span-2 flex flex-col gap-4">
          <div className="flex justify-between">
            <Who i="CO" name="Sade Bello · Shortlet agent" sub="vs Tobi Lawal · tenant" />
            <S tone="error">Open</S>
          </div>
          <P className="text-[14px] leading-6">
            Host reports a broken glass table after check-out and requests a deduction. Tenant says
            it was already damaged on arrival.
          </P>
          <div className="flex gap-3">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="grid aspect-[4/3] w-32 place-items-center rounded-[6px] bg-paper-deep text-stone"
              >
                <ImageIcon className="size-6" />
              </span>
            ))}
          </div>
          <F label="Admin note" placeholder="Add a note for both parties" area />
        </Card>
        <Card className="flex flex-col gap-3">
          <span className="text-[15px] font-semibold">Booking</span>
          {[
            ["Dates", "20–23 Nov"],
            ["Total paid", "₦255,000"],
            ["Host payout", "On hold"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-[14px]">
              <span className="text-stone">{k}</span>
              <b>
                <NairaText>{v!}</NairaText>
              </b>
            </div>
          ))}
          <Ph lines={2}>Refund & dispute rules</Ph>
          <div className="flex flex-col gap-2">
            {acts(["Approve refund", "ink"], ["Decline", "line"])}
          </div>
        </Card>
      </Grid>
    </Block>
  </Admin>
);

/* 8 */ export const Referrals = () => (
  <Admin
    active="Referrals, earnings & withdrawals"
    sub="Manual payouts, processed weekly"
    actions={exp}
  >
    <Grid d={4} t={2}>
      <Stat icon={Gift} label="Referrals this month" value="1,204" />
      <Stat
        icon={Wallet}
        label="Pending (14-day hold)"
        value={
          <>
            <span className="font-naira">₦</span>412,000
          </>
        }
      />
      <Stat
        label="Available to withdraw"
        value={
          <>
            <span className="font-naira">₦</span>286,700
          </>
        }
      />
      <Stat label="Users at monthly cap" value="9" />
    </Grid>
    <Block title="Referrals & earnings">
      <Table
        cols={["Referrer", "Referred", "Reward", "Amount", "Status"]}
        t={[0, 2, 4]}
        rows={[
          [
            "Amaka Eze",
            "Chidi N. · agent",
            "Agent or provider subscribes",
            N("700"),
            <S key="s" tone="warning">
              Pending
            </S>,
          ],
          [
            "Tunde Adeyemi",
            "Kemi O. · Yearly agent",
            "Agent refers agent",
            "1 free Pro month",
            <S key="s" tone="info">
              Applied
            </S>,
          ],
          [
            "Amaka Eze",
            "Tobi L. · tenant",
            "Tenant books a shortlet",
            N("1,000"),
            <S key="s" tone="success">
              Available
            </S>,
          ],
          [
            "Chinedu Okafor",
            "Sade B. · Shortlet agent",
            "Host gets bookings · 2 of 10",
            "Placeholder",
            <S key="s" tone="warning">
              Pending
            </S>,
          ],
        ]}
      />
    </Block>
    <Block
      title="Weekly manual payout queue"
      note="Week 49 · approval is not payment; mark Paid only after the transfer is made"
      right={<Tabs items={["Pending · 18", "Held · 3", "Approved · 31"]} />}
    >
      <Table
        cols={["User", "Bank", "Amount", "Queue", "Payment", ""]}
        t={[0, 2, 3, 4]}
        rows={[
          [
            <Who key="1" i="AE" name="Amaka Eze" />,
            "GTBank ••4471",
            N("12,700"),
            <S key="q" tone="warning">
              Pending
            </S>,
            <S key="p" tone="neutral">
              Not paid
            </S>,
            acts(["Approve", "success"], ["Hold", "line"]),
          ],
          [
            <Who key="2" i="TA" name="Tobi Lawal" />,
            "Access ••9910",
            N("6,000"),
            <S key="q" tone="error">
              Held
            </S>,
            <S key="p" tone="neutral">
              Not paid
            </S>,
            acts(["Release", "line"]),
          ],
          [
            <Who key="3" i="CN" name="Chioma Nwosu" />,
            "Zenith ••2201",
            N("35,000"),
            <S key="q" tone="success">
              Approved
            </S>,
            <S key="p" tone="neutral">
              Awaiting transfer
            </S>,
            acts(["Mark paid", "ink"]),
          ],
          [
            <Who key="4" i="BL" name="Bayo Lawal" />,
            "UBA ••5512",
            N("8,400"),
            <S key="q" tone="success">
              Approved
            </S>,
            <S key="p" tone="info">
              Paid · 9 Dec
            </S>,
            null,
          ],
        ]}
      />
    </Block>
    <Block title="Withdrawals">
      <Table
        cols={["Request", "User", "Amount", "Requested", "Status"]}
        t={[0, 2, 4]}
        rows={[
          [
            "WD-3301",
            "Amaka Eze",
            N("12,700"),
            "8 Dec",
            <S key="s" tone="warning">
              In queue
            </S>,
          ],
          [
            "WD-3288",
            "Bayo Lawal",
            N("8,400"),
            "1 Dec",
            <S key="s" tone="info">
              Paid
            </S>,
          ],
        ]}
      />
    </Block>
  </Admin>
);

/* 9 */ export const Advertising = () => (
  <Admin
    active="Advertising management"
    actions={
      <B sm icon={Plus}>
        New banner
      </B>
    }
  >
    <Grid d={4} t={2}>
      <Stat label="Active promotions" value="146" />
      <Stat label="Views" value="84,200" />
      <Stat label="Clicks" value="3,910" />
      <Stat label="Enquiries" value="612" />
    </Grid>
    <Block title="Sponsored listings & profiles" note="7, 14 or 30 days, as on Advertise with us">
      <Table
        cols={["Promotion", "Owner", "Duration", "Paid", "Views · clicks · enquiries", "Status"]}
        t={[0, 2, 5]}
        rows={[
          [
            "4-Bed Semi-Detached Duplex",
            "Tunde Adeyemi",
            "14 days",
            N("12,000"),
            "3,412 · 182 · 26",
            <S key="s" tone="success">
              Running
            </S>,
          ],
          [
            "Bayo Lawal · profile",
            "Bayo Lawal",
            "7 days",
            N("7,000"),
            "1,108 · 64 · 9",
            <S key="s" tone="neutral">
              Ended
            </S>,
          ],
        ]}
      />
    </Block>
    <Block title="Banner content management">
      <Grid d={2} t={1}>
        {["Home page · top banner", "Search results · inline banner"].map((t, i) => (
          <Card key={t} className="flex flex-col gap-4">
            <div className="flex justify-between">
              <span className="text-[15px] font-semibold">{t}</span>
              <Sw on={i === 0} />
            </div>
            <div className="grid h-32 place-items-center rounded-[6px] border border-dashed border-stone/50 bg-paper-deep text-[13px] text-stone">
              <span className="flex items-center gap-2">
                <ImageIcon className="size-5" />
                Upload banner · 1440 × 320
              </span>
            </div>
            <Grid d={2} t={2} gap="gap-3">
              <F label="Link" placeholder="https://" />
              <F label="Runs" value="1 – 31 Dec" />
            </Grid>
          </Card>
        ))}
      </Grid>
    </Block>
  </Admin>
);

/* 10 */ export const ReviewsMsgs = () => (
  <Admin active="Reviews, messages & notifications">
    <Grid d={2} t={1}>
      <Block title="Reviews">
        <Card p={false} className="divide-y divide-hairline">
          {[
            [
              "AE",
              "Amaka Eze → Tunde Adeyemi",
              "Honest agent, fees matched the listing.",
              "success",
              "Published",
            ],
            [
              "CO",
              "Chinedu Okafor → Tobi Lawal",
              "Guest left the flat untidy…",
              "warning",
              "In moderation",
            ],
          ].map(([i, n, t, tone, s]) => (
            <div key={n} className="flex flex-col gap-2 p-5">
              <div className="flex justify-between">
                <Who i={i!} name={n!} />
                <S tone={tone as "success"}>{s}</S>
              </div>
              <span className="text-[14px] text-stone">{t}</span>
            </div>
          ))}
        </Card>
      </Block>
      <Block title="Messages" note="Monitoring for reported conversations">
        <Card p={false} className="divide-y divide-hairline">
          {[
            ["TA", "Tunde Adeyemi · Amaka Eze", "4-Bed Duplex enquiry"],
            ["BL", "Bayo Lawal · Chinedu Okafor", "AC servicing request"],
          ].map(([i, n, t]) => (
            <div key={n} className="flex items-center justify-between p-5">
              <Who i={i!} name={n!} sub={t!} />
              <B sm v="line">
                Open
              </B>
            </div>
          ))}
        </Card>
      </Block>
    </Grid>
    <Block
      title="Notifications"
      right={
        <B sm icon={Send}>
          Send notification
        </B>
      }
    >
      <Grid d={3} t={1}>
        <F label="Audience" value="All Yearly agents" select />
        <F label="Title" value="New: listing insights" />
        <F label="Channel" value="Push & email" select />
      </Grid>
    </Block>
    <Block title="Reports & Moderation" right={<Tabs items={["Listings", "Users", "Reviews"]} />}>
      <div id="depositReports" className="scroll-mt-24">
        <ReportQueue />
      </div>
      <Table
        cols={["Reported", "Type", "Reason", "Reports", ""]}
        t={[0, 2, 4]}
        rows={[
          [
            "3-Bed Serviced Apartment",
            "Listing",
            "Photos don't match",
            "4",
            acts(["Warn", "line"], ["Suspend", "danger"], ["Remove", "danger"]),
          ],
          [
            "Kemi O.",
            "User",
            "Asked for payment before viewing",
            "2",
            acts(["Warn", "line"], ["Suspend", "danger"], ["Remove", "danger"]),
          ],
          [
            "Review by Tobi L.",
            "Review",
            "Abusive language",
            "1",
            acts(["Warn", "line"], ["Suspend", "danger"], ["Remove", "danger"]),
          ],
        ]}
      />
    </Block>
    <Block title="Support tickets">
      <Grid d={3} t={1}>
        <Card p={false} className="divide-y divide-hairline">
          {[
            ["T-5521", "Can't verify my ID", "Open"],
            ["T-5519", "Refund for cancelled stay", "Waiting"],
            ["T-5502", "Change my agent type", "Closed"],
          ].map(([id, t, s], k) => (
            <div key={id} className={cn("flex flex-col gap-1 p-4", k === 0 && "bg-paper-deep/60")}>
              <span className="flex justify-between text-[12px] text-stone">
                {id}
                <S tone={s === "Open" ? "warning" : s === "Closed" ? "neutral" : "info"}>{s}</S>
              </span>
              <span className="text-[14px] font-semibold">{t}</span>
            </div>
          ))}
        </Card>
        <Card className="col-span-2 flex flex-col gap-4">
          <div className="flex justify-between">
            <Who i="AE" name="Amaka Eze · Tenant" sub="T-5521 · Can't verify my ID" />
            <span className="text-[12px] text-stone">Fingerprint · ID check</span>
          </div>
          <div className="rounded-[6px] bg-paper-deep p-4 text-[14px]">
            My ID check says the name doesn't match. My ID has my middle name.
          </div>
          <div className="ml-auto max-w-[80%] rounded-[6px] bg-ink p-4 text-[14px] text-primary-foreground">
            Thanks Amaka. Please upload a clear photo of the ID front and we'll review it today.
          </div>
          <F label="Reply" placeholder="Write a reply" area />
          <B className="w-fit" icon={Send}>
            Send reply
          </B>
        </Card>
      </Grid>
    </Block>
    <Grid d={2} t={1}>
      <Block
        title="Content · FAQs"
        right={
          <B sm v="line" icon={Plus}>
            Add FAQ
          </B>
        }
      >
        <Card p={false} className="divide-y divide-hairline">
          {["How do I verify my ID?", "Who pays for a subscription?", "When can I withdraw?"].map(
            (q) => (
              <div key={q} className="flex h-12 items-center justify-between px-4 text-[14px]">
                <span>{q}</span>
                <B sm v="ghost">
                  Edit
                </B>
              </div>
            ),
          )}
        </Card>
      </Block>
      <Block title="Content · Legal pages" right={<a href="#content">Manage legal pages</a>}>
        <Card p={false} className="divide-y divide-hairline">
          {legalDocs
            .map((d) => d.title)
            .map((q) => (
              <div key={q} className="flex h-12 items-center justify-between px-4 text-[14px]">
                <span className="flex items-center gap-2">
                  <FileText className="size-4 text-stone" />
                  {q}
                </span>
                <S tone="neutral">Draft · placeholder</S>
              </div>
            ))}
        </Card>
      </Block>
    </Grid>
  </Admin>
);

import { legalDocs, legalPlaceholder } from "@/lib/legal";
import { platformSettings, setPreviewFee, useFee } from "@/lib/platform-settings";

const actionClass =
  "rounded-[6px] bg-ink px-4 py-3 text-sm font-semibold text-white disabled:opacity-40";
const inputClass = "w-full rounded-[6px] border border-hairline bg-background p-4 text-sm";
function ReviewDoc({ doc }: { doc: string }) {
  const [status, setStatus] = useState("In review");
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t py-4">
      <div>
        <b>{doc}</b>
        <p className="text-sm text-stone" aria-live="polite">
          {status}
        </p>
      </div>
      <div className="flex gap-2">
        {["Approve", "Reject"].map((x, i) => (
          <button
            key={x}
            className={cn(actionClass, i ? "bg-destructive" : "bg-success")}
            onClick={() => setStatus(i ? "Rejected" : "Approved")}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
function Blacklist() {
  const [ids, save] = useState<string[]>([]);
  const [kind, set] = useState("NIN");
  const [value, change] = useState("");
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <select
          className="rounded border p-3"
          aria-label="Identifier type"
          value={kind}
          onChange={(e) => set(e.target.value)}
        >
          <option>NIN</option>
          <option>CAC/RC</option>
        </select>
        <input
          aria-label="Blacklist identifier"
          placeholder="NIN or CAC/RC number"
          className={inputClass}
          value={value}
          onChange={(e) => change(e.target.value)}
        />
        <button
          disabled={!value.trim()}
          className={actionClass}
          onClick={() => {
            save([...new Set([...ids, kind + " · " + value.trim()])]);
            change("");
          }}
        >
          Block
        </button>
      </div>
      {ids.map((x) => (
        <div className="flex justify-between" key={x}>
          {x}
          <button onClick={() => save(ids.filter((v) => x !== v))}>Unblock</button>
        </div>
      ))}
    </div>
  );
}
export function Sitemap() {
  return (
    <Site search="none">
      <div className="mx-auto max-w-6xl space-y-10 px-12 py-16">
        <H2>Sitemap</H2>
        <Grid d={3} t={2}>
          {Object.entries({
            Explore: {
              home: "Home",
              yearly: "Yearly rentals",
              shortlets: "Shortlets",
              providers: "Service providers",
              publicPricing: "Plans",
              advertise: "Advertise",
              referral: "Referral program",
            },
            Cribbay: {
              about: "About",
              how: "How it works",
              faq: "Help Centre",
              safety: "Safety & verification",
              contact: "Contact",
              download: "Download the app",
              cookiePrefs: "Cookie preferences",
            },
            Legal: {
              legal: "Legal hub",
              ...Object.fromEntries(legalDocs.map((d) => [d.id, d.title])),
            },
          }).map(([name, links]) => (
            <div key={name} className="flex flex-col gap-4">
              <b>{name}</b>
              {Object.entries(links).map(([id, t]) => (
                <a key={id} className="text-stone hover:underline" href={"#" + id}>
                  {t}
                </a>
              ))}
            </div>
          ))}
        </Grid>
      </div>
    </Site>
  );
}
export function Settings() {
  const rate = useFee();
  return (
    <Admin active="Platform Settings">
      <Block title="Shortlet commission rate" note="Host only · Preview settings">
        <label className="space-y-3">
          Host commission (%)
          <input
            className={inputClass}
            type="number"
            min="0"
            max="100"
            step="any"
            defaultValue={rate}
            onChange={(e) => {
              if (e.target.validity.valid)
                setPreviewFee(
                  e.target.value === ""
                    ? platformSettings.shortletServiceFeePercent
                    : e.target.valueAsNumber,
                );
            }}
          />
        </label>
        <P>Host earnings preview · {rate}%</P>
      </Block>
      <Block title="Policies">
        <F label="Refund rules" placeholder="Pending confirmation" />
        <F label="Dispute rules" placeholder="Pending confirmation" />
      </Block>
      <Block title="Admin permissions">
        {["Super admin", "Support", "Finance", "Verification officer"].map((t) => (
          <F key={t} label={t} placeholder="Pending confirmation" />
        ))}
      </Block>
    </Admin>
  );
}
type Version = { text: string; date: string };
export function Content({ view = "list" }: { view?: "editor" | "versions" | "list" }) {
  const [page, setPage] = useState(view);
  const [versions, save] = useState<Record<string, Version[]>>({});
  const [doc, pick] = useState(legalDocs[0]!);
  const [body, change] = useState(legalPlaceholder);
  const history = versions[doc.id] ?? [{ date: "Initial draft", text: legalPlaceholder }];
  return (
    <Admin active="Content & Categories" sub="Legal pages · local design preview">
      <Block
        title={page === "list" ? "Legal documents" : doc.title}
        right={page !== "list" && <button onClick={() => setPage("list")}>All documents</button>}
      >
        {page === "list" ? (
          legalDocs.map((d) => (
            <div key={d.id} className="flex items-center gap-5 border-b py-4 text-sm">
              <b className="flex-1">{d.title}</b>
              {(["editor", "versions"] as const).map((v) => (
                <button
                  key={v}
                  className="text-primary"
                  onClick={() => {
                    pick(d);
                    setPage(v);
                    change(versions[d.id]?.[0]?.text ?? legalPlaceholder);
                  }}
                >
                  {v === "editor" ? "Edit" : "Version history"}
                </button>
              ))}
            </div>
          ))
        ) : page === "editor" ? (
          <div className="space-y-4">
            <textarea
              className={inputClass}
              aria-label="Legal text"
              rows={12}
              value={body}
              onChange={(e) => change(e.target.value)}
            />
            <button
              disabled={!body.trim() || body === history[0]?.text}
              className={actionClass}
              onClick={() => {
                save({
                  ...versions,
                  [doc.id]: [{ text: body, date: new Date().toLocaleString() }, ...history],
                });
                setPage("versions");
              }}
            >
              Save version
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <H2>Version history</H2>
            {history.map((v, i) => (
              <Card key={i}>
                <b>
                  Version {history.length - i} · {v.date}
                </b>
                <p className="mt-3 whitespace-pre-wrap">{v.text}</p>
              </Card>
            ))}
          </div>
        )}
      </Block>
    </Admin>
  );
}
