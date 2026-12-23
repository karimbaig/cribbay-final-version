import { agreement, DepositSetup } from "../revision";
import { VerificationPreview } from "./verification-preview";
import { CookieChoiceContext } from "../v2/legal";
import { useContext, useState, type ReactNode } from "react";
import {
  BookOpenText,
  ChevronRight,
  Download,
  Lock,
  FileText,
  Building2,
  User,
  WifiOff,
  TriangleAlert,
} from "lucide-react";
import {
  legalDocs,
  legalUpdated,
  legalPlaceholder,
  sectionCopy,
  roleAgreement,
  cookieGroups,
  type LegalDoc,
} from "@/lib/legal";
import {
  accountTypes,
  docInfo,
  requiredDocs,
  verifyStates,
  stateLabel,
  stateTone,
  verifyCopy,
  type VerifyRole,
} from "@/lib/verification";
import { roleLabels } from "@/lib/account-role";
import { cancellationPolicies, damageRules } from "@/lib/policies";
import { PolicyContext, PriceEditor, MarketNotice, PolicyCard } from "../v2/trust";
import { Site, Grid, Card, B, F, Choice, H2, H3, P, ProBadge, Sw, useD } from "./kit";
import {
  AccountPage,
  AuthCard,
  DashPage,
  Drop,
  Modal,
  Result,
  Rows,
  SitePage,
  Ticks,
  Wiz,
  Pill,
} from "./frames";
import { HomePage } from "./public";
import { providerPlans } from "./f12";

export function Documents({ doc }: { doc: LegalDoc }) {
  const desktop = useD();
  return (
    <Site search="none">
      <div className="mx-auto max-w-[1120px] px-10 py-16">
        <div className="flex items-center justify-between gap-6 border-b pb-8">
          <div>
            <a href="#legal" className="text-sm text-stone">
              Legal
            </a>
            <H2>{doc.title}</H2>
            <P>{legalUpdated}</P>
          </div>
          <a href={`/legal/${doc.id}.pdf`} download={`Cribbay-${doc.id}-draft.pdf`}>
            <B v="line" icon={Download}>
              Download PDF
            </B>
          </a>
        </div>
        <div
          className={`grid pt-10 ${desktop ? "grid-cols-[280px_1fr] gap-16" : "grid-cols-[200px_1fr] gap-8"}`}
        >
          <aside className="flex flex-col gap-4 text-sm">
            <b>Contents</b>
            {doc.sections.map((s, i) => (
              <a className="text-stone hover:underline" href={`#${doc.id}-${i}`} key={s}>
                {i + 1}. {s}
              </a>
            ))}
          </aside>
          <article className="space-y-10">
            {doc.sections.map((s, i) => (
              <section id={`${doc.id}-${i}`} key={s}>
                <H3>
                  {i + 1}. {s}
                </H3>
                <P className="mt-3">{sectionCopy(s)}</P>
              </section>
            ))}
          </article>
        </div>
      </div>
    </Site>
  );
}
function Hub() {
  return (
    <Site search="none">
      <div className="mx-auto max-w-[880px] px-10 py-16">
        <H2>Legal</H2>
        <div className="mt-9 divide-y">
          {legalDocs.map((d) => (
            <a
              key={d.id}
              href={"#" + d.id}
              className="flex items-center gap-6 py-5 text-lg hover:underline"
            >
              <BookOpenText strokeWidth={1.5} />
              {d.title}
              <ChevronRight className="ml-auto size-5 text-stone" />
            </a>
          ))}
        </div>
      </div>
    </Site>
  );
}
function Selector({ role, business: initial }: { role: VerifyRole; business: boolean }) {
  const [business, setBusiness] = useState(initial);
  const a = accountTypes[role];
  const preview = useContext(VerificationPreview);
  return (
    <AuthCard
      title={roleLabels[role]}
      heading={a.question}
      back
      foot={
        <a href="#nin" onClick={() => preview.setBusiness(business)}>
          <B className="w-full">Continue</B>
        </a>
      }
    >
      <button className="text-left" aria-pressed={!business} onClick={() => setBusiness(false)}>
        <Choice icon={User} t={a.individual[0]} s={a.individual[1]} on={!business} />
      </button>
      <button className="text-left" aria-pressed={business} onClick={() => setBusiness(true)}>
        <Choice icon={Building2} t={a.business[0]} s={a.business[1]} on={business} />
      </button>
      <H3>Documents needed</H3>
      <Rows
        items={requiredDocs(role, business ? "business" : "individual").map((id) => ({
          icon: FileText,
          t: docInfo[id].t,
          s: business ? docInfo[id].business : docInfo[id].s,
          chevron: false,
        }))}
      />
    </AuthCard>
  );
}
export function GuestPolicy() {
  return (
    <div className="space-y-4">
      <PolicyCard />
      <H3>Damage and deposit rules</H3>
      <Rows items={damageRules.map(([t, s]) => ({ t, s, chevron: false }))} />
      <MarketNotice />
    </div>
  );
}
function PolicySelector() {
  const { selected, choose } = useContext(PolicyContext);
  return (
    <Wiz role="shortlet" at={3} total={7} title="Cancellation policy">
      {cancellationPolicies.map((p) => (
        <button
          key={p.id}
          type="button"
          className="text-left"
          aria-pressed={selected === p.id}
          onClick={() => choose(p.id)}
        >
          <Choice t={p.t} s={p.s} on={selected === p.id} />
        </button>
      ))}
    </Wiz>
  );
}
function Locked({ detail = false }: { detail?: boolean }) {
  return (
    <DashPage
      role="yearly"
      active="Leads"
      title={detail ? "Locked enquiry" : "Leads"}
      sub="You’ve used your free leads. New enquiries unlock next month or as soon as you upgrade to Pro."
      actions={
        <a href="#plans">
          <B>Upgrade to Pro</B>
        </a>
      }
    >
      <Card>
        <Rows
          items={["4-Bed Semi-Detached Duplex", "2-Bed Flat"].slice(0, detail ? 1 : 2).map((t) => ({
            t: detail ? t : <a href="#leadLocked">{t}</a>,
            icon: Lock,
            s: "New enquiry",
            r: <Pill tone="wait">Locked</Pill>,
          }))}
        />
      </Card>
      <a href="#leadsLocked">
        <B v="line">Wait until next month</B>
      </a>
    </DashPage>
  );
}
function Skeleton({ detail = false }: { detail?: boolean }) {
  return (
    <Site>
      <div className="space-y-8 px-12 py-16">
        <div className="h-9 w-72 rounded bg-paper-deep" />
        <Grid d={detail ? 1 : 3} t={detail ? 1 : 2}>
          {Array.from({ length: detail ? 1 : 6 }, (_, i) => (
            <div key={i} className="space-y-4">
              <div className={`rounded-lg bg-paper-deep ${detail ? "h-96" : "h-56"}`} />
              <div className="h-5 w-3/4 rounded bg-paper-deep" />
              <div className="h-4 w-1/2 rounded bg-paper-deep" />
            </div>
          ))}
        </Grid>
      </div>
    </Site>
  );
}
function UpdatedTerms() {
  const [accepted, accept] = useState(false);
  return (
    <Modal
      behind={<HomePage />}
      title="We've updated our terms"
      foot={
        <button
          className="w-full disabled:opacity-50"
          disabled={!accepted}
          onClick={() => {
            window.location.hash = "discover";
          }}
        >
          <B className="w-full">Accept and continue</B>
        </button>
      }
    >
      <P>
        Review the updated{" "}
        <a className="underline" href="#legalTerms">
          Terms of Service
        </a>{" "}
        and{" "}
        <a className="underline" href="#legalPrivacy">
          Privacy Policy
        </a>{" "}
        to continue.
      </P>
      <label className="flex gap-3 text-sm">
        <input
          type="checkbox"
          className="size-5 accent-ink"
          checked={accepted}
          onChange={(e) => accept(e.target.checked)}
        />
        I have read and agree to the updated terms
      </label>
      <a href="#welcome">
        <B v="ghost">Sign out</B>
      </a>
    </Modal>
  );
}
function ConsentBanner() {
  const { save } = useContext(CookieChoiceContext);
  return (
    <div className="relative">
      <HomePage />
      <div className="absolute inset-x-8 bottom-8 flex flex-wrap items-center gap-4 rounded-lg border bg-background p-7 shadow-float">
        <div className="min-w-64 flex-1">
          <H3>Cookies on Cribbay</H3>
          <P>Choose which optional cookies to allow.</P>
        </div>
        <a href="#cookiePrefs">Cookie preferences</a>
        <button onClick={() => save(cookieGroups.map((g) => !!g.locked))}>
          <B v="line">Reject non-essential</B>
        </button>
        <button onClick={() => save(cookieGroups.map(() => true))}>
          <B>Accept all</B>
        </button>
      </div>
    </div>
  );
}

function Preferences() {
  const { saved, save } = useContext(CookieChoiceContext);
  const [draft, change] = useState<boolean[] | null>(null);
  const values = draft ?? saved;
  return (
    <AccountPage
      active="Settings"
      title="Cookie preferences"
      foot={
        <button
          onClick={() => {
            save(values);
            change(null);
            window.location.hash = "settings";
          }}
        >
          <B>Save choices</B>
        </button>
      }
    >
      <Rows
        items={cookieGroups.map((g, i) => ({
          t: g.t,
          s: g.s,
          r: g.locked ? (
            "Always on"
          ) : (
            <button
              role="switch"
              aria-label={g.t}
              aria-checked={!!values[i]}
              onClick={() => change(values.map((value, k) => (i === k ? !value : value)))}
            >
              <Sw on={!!values[i]} />
            </button>
          ),
        }))}
      />
    </AccountPage>
  );
}

export const updates: Record<string, [string, ReactNode]> = {
  ...providerPlans,
  cac: [
    "CAC verification",
    <AuthCard
      title="Verification"
      heading="CAC registration"
      back
      foot={
        <a href="#cacReceived">
          <B className="w-full">Submit</B>
        </a>
      }
    >
      <F label="RC number" value="RC 1823407" />
      <Drop
        t="Upload CAC registration certificate"
        s="Certificate issued by the Corporate Affairs Commission"
      />
    </AuthCard>,
  ],
  leadsLocked: ["Leads · locked inbox", <Locked />],
  leadLocked: ["Locked enquiry", <Locked detail />],
  editPrice: [
    "Edit listing · nightly price",
    <DashPage
      role="shortlet"
      active="Listings"
      title="Edit listing"
      crumb="Price per night"
      narrow
      foot={<B>Done</B>}
    >
      <PriceEditor initial={90000} editingListing />
      <DepositSetup />
    </DashPage>,
  ],
  priceCollapsed: [
    "Nightly price · collapsed",
    <Wiz role="shortlet" draft at={2} total={7} title="Price per night">
      <PriceEditor open={false} />
      <DepositSetup example />
    </Wiz>,
  ],
  cancelPolicy: ["Shortlet · cancellation policy", <PolicySelector />],
  bookingPolicies: [
    "Booking · policies",
    <SitePage title="Before you book" narrow>
      <GuestPolicy />
    </SitePage>,
  ],
  providerAccount: [
    "Provider · profile & plan",
    <AccountPage user="provider" active="Profile" title="Okafor Plumbing">
      <Rows
        items={[
          ["Choose a plan", "providerPlans"],
          ["Subscription", "providerSubActive"],
          ["Payment history", "providerSubHistory"],
          ["Subscription credit", "providerSubCredit"],
          ["Verification", "providerVerify"],
          ["Settings", "settings"],
        ].map(([t, id]) => ({ t: <a href={"#" + id}>{t}</a> }))}
      />
    </AccountPage>,
  ],
  providerBadge: [
    "Provider · Pro badge",
    <AccountPage user="provider" active="Profile" title="Service provider">
      <Card>
        <div className="flex items-center gap-3">
          <H3>Chinedu Okafor</H3>
          <ProBadge />
        </div>
        <P>Okafor Plumbing · Ikeja, Lagos</P>
      </Card>
    </AccountPage>,
  ],
  legal: ["Legal", <Hub />],
  legalMore: [
    "Legal · Settings",
    <AccountPage active="Settings" title="Legal">
      <Rows
        items={legalDocs.map((d) => ({
          t: <a href={"#" + d.id}>{d.title}</a>,
          icon: BookOpenText,
        }))}
      />
    </AccountPage>,
  ],
  termsUpdated: ["We've updated our terms", <UpdatedTerms />],
  cookieBanner: ["Cookie consent", <ConsentBanner />],
  cookiePrefs: ["Cookie preferences", <Preferences />],
  loadingHome: ["Loading · home", <Skeleton />],
  loadingDetails: ["Loading · listing", <Skeleton detail />],
  errorScreen: [
    "Something went wrong",
    <Result
      title="Something went wrong"
      tone="error"
      icon={TriangleAlert}
      text="We couldn’t load this page."
      primary="Try again"
    />,
  ],
  offline: [
    "Offline",
    <Result
      title="You’re offline"
      tone="wait"
      icon={WifiOff}
      text="Check your connection and try again."
      primary="Try again"
    />,
  ],
};
for (const doc of legalDocs) updates[doc.id] = [doc.title, <Documents doc={doc} />];
for (const [role, id, suffix] of [
  ["agent", "agentType", "Agent"],
  ["shortlet", "hostAuth", "Shortlet"],
  ["pro", "providerVerify", "Provider"],
] as const) {
  for (const business of [false, true])
    updates[id + (business ? "Business" : "")] = [
      roleLabels[role] + " · " + accountTypes[role][business ? "business" : "individual"][0],
      <Selector role={role} business={business} />,
    ];
  const title = roleAgreement[role];
  updates["agree" + suffix] = [
    roleLabels[role] + " · terms",
    <AuthCard
      title={roleLabels[role]}
      heading={title}
      foot={
        <a href="#otp">
          <B className="w-full">Agree and continue</B>
        </a>
      }
    >
      <P>{legalPlaceholder}</P>
      {role === "shortlet" && <P>{agreement}</P>}
      <a className="underline" href={role === "pro" ? "#legalProvider" : "#legalAgentHost"}>
        Read the full terms
      </a>
      <Ticks on>
        I agree to the <a href="#legalTerms">Terms</a> and{" "}
        <a href="#legalPrivacy">Privacy Policy</a>
      </Ticks>
      <Ticks on>I agree to the {title}</Ticks>
    </AuthCard>,
  ];
}
verifyStates.forEach((s, i) => {
  for (const doc of ["nin", "cac"] as const) {
    const id =
      doc === "nin"
        ? ["verifySubmitted", "vPending", "ninDone", "ninFailed", "vRejected", "ninDup"][i]!
        : "cac" + s[0]!.toUpperCase() + s.slice(1);
    const c = verifyCopy[doc][s];
    updates[id] = [
      doc.toUpperCase() + " · " + stateLabel[s],
      <Result shell="auth" tone={stateTone[s]} {...c}>
        <Rows
          items={[
            {
              t: doc === "nin" ? "NIN" : "CAC registration",
              s:
                doc === "nin"
                  ? "Private individual · •••• ••• 7716"
                  : "Registered business · RC 1823407",
              r: <Pill tone={stateTone[s]}>{stateLabel[s]}</Pill>,
            },
          ]}
        />
      </Result>,
    ];
  }
});
