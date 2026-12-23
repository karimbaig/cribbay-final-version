import { usePreviewRole, Accounts, ProviderThread } from "../revision";

import type { ReactNode } from "react";
import {
  MessageSquare,
  CalendarCheck,
  BadgeCheck,
  Wallet,
  Star,
  Megaphone,
  User,
  ShieldCheck,
  Bell,
  Gift,
  Settings as Cog,
  LogOut,
  Lock,
  ArrowLeftRight,
  Globe,
  Moon,
  CircleHelp,
  Flag,
  Trash2,
  Info,
  Home,
  Briefcase,
  FileText,
  Hourglass,
  Camera,
  Send,
  ChevronRight,
  MessagesSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { listings } from "@/lib/listings";
import { Avatar } from "@/components/kit/ui";
import {
  B,
  F,
  Card,
  H3,
  P,
  Sw,
  Site,
  Choice,
  IdVerified,
  ProBadge,
  Eyebrow,
  useD,
  roleName,
  roleUser,
  type WebRole,
} from "./kit";
import {
  AccountPage,
  SitePage,
  Result,
  Modal,
  Note,
  Rows,
  KV,
  Chip,
  Pill,
  ListRow,
  Drop,
} from "./frames";
import { HomePage, PropertyDetails } from "./public";

const [l1, , l3] = listings;

/* ---------- Flow 06 · Messages, notifications & profile ---------- */
const threads: [string, string, string, string, number?][] = [
  ["OB", "Olumide Bakare", "Saturday at 10:00 works for me.", "2m", 2],

  ["AK", "Adaeze Kalu · Agent", "The serviced flat is still available.", "Tue"],
  ["SH", "Sparkle Home Co.", "Your cleaning is booked for Friday.", "Mon"],
];
/** Airbnb-style messages: conversation list on the left, the open conversation on the right. */
export function Messages({
  open,
  pro,
  user = "tenant",
}: {
  open?: boolean;
  pro?: boolean;
  user?: WebRole;
}) {
  const d = useD();
  const bubble = (me: boolean, text: string) => (
    <div
      key={text}
      className={cn(
        "max-w-[70%] rounded-[8px] px-4 py-3 text-[15px] leading-6",
        me ? "self-end bg-ink text-primary-foreground" : "self-start bg-paper text-ink",
      )}
    >
      {text}
    </div>
  );
  const list = (
    <div className="flex flex-col gap-5 border-r border-hairline p-8">
      <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-ink">Messages</h1>
      <div className="flex gap-2">
        <Chip on>All</Chip>
        <Chip>Homes</Chip>
        <Chip>Services</Chip>
      </div>
      <div className="flex flex-col">
        <ProviderThread />
        {threads.map(([i, n, m, time, unread], k) => (
          <div
            key={n}
            data-selected={open && k === 0 ? "true" : undefined}
            className={cn(
              "-mx-3 flex items-center gap-4 rounded-[8px] px-3 py-4",
              open && k === 0 && "bg-paper",
            )}
          >
            <Avatar initials={pro && k === 0 ? "KR" : i} size={48} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-center gap-2 truncate text-[15px] font-semibold text-ink">
                {pro && k === 0 ? "Adaeze Kalu" : n}
                {pro && k === 0 && <ProBadge size="sm" />}
              </span>
              <span className="w-fit rounded bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
                {i === "SH" ? "Your booking" : "Lead"}
              </span>
              <span
                className={cn(
                  "truncate text-[14px]",
                  unread ? "font-medium text-ink" : "text-stone",
                )}
              >
                {m}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-[12px] text-stone">{time}</span>
              {unread && (
                <span className="tnum grid size-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
                  {unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  const chat = (
    <div className="flex min-h-[740px] flex-col">
      <div className="flex items-center gap-4 border-b border-hairline px-8 py-5">
        <Avatar initials={pro ? "KR" : "OB"} size={44} />
        <div className="flex flex-1 flex-col gap-0.5">
          <span className="flex items-center gap-2 text-[16px] font-semibold text-ink">
            {pro ? "Adaeze Kalu" : "Olumide Bakare"}
            <span className="rounded bg-primary-soft px-2 py-1 text-[11px] text-primary">Lead</span>
            {pro && <ProBadge size="sm" />}
          </span>
          <span className="flex items-center gap-2 text-[13px] text-stone">
            <IdVerified plain />
            <span>online</span>
          </span>
        </div>
        <B sm v="line">
          View listing
        </B>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-8 py-6">
        <ListRow img={l1.image} t={l1.title} s={l1.area} />
        <span className="self-center py-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-stone">
          Today
        </span>
        {bubble(true, "Hello, is the duplex still available for viewing this week?")}
        {bubble(false, "Yes it is. I can show you around on Saturday.")}
        {bubble(true, "Great. Saturday at 10:00?")}
        {bubble(false, "Saturday at 10:00 works for me.")}
      </div>
      <div className="flex items-center gap-3 border-t border-hairline px-8 py-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-[6px] border border-hairline">
          <Camera className="size-5" />
        </span>
        <span className="flex h-12 flex-1 items-center rounded-[6px] border border-hairline px-4 text-[15px] text-stone">
          Message
        </span>
        <span className="grid size-12 shrink-0 place-items-center rounded-[6px] bg-ink text-primary-foreground">
          <Send className="size-5" />
        </span>
      </div>
    </div>
  );
  const none = (
    <div className="flex min-h-[740px] flex-col items-center justify-center gap-4 text-center">
      <span className="grid size-20 place-items-center rounded-[8px] bg-paper text-ink">
        <MessagesSquare className="size-9" strokeWidth={1.6} />
      </span>
      <H3 className="text-[20px]">Select a conversation</H3>
      <P className="max-w-[320px] text-[15px] leading-6">
        One inbox for homes and services. Replies from agents and providers appear here.
      </P>
    </div>
  );
  return (
    <Site user={user} search="none" foot={false}>
      <section className={cn("grid bg-background", d ? "grid-cols-[420px_minmax(0,1fr)]" : "")}>
        {(d || !open) && list}
        {d ? (open ? chat : none) : open && chat}
      </section>
    </Site>
  );
}
function Notifications() {
  const n: [typeof Bell, string, string, string, boolean?][] = [
    [MessageSquare, "Olumide replied", "Saturday at 10:00 works for me.", "2m", true],
    [CalendarCheck, "Booking confirmed", "Ocean View Loft · 14–17 Dec", "1h", true],
    [BadgeCheck, "You're verified", "Your NIN has been approved.", "Yesterday"],
    [Wallet, "Referral reward pending", "Available after 14 days.", "Mon"],
    [Star, "Rate your stay", "How was the Ocean View Loft?", "Sun"],
    [Megaphone, "Price drop", "2-Bed Flat, The Verdant is now lower.", "Sat"],
  ];
  return (
    <AccountPage
      active="Notifications"
      title="Notifications"
      right={<span className="text-[15px] font-semibold text-primary">Mark all read</span>}
    >
      <div className="flex gap-2">
        <Chip on>All</Chip>
        <Chip>Messages</Chip>
        <Chip>Bookings</Chip>
        <Chip>Money</Chip>
      </div>
      <Card p={false} className="divide-y divide-hairline">
        {n.map(([I, t, s, time, unread]) => (
          <div
            key={t}
            className={cn("flex items-center gap-4 px-5 py-4", unread && "bg-primary-soft/50")}
          >
            <span
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-[6px]",
                unread ? "bg-primary-soft text-primary" : "bg-paper text-stone",
              )}
            >
              <I className="size-5" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-ink">{t}</span>
              <span className="truncate text-[14px] text-stone">{s}</span>
            </div>
            <span className="flex items-center gap-3 text-[13px] text-stone">
              {time}
              {unread && <span className="size-2 rounded-full bg-primary" />}
            </span>
          </div>
        ))}
      </Card>
    </AccountPage>
  );
}
function NotifPrefs() {
  const r = (t: string, s: string, on: boolean) => ({ t, s, r: <Sw on={on} /> });
  return (
    <AccountPage
      active="Notifications"
      crumb="Notifications · Preferences"
      title="Notification preferences"
      narrow
    >
      <Eyebrow>Activity</Eyebrow>
      <Rows
        items={[
          r("Messages", "Replies from agents and providers", true),
          r("Bookings", "Requests, confirmations and check-in", true),
          r("Enquiries and leads", "When someone contacts you", true),
        ]}
      />
      <Eyebrow>Money and updates</Eyebrow>
      <Rows
        items={[
          r("Payments and payouts", "Receipts, refunds and withdrawals", true),
          r("Price drops", "On homes you've saved", false),
          r("Tips and offers", "Occasional news", false),
        ]}
      />
      <Note icon={Info}>Security alerts are always on.</Note>
    </AccountPage>
  );
}
function Me({ user = "tenant" }: { user?: WebRole }) {
  const [i, name] = roleUser[user];

  return (
    <AccountPage user={user} active="Profile" title="Profile" narrow>
      <Card className="flex flex-wrap items-center gap-5">
        <Avatar initials={i} size={76} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{name}</span>
          <span className="text-[15px] text-stone">{roleName[user]} · since Oct 2026</span>
        </div>
        <span className="flex h-10 items-center gap-2 rounded-[6px] bg-primary-soft px-4 text-[14px] font-semibold text-primary">
          <ShieldCheck className="size-4" />
          ID verified
        </span>
      </Card>
      <Rows
        items={[
          { icon: User, t: "Personal details" },
          {
            icon: ShieldCheck,
            t: "Identity",
            r: <Pill tone="success">Verified</Pill>,
          },
          { icon: Bell, t: "Notifications" },
          { icon: Gift, t: "Refer & earn" },
          { icon: Cog, t: <a href="#settings">Settings</a> },
          { icon: LogOut, t: "Sign out", chevron: false },
        ]}
      />
    </AccountPage>
  );
}
export function SettingsPage({ user: given }: { user?: WebRole }) {
  const active = usePreviewRole();
  const user = given ?? active ?? "tenant";

  const v = (x: string) => (
    <span className="flex items-center gap-3 text-[14px] text-stone">
      {x}
      <ChevronRight className="size-5" />
    </span>
  );
  return (
    <AccountPage user={user} active="Settings" title="Settings" narrow>
      <Rows
        items={[
          { icon: User, t: "Personal details" },
          { icon: Lock, t: "Password and security" },
          {
            icon: ShieldCheck,
            t: <span>Identity</span>,
            r: <Pill tone="info">ID verified</Pill>,
          },
          { icon: Bell, t: "Notifications" },
        ]}
      />
      <Accounts />
      <a href="#reviewsReceived" className="font-semibold text-primary">
        My reviews
      </a>
      <Rows
        items={[
          {
            icon: ArrowLeftRight,
            t: <a href={user === "shortlet" ? "#shortletRole" : "#switchRole"}>Account role</a>,
            s: "Verification carries over when switching",
          },
          { icon: Globe, t: "Language", r: v("English") },
          { icon: Moon, t: "Appearance", r: v("System") },
        ]}
      />
      <Rows
        items={[
          { icon: CircleHelp, t: <a href="#faq">Help and support</a> },
          { icon: FileText, t: <a href="#legal">Legal</a> },
          { icon: Cog, t: <a href="#cookiePrefs">Cookie preferences</a> },
          { icon: Flag, t: "Report a problem" },
          { icon: Trash2, t: "Delete account", danger: true },
          { icon: LogOut, t: "Sign out", danger: true, chevron: false },
        ]}
      />
    </AccountPage>
  );
}
function SwitchRole({ shortlet }: { shortlet?: boolean }) {
  const active = usePreviewRole();
  const user: WebRole = shortlet ? "shortlet" : (active ?? "tenant");
  return (
    <Modal
      title="Account role"
      top={180}
      w={480}
      behind={<SettingsPage user={user} />}
      foot={<B className="w-full">Done</B>}
    >
      <Choice
        icon={shortlet ? Briefcase : Home}
        t={roleName[user]}
        s="Verified identity shared across roles"
        on
      />
      <a
        className="font-semibold underline"
        href={
          user === "shortlet" ? "#menuShortlet" : user === "yearly" ? "#menuYearly" : "#discover"
        }
      >
        Browse homes
      </a>
      {user !== "tenant" && (
        <a
          className="font-semibold underline"
          href={user === "shortlet" ? "#overview" : "#agentOverview"}
        >
          Dashboard
        </a>
      )}
      {shortlet && <Note icon={Lock}>Your agent type is permanent and cannot be changed.</Note>}
    </Modal>
  );
}

/* ---------- Flow 07 · Account deletion & reporting ---------- */
function DeleteInfo() {
  return (
    <AccountPage
      active="Delete account"
      title="Before you go"
      sub="Deleting your account is permanent after 30 days."
      narrow
      foot={
        <>
          <B v="danger">Continue to delete</B>
          <B v="ghost">Keep my account</B>
        </>
      }
    >
      <Rows
        items={[
          {
            icon: Trash2,
            t: "Removed",
            s: "Profile, saved homes, listings and reviews you wrote",
            chevron: false,
          },
          {
            icon: MessageSquare,
            t: "Messages",
            s: "Your name is hidden in other people's chats",
            chevron: false,
          },
          {
            icon: FileText,
            t: "Kept by law",
            s: "Payment receipts and ID checks for up to 6 years",
            chevron: false,
          },
        ]}
      />
      <Note tone="wait">
        Withdraw any referral balance first. Unpaid earnings can't be recovered.
      </Note>
    </AccountPage>
  );
}
function DeleteConfirm() {
  return (
    <AccountPage
      active="Delete account"
      crumb="Delete account · Confirm"
      title="Confirm it's you"
      sub="Enter your password to delete tunde.a@gmail.com."
      narrow
      foot={<B v="danger">Delete my account</B>}
    >
      <F label="Password" value="••••••••••" icon={Lock} state="focus" className="max-w-[440px]" />
      <div className="flex flex-col gap-3">
        <H3>Why are you leaving?</H3>
        <div className="flex flex-wrap gap-2">
          <Chip on>Found a home</Chip>
          <Chip>Too many messages</Chip>
          <Chip>Privacy</Chip>
          <Chip>Other</Chip>
        </div>
      </div>
    </AccountPage>
  );
}
const reasons = [
  "Fake or misleading listing",
  "Asked to pay before viewing",
  "Wrong price or location",
  "Offensive or unsafe",
  "Something else",
];
function ReportDetails() {
  return (
    <SitePage
      crumb={l3.title}
      title="Tell us more"
      sub="Optional, but it helps us act faster."
      narrow
      foot={<B>Submit report</B>}
    >
      <ListRow img={l3.image} t={l3.title} s="Fake or misleading listing" />
      <F
        label="What happened"
        value="The agent asked for an inspection fee by transfer before showing the flat."
        area
      />
      <Drop icon={Camera} t="Add screenshots" h={72} />
    </SitePage>
  );
}

type Map = Record<string, [string, ReactNode]>;
export const menus: [string, string, ReactNode][] = [
  ["menuGuest", "Header menu · signed out", <HomePage key="g" menu />],
  ["menuTenant", "Avatar menu · Tenant", <HomePage key="t" user="tenant" menu />],
  ["menuYearly", "Avatar menu · Yearly agent", <HomePage key="y" user="yearly" menu />],
  ["menuShortlet", "Avatar menu · Shortlet agent", <HomePage key="s" user="shortlet" menu />],
  ["menuProvider", "Avatar menu · Service provider", <HomePage key="p" user="provider" menu />],
];
export const s06: Map = {
  inbox: ["Messages", <Messages key="a" />],
  chat: ["Conversation", <Messages key="b" open />],
  notifications: ["Notification centre", <Notifications key="c" />],
  notifPrefs: ["Notification preferences", <NotifPrefs key="d" />],
  me: ["Profile", <Me key="e" />],
  settings: ["Account settings", <SettingsPage key="f" />],
  switchRole: ["Account role", <SwitchRole key="g" />],
  shortletRole: ["Account role · Shortlet agent", <SwitchRole key="h" shortlet />],
  shortletProfile: ["Profile · Shortlet agent", <Me key="i" user="shortlet" />],
};
export const s07: Map = {
  deleteInfo: ["Delete account · what happens", <DeleteInfo key="a" />],
  deleteConfirm: ["Delete account · confirm", <DeleteConfirm key="b" />],
  deleteDone: [
    "Deletion requested",
    <Result
      key="c"
      tone="info"
      icon={Hourglass}
      title="Deletion scheduled"
      text="Your account will be removed on 13 December. Sign in before then to cancel."
      primary="Done"
    >
      <KV
        rows={[
          ["Request", "#DL-20418"],
          ["Status", "Scheduled"],
          ["Final removal", "13 Dec 2026"],
        ]}
      />
    </Result>,
  ],
  report: [
    "Report · reason",
    <Modal
      key="d"
      title="Report this listing"
      top={140}
      w={520}
      behind={<PropertyDetails user="tenant" />}
      foot={<B className="w-full">Next</B>}
    >
      <span className="text-[15px] text-stone">Reports are anonymous.</span>
      <div className="flex flex-col gap-3">
        {reasons.map((r, i) => (
          <Choice key={r} t={r} on={i === 0} />
        ))}
      </div>
    </Modal>,
  ],
  reportDetails: ["Report · details", <ReportDetails key="e" />],
  reportDone: [
    "Report submitted",
    <Result
      key="f"
      tone="success"
      title="Thanks for telling us"
      text="Our safety team will review this within 24 hours. We may hide the listing while we check."
      primary="Done"
      secondary="Block this agent"
    />,
  ],
};
