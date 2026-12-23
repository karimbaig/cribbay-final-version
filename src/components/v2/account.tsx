import { Accounts } from "../revision";
import {
  Mail,
  Lock,
  Eye,
  KeyRound,
  UserX,
  Hourglass,
  BadgeCheck,
  CircleX,
  Camera,
  User,
  MapPin,
  Bell,
  Globe,
  Moon,
  ArrowLeftRight,
  ShieldCheck,
  Trash2,
  Flag,
  CircleHelp,
  FileText,
  Home,
  KeyRound as Key,
  Briefcase,
  CalendarDays,
  Wrench,
  MessageSquare,
  CalendarCheck,
  Wallet,
  Star,
  Megaphone,
  Upload,
  Check,
  LogOut,
  Info,
  BookOpenText,
  Cookie,
} from "lucide-react";
import { Avatar, avatarFor } from "@/components/kit/ui";
import { listings } from "@/lib/listings";
import { roleLabels, useAccountRole } from "@/lib/account-role";
import { brand, market } from "@/lib/brand";
import { Btn, Input, Switch, Tag, Eyebrow, Feed } from "./kit";
import { tabs } from "./app";
import { Area, Form, KV, Note, Pick, Pill, Rows, Sheet, Status } from "./parts";

export function Forgot() {
  return (
    <Form
      n="07"
      label="Forgot password"
      nav=""
      title="Reset your password"
      sub="Enter the email on your account and we'll send a reset link."
      foot={<Btn>Send reset link</Btn>}
    >
      <Input label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
    </Form>
  );
}

export function ResetSent() {
  return (
    <Status
      n="08"
      label="Reset link sent"
      tone="info"
      icon={Mail}
      title="Check your email"
      text="We sent a reset link to tunde.a@gmail.com. It expires in 30 minutes."
      primary="Open email app"
      secondary="Resend link"
    />
  );
}

export function Reset() {
  return (
    <Form
      n="09"
      label="New password"
      nav=""
      title="Choose a new password"
      sub="Use at least 8 characters with a number."
      foot={<Btn>Save password</Btn>}
    >
      <div className="flex flex-col gap-2.5">
        <Input
          label="New password"
          value="••••••••••"
          icon={Lock}
          trailing={<Eye className="size-5 text-stone" />}
          state="focus"
        />
        <Input label="Confirm password" value="••••••••••" icon={KeyRound} />
        <div className="flex gap-1.5 px-1 pt-1">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={
                i < 3 ? "h-1 flex-1 rounded-full bg-success" : "h-1 flex-1 rounded-full bg-hairline"
              }
            />
          ))}
        </div>
        <span className="px-1 text-[12px] font-semibold text-success">Strong password</span>
      </div>
    </Form>
  );
}

export function ResetDone() {
  return (
    <Status
      n="09b"
      label="Password updated"
      tone="success"
      title="Password updated"
      text="You can now sign in with your new password on any device."
      primary="Sign in"
    />
  );
}

export function NinDuplicate() {
  return (
    <Status
      n="26b"
      label="Identity · duplicate account"
      tone="error"
      icon={UserX}
      title="This ID is already in use"
      text={`That ${market.idName} number is linked to another ${brand.name} account. One person can hold one verified account.`}
      primary="Sign in to that account"
      secondary="Contact support"
    >
      <Note tone="wait">
        If you didn't create the other account, report it and we'll review within 48 hours.
      </Note>
    </Status>
  );
}

export function ProfileSetup() {
  return (
    <Form
      n="42"
      label="Profile setup"
      nav=""
      eyebrow="Almost done"
      title="Set up your profile"
      sub="Agents see this when you enquire."
      foot={<Btn>Save and continue</Btn>}
    >
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar initials="TA" size={84} />
          <span className="absolute -bottom-1 -right-1 grid size-8 place-items-center rounded-[6px] bg-ink text-primary-foreground">
            <Camera className="size-4" />
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[15px] font-semibold">Add a photo</span>
          <span className="text-[13px] text-stone">Profiles with photos get replies faster</span>
        </div>
      </div>
      <Input label="Display name" value="Tunde Adeyemi" icon={User} />
      <Input label="Preferred area" value="Lekki, Victoria Island" icon={MapPin} />
      <Area
        label="About you"
        text="Software engineer, non-smoker, quiet. Looking to move in January."
        h={112}
      />
    </Form>
  );
}

export function Settings() {
  return (
    <Form n="43" label="Account settings" nav="Settings">
      <Rows
        items={[
          { icon: User, t: "Personal details" },
          { icon: Lock, t: "Password and security" },
          { icon: ShieldCheck, t: "Identity", r: <Pill tone="success">ID verified</Pill> },
          { icon: Bell, t: "Notifications" },
        ]}
        dense
      />
      <Accounts />
      <Rows
        items={[
          {
            icon: ArrowLeftRight,
            t: "Account role",
            s: "Verification carries over when switching",
          },
          {
            icon: Globe,
            t: "Language",
            r: <span className="text-[14px] text-stone">English</span>,
          },
          {
            icon: Moon,
            t: "Appearance",
            r: <span className="text-[14px] text-stone">System</span>,
          },
        ]}
        dense
      />
      <Rows
        dense
        items={[
          { icon: CircleHelp, t: "Help and support" },
          { icon: BookOpenText, t: "Legal" },
          { icon: Cookie, t: "Cookie preferences" },
          { icon: Flag, t: "Report a problem" },
          { icon: Trash2, t: "Delete account", danger: true },
          { icon: LogOut, t: "Sign out", danger: true, chevron: false },
        ]}
      />
    </Form>
  );
}

export function SwitchRole({ shortlet = false }: { shortlet?: boolean } = {}) {
  const account = useAccountRole();
  const role = shortlet ? "shortlet" : account;
  return (
    <Sheet
      n={shortlet ? "44b" : "44"}
      label="Account role"
      behind={<Rows items={[{ t: "Personal details" }, { t: "Password" }, { t: "Identity" }]} />}
    >
      <span className="text-[22px] font-semibold">Account role</span>
      <Pick
        icon={role === "pro" ? Wrench : role === "renter" ? Home : Briefcase}
        t={roleLabels[role]}
        s="Verified identity shared across roles"
        on
      />
      {(role === "agent" || role === "shortlet") && (
        <Note icon={Lock}>Your agent type is permanent and cannot be changed.</Note>
      )}
      {(role === "agent" || role === "shortlet") && (
        <div className="flex justify-between gap-3 text-sm font-semibold">
          <button data-destination="discover">Browse homes</button>
          <button data-destination={role === "agent" ? "agentOverview" : "overview"}>
            Dashboard
          </button>
        </div>
      )}
      <Btn>Done</Btn>
    </Sheet>
  );
}

export function DeleteInfo() {
  return (
    <Form
      n="45"
      label="Delete account · what happens"
      nav="Delete account"
      title="Before you go"
      sub="Deleting your account is permanent after 30 days."
      foot={
        <div className="flex w-full flex-col gap-2">
          <Btn className="bg-destructive">Continue to delete</Btn>
          <Btn variant="ghost">Keep my account</Btn>
        </div>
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
    </Form>
  );
}

export function DeleteConfirm() {
  return (
    <Form
      n="46"
      label="Delete account · confirm"
      nav=""
      title="Confirm it's you"
      sub="Enter your password to delete tunde.a@gmail.com."
      foot={<Btn className="bg-destructive">Delete my account</Btn>}
    >
      <Input label="Password" value="••••••••••" icon={Lock} state="focus" />
      <div className="flex flex-col gap-2">
        <span className="text-[15px] font-semibold">Why are you leaving?</span>
        <div className="flex flex-wrap gap-2">
          <Tag tone="ink">Found a home</Tag>
          <Tag tone="line">Too many messages</Tag>
          <Tag tone="line">Privacy</Tag>
          <Tag tone="line">Other</Tag>
        </div>
      </div>
    </Form>
  );
}

export function DeleteDone() {
  return (
    <Status
      n="47"
      label="Deletion requested"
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
    </Status>
  );
}

export function Report() {
  return (
    <Sheet n="48" label="Report · reason" behind={<Feed l={listings[2]} />}>
      <div className="flex flex-col gap-1">
        <span className="text-[22px] font-semibold tracking-[-0.02em]">Report this listing</span>
        <span className="text-[14px] text-stone">Reports are anonymous.</span>
      </div>
      <div className="flex flex-col gap-2">
        <Pick t="Fake or misleading listing" on />
        <Pick t="Asked to pay before viewing" />
        <Pick t="Wrong price or location" />
        <Pick t="Offensive or unsafe" />
        <Pick t="Something else" />
      </div>
      <Btn>Next</Btn>
    </Sheet>
  );
}

export function ReportDetails() {
  return (
    <Form
      n="49"
      label="Report · details"
      nav="Report"
      title="Tell us more"
      sub="Optional, but it helps us act faster."
      foot={<Btn>Submit report</Btn>}
    >
      <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
        <img src={listings[2].image} alt="" className="size-14 rounded-[6px] object-cover" />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-[14px] font-semibold">{listings[2].title}</span>
          <span className="text-[13px] text-stone">Fake or misleading listing</span>
        </div>
      </div>
      <Area
        label="What happened"
        text="The agent asked for an inspection fee by transfer before showing the flat."
        h={140}
      />
      <div className="flex h-[72px] items-center justify-center gap-3 rounded-[6px] border-2 border-dashed border-stone/40">
        <Camera className="size-5 text-stone" />
        <span className="text-[15px] font-semibold">Add screenshots</span>
      </div>
    </Form>
  );
}

export function ReportDone() {
  return (
    <Status
      n="50"
      label="Report submitted"
      tone="success"
      title="Thanks for telling us"
      text="Our safety team will review this within 24 hours. We may hide the listing while we check."
      primary="Done"
      secondary="Block this agent"
    />
  );
}

export function Notifications() {
  const n: [typeof Bell, string, string, string, boolean?][] = [
    [MessageSquare, "Olumide replied", "Saturday at 10:00 works for me.", "2m", true],
    [CalendarCheck, "Booking confirmed", "Ocean View Loft · 14–17 Dec", "1h", true],
    [BadgeCheck, "You're verified", "Your NIN has been approved.", "Yesterday"],
    [Wallet, "Referral reward pending", "Available after 14 days.", "Mon"],
    [Star, "Rate your stay", "How was the Ocean View Loft?", "Sun"],
    [Megaphone, "Price drop", "2-Bed Flat, The Verdant is now lower.", "Sat"],
  ];
  return (
    <Form
      n="51"
      label="Notification centre"
      nav=""
      title="Notifications"
      navRight={<span className="text-[14px] font-semibold text-primary">Mark all read</span>}
      dock={{ items: tabs, active: 0 }}
    >
      <div className="flex gap-2">
        <Tag tone="ink">All</Tag>
        <Tag>Messages</Tag>
        <Tag>Bookings</Tag>
        <Tag>Money</Tag>
      </div>
      <div className="flex flex-col rounded-[8px] bg-background px-4">
        {n.map(([I, t, s, time, u], i) => (
          <div
            key={t}
            className={
              i > 0
                ? "flex items-center gap-3 border-t border-hairline py-3.5"
                : "flex items-center gap-3 py-3.5"
            }
          >
            <span
              className={
                u
                  ? "grid size-10 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary"
                  : "grid size-10 shrink-0 place-items-center rounded-[6px] bg-paper-deep text-stone"
              }
            >
              <I className="size-[18px]" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[15px] font-semibold">{t}</span>
              <span className="truncate text-[13px] text-stone">{s}</span>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-[12px] text-stone">{time}</span>
              {u && <span className="size-2 rounded-full bg-primary" />}
            </div>
          </div>
        ))}
      </div>
    </Form>
  );
}

export function NotifPrefs() {
  const r = (t: string, s: string, on: boolean) => ({ t, s, r: <Switch on={on} /> });
  return (
    <Form n="52" label="Notification preferences" nav="Notifications">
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
    </Form>
  );
}
