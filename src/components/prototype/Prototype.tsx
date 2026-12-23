import { Discover } from "../v2/app";
import { useInvalidDeposit } from "../revision";
import { CookieChoiceContext } from "../v2/legal";
import { cookieGroups } from "@/lib/legal";
import { PolicyContext, type PolicyId } from "../v2/trust";
import { roleLabels } from "@/lib/account-role";
import { AccountRoleContext } from "@/lib/account-role";
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type KeyboardEvent,
} from "react";
import { ArrowLeft, RotateCcw, MousePointerClick } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlatform } from "@/lib/platform";
import { DEVICE } from "@/components/kit/Device";
import { flows, screenById } from "@/components/v2/screens";
import { BACK, listingRoute, nextOf, routeFor, type Role, type ListingKind } from "./links";
import { applyListingChoices, wire } from "./wire";
import { Preview } from "@/components/v2/host";
import { Me } from "@/components/v2/app";

const START = "splash";

/** One phone you tap through: every screen is wired to where its controls lead. */
export function Prototype() {
  const platform = usePlatform();
  const [selected, choose] = useState<PolicyId>("moderate");
  const [saved, save] = useState(() => cookieGroups.map((g) => g.on));
  const [stack, setStack] = useState<string[]>([START]);
  const [role, setRole] = useState<Role>("renter");
  const [listingKind, setListingKind] = useState<ListingKind>("yearly");
  const choices = useRef<Record<string, string>>({
    property: "Duplex",
    furnishing: "Semi",
    account: "Tenant",
    agent: "Yearly agent",
  });
  const agentLocked = useRef(false);
  const [hints, setHints] = useState(false);
  const [flash, setFlash] = useState(false);
  const [label, setLabel] = useState("");
  const [scale, setScale] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const cur = stack.at(-1) ?? START;
  const d = DEVICE[platform];

  useLayoutEffect(() => {
    if (!ref.current) return;
    wire(ref.current, cur);
    applyListingChoices(ref.current, choices.current);
    setLabel(ref.current.querySelector("figcaption span:last-child")?.textContent ?? "");
  }, [cur, platform, role]);

  useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerHeight - 120) / (d.h + 20)));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [d.h]);

  useEffect(() => {
    if (cur !== START) return;
    const t = setTimeout(() => setStack([START, nextOf(START)]), 1600);
    return () => clearTimeout(t);
  }, [cur]);

  const invalidDeposit = useInvalidDeposit();
  function go(to: string) {
    if (
      invalidDeposit &&
      ["shortletPrice", "editPrice"].includes(cur) &&
      ["houseRules", "preview", "published"].includes(to)
    )
      return;
    if ((cur === "discoverShortlet" || cur === "undated") && to === "details")
      to = "shortletDetails";
    if (cur === "discover" && role === "agent" && to === "details") to = "ownerYearly";
    if (
      (cur === "discoverShortlet" || cur === "undated") &&
      role === "shortlet" &&
      to === "shortletDetails"
    )
      to = "ownerListing";
    if (to === BACK) return setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
    if (cur === "listingType" || cur === "listingTypeShortlet")
      setListingKind(role === "shortlet" ? "shortlet" : "yearly");
    if (cur === "otp") agentLocked.current = role === "agent" || role === "shortlet";
    if (
      agentLocked.current &&
      ["lettingChoice", "agentChoiceShortlet"].includes(cur) &&
      ["signupAgent", "signupShortlet"].includes(to)
    ) {
      to = role === "shortlet" ? "signupShortlet" : "signupAgent";
    }
    if (cur === "nin" && to === "verifySubmitted" && stack.at(-2)?.endsWith("Business")) to = "cac";
    if (
      role === "pro" &&
      /^(plans|plansYearly|plansAll|planDetail|subCheckout|subSuccess|subActive|subHistory|subFailed|subCredit)$/.test(
        to,
      )
    )
      to = "provider" + to.charAt(0).toUpperCase() + to.slice(1);
    to = listingRoute(cur, to, listingKind);
    const r = routeFor(cur, to, role);
    if (r.role) {
      setRole(r.role);
      setListingKind(r.role === "shortlet" ? "shortlet" : "yearly");
    }
    to = r.to;
    if (screenById[to]) setStack((s) => (s[s.length - 1] === to ? s : [...s, to]));
  }

  function jump(to: string) {
    const r = routeFor("discover", to, role);
    if (screenById[r.to]) setStack([r.to]);
  }

  function tap(e: MouseEvent) {
    const target = e.target as Element;
    if (target.closest("details") && !target.closest("[data-destination]")) return;
    const option = target.closest("[data-select]");
    if (option) return select(option);
    const hot = (e.target as Element).closest("[data-to]");
    const to = hot?.getAttribute("data-to");
    if (
      cur === "cookiePrefs" &&
      hot?.hasAttribute("data-btn") &&
      (stack.at(-2) === "cookieBanner" || stack.length === 1)
    ) {
      setStack(
        stack.at(-2) === "cookieBanner" && stack.length > 2 ? stack.slice(0, -2) : ["discover"],
      );
      return;
    }
    if (to) {
      e.preventDefault();
      return go(to);
    }
    setFlash(true);
    setTimeout(() => setFlash(false), 600);
  }

  const flowOf = flows.find((f) => f.screens.some((x) => x.id === cur));

  function select(option: Element) {
    const group = option.getAttribute("data-select");
    if (!group || !ref.current) return;
    if (group === "agent" && agentLocked.current) return;
    choices.current[group] = option.getAttribute("data-value") ?? option.textContent ?? "";
    applyListingChoices(ref.current, choices.current);
  }

  function keyTap(e: KeyboardEvent) {
    if (e.key !== "Enter" && e.key !== " ") return;
    const option = (e.target as Element).closest("[data-select]");
    if (option) {
      e.preventDefault();
      select(option);
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
      <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">
            Clickable prototype
          </span>
          <h1 className="text-[34px] font-semibold leading-[40px] tracking-[-0.035em] text-ink">
            Tap through the app
          </h1>
          <p className="text-[14px] leading-6 text-stone">
            Tap buttons, tabs, cards and rows on the phone. Tap an empty spot to see what's
            tappable.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => go(BACK)}
            disabled={stack.length < 2}
            className="inline-flex h-10 items-center gap-2 rounded-[6px] border border-hairline bg-background px-4 text-[14px] font-semibold text-ink disabled:opacity-40"
          >
            <ArrowLeft className="size-4" />
            Back
          </button>
          <button
            onClick={() => {
              choose("moderate");
              setStack([START]);
              setRole("renter");
              agentLocked.current = false;
              setListingKind("yearly");
              choices.current = {
                property: "Duplex",
                furnishing: "Semi",
                account: "Tenant",
                agent: "Yearly agent",
              };
            }}
            className="inline-flex h-10 items-center gap-2 rounded-[6px] border border-hairline bg-background px-4 text-[14px] font-semibold text-ink"
          >
            <RotateCcw className="size-4" />
            Restart
          </button>
          <button
            onClick={() => setHints((h) => !h)}
            aria-pressed={hints}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-[6px] px-4 text-[14px] font-semibold",
              hints
                ? "bg-ink text-primary-foreground"
                : "border border-hairline bg-background text-ink",
            )}
          >
            <MousePointerClick className="size-4" />
            Hotspots
          </button>
        </div>
        <div className="grid gap-3 text-sm">
          {(role === "agent" || role === "shortlet") && (
            <div className="flex flex-wrap gap-3 font-semibold text-primary">
              <button onClick={() => jump(role === "agent" ? "agentOverview" : "overview")}>
                Dashboard
              </button>
              <button onClick={() => jump("discover")}>Rent</button>
              <button onClick={() => jump("discoverShortlet")}>Shortlet</button>
            </div>
          )}
          <label className="grid gap-1">
            Preview account
            <select
              className="rounded-md border bg-background p-2"
              value={role}
              onChange={(e) => {
                const r = e.target.value as Role;
                agentLocked.current = false;
                setRole(r);
                setListingKind(r === "shortlet" ? "shortlet" : "yearly");
                setStack([
                  {
                    pro: "proDash",
                    agent: "agentOverview",
                    renter: "discover",
                    shortlet: "overview",
                  }[r],
                ]);
              }}
            >
              {Object.entries(roleLabels).map(([id, t]) => (
                <option key={id} value={id}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1">
            Preview screen
            <select
              className="min-w-0 max-w-full rounded-md border bg-background p-2"
              value={cur}
              onChange={(e) => jump(e.target.value)}
            >
              {flows.map((flow) => (
                <optgroup key={flow.n} label={flow.title}>
                  {flow.screens
                    .filter(
                      ({ id }) =>
                        routeFor("discover", id, role).to === id &&
                        !(flow.n === "12" && role === "pro" && !id.startsWith("provider")),
                    )
                    .map(({ id }) => (
                      <option key={id} value={id}>
                        {id.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
        <nav className="flex flex-col gap-1" aria-label="Jump to flow">
          {flows.map((f) => (
            <button
              key={f.n}
              onClick={() =>
                jump(
                  f.n === "12" && role === "pro"
                    ? "providerPlans"
                    : f.n === "02"
                      ? {
                          renter: "nin",
                          agent: "agentType",
                          shortlet: "hostAuth",
                          pro: "providerVerify",
                        }[role]
                      : (f.screens[0]?.id ?? START),
                )
              }
              className={cn(
                "flex items-baseline gap-3 rounded-[6px] px-3 py-2 text-left text-[14px]",
                flowOf?.n === f.n
                  ? "bg-background font-semibold text-ink shadow-float"
                  : "text-stone",
              )}
            >
              <span className="tnum text-[12px] font-semibold text-primary">{f.n}</span>
              {f.title}
            </button>
          ))}
        </nav>
      </aside>
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold text-ink">{label}</span>
          <span className="tnum text-[13px] text-stone">{flowOf?.title}</span>
        </div>
        <div style={{ width: (d.w + 20) * scale, height: (d.h + 20) * scale }}>
          <div
            ref={ref}
            onClick={tap}
            onKeyDown={keyTap}
            className={cn(
              "proto origin-top-left [&_figcaption]:hidden",
              (hints || flash) && "proto-hints",
            )}
            style={{ transform: `scale(${scale})`, width: d.w + 20 }}
          >
            <CookieChoiceContext.Provider value={{ saved, save }}>
              <PolicyContext.Provider value={{ selected, choose }}>
                <AccountRoleContext.Provider value={role}>
                  <Fragment key={`${platform}-${cur}`}>
                    {cur === "preview" ? (
                      <Preview shortlet={listingKind === "shortlet"} />
                    ) : cur === "me" ? (
                      <Me account={role} />
                    ) : cur === "discover" || cur === "discoverShortlet" || cur === "undated" ? (
                      <Discover shortlet={cur !== "discover"} undated={cur === "undated"} />
                    ) : (
                      screenById[cur]?.el
                    )}
                  </Fragment>
                </AccountRoleContext.Provider>
              </PolicyContext.Provider>
            </CookieChoiceContext.Provider>
          </div>
        </div>
      </div>
    </div>
  );
}
