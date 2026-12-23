import { createContext, useContext, useState } from "react";
import {
  BookOpenText,
  ChevronRight,
  ChevronUp,
  Cookie,
  Download,
  RefreshCw,
  ScrollText,
  Search,
  SlidersHorizontal,
  TriangleAlert,
  WifiOff,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";
import { listings } from "@/lib/listings";
import {
  cookieGroups,
  legalDocs,
  legalPlaceholder,
  sectionCopy,
  legalUpdated,
  type LegalDoc,
} from "@/lib/legal";
import { Btn, Display, Dock, Eyebrow, Feed, Nav, Phone as P, Switch } from "./kit";
import { tabs } from "./app";
import { Form, Note, Pill, Rows, Sheet, Status } from "./parts";

/* ---------- Legal hub (Airbnb Legal layout): one row per document ---------- */
export function LegalRow({ title }: { title: string }) {
  return (
    <div
      data-destination={legalDocs.find((d) => d.title === title)?.id}
      className="flex h-[58px] shrink-0 items-center gap-4"
    >
      <BookOpenText className="size-6 shrink-0" strokeWidth={1.5} />
      <span className="min-w-0 flex-1 truncate text-[16px]">{title}</span>
      <ChevronRight className="size-5 shrink-0 text-stone" />
    </div>
  );
}
export function LegalHub({ more = false }: { more?: boolean }) {
  return (
    <P n={more ? "170b" : "170"} label={more ? "Legal · scrolled" : "Legal"}>
      <Nav {...(more ? { title: "Legal" } : {})} />
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar px-5 pt-2">
        {!more && <Display className="pb-5 text-[36px] leading-[42px]">Legal</Display>}
        {(more ? legalDocs.slice(4) : legalDocs).map((d) => (
          <LegalRow key={d.id} title={d.title} />
        ))}
      </div>
    </P>
  );
}

/** Standard legal document layout: title, last updated, Download PDF, contents, then the sections. */
export function LegalDocScreen({ doc }: { doc: LegalDoc }) {
  const i = legalDocs.indexOf(doc) + 1;
  return (
    <P n={`171.${i}`} label={`Legal · ${doc.title}`}>
      <Nav title="Legal" />
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto no-scrollbar px-5 pt-1 *:shrink-0">
        <div className="flex flex-col gap-2">
          <Display className="text-[30px] leading-[36px]">{doc.title}</Display>
          <span className="text-[13px] text-stone">{legalUpdated}</span>
        </div>
        <a
          href={`/legal/${doc.id}.pdf`}
          download={`Cribbay-${doc.id}-draft.pdf`}
          onClick={(e) => e.stopPropagation()}
        >
          <Btn variant="line" icon={Download} className="h-12 bg-background text-[15px]">
            Download PDF
          </Btn>
        </a>
        <div className="flex flex-col rounded-[8px] bg-background px-4 py-1">
          <div className="flex h-11 items-center justify-between">
            <Eyebrow>Contents</Eyebrow>
            <ChevronUp className="size-4 text-stone" />
          </div>
          {doc.sections.map((s, k) => (
            <button
              key={s}
              onClick={(e) => {
                e.stopPropagation();
                const panel = e.currentTarget.parentElement?.parentElement;
                const section = panel?.querySelector<HTMLElement>(`[data-section="${k}"]`);
                if (panel && section)
                  panel.scrollTop +=
                    section.getBoundingClientRect().top - panel.getBoundingClientRect().top;
              }}
              className={cn(
                "flex h-9 items-center gap-3 border-t border-hairline text-[14px]",
                k === 0 ? "font-semibold text-ink" : "text-stone",
              )}
            >
              <span className="tnum w-4">{k + 1}</span>
              <span className="truncate">{s}</span>
            </button>
          ))}
        </div>
        {doc.sections.map((s, k) => (
          <div key={s} data-section={k} className="flex flex-col gap-2">
            <span className="text-[18px] font-semibold tracking-[-0.01em]">
              {k + 1}. {s}
            </span>
            <p className="text-[14px] leading-6 text-stone">{sectionCopy(s)}</p>
          </div>
        ))}
      </div>
    </P>
  );
}

/* ---------- Legal acceptance ---------- */
export function TermsUpdated() {
  const [accepted, setAccepted] = useState(false);
  return (
    <Sheet n="172" label="We've updated our terms" behind={<Feed l={listings[1]} />}>
      <span className="grid size-14 place-items-center rounded-[8px] bg-primary-soft text-primary">
        <ScrollText className="size-7" />
      </span>
      <div className="flex flex-col gap-2">
        <span className="text-[24px] font-semibold leading-8 tracking-[-0.025em]">
          We've updated our terms
        </span>
        <p className="text-[15px] leading-6 text-stone">
          Please review and accept them to keep using {brand.name}.
        </p>
      </div>
      <Rows
        items={[
          { icon: BookOpenText, t: "Terms of Service", r: <Pill tone="info">Updated</Pill> },
          { icon: BookOpenText, t: "Privacy Policy", r: <Pill tone="info">Updated</Pill> },
        ]}
        dense
      />
      <label className="flex gap-3 text-sm" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          className="size-5 accent-ink"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
        />
        I have read and agree to the updated terms
      </label>
      <div className="flex flex-col gap-2">
        <div
          aria-disabled={!accepted}
          className={accepted ? "" : "opacity-50"}
          onClick={(e) => {
            if (!accepted) e.stopPropagation();
          }}
        >
          <Btn>Accept and continue</Btn>
        </div>
        <Btn variant="ghost">Sign out</Btn>
      </div>
    </Sheet>
  );
}
export const CookieChoiceContext = createContext<{
  saved: boolean[];
  save: (values: boolean[]) => void;
}>({
  saved: cookieGroups.map((g) => g.on),
  save: () => {},
});
export function CookieBanner() {
  const { save } = useContext(CookieChoiceContext);
  return (
    <P n="173" label="Cookie consent banner">
      <div className="flex flex-col gap-3 px-5 pt-3 opacity-50">
        <div className="flex h-14 items-center gap-3 rounded-[6px] bg-background px-4">
          <Search className="size-5" />
          <span className="flex-1 text-[15px] text-stone">City, area or estate</span>
          <SlidersHorizontal className="size-5" />
        </div>
        <Feed l={listings[0]} compact />
        <Feed l={listings[2]} compact />
      </div>
      <div className="absolute inset-x-3 bottom-[104px] z-20 flex flex-col gap-4 rounded-[8px] bg-background p-5 shadow-float ring-1 ring-hairline">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-[6px] bg-primary-soft text-primary">
            <Cookie className="size-5" />
          </span>
          <span className="text-[18px] font-semibold tracking-[-0.02em]">We use cookies</span>
        </div>
        <p className="text-[14px] leading-6 text-stone">
          Some are needed to run {brand.name}. Others help us improve it and show relevant offers.
          See our <b className="font-semibold text-ink underline">Cookie Policy</b>.
        </p>
        <div className="flex flex-col gap-2">
          <button onClick={() => save(cookieGroups.map(() => true))}>
            <Btn className="h-12">Accept all</Btn>
          </button>
          <button onClick={() => save(cookieGroups.map((g) => !!g.locked))}>
            <Btn variant="line" className="h-12">
              Reject non-essential
            </Btn>
          </button>
          <Btn variant="ghost" className="h-10 text-[15px]">
            Cookie preferences
          </Btn>
        </div>
      </div>
      <Dock items={tabs} active={0} />
    </P>
  );
}
export function CookiePrefs() {
  const { saved, save } = useContext(CookieChoiceContext);
  const [prefs, update] = useState(saved);
  return (
    <Form
      n="174"
      label="Cookie preferences"
      nav="Cookie preferences"
      title="Your cookie choices"
      sub="Change these any time from Settings or the footer."
      foot={
        <div className="flex w-full flex-col gap-2">
          <button onClick={() => save(prefs)}>
            <Btn>Save choices</Btn>
          </button>
          <div className="flex gap-2">
            <button className="flex-1" onClick={() => save(cookieGroups.map((g) => !!g.locked))}>
              <Btn variant="line" className="h-12">
                Reject all
              </Btn>
            </button>
            <button className="flex-1" onClick={() => save(cookieGroups.map(() => true))}>
              <Btn variant="line" className="h-12">
                Accept all
              </Btn>
            </button>
          </div>
        </div>
      }
    >
      <Rows
        items={cookieGroups.map((g, i) => ({
          t: g.t,
          s: <span className="whitespace-normal leading-5">{g.s}</span>,
          r: g.locked ? (
            <Pill tone="muted">Always on</Pill>
          ) : (
            <button
              aria-label={g.t}
              role="switch"
              aria-checked={prefs[i]}
              onClick={(e) => {
                e.stopPropagation();
                update(prefs.map((x, k) => (k === i ? !x : x)));
              }}
            >
              <Switch on={!!prefs[i]} />
            </button>
          ),
        }))}
      />
    </Form>
  );
}

/* ---------- Loading, error and offline ---------- */
const Sk = ({
  w = "100%",
  h = 12,
  className,
}: {
  w?: number | string;
  h?: number;
  className?: string;
}) => (
  <span
    className={cn("block rounded-[4px] bg-paper-deep", className)}
    style={{ width: w, height: h }}
  />
);
function SkCard() {
  return (
    <div className="flex shrink-0 flex-col overflow-hidden rounded-[8px] bg-background">
      <Sk h={170} className="rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <Sk w={132} h={20} />
          <Sk w={84} h={24} />
        </div>
        <Sk w="78%" />
        <div className="flex gap-1.5">
          <Sk w={52} h={24} />
          <Sk w={52} h={24} />
          <Sk w={60} h={24} />
        </div>
      </div>
    </div>
  );
}
export function LoadingHome() {
  return (
    <P n="175" label="Loading · home skeleton">
      <div
        aria-busy
        className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto no-scrollbar px-5 pt-3 *:shrink-0"
      >
        <div className="flex h-14 items-center gap-3 rounded-[6px] bg-background px-4">
          <Sk w={20} h={20} />
          <Sk w="55%" />
        </div>
        <div className="flex gap-2">
          <Sk w={96} h={36} />
          <Sk w={96} h={36} />
        </div>
        <Sk w={150} h={18} />
        <SkCard />
        <SkCard />
      </div>
      <Dock items={tabs} active={0} />
    </P>
  );
}
export function LoadingDetails() {
  return (
    <P n="176" label="Loading · details skeleton">
      <Sk h={300} className="shrink-0 rounded-none" />
      <div
        aria-busy
        className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto no-scrollbar px-5 pt-6 *:shrink-0"
      >
        <Sk w={96} h={28} />
        <Sk w="82%" h={26} />
        <Sk w="48%" />
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-4 rounded-[8px] bg-background p-3.5">
              <Sk w={20} h={20} />
              <Sk w="70%" h={18} />
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Sk w={104} h={32} />
          <Sk w={92} h={32} />
          <Sk w={88} h={32} />
        </div>
        <div className="flex items-center gap-3 rounded-[8px] bg-background p-3">
          <Sk w={44} h={44} className="rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Sk w="60%" />
            <Sk w="42%" h={10} />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 border-t border-hairline bg-paper px-5 pb-11 pt-4">
        <div className="flex flex-col gap-2">
          <Sk w={110} h={22} />
          <Sk w={90} h={10} />
        </div>
        <Sk h={56} className="flex-1 rounded-[6px]" />
      </div>
    </P>
  );
}
export function ErrorScreen() {
  return (
    <Status
      n="177"
      label="Something went wrong"
      tone="error"
      icon={TriangleAlert}
      title="Something went wrong"
      text="We couldn't load this page. It's a problem on our side, not yours. Please try again."
      primary="Try again"
      secondary="Back to home"
    >
      <Note icon={RefreshCw}>
        If it keeps happening, contact support and quote code <b>CB-500</b>.
      </Note>
    </Status>
  );
}
export function Offline() {
  return (
    <Status
      n="178"
      label="Offline"
      tone="info"
      icon={WifiOff}
      title="You're offline"
      text="Check your Wi-Fi or mobile data. We'll reconnect automatically when you're back."
      primary="Try again"
      secondary="View saved homes"
    >
      <Note tone="wait">Saved homes and your booking details are still available offline.</Note>
    </Status>
  );
}
