import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { PlatformContext, type Platform } from "@/lib/platform";
import { brand } from "@/lib/brand";
import { Logo } from "./ui";

const tab = "rounded-[6px] px-4 py-1.5 text-[14px] font-semibold text-muted-foreground";
const on = { className: "bg-background text-foreground shadow-elevated" };

/** Page shell: four pages (iOS screens, Android screens, prototype, design system). Pass `platform` to fix it, omit to show a preview switch. */
export function Showcase({ children, platform }: { children: ReactNode; platform?: Platform }) {
  const [p, setP] = useState<Platform>("ios");
  const current = platform ?? p;
  return (
    <PlatformContext.Provider value={current}>
      <div className="pal-a min-h-screen bg-paper-deep">
        <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-[1720px] flex-wrap items-center justify-between gap-4 px-8 py-4">
            <div className="flex min-w-0 items-center gap-3">
              <Logo size={30} />
              <span className="truncate text-[16px] font-bold uppercase tracking-[0.12em]">
                {brand.name}
              </span>
              <span className="hidden text-[13px] text-muted-foreground lg:inline">
                Mobile UI · Milestone 1
              </span>
            </div>
            <nav className="flex items-center gap-1 rounded-[8px] bg-muted p-1">
              <Link to="/" activeOptions={{ exact: true }} className={tab} activeProps={on}>
                iOS screens
              </Link>
              <Link to="/android" className={tab} activeProps={on}>
                Android screens
              </Link>
              <Link to="/prototype" className={tab} activeProps={on}>
                Prototype
              </Link>
              <Link to="/revisions" className={tab} activeProps={on}>
                Revisions
              </Link>
              <Link to="/design-system" className={tab} activeProps={on}>
                Design system
              </Link>
              <Link to="/desktop" className={tab} activeProps={on}>
                Desktop Design
              </Link>
              <Link to="/tablet" className={tab} activeProps={on}>
                Tablet Design
              </Link>
            </nav>
            {!platform && (
              <div className="flex rounded-[8px] border p-1">
                {(["ios", "android"] as const).map((k) => (
                  <button
                    key={k}
                    onClick={() => setP(k)}
                    className={cn(
                      "rounded-[6px] px-4 py-1.5 text-[14px] font-semibold",
                      p === k ? "bg-foreground text-background" : "text-muted-foreground",
                    )}
                  >
                    {k === "ios" ? "iOS" : "Android"}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>
        <main className="mx-auto max-w-[1720px] px-8 py-12 [&:has([data-artboard])]:max-w-none">
          {children}
        </main>
      </div>
    </PlatformContext.Provider>
  );
}

export function Group({
  n,
  title,
  text,
  children,
  horizontal = false,
}: {
  n: string;
  title: string;
  text: string;
  children: ReactNode;
  horizontal?: boolean;
}) {
  return (
    <section className="flex flex-col gap-8 border-t py-14 first:border-t-0 first:pt-0">
      <div className="flex max-w-xl flex-col gap-2">
        <span className="tnum text-[13px] font-semibold text-primary">{n}</span>
        <h2 className="text-[28px] font-bold tracking-[-0.02em]">{title}</h2>
        <p className="text-[15px] leading-6 text-muted-foreground">{text}</p>
      </div>
      <div
        className={cn(
          "flex gap-x-10 gap-y-14",
          horizontal ? "w-max flex-nowrap items-start" : "flex-wrap",
        )}
      >
        {children}
      </div>
    </section>
  );
}
