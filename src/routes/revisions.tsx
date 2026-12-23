import { NairaText } from "@/components/kit/ui";
import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";
import { Showcase } from "@/components/kit/Showcase";
import { PlatformContext } from "@/lib/platform";
import { revisions, screenById } from "@/components/v2/screens";

export const Route = createFileRoute("/revisions")({
  head: () => ({
    meta: [
      { title: "Cribbay Client Revisions — Edited Screens" },
      {
        name: "description",
        content:
          "Every screen changed in the client's November and December corrections, on iOS and Android.",
      },
      { property: "og:title", content: "Cribbay Client Revisions — Edited Screens" },
      {
        property: "og:description",
        content: "All client feedback rounds, with every edited screen shown on iOS and Android.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Showcase platform="ios">
      <div className="mb-14 flex max-w-2xl flex-col gap-3">
        <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">
          Client feedback · 21 Dec update
        </span>
        <h1 className="text-[52px] font-semibold leading-[58px] tracking-[-0.045em] text-ink">
          Client revisions
        </h1>
        <p className="text-[17px] leading-7 text-stone">
          Review the updated iOS and Android screens below. Open the web layouts to check public
          pages, account flows and admin tools.
        </p>
        <div className="mt-2 flex flex-col gap-2 text-sm">
          {(["desktop", "tablet"] as const).map((vp) => (
            <div key={vp} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <b className="w-16 capitalize">{vp}</b>
              {[
                ["home", "Homepage"],
                ["overview", "Dashboard"],
                ["ownerListing", "Owner view"],
                ["settings", "Settings"],
                ["reviewsReceived", "Reviews"],
                ["summaryDeposit", "Deposit"],
                ["arrivalDeposit", "Arrival"],
                ["providerEnquiry", "Chat"],
                ["legal", "Legal"],
                ["sitemap", "Sitemap"],
                ["ad5", "Verification & Trust"],
                ["content", "Legal editor"],
                ["platform", "Platform Settings"],
              ].map(([id, label]) => (
                <a
                  key={id}
                  className="text-primary underline underline-offset-4"
                  href={`/${vp}#${id}`}
                >
                  {label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      {revisions.map((r) => (
        <section
          key={r.n}
          className="flex flex-col gap-8 border-t py-14 first:border-t-0 first:pt-0"
        >
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="tnum text-[13px] font-semibold text-primary">
              {r.round ?? "19 Nov"} · Correction {r.n}
            </span>
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">{r.title}</h2>
            <p className="text-[15px] leading-6 text-muted-foreground">
              <NairaText>{r.note}</NairaText>
            </p>
          </div>
          {(["ios", "android"] as const).map((p) => (
            <div key={p} className="flex flex-col gap-5">
              <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">
                {p === "ios" ? "iOS" : "Android"}
              </span>
              <PlatformContext.Provider value={p}>
                <div className="flex flex-wrap gap-x-10 gap-y-14">
                  {r.ids.map((id) => (
                    <Fragment key={id}>{screenById[id]?.el}</Fragment>
                  ))}
                </div>
              </PlatformContext.Provider>
            </div>
          ))}
        </section>
      ))}
    </Showcase>
  );
}
