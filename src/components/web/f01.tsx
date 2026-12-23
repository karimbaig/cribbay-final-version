import { VerificationPreview } from "./verification-preview";
import { useContext, useState } from "react";
import type { ReactNode } from "react";
import {
  Home,
  KeyRound,
  Wrench,
  CalendarDays,
  Lock,
  User,
  Mail,
  Gift,
  Eye,
  Camera,
  MapPin,
  IdCard,
  Fingerprint,
  CircleAlert,
  UserX,
  Building2,
  Briefcase,
  FileText,
  ChevronDown,
  ChevronRight,
  Check,
  X,
  Search,
  Hourglass,
  BadgeCheck,
  CircleX,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand, market } from "@/lib/brand";
import { listings } from "@/lib/listings";
import { Avatar, Logo } from "@/components/kit/ui";
import { serviceOptions } from "@/components/v2/revisions";
import { B, F, Choice, P, H3, Eyebrow, useD } from "./kit";
import {
  AuthCard,
  AuthShell,
  Result,
  Modal,
  Note,
  Strength,
  Ticks,
  FileRow,
  Drop,
  KV,
  Rows,
  Pill,
  DashPage,
  L,
} from "./frames";
import { HomePage } from "./public";

type Kind = "Tenant" | "Yearly agent" | "Shortlet agent" | "Service provider";
const login = (
  <span className="text-center text-[14px] text-stone">
    Already have an account? <b className="text-ink underline underline-offset-4">Sign in</b>
  </span>
);

/* ---------- Flow 01 · Onboarding & password ---------- */
function Role() {
  return (
    <AuthCard
      title="Sign up"
      steps={[1, 3]}
      heading={`How will you use ${brand.name}?`}
      foot={
        <>
          <B className="w-full">Continue</B>
          {login}
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <Choice icon={Home} t="Tenant" s="Find verified homes to rent or book" on />
        <Choice icon={KeyRound} t="Agent" s="List your own or someone else’s property" />
        <Choice icon={Wrench} t="Service provider" s="Plumbing, cleaning, electrical…" />
      </div>
      <P className="text-[14px] leading-6">
        Agents choose Yearly or Shortlet during sign-up. This choice is permanent.
      </P>
    </AuthCard>
  );
}
function AgentChoice({ shortlet }: { shortlet?: boolean }) {
  return (
    <AuthCard
      title="Agent account"
      back
      eyebrow="Step 1 of 3"
      steps={[1, 3]}
      heading="Choose your agent type"
      sub="Listing your own property? Choose an agent type too."
      foot={<B className="w-full">Continue</B>}
    >
      <div className="flex flex-col gap-3">
        <Choice icon={Home} t="Yearly agent" s="List homes for yearly rent" on={!shortlet} />
        <Choice
          icon={CalendarDays}
          t="Shortlet agent"
          s="List stays priced per night"
          on={!!shortlet}
        />
      </div>
      <Note icon={Lock}>
        Your agent type is permanent. It cannot be changed after registration.
      </Note>
      <P className="text-[14px] leading-6">
        Whether you own the property or list it for someone else, choose Yearly or Shortlet.
      </P>
    </AuthCard>
  );
}
function SignUp({ kind = "Tenant" }: { kind?: Kind }) {
  const d = useD();
  return (
    <AuthCard
      title="Sign up"
      back
      steps={[2, 3]}
      heading="Create your account"
      sub={`${kind} account · takes about 2 minutes`}
      foot={
        <>
          <Ticks on>
            I agree to the{" "}
            <a href="#legalTerms" className="text-ink">
              Terms
            </a>{" "}
            and{" "}
            <a href="#legalPrivacy" className="text-ink">
              Privacy Policy
            </a>
          </Ticks>
          <a
            href={
              {
                Tenant: "#otp",
                "Yearly agent": "#agreeAgent",
                "Shortlet agent": "#agreeShortlet",
                "Service provider": "#agreeProvider",
              }[kind]
            }
          >
            <B className="w-full">{kind === "Tenant" ? "Create account" : "Continue"}</B>
          </a>
          {login}
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <F label="Full name" value="Tunde Adeyemi" icon={User} />
        <F label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
        <div className={cn("grid gap-4", d && "grid-cols-2")}>
          <F label="Phone number" value={`${market.dialCode}  803 412 7790`} />
          <F
            label="Password"
            value="••••••••••"
            icon={Lock}
            trailing={<Eye className="size-5 text-stone" />}
          />
        </div>
        <Strength />
        <F
          label="Referral code (optional)"
          value="TUNDE7K2"
          icon={Gift}
          trailing={<span className="text-[13px] font-semibold text-success">Applied</span>}
        />
      </div>
    </AuthCard>
  );
}
function Otp() {
  return (
    <AuthCard
      title="Sign up"
      back
      steps={[3, 3]}
      heading="Check your inbox"
      sub={
        <>
          We sent a 6-digit code to <b className="text-ink">tunde.a@gmail.com</b>
        </>
      }
      foot={<B className="w-full">Confirm</B>}
    >
      <div className="grid grid-cols-6 gap-3">
        {["4", "8", "2", "", "", ""].map((x, i) => (
          <span
            key={i}
            data-selected={i === 3 ? "true" : undefined}
            className={cn(
              "tnum grid h-[72px] place-items-center rounded-[6px] border bg-background text-[28px] font-semibold text-ink",
              i === 3 ? "border-2 border-primary" : x ? "border-ink" : "border-hairline",
            )}
          >
            {x}
          </span>
        ))}
      </div>
      <span className="text-[14px] text-stone">
        Resend code in <b className="tnum text-ink">0:42</b>
      </span>
    </AuthCard>
  );
}
function ProfileSetup() {
  return (
    <AuthCard
      title="Your profile"
      eyebrow="Almost done"
      heading="Set up your profile"
      sub="Agents see this when you enquire."
      foot={<B className="w-full">Save and continue</B>}
    >
      <div className="flex items-center gap-5">
        <span className="relative">
          <Avatar initials="TA" size={84} />
          <span className="absolute -bottom-1 -right-1 grid size-9 place-items-center rounded-full bg-ink text-primary-foreground ring-4 ring-background">
            <Camera className="size-4" />
          </span>
        </span>
        <span className="flex flex-col gap-1">
          <span className="text-[16px] font-semibold text-ink">Add a photo</span>
          <span className="text-[14px] text-stone">Profiles with photos get replies faster</span>
        </span>
      </div>
      <div className="flex flex-col gap-4">
        <F label="Display name" value="Tunde Adeyemi" icon={User} />
        <F label="Preferred area" value="Lekki, Victoria Island" icon={MapPin} />
        <F
          label="About you"
          value="Software engineer, non-smoker, quiet. Looking to move in January."
          area
        />
      </div>
    </AuthCard>
  );
}
function SignIn() {
  const [landing, setLanding] = useState("discover");
  const d = useD();
  return (
    <AuthShell>
      <div
        className={cn(
          "grid w-full overflow-hidden rounded-[8px] border border-hairline bg-background shadow-float",
          d ? "max-w-[1000px] grid-cols-2" : "max-w-[568px]",
        )}
      >
        {d && (
          <div className="relative min-h-[640px]">
            <img
              src={listings[1].image}
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />
            <span className="absolute left-8 top-8 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-[8px] bg-background">
                <Logo size={30} />
              </span>
              <span className="text-[22px] font-bold tracking-[-0.02em] text-primary-foreground">
                {brand.name}
              </span>
            </span>
            <div className="absolute inset-x-8 bottom-8 flex flex-col gap-4">
              <span className="text-[15px] font-semibold text-primary-foreground">
                Serviced flat · Wuse II
              </span>
              <span className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 rounded-full",
                      i === 0 ? "w-8 bg-background" : "w-4 bg-background/50",
                    )}
                  />
                ))}
              </span>
            </div>
          </div>
        )}
        <div className="flex flex-col gap-7 p-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-[32px] font-semibold leading-[40px] tracking-[-0.03em] text-ink">
              Welcome back
            </h1>
            <P className="text-[15px] leading-6">{brand.signInTagline}</P>
          </div>
          <div className="flex flex-col gap-4">
            <F label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
            <F
              label="Password"
              value="••••••••••"
              icon={Lock}
              trailing={<Eye className="size-5 text-stone" />}
            />
            <div className="flex items-center justify-between">
              <Ticks on>
                <span className="text-ink">Keep me signed in</span>
              </Ticks>
              <span className="text-[14px] font-semibold text-primary">Forgot password?</span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <label className="flex items-center justify-between text-sm">
              Preview account
              <select
                className="rounded border border-hairline p-2"
                value={landing}
                onChange={(e) => setLanding(e.target.value)}
              >
                <option value="discover">Tenant</option>
                <option value="agentOverview">Approved yearly agent</option>
                <option value="overview">Approved host</option>
              </select>
            </label>
            <a href={"#" + landing}>
              <B className="w-full">Sign in</B>
            </a>
            <span className="flex items-center gap-4 text-[13px] text-stone">
              <span className="h-px flex-1 bg-hairline" />
              New to {brand.name}?<span className="h-px flex-1 bg-hairline" />
            </span>
            <B v="line" className="w-full">
              Create account
            </B>
          </div>
        </div>
      </div>
    </AuthShell>
  );
}
function Forgot() {
  return (
    <AuthCard
      title="Password"
      back
      heading="Reset your password"
      sub="Enter the email on your account and we'll send a reset link."
      foot={<B className="w-full">Send reset link</B>}
    >
      <F label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
    </AuthCard>
  );
}
function Reset() {
  return (
    <AuthCard
      title="Password"
      heading="Choose a new password"
      sub="Use at least 8 characters with a number."
      foot={<B className="w-full">Save password</B>}
    >
      <div className="flex flex-col gap-4">
        <F
          label="New password"
          value="••••••••••"
          icon={Lock}
          trailing={<Eye className="size-5 text-stone" />}
          state="focus"
        />
        <F label="Confirm password" value="••••••••••" icon={KeyRound} />
        <Strength />
      </div>
    </AuthCard>
  );
}

/* ---------- Flow 02 · Identity & role verification ---------- */
function Nin() {
  const { business } = useContext(VerificationPreview);
  return (
    <AuthCard
      title="Identity"
      back
      foot={
        <>
          <a href={business ? "#cac" : "#verifySubmitted"}>
            <B className="w-full">Verify</B>
          </a>
          <B v="ghost" className="w-full">
            Do this later
          </B>
        </>
      }
    >
      <span className="grid size-16 place-items-center rounded-[8px] bg-primary-soft text-primary">
        <IdCard className="size-8" strokeWidth={1.6} />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-[28px] font-semibold leading-[36px] tracking-[-0.03em]">
          Confirm your identity
        </h1>
        <P className="text-[15px] leading-6">
          {business
            ? "Use the owner’s or representative’s NIN, then submit the CAC certificate and RC number."
            : "Enter your NIN. Tenants can browse freely and return to verification from Settings or Profile at any time."}
        </P>
      </div>
      <F
        label="NIN"
        value="2481 093 7716"
        state="focus"
        hint="11 digits · on your NIN slip or NIMC app"
      />
      <Note icon={Fingerprint}>
        Encrypted and checked with the national register. Others only see an “ID verified” mark.
      </Note>
    </AuthCard>
  );
}
function Locked() {
  return (
    <Modal
      top={200}
      w={480}
      behind={
        <DashPage
          role="yearly"
          active="Listings"
          title="Listings"
          actions={<B sm>List a property</B>}
        >
          <div className="grid grid-cols-2 gap-4">
            {L(listings[0])}
            {L(listings[1])}
          </div>
        </DashPage>
      }
    >
      <span className="grid size-16 place-items-center rounded-[8px] bg-primary-soft text-primary">
        <Building2 className="size-8" strokeWidth={1.6} />
      </span>
      <div className="flex flex-col gap-2">
        <H3 className="text-[24px] leading-[32px]">{"Verify to post a listing"}</H3>
        <P className="text-[15px] leading-6">
          {
            "Yearly and Shortlet agents confirm their identity before their first listing goes live."
          }
        </P>
      </div>
      <div className="flex flex-col gap-2">
        <B className="w-full">Verify my identity</B>
        <B v="ghost" className="w-full">
          Not now
        </B>
      </div>
    </Modal>
  );
}
function ServiceField({
  picked,
  open,
  full,
}: {
  picked: string[];
  open?: boolean;
  full?: boolean;
}) {
  return (
    <div className="relative flex flex-col gap-1.5">
      <div
        className={cn(
          "flex min-h-[60px] items-center gap-3 rounded-[6px] border bg-background px-4 py-2.5",
          open ? "border-2 border-primary" : "border-hairline",
        )}
      >
        <Wrench className="size-5 shrink-0 text-stone" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.1em]",
              open ? "text-primary" : "text-stone",
            )}
          >
            Services you offer
          </span>
          {picked.length ? (
            <div className="flex flex-wrap gap-1.5">
              {picked.map((s) => (
                <span
                  key={s}
                  className="inline-flex h-7 items-center gap-1.5 rounded-[4px] bg-ink px-2.5 text-[13px] font-semibold text-primary-foreground"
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
      <span className="px-1 text-[12px] text-stone">{picked.length} of 2 selected</span>
      {open && (
        <div
          data-dropdown
          className="flex flex-col gap-3 rounded-[8px] border border-hairline bg-background p-4 shadow-float"
        >
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-semibold text-ink">Choose services</span>
            <span className="tnum text-[14px] font-semibold text-stone">{picked.length}/2</span>
          </div>
          <span className="flex h-12 items-center gap-3 rounded-[6px] bg-paper px-4 text-[15px] text-stone">
            <Search className="size-[18px]" />
            Search {serviceOptions.length} services
          </span>
          {full && (
            <Note tone="wait">You can offer up to 2 services. Remove one to choose another.</Note>
          )}
          <div className="flex flex-col">
            {serviceOptions.slice(0, 7).map((s) => {
              const on = picked.includes(s);
              return (
                <span
                  key={s}
                  data-selected={on ? "true" : undefined}
                  className={cn(
                    "flex h-12 items-center justify-between rounded-[6px] px-3 text-[15px] font-medium",
                    on ? "bg-primary-soft font-semibold text-ink" : "text-ink",
                    full && !on && "opacity-35",
                  )}
                >
                  {s}
                  <span
                    className={cn(
                      "grid size-5 place-items-center rounded-[4px] border-2",
                      on ? "border-ink bg-ink text-primary-foreground" : "border-stone/40",
                    )}
                  >
                    {on && <Check className="size-3.5" strokeWidth={3} />}
                  </span>
                </span>
              );
            })}
          </div>
          <B className="w-full">Done</B>
        </div>
      )}
    </div>
  );
}
function ProviderSetup({
  picked = ["Plumbing", "Electrical"],
  open,
  full,
}: {
  picked?: string[];
  open?: boolean;
  full?: boolean;
}) {
  return (
    <AuthCard
      title="Provider setup"
      back
      eyebrow="Provider setup"
      heading="What do you offer?"
      sub="Pick 1 or 2 services. Clients find you by these."
      {...(open ? {} : { foot: <B className="w-full">Continue</B> })}
    >
      <ServiceField picked={picked} {...(open ? { open } : {})} {...(full ? { full } : {})} />
      {!open && (
        <>
          <F label="Business name" value="Okafor Plumbing Works" icon={Briefcase} />
          <div className="flex h-[60px] items-center justify-between rounded-[6px] border border-hairline bg-background px-4">
            <span className="flex flex-col">
              <Eyebrow className="text-[11px]">Coverage area</Eyebrow>
              <span className="text-[15px] font-medium text-ink">Within 15 km</span>
            </span>
            <ChevronRight className="size-5 text-stone" />
          </div>
        </>
      )}
    </AuthCard>
  );
}
type Map = Record<string, [string, ReactNode]>;
export const s01: Map = {
  welcome: ["Welcome · signed-out home", <HomePage key="w" />],
  role: ["Sign up · choose account type", <Role key="r" />],
  lettingChoice: ["Sign up · agent type, Yearly selected", <AgentChoice key="a" />],
  agentChoiceShortlet: [
    "Sign up · agent type, Shortlet selected",
    <AgentChoice key="b" shortlet />,
  ],
  signup: ["Sign up · create account, Tenant", <SignUp key="s" />],
  signupAgent: ["Sign up · create account, Yearly agent", <SignUp key="sa" kind="Yearly agent" />],
  signupShortlet: [
    "Sign up · create account, Shortlet agent",
    <SignUp key="ss" kind="Shortlet agent" />,
  ],
  signupProvider: [
    "Sign up · create account, Service provider",
    <SignUp key="sp" kind="Service provider" />,
  ],
  otp: ["Verify email", <Otp key="o" />],
  profileSetup: ["Profile setup", <ProfileSetup key="p" />],
  signin: ["Sign in", <SignIn key="i" />],
  forgot: ["Forgot password", <Forgot key="f" />],
  resetSent: [
    "Reset link sent",
    <Result
      key="rs"
      shell="auth"
      tone="info"
      icon={Mail}
      title="Check your email"
      text="We sent a reset link to tunde.a@gmail.com. It expires in 30 minutes."
      primary="Open email"
      secondary="Resend link"
    />,
  ],
  reset: ["New password", <Reset key="n" />],
  resetDone: [
    "Password updated",
    <Result
      key="rd"
      shell="auth"
      tone="success"
      title="Password updated"
      text="You can now sign in with your new password on any device."
      primary="Sign in"
    />,
  ],
};
export const s02: Map = {
  nin: ["Verify your identity", <Nin key="n" />],
  lockedPost: ["Locked · post listing", <Locked key="lp" />],
  providerSetup: ["Service provider · setup", <ProviderSetup key="ps" />],
  providerPicker: [
    "Provider setup · choose services",
    <ProviderSetup key="pp" picked={["Plumbing"]} open />,
  ],
  providerLimit: ["Provider setup · limit reached", <ProviderSetup key="pl" open full />],
};
