import { anywhere, BACK, local, nextOf, tabs } from "./links";

const shape = /(^|\s)rounded-(\[|full|xl|2xl|3xl)/;
const fill = /(^|\s)(bg-|border|ring-|shadow-)/;

/** Walk up from a label to the control the user would actually tap (button, chip, card or list row). */
function control(el: Element, root: Element): Element {
  let cur: Element | null = el;
  for (let i = 0; i < 6 && cur && cur !== root; i++) {
    if (cur.matches("[data-row],[data-btn],[data-chip],[data-tab],[data-back]")) return cur;
    const c = cur.getAttribute("class") ?? "";
    if (shape.test(c) && fill.test(c) && !c.includes("absolute")) return cur;
    const parent: Element | null = cur.parentElement;
    if (
      parent &&
      parent.children.length > 1 &&
      /flex-col/.test(parent.getAttribute("class") ?? "") &&
      /border-t/.test([...parent.children].map((k) => k.getAttribute("class")).join(" "))
    )
      return cur;
    cur = parent;
  }
  return el;
}

const mark = (el: Element, to: string) => {
  if (!el.hasAttribute("data-to")) el.setAttribute("data-to", to);
};

/** Turn the static screen into a tappable one by tagging every control with where it leads. */
export function wire(root: HTMLElement, id: string) {
  root.querySelectorAll("[data-to]").forEach((e) => e.removeAttribute("data-to"));
  const screen = root.querySelector("figure > div") ?? root;
  const fwd = nextOf(id);
  screen
    .querySelectorAll("[data-destination]")
    .forEach((el) => mark(el, el.getAttribute("data-destination")!));

  screen.querySelectorAll("[data-back]").forEach((e) => mark(e, BACK));

  const tabEls = [...screen.querySelectorAll("[data-tab]")];
  const labels = tabEls.map((e) => e.getAttribute("data-tab"));
  const set = labels.includes("Requests")
    ? tabs.pro
    : labels.includes("Listings") || labels.includes("Overview")
      ? tabs.host
      : tabs.renter;
  tabEls.forEach((e) => {
    const label = e.getAttribute("data-tab");
    const to = label ? set[label] : undefined;
    if (to) mark(e, to);
  });

  // Screen-specific labels first, so they win over generic button rules.
  screen.querySelectorAll("*").forEach((el) => {
    const t = (el.textContent ?? "").trim().toLowerCase().replace(/\s+/g, " ");
    const to = local[id]?.[t];
    if (to) mark(control(el, screen), to);
  });

  // A screen's main (filled) button always continues its flow.
  screen.querySelectorAll('[data-btn="ink"],[data-btn="blue"]').forEach((e) => mark(e, fwd));

  // Labels with a known destination.
  screen.querySelectorAll("*").forEach((el) => {
    const t = (el.textContent ?? "").trim().toLowerCase().replace(/\s+/g, " ");
    if (!t || t.length > 40) return;
    const to = local[id]?.[t] ?? anywhere[t];
    if (!to || to === id) return;
    const target = control(el, screen);
    if (target.closest("[data-tab]")) return;
    mark(target, to);
  });

  // Filter icon opens filters.
  screen
    .querySelectorAll("svg.lucide-sliders-horizontal")
    .forEach((svg) =>
      mark(control(svg, screen), id === "providerResults" ? "providerFilters" : "filters"),
    );
  if (id === "listings" || id === "agentOverview")
    screen
      .querySelectorAll("svg.lucide-plus")
      .forEach((svg) => mark(control(svg, screen), "listingType"));

  // Hearts save a home.
  screen.querySelectorAll("svg.lucide-heart").forEach((svg) => {
    const c = svg.closest("span");
    if (c && id !== "savedToast") mark(c, "savedToast");
  });

  // Remaining buttons, chevron rows, cards and selectable options move the flow forward.
  screen.querySelectorAll("[data-btn]").forEach((e) => mark(e, fwd));
  screen
    .querySelectorAll("svg.lucide-chevron-right")
    .forEach((svg) => mark(control(svg, screen), fwd));
  screen.querySelectorAll("img").forEach((img) => {
    const c = control(img, screen);
    if (c !== img) mark(c, fwd);
  });

  // Account and agent-type options select in place, then Continue commits the choice.
  const accountOptions =
    id === "role"
      ? ["Tenant", "Agent", "Service provider"]
      : ["lettingChoice", "agentChoiceShortlet"].includes(id)
        ? ["Yearly agent", "Shortlet agent"]
        : [];
  screen.querySelectorAll("span").forEach((el) => {
    const label = el.textContent ?? "";
    if (!accountOptions.includes(label)) return;
    const target = control(el, screen);
    target.removeAttribute("data-to");
    target.setAttribute("data-select", id === "role" ? "account" : "agent");
    target.setAttribute("data-value", label);
    target.querySelectorAll("[data-to]").forEach((child) => child.removeAttribute("data-to"));
  });

  // Step 2 choices select in place; they must never navigate to another flow.
  if (id === "newBasics") {
    screen.querySelectorAll("[data-chip]").forEach((el) => {
      el.removeAttribute("data-to");
      el.setAttribute("data-select", "property");
    });
    screen.querySelectorAll("span").forEach((el) => {
      if (["Unfurnished", "Semi", "Furnished"].includes(el.textContent ?? "")) {
        el.removeAttribute("data-to");
        el.setAttribute("data-select", "furnishing");
      }
    });
  }

  // Explicit destinations take precedence over inferred hotspots inside a card.
  screen
    .querySelectorAll("[data-destination]")
    .forEach((el) =>
      el.querySelectorAll("[data-to]").forEach((child) => child.removeAttribute("data-to")),
    );
  if (!screen.querySelector("[data-to]")) mark(screen, fwd);
}

/** Keep the existing native dimensions while showing the selected step 2 options. */
export function applyListingChoices(root: HTMLElement, choices: Record<string, string>) {
  root.querySelectorAll("[data-select]").forEach((el) => {
    const group = el.getAttribute("data-select") ?? "";
    const selected = (el.getAttribute("data-value") ?? el.textContent) === choices[group];
    el.setAttribute("role", "radio");
    el.setAttribute("aria-checked", String(selected));
    el.setAttribute("tabindex", "0");
    if (group === "account" || group === "agent") {
      el.classList.toggle("ring-2", selected);
      el.classList.toggle("ring-ink", selected);
      const icon = el.querySelector(":scope > span:first-child");
      const check = el.querySelector(":scope > span:last-child");
      for (const part of [icon, check]) {
        if (!part) continue;
        part.classList.toggle("bg-ink", selected);
        part.classList.toggle("text-primary-foreground", selected);
        part.classList.toggle("bg-paper-deep", !selected && part === icon);
      }
      if (check) {
        check.classList.toggle("border-ink", selected);
        check.classList.toggle("border-hairline", !selected);
        check.innerHTML = selected
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="size-3.5"><path d="m5 12 4 4L19 6" /></svg>'
          : "";
      }
      const destinations: Record<string, string> = {
        Tenant: "signup",
        Agent: "lettingChoice",
        "Service provider": "signupProvider",
        "Yearly agent": "signupAgent",
        "Shortlet agent": "signupShortlet",
      };
      const to = destinations[choices[group] ?? ""];
      if (to) root.querySelector('[data-btn="ink"]')?.setAttribute("data-to", to);
      return;
    }
    const selectedClasses =
      group === "property"
        ? ["bg-ink", "text-primary-foreground"]
        : ["bg-background", "text-ink", "shadow-float"];
    const idleClasses =
      group === "property" ? ["border", "border-hairline", "text-ink"] : ["text-stone"];
    [...selectedClasses, ...idleClasses].forEach((c) => el.classList.remove(c));
    el.classList.add(...(selected ? selectedClasses : idleClasses));
  });
}
