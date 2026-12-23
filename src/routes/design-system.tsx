import { screenById, revisions } from "@/components/v2/screens";
import { PlatformContext } from "@/lib/platform";
import { createFileRoute } from "@tanstack/react-router";
import {
  Search,
  Heart,
  Bell,
  Compass,
  MessagesSquare,
  CircleUser,
  ShieldCheck,
  BadgeCheck,
  Check,
  ArrowUpRight,
  Mail,
  Lock,
  Eye,
  Plus,
  Share,
  MapPin,
  Camera,
  Building2,
  CalendarDays,
  Wallet,
  Wrench,
  FileText,
  Upload,
  SlidersHorizontal,
  Signal,
  Wifi,
  BatteryFull,
} from "lucide-react";
import { Showcase } from "@/components/kit/Showcase";
import { Logo, Naira } from "@/components/kit/ui";
import { Price } from "@/components/v2/kit";
import { Block, Catalog, Sample } from "@/components/design-system/catalog";
import { brand } from "@/lib/brand";
import { WebSpecimens } from "@/components/web/specimens";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Cribbay Design System — iOS & Android Components" },
      {
        name: "description",
        content:
          "The current Cribbay mobile component library: shared foundations, native iOS and Android variants, navigation states, property cards and screen templates.",
      },
      { property: "og:title", content: "Cribbay Design System — iOS & Android Components" },
      {
        property: "og:description",
        content:
          "Current components and complete visual states, together in one mobile design system.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DS,
});
const colors = [
  ["Deep navy", "--ink / --primary", "oklch(0.28 0.075 258)", "bg-ink"],
  ["Navy 2", "--ink-2", "oklch(0.36 0.08 258)", "bg-ink-2"],
  ["Navy tint", "--primary-soft", "oklch(0.94 0.018 255)", "bg-primary-soft"],
  ["Porcelain", "--paper", "oklch(0.985 0.003 250)", "bg-paper"],
  ["Porcelain deep", "--paper-deep", "oklch(0.955 0.006 250)", "bg-paper-deep"],
  ["White", "--background", "oklch(1 0 0)", "bg-background"],
  ["Stone", "--stone", "oklch(0.53 0.025 255)", "bg-stone"],
  ["Hairline", "--hairline", "Navy · 10%", "bg-hairline"],
  ["Success", "--success", "oklch(0.62 0.15 155)", "bg-success"],
  ["Warning", "--warning", "oklch(0.7 0.17 60)", "bg-warning"],
  ["Error", "--destructive", "oklch(0.56 0.21 27)", "bg-destructive"],
  ["Success soft", "--success-soft", "oklch(0.96 0.04 160)", "bg-success-soft"],
  ["Warning soft", "--warning-soft", "oklch(0.97 0.04 80)", "bg-warning-soft"],
  ["Error soft", "--destructive-soft", "oklch(0.96 0.025 25)", "bg-destructive-soft"],
  ["Bezel", "--bezel", "oklch(0.2 0.01 265)", "bg-bezel"],
  ["Map", "--map", "oklch(0.965 0.006 100)", "bg-map"],
  ["Map park", "--map-park", "oklch(0.92 0.04 150)", "bg-map-park"],
  ["Map water", "--map-water", "oklch(0.9 0.04 235)", "bg-map-water"],
];
const typography = [
  ["Display XL", "40 / 46 · 600", "text-[40px] leading-[46px] font-semibold"],
  ["Display", "34 / 40 · 600", "text-[34px] leading-[40px] font-semibold"],
  ["Flow title", "30 / 36 · 600", "text-[30px] leading-[36px] font-semibold"],
  ["Section title", "22 / 28 · 600", "text-[22px] leading-7 font-semibold"],
  ["Price", "20 / 28 · 600", "tnum text-[20px] leading-7 font-semibold"],
  ["Action", "16 / 24 · 600", "text-[16px] leading-6 font-semibold"],
  ["Body", "15 / 24 · 400", "text-[15px] leading-6"],
  ["Callout", "13 / 20 · 500", "text-[13px] leading-5 font-medium"],
  ["Caption", "12 / 16 · 600", "text-[12px] leading-4 font-semibold"],
  ["Field label", "11 / 16 · 600", "text-[11px] leading-4 font-semibold uppercase"],
  ["Tab label · iOS", "10 / 14 · 500–700", "text-[10px] leading-[14px] font-bold"],
];
function DS() {
  const icons = [
    Search,
    Heart,
    Bell,
    Compass,
    MessagesSquare,
    CircleUser,
    ShieldCheck,
    BadgeCheck,
    Check,
    ArrowUpRight,
    Mail,
    Lock,
    Eye,
    Plus,
    Share,
    MapPin,
    Camera,
    Building2,
    CalendarDays,
    Wallet,
    Wrench,
    FileText,
    Upload,
    SlidersHorizontal,
    Signal,
    Wifi,
    BatteryFull,
  ];
  return (
    <Showcase platform="ios">
      <div className="mb-14 flex max-w-3xl flex-col gap-3 text-ink">
        <h1 className="text-[44px] font-bold leading-[52px]">Design system</h1>
        <p className="text-[17px] leading-7 text-stone">Cribbay · Shared foundations</p>
        <div className="flex gap-6 text-[14px] font-semibold">
          <span>iOS components</span>
          <span>Android components</span>
        </div>
      </div>
      <Block title="Brand & foundations">
        <div className="grid gap-8 md:grid-cols-3">
          <Sample label="Brand mark">
            <Logo size={56} />
          </Sample>
          <Sample label="App name">
            <span className="text-[28px] font-semibold text-ink">{brand.name}</span>
          </Sample>
          <Sample label="Tagline">
            <span className="text-[15px] text-stone">{brand.tagline}</span>
          </Sample>
        </div>
      </Block>
      <Block
        title="Colour"
        note="Palette A · Deep navy + cool porcelain. Exact current CSS values; proposed palette awaiting client sign-off."
      >
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
          {colors.map(([name, token, value, c]) => (
            <div
              key={name}
              className="overflow-hidden rounded-[8px] border border-hairline bg-background"
            >
              <div className={`h-20 ${c}`} />
              <div className="flex flex-col gap-1 p-3">
                <span className="text-[14px] font-semibold text-ink">{name}</span>
                <span className="break-all text-[11px] text-stone">{token}</span>
                <span className="tnum break-all text-[11px] text-stone">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </Block>
      <Block
        title="Typography"
        note="Plus Jakarta Sans · Regular 400 / Medium 500 / Semibold 600 / Bold 700 · tabular prices."
      >
        <div className="divide-y divide-hairline text-ink">
          {typography.map(([name, size, c]) => (
            <div key={name} className="grid gap-3 py-5 sm:grid-cols-[180px_1fr]">
              <div>
                <div className="text-[14px] font-semibold">{name}</div>
                <div className="tnum text-[12px] text-stone">{size}</div>
              </div>
              <span className={`min-w-0 break-words ${c}`}>
                {name === "Price" ? (
                  <>
                    <Naira />
                    8,500,000
                  </>
                ) : (
                  "Find your next home"
                )}
              </span>
            </div>
          ))}
        </div>
      </Block>
      <Block
        title="Spacing, radius & elevation"
        note="4pt base · 20pt screen margins · 6px buttons · crisp small corner radii across all elements and screens."
      >
        <div className="grid gap-8 lg:grid-cols-3">
          <Sample label="Spacing · 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40">
            <div className="flex flex-wrap items-end gap-3">
              {[4, 8, 12, 16, 20, 24, 32, 40].map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <div className="w-5 rounded-[2px] bg-ink" style={{ height: s * 2 }} />
                  <span className="tnum text-[12px] text-stone">{s}</span>
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Radius · badges 4 · buttons & fields 6 · cards 8 · sheets & screens 10">
            <div className="flex flex-wrap gap-3">
              {[2, 4, 6, 8, 10].map((r) => (
                <div key={r} className="flex flex-col items-center gap-2">
                  <div
                    className="size-11 border border-ink bg-primary-soft"
                    style={{ borderRadius: r }}
                  />
                  <span className="tnum text-[12px] text-stone">{r}px</span>
                </div>
              ))}
            </div>
          </Sample>
          <Sample label="Elevation · flat / floating">
            <div className="flex gap-6">
              <div className="grid size-20 place-items-center rounded-[8px] border border-hairline bg-background text-[12px] text-stone">
                Flat
              </div>
              <div className="grid size-20 place-items-center rounded-[8px] bg-background text-[12px] text-stone shadow-float">
                Float
              </div>
            </div>
          </Sample>
        </div>
      </Block>
      <Block
        title="Icons"
        note="Lucide · 1.6 stroke default · 2.1 selected navigation · 14 / 16 / 18 / 20 / 22 / 24 px."
      >
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-9">
          {icons.map((I) => (
            <div
              key={I.displayName}
              className="grid h-16 place-items-center border-b border-hairline text-ink"
            >
              <I className="size-6" />
            </div>
          ))}
        </div>
      </Block>
      <Block title="Currency">
        <div className="grid gap-6 md:grid-cols-3">
          <Sample label="On light">
            <Price value="8,500,000" size="text-[28px]" />
          </Sample>
          <Sample label="Per year / per night">
            <div className="flex flex-col gap-3">
              <Price value="3,500,000" period="/year" />
              <Price value="85,000" period="/night" />
            </div>
          </Sample>
          <Sample label="Inverse">
            <div className="rounded-[8px] bg-ink p-5 text-primary-foreground">
              <Price value="340,000" size="text-[28px]" />
            </div>
          </Sample>
        </div>
      </Block>
      <Catalog />
      <Block
        title="15 December · screen components"
        note="Verification, subscriptions, hosting, consent and connection states"
      >
        {(["ios", "android"] as const).map((platform) => (
          <PlatformContext.Provider key={platform} value={platform}>
            <div className="my-6 flex items-start gap-8 overflow-x-auto pb-6">
              {Array.from(
                new Set(revisions.filter((r) => r.round === "15 Dec").flatMap((r) => r.ids)),
              ).map((id) => (
                <div className="shrink-0" key={id}>
                  {screenById[id]?.el}
                </div>
              ))}
            </div>
          </PlatformContext.Provider>
        ))}
      </Block>
      <WebSpecimens />
    </Showcase>
  );
}
