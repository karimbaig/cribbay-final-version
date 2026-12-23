import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Lock,
  Eye,
  User,
  Check,
  CircleAlert,
  Home,
  KeyRound,
  Fingerprint,
  Briefcase,
  Wrench,
  CalendarDays,
  IdCard,
  Building2,
  Gift,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatform } from "@/lib/platform";
import { Logo } from "@/components/kit/ui";
import { photos, listings } from "@/lib/listings";
import { brand, market } from "@/lib/brand";
import { Btn, Display, Eyebrow, IdVerified, Input, Nav, Phone as P, Steps, Feed } from "./kit";

export function Splash() {
  return (
    <P n="01" label="Splash" ink>
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-7 text-center">
        <span className="grid size-[84px] place-items-center rounded-[8px] bg-background">
          <Logo size={48} />
        </span>
        <div className="text-[48px] font-semibold leading-[52px] tracking-[-0.05em]">
          {brand.name}
        </div>
        <p className="max-w-[300px] text-[17px] leading-7 text-primary-foreground/70">
          {brand.tagline}
        </p>
      </div>
      <div className="flex justify-center pb-16">
        <div className="h-1 w-24 overflow-hidden rounded-full bg-ink-line">
          <div className="h-full w-1/2 rounded-full bg-background" />
        </div>
      </div>
    </P>
  );
}

export function Welcome() {
  return (
    <P n="02" label="Welcome">
      <div className="relative flex flex-1 flex-col">
        <div className="relative mx-3 mt-1 flex-1 overflow-hidden rounded-[8px]">
          <img src={photos.home1} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute left-4 top-4">
            <IdVerified onPhoto />
          </div>
        </div>
        <div className="flex flex-col gap-6 px-7 pb-12 pt-8">
          <Display>Homes, hosts and home services you can trust.</Display>
          <div className="flex items-center gap-3">
            <Btn className="flex-1">Get started</Btn>
            <span className="grid size-14 shrink-0 place-items-center rounded-[6px] border border-hairline">
              <ArrowRight className="size-5" />
            </span>
          </div>
        </div>
      </div>
    </P>
  );
}

export function Choice({
  icon: Icon,
  title,
  text,
  on,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  on?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-[8px] bg-background p-4",
        on && "ring-2 ring-ink",
      )}
    >
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-[6px]",
          on ? "bg-ink text-primary-foreground" : "bg-paper-deep",
        )}
      >
        <Icon className="size-5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[16px] font-semibold tracking-[-0.01em]">{title}</span>
        <span className="truncate text-[13px] text-stone">{text}</span>
      </div>
      <span
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-full border-2",
          on ? "border-ink bg-ink text-primary-foreground" : "border-hairline",
        )}
      >
        {on && <Check className="size-3.5" />}
      </span>
    </div>
  );
}

export function Role() {
  return (
    <P n="03" label="Choose account type">
      <Nav />
      <div className="flex flex-1 flex-col gap-5 px-5 pb-12 pt-1">
        <div className="flex flex-col gap-3">
          <Steps total={3} at={0} />
          <Eyebrow>Step 1 of 3</Eyebrow>
          <Display>How will you use {brand.name}?</Display>
        </div>
        <div className="flex flex-col gap-2.5">
          <Choice icon={Home} title="Tenant" text="Find verified homes to rent or book" on />
          <Choice icon={KeyRound} title="Agent" text="List your own or someone else’s property" />
          <Choice icon={Wrench} title="Service provider" text="Plumbing, cleaning, electrical…" />
        </div>
        <p className="text-[13px] leading-5 text-stone">
          Agents choose Yearly or Shortlet during sign-up. This choice is permanent.
        </p>
        <div className="mt-auto">
          <Btn>Continue</Btn>
        </div>
      </div>
    </P>
  );
}

export function ReferralInput() {
  return (
    <Input
      label="Referral code (optional)"
      value="TUNDE7K2"
      icon={Gift}
      trailing={<span className="text-[12px] font-semibold text-success">Applied</span>}
    />
  );
}

/** Shared registration, including an optional referral code for every account role. */
export function SignUp({
  kind = "Tenant",
}: {
  kind?: "Tenant" | "Yearly agent" | "Shortlet agent" | "Service provider";
}) {
  return (
    <P
      n={
        kind === "Tenant"
          ? "04"
          : kind === "Shortlet agent"
            ? "04a"
            : kind === "Service provider"
              ? "04f"
              : "04b"
      }
      label={kind === "Tenant" ? "Create account" : `Create account · ${kind.toLowerCase()}`}
    >
      <Nav />
      <div className="flex flex-1 flex-col gap-4 px-5 pb-10 pt-1">
        <div className="flex flex-col gap-2">
          <Steps total={3} at={1} />
          <Eyebrow>Step 2 of 3</Eyebrow>
          <Display>Create your account</Display>
          <p className="text-[15px] text-stone">{kind} account · takes about 2 minutes</p>
        </div>
        <div className="flex flex-col gap-2.5">
          <Input label="Full name" value="Tunde Adeyemi" icon={User} />
          <Input label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
          <Input label="Phone number" value={`${market.dialCode}  803 412 7790`} />
          <div className="flex flex-col gap-2">
            <Input
              label="Password"
              value="••••••••••"
              icon={Lock}
              trailing={<Eye className="size-5 text-stone" />}
            />
            <div className="flex gap-1.5 px-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={cn("h-1 flex-1 rounded-full", i < 3 ? "bg-success" : "bg-hairline")}
                />
              ))}
            </div>
            <span className="px-1 text-[12px] font-semibold text-success">Strong password</span>
          </div>
          <ReferralInput />
        </div>
        <div className="mt-auto flex flex-col gap-4">
          <div className="flex items-start gap-3 text-[13px] leading-5 text-stone">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[4px] bg-ink text-primary-foreground">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <span>
              I agree to the <b className="font-semibold text-ink">Terms</b> and{" "}
              <b className="font-semibold text-ink">Privacy Policy</b>
            </span>
          </div>
          <Btn>{kind === "Tenant" ? "Create account" : "Continue"}</Btn>
        </div>
      </div>
    </P>
  );
}

export function Otp() {
  const d = ["4", "8", "2", "", "", ""];
  const p = usePlatform();
  return (
    <P n="05" label="Verify email">
      <Nav />
      <div className="flex flex-1 flex-col gap-8 px-5 pb-12 pt-1">
        <div className="flex flex-col gap-3">
          <Steps total={3} at={2} />
          <Eyebrow>Step 3 of 3</Eyebrow>
          <Display>Check your inbox</Display>
          <p className="text-[15px] leading-6 text-stone">
            We sent a 6-digit code to{" "}
            <span className="font-semibold text-ink">tunde.a@gmail.com</span>
          </p>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {d.map((x, i) => (
            <span
              key={i}
              className={cn(
                "tnum grid h-16 place-items-center rounded-[6px] text-[26px] font-semibold",
                p === "ios" ? "bg-background" : "border border-hairline",
                i === 3 && (p === "ios" ? "ring-2 ring-primary" : "border-2 border-primary"),
              )}
            >
              {x}
            </span>
          ))}
        </div>
        <span className="tnum text-[14px] text-stone">
          Resend code in <span className="font-semibold text-ink">0:42</span>
        </span>
        <div className="mt-auto">
          <Btn>Confirm</Btn>
        </div>
      </div>
    </P>
  );
}

export function SignIn() {
  const p = usePlatform();
  const r = "rounded-[8px]";
  return (
    <P n="06" label="Sign in">
      <div className="relative h-[292px] shrink-0">
        <div className="absolute inset-x-3 top-0 h-[250px] overflow-hidden rounded-[8px] bg-primary-soft">
          <div className="absolute -right-16 -top-16 size-56 rounded-full border-[28px] border-background/60" />
          <div className="absolute -left-10 bottom-[-60px] size-44 rounded-full border-[22px] border-primary/10" />
        </div>
        <img
          src={photos.home3}
          alt=""
          className={cn(
            "absolute left-7 top-10 h-[176px] w-[124px] -rotate-[8deg] object-cover shadow-float",
            r,
          )}
        />
        <img
          src={photos.home4}
          alt=""
          className={cn(
            "absolute right-7 top-10 h-[176px] w-[124px] rotate-[8deg] object-cover shadow-float",
            r,
          )}
        />
        <div
          className={cn(
            "absolute left-1/2 top-5 h-[212px] w-[168px] -translate-x-1/2 overflow-hidden shadow-float ring-4 ring-background",
            r,
          )}
        >
          <img src={photos.home2} alt="" className="size-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/70 to-transparent" />
          <span className="absolute inset-x-3 bottom-3 truncate text-[12px] font-semibold text-primary-foreground">
            Serviced flat · Wuse II
          </span>
        </div>
        <div className="absolute left-1/2 top-[236px] flex -translate-x-1/2 items-center gap-2.5 rounded-[8px] bg-background py-2 pl-2 pr-5 shadow-float">
          <span className="grid size-11 place-items-center rounded-[6px] bg-primary-soft">
            <Logo size={30} />
          </span>
          <span className="text-[19px] font-bold tracking-[-0.02em] text-ink">{brand.name}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-10 pt-4">
        <div className="flex justify-center gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn("rounded-full", i === 0 ? "h-1.5 w-6 bg-ink" : "size-1.5 bg-hairline")}
            />
          ))}
        </div>
        <div className="mt-4 flex flex-col items-center gap-1.5 text-center">
          <Display className="text-[32px] leading-[38px]">Welcome back</Display>
          <p className="max-w-[290px] text-[15px] leading-6 text-stone">{brand.signInTagline}</p>
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          <Input label="Email" value="tunde.a@gmail.com" icon={Mail} state="focus" />
          <Input
            label="Password"
            value="••••••••••"
            icon={Lock}
            trailing={<Eye className="size-5 text-stone" />}
          />
          <div className="flex items-center justify-between px-1">
            <span className="flex items-center gap-2 text-[13px] font-medium text-stone">
              <span className="grid size-5 place-items-center rounded-[4px] bg-ink text-primary-foreground">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              Keep me signed in
            </span>
            <span className="text-[14px] font-semibold text-primary">Forgot password?</span>
          </div>
        </div>
        <div className="mt-auto flex flex-col gap-2.5 pt-4">
          <div className="flex items-center gap-2.5">
            <Btn className="flex-1">Sign in</Btn>
            <span
              aria-label={p === "ios" ? "Face ID" : "Fingerprint"}
              className="grid size-14 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary"
            >
              <Fingerprint className="size-6" />
            </span>
          </div>
          <div className="flex items-center gap-3 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-stone">
            <span className="h-px flex-1 bg-hairline" />
            New to {brand.name}?<span className="h-px flex-1 bg-hairline" />
          </div>
          <Btn variant="line">Create account</Btn>
        </div>
      </div>
    </P>
  );
}

/** Version 1 "Confirm your identity" layout, opened from Profile or the home banner. */
export function Nin() {
  return (
    <P n="24" label="NIN verification">
      <Nav title="Identity" />
      <div className="flex flex-1 flex-col gap-6 px-5 pb-12 pt-2">
        <span className="grid size-16 place-items-center rounded-[8px] bg-primary-soft text-primary">
          <IdCard className="size-7" />
        </span>
        <div className="flex flex-col gap-2">
          <Display>Confirm your identity</Display>
          <p className="text-[15px] leading-6 text-stone">
            Enter your NIN. For a registered business use the owner’s or representative’s NIN. It's
            never shown on your profile.
          </p>
        </div>
        <Input
          label="NIN"
          value="2481 093 7716"
          state="focus"
          hint="11 digits · on your NIN slip or NIMC app"
        />
        <div className="flex items-center gap-3 rounded-[6px] bg-background p-4">
          <IdCard className="size-5 text-stone" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[14px] font-semibold">NIN slip.jpg</span>
            <span className="text-[12px] text-stone">
              Photo of your NIN slip or card · uploaded
            </span>
          </div>
          <Check className="size-5 text-success" />
        </div>
        <div className="flex items-start gap-3 rounded-[8px] bg-background p-4">
          <Fingerprint className="size-5 shrink-0 text-primary" />
          <p className="text-[13px] leading-5 text-stone">
            You can browse homes without verifying. Do it any time from Profile or Settings.
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <Btn>Verify</Btn>
          <Btn variant="ghost">Do this later</Btn>
        </div>
      </div>
    </P>
  );
}

/** Posting requires agent verification. Browsing remains open. */
export function Locked() {
  return (
    <P n={"28"} label={"Locked · post listing"}>
      <div className="flex flex-col gap-3 px-5 pt-2 opacity-40">
        <div className="flex h-14 items-center gap-3 rounded-[6px] bg-background px-4">
          <Building2 className="size-5" />
          <span className="text-[15px] text-stone">My listings</span>
        </div>
        <Feed l={listings[1]} compact />
      </div>
      <div className="absolute inset-0 z-20 bg-ink/40" />
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-5 rounded-t-[10px] bg-paper px-6 pb-12 pt-3">
        <span className="mx-auto h-1 w-10 rounded-full bg-hairline" />
        <span className="grid size-14 place-items-center rounded-[8px] bg-primary-soft text-primary">
          <Building2 className="size-7" />
        </span>
        <div className="flex flex-col gap-2">
          <span className="text-[24px] font-semibold leading-8 tracking-[-0.025em]">
            {"Verify to post a listing"}
          </span>
          <p className="text-[15px] leading-6 text-stone">
            {
              "Agents and hosts verify with their NIN, plus CAC registration for registered businesses, before their first listing goes live."
            }
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Btn>Verify my identity</Btn>
          <Btn variant="ghost">Not now</Btn>
        </div>
      </div>
    </P>
  );
}
