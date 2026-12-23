import { Fragment } from "react";
import { Group } from "@/components/kit/Showcase";
import { flows } from "@/components/v2/screens";
import { orderedGalleryScreens } from "@/components/v2/gallery-order";

/** Every app screen, grouped by flow. Platform comes from the surrounding PlatformContext. */
export function AllScreens({ platform }: { platform: "ios" | "android" }) {
  return (
    <>
      <div className="mb-14 flex max-w-2xl flex-col gap-3">
        <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">
          {platform === "ios" ? "iOS · iPhone 15 Pro" : "Android · Pixel 8"}
        </span>
        <h1 className="text-[52px] font-semibold leading-[58px] tracking-[-0.045em] text-ink">
          {platform === "ios" ? "iOS screens" : "Android screens"}
        </h1>
        <p className="text-[17px] leading-7 text-stone">
          Every Cribbay app screen in navy and porcelain,{" "}
          {platform === "ios"
            ? "using iOS patterns: 6px buttons, crisp corners, frosted tab bar and sheets."
            : "using Android patterns: 6px buttons, crisp corners, Material bottom bar and top app bars."}
        </p>
      </div>
      {flows.map((f) => (
        <Group key={f.n} n={f.n} title={f.title} text={f.text} horizontal>
          {orderedGalleryScreens(f).map((x) => (
            <Fragment key={x.id}>{x.el}</Fragment>
          ))}
        </Group>
      ))}
      <div className="rounded-[8px] border border-hairline bg-background p-6 text-ink">
        <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">
          Milestone 2
        </span>
        <p className="mt-2 text-[15px] leading-6 text-stone">
          Website pages and the admin dashboard are part of Milestone 2 and are available in Desktop
          Design and Tablet Design.
        </p>
      </div>
    </>
  );
}
