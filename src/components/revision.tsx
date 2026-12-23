import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { Avatar } from "./kit/ui";
import { Phone, MessageCircle, MapPin, Clock, Send, Wallet, CreditCard } from "lucide-react";
import { money, hostEarnings, useFee } from "@/lib/platform-settings";

// Local, same-origin design preview. A live application must store these per account and booking on the server.
function local<T>(name: string, initial: T) {
  const key = "cribbay.preview.v2." + name;
  let fallback: string | null = null;
  const subscribe = (notify: () => void) => {
    const handle = (event: StorageEvent) => {
      if (!event.key || event.key === key) notify();
    };
    window.addEventListener("storage", handle);
    window.addEventListener(key, notify);
    return () => {
      window.removeEventListener("storage", handle);
      window.removeEventListener(key, notify);
    };
  };
  const read = () => {
    try {
      return fallback ?? window.localStorage.getItem(key);
    } catch {
      return fallback;
    }
  };
  function useValue(): T {
    const value = useSyncExternalStore(subscribe, read, () => null);
    try {
      return value === null ? initial : JSON.parse(value);
    } catch {
      return initial;
    }
  }
  function set(value: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      fallback = null;
    } catch {
      fallback = JSON.stringify(value);
    }
    window.dispatchEvent(new Event(key));
  }
  return { useValue, set };
}
export const stayCost = (nightly: number, nights: number) => nightly * nights;
export const totalPrice = money(stayCost(85000, 3));
export function NetPayout() {
  return (
    <div className="flex justify-between rounded-lg border border-hairline p-4 font-semibold">
      Host payout{" "}
      <span className="font-price">₦{money(hostEarnings(stayCost(85000, 3), useFee()).earn)}</span>
    </div>
  );
}
const listing = local("loft", { enabled: false, amount: "" });
const sampleConsent = local("sampleAck", { booking: "", amount: 0, at: "" });
const consent = local("acknowledgement", { booking: "", amount: 0, at: "" });
export const SampleDeposit = createContext<number | undefined>(undefined);
function useAmount() {
  const current = listing.useValue();
  return useContext(SampleDeposit) ?? (current.enabled ? Number(current.amount) : 0);
}
export function useInvalidDeposit() {
  const { enabled, amount } = listing.useValue();
  return enabled && !Number(amount);
}
export function DepositSetup({ example = false }: { example?: boolean } = {}) {
  const [sample, change] = useState({ enabled: true, amount: "50000" });
  const current = listing.useValue();
  const { enabled, amount } = example ? sample : current;
  function update(on: boolean, value: string) {
    if (example) {
      change({ enabled: on, amount: value });
      return;
    }
    listing.set({ enabled: on, amount: value });
    consent.set({ booking: "", amount: 0, at: "" });
  }
  return (
    <div
      className="space-y-3 rounded-lg border border-hairline bg-background p-4 text-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => update(!enabled, amount)}
        className="flex w-full items-center justify-between gap-3 text-left font-semibold"
      >
        I charge a refundable caution deposit
        <span
          className={
            "flex h-6 w-11 shrink-0 rounded-full p-1 " +
            (enabled ? "justify-end bg-ink" : "bg-stone/45")
          }
        >
          <span className="size-4 rounded-full bg-white" />
        </span>
      </button>
      {enabled && (
        <>
          <label className="block font-medium">
            Deposit amount (₦)
            <input
              inputMode="numeric"
              className="mt-2 w-full rounded-md border border-hairline px-3 py-2 font-price text-lg"
              value={amount}
              placeholder="50,000"
              onChange={(e) => {
                const v = e.target.value.replace(/,/g, "");
                if (/^\d{0,10}$/.test(v)) update(true, v);
              }}
            />
          </label>
          {!Number(amount) && (
            <p role="alert" className="text-red-700">
              Enter an amount greater than zero.
            </p>
          )}
          <p className="leading-5 text-stone">
            Paid directly to you by the guest on arrival. Cribbay does not collect or hold this
            money.
          </p>
        </>
      )}
    </div>
  );
}
export function Deposit({ summary = false }: { summary?: boolean }) {
  const amount = useAmount();
  return amount > 0 ? (
    <div className="rounded-lg bg-primary-soft px-4 py-3 text-sm leading-5 text-ink">
      <b className="block">Refundable caution deposit · ₦{money(amount)}</b>
      {summary
        ? "Not charged by Cribbay. Pay the host directly on arrival."
        : "Paid to the host on arrival. Refundable."}
    </div>
  ) : null;
}
export function PayGuard({ children, web = false }: { children: ReactNode; web?: boolean }) {
  const amount = useAmount();
  const store = useContext(SampleDeposit) === undefined ? consent : sampleConsent;
  const ack = store.useValue();
  const booking = useContext(SampleDeposit) === undefined ? "BK-7720" : "sample-7720";
  const checked = ack.booking === booking && amount === ack.amount && !!ack.at;
  const invalid = useInvalidDeposit();
  const blocked = amount > 0 ? !checked : invalid;
  return (
    <div className="flex w-full flex-col gap-3">
      {amount > 0 && (
        <label
          onClick={(e) => e.stopPropagation()}
          className="flex items-start gap-2 text-left text-[13px] leading-5 text-ink"
        >
          <input
            type="checkbox"
            checked={checked}
            className="mt-0.5 size-4 shrink-0 accent-current"
            onChange={(e) =>
              store.set({ amount, booking, at: e.target.checked ? new Date().toISOString() : "" })
            }
          />
          I understand a refundable caution deposit of ₦{money(amount)} is payable to the host on
          arrival.
        </label>
      )}
      <div
        aria-disabled={blocked}
        inert={blocked}
        className={blocked ? "opacity-40" : ""}
        onClickCapture={(e) => {
          if (blocked) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {web && !blocked ? <a href="#checkout">{children}</a> : children}
      </div>
    </div>
  );
}
export { agreement } from "@/lib/legal";
export function Arrival({ hostPhone = "" }: { hostPhone?: string } = {}) {
  const phone = hostPhone.replace(/[+ ()-]/g, "");
  const valid = /^[1-9]\d{7,14}$/.test(phone);
  const [notice, show] = useState(false);
  return (
    <section className="flex flex-col gap-4 rounded-lg bg-ink p-5 text-sm text-white">
      <h2 className="text-xl font-semibold">Your arrival</h2>
      <div className="flex gap-3">
        <Clock size={19} />
        <div>
          <b>Sat 14 Dec · Check-in from 14:00</b>
          <p className="text-white/80">Arrival window 14:00 – 18:00</p>
        </div>
      </div>
      <div className="flex gap-3">
        <MapPin size={19} className="shrink-0" />
        <div>
          Flat 6B, 14 Aminu Kano Crescent, Wuse II, Abuja
          <p className="text-white/80">Blue gate, opposite the pharmacy</p>
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-white/20 pt-4">
        <Avatar initials="AK" size={44} />
        <div>
          <b>Adaeze Kalu · Host</b>
          <p className="text-white/80">Available 08:00 – 22:00</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 font-semibold">
        {[
          ["Call", "tel:+" + phone],
          ["WhatsApp", "https://wa.me/" + phone],
        ].map(([name, url], i) => (
          <a
            key={name}
            role={valid ? undefined : "button"}
            tabIndex={0}
            href={valid ? url : undefined}
            onClick={(e) => {
              e.stopPropagation();
              if (!valid) show(true);
            }}
            onKeyDown={(e) => {
              if (!valid && e.key === "Enter") show(true);
            }}
            className="flex items-center justify-center gap-2 rounded-md bg-white py-3 text-ink"
          >
            {i ? <MessageCircle size={16} /> : <Phone size={16} />}
            {name}
          </a>
        ))}
      </div>
      {notice && (
        <p role="status">
          This preview has no host phone number. Contact links become available when the booking
          includes one.
        </p>
      )}
      <Deposit />
    </section>
  );
}
type Issue = { reason: string; at: string; status: string; amount: number };
const reports = local<Issue[]>("reports", []);
export function ReportDeposit() {
  const amount = useAmount(),
    list = reports.useValue();
  const [reason, choose] = useState("Unlisted deposit"),
    [sent, done] = useState(false);
  return (
    <details
      className="rounded-lg border border-hairline bg-background p-4 text-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <summary className="cursor-pointer font-semibold">Report a caution deposit issue</summary>
      {sent ? (
        <p role="status" className="mt-3">
          Report added to{" "}
          <a className="underline" href="/desktop#depositReports">
            Reports &amp; Moderation
          </a>{" "}
          · BK-7720
        </p>
      ) : (
        <div className="mt-3 grid gap-3">
          <select
            aria-label="Deposit issue"
            className="w-full rounded border p-2"
            value={reason}
            onChange={(e) => choose(e.target.value)}
          >
            {["Unlisted deposit", "Charged more than listed", "Deposit not refunded"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button
            className="rounded-md bg-ink p-3 text-white"
            onClick={() => {
              reports.set([
                ...list,
                { reason, amount, at: new Date().toISOString(), status: "Open" },
              ]);
              done(true);
            }}
          >
            Submit report
          </button>
        </div>
      )}
    </details>
  );
}
export function ReportQueue() {
  const list = reports.useValue();
  const ack = consent.useValue();
  return (
    <section className="space-y-3 rounded-lg bg-paper p-5 text-sm">
      <h3 className="font-semibold">Caution deposit reports · {list.length}</h3>
      {ack.at && (
        <p>
          BK-7720 · Tunde Adeyemi acknowledged ₦{money(ack.amount)} payable to the host on arrival ·{" "}
          {ack.at}
        </p>
      )}
      {!list.length && <p>No deposit reports yet.</p>}
      {list.map((item, i) => (
        <div
          key={item.at}
          className="flex items-center justify-between gap-3 rounded-md bg-background p-3"
        >
          <span>
            <b>BK-7720 · Adaeze Kalu</b> · {item.reason}
            <br />
            Listed deposit ₦{money(item.amount)} · {item.at.slice(0, 10)}
          </span>
          <select
            aria-label="Report status"
            value={item.status}
            onChange={(e) =>
              reports.set(list.map((r, n) => (n === i ? { ...r, status: e.target.value } : r)))
            }
          >
            {["Open", "In review", "Resolved"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
      ))}
    </section>
  );
}
export function OwnerActions({ yearly = false }: { yearly?: boolean }) {
  const to = yearly ? "editListing" : "editPrice";
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg bg-primary-soft p-4 text-sm font-semibold text-ink">
      This is your listing
      <a data-destination={to} href={"#" + to} className="rounded-md bg-ink px-4 py-3 text-white">
        Edit listing
      </a>
    </div>
  );
}
export function Accounts() {
  return (
    <div className="grid gap-3 text-sm">
      <details
        onClick={(e) => e.stopPropagation()}
        className="rounded-lg border border-hairline bg-background p-4"
      >
        <summary className="cursor-pointer font-semibold">
          <CreditCard className="mr-2 inline" size={18} />
          Payment methods
        </summary>
        <p className="mt-2 text-stone">
          Pay for bookings by card, bank transfer or USSD at checkout.
        </p>
      </details>
      <section className="rounded-lg border border-hairline bg-background p-4">
        <a
          href="#bankSetup"
          data-destination="bankSetup"
          className="flex items-center gap-2 font-semibold"
        >
          <Wallet size={18} />
          Payout account<span className="ml-auto text-xs underline">Manage</span>
        </a>
        <p className="mt-1 text-stone">Bank account for your earnings</p>
      </section>
    </div>
  );
}
export function GuestReviews() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">Reviews as a guest</h2>
      <div className="rounded-lg border border-hairline bg-background p-4 text-sm">
        <b>Adaeze Kalu · 5.0 ★</b>
        <p className="mt-2">Easy to reach before arrival and left the apartment spotless.</p>
      </div>
    </section>
  );
}
const messages = local<string[]>("provider.chinedu", []);
export function ProviderThread() {
  const items = messages.useValue();
  return items.length ? (
    <a
      href="#providerEnquiry"
      data-destination="providerEnquiry"
      className="flex items-center gap-3 border-b border-hairline py-3"
    >
      <Avatar initials="CO" size={40} />
      <span className="min-w-0 text-sm">
        <b>Chinedu Okafor</b> · Lead
        <span className="block truncate text-stone">{items.at(-1)}</span>
      </span>
    </a>
  ) : null;
}
export function ProviderChat({ example = false }: { example?: boolean }) {
  const items = messages.useValue(),
    [draft, set] = useState("");
  const [sample, update] = useState(["I can come by tomorrow morning."]);
  const conversation = example ? sample : items;
  return (
    <section
      className="flex min-w-0 flex-col gap-4 rounded-lg border border-hairline bg-background p-4 text-sm text-ink"
      onClick={(e) => e.stopPropagation()}
    >
      <header className="flex items-center gap-3 border-b border-hairline pb-4">
        <Avatar initials="CO" size={48} />
        <div>
          <b className="text-base">Chinedu Okafor</b> · Lead
          <p className="text-stone">Usually replies within 1 hour</p>
        </div>
      </header>
      <div
        ref={(el) => {
          if (el) el.scrollTop = el.scrollHeight;
        }}
        aria-live="polite"
        className="flex h-60 flex-col gap-2 overflow-y-auto"
      >
        {conversation.length === 0 && (
          <p className="m-auto text-center text-stone">Ask Chinedu about your plumbing needs.</p>
        )}
        {conversation.map((x, i) => (
          <div
            key={i}
            className={
              "max-w-[85%] rounded-lg p-3 wrap-anywhere " +
              (example && !i ? "self-start bg-paper" : "self-end bg-ink text-white")
            }
          >
            {x}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {["Are you available now?", "What do you charge?", "Do you cover Ajah?"].map((x) => (
          <button
            className="rounded-full border border-hairline px-3 py-2 text-xs font-semibold hover:bg-primary-soft"
            key={x}
            onClick={() => set(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          const next = [...conversation, draft.trim()];
          if (example) update(next);
          else messages.set(next);
          set("");
        }}
      >
        <input
          aria-label="Message to Chinedu"
          placeholder="Write a message"
          className="min-w-0 flex-1 rounded-md border border-hairline p-3"
          value={draft}
          onChange={(e) => set(e.target.value)}
        />
        <button
          aria-label="Send message"
          disabled={!draft.trim()}
          className="rounded-md bg-ink p-3 text-white disabled:opacity-40"
        >
          <Send size={18} />
        </button>
      </form>
    </section>
  );
}

export function BookingEmail() {
  return (
    <details
      className="rounded-lg border border-hairline bg-background p-4 text-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <summary className="cursor-pointer font-semibold">Confirmation email &amp; receipt</summary>
      <div className="mt-4 space-y-3">
        <b>Your stay is confirmed · BK-7720</b>
        <p>
          Ocean View Serviced Loft, Wuse II, Abuja
          <br />
          14 – 17 Dec · 2 guests
        </p>
        <div className="flex justify-between">
          <span>₦85,000 × 3 nights</span>
          <span>₦{totalPrice}</span>
        </div>
        <div className="flex justify-between border-t pt-3 font-semibold">
          <span>Total paid</span>
          <span>₦{totalPrice}</span>
        </div>
        <Deposit summary />
      </div>
    </details>
  );
}
export function DashboardLinks({ yearly = false }: { yearly?: boolean }) {
  return (
    <nav className="flex flex-wrap items-center gap-3 text-sm font-semibold text-primary">
      {[
        [yearly ? "ownerYearly" : "ownerListing", "View my listing"],
        ["settings", "Settings"],
        ["reviewsReceived", "Reviews"],
      ].map(([target, label]) => (
        <a
          key={target}
          href={"#" + target}
          data-destination={target}
          className="rounded-md bg-primary-soft px-3 py-2"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

type GuestRole = "tenant" | "shortlet" | "yearly";
export const ActivePreview = createContext<GuestRole | undefined>(undefined);
export function usePreviewRole() {
  return useContext(ActivePreview);
}
export function ReserveLink({ children }: { children: ReactNode }) {
  const sample = useContext(SampleDeposit);
  return <a href={sample ? "#summaryDeposit" : "#dates"}>{children}</a>;
}
