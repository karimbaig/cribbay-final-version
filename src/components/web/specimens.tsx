import type { ReactNode } from "react";
import { Users } from "lucide-react";
import { listings } from "@/lib/listings";
import { Block } from "@/components/design-system/catalog";
import {
  VpContext,
  SiteHeader,
  SearchPill,
  FilterRow,
  SiteFooter,
  PropCard,
  F,
  B,
  S,
  Stat,
  Table,
  Who,
} from "./kit";
import { FilterPanel } from "./public";

/** Web (Milestone 2) parts at their real 1440 px size, in an unscaled horizontal scroller. */
function Wide({ label, w = 1440, children }: { label: string; w?: number; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[12px] font-semibold text-stone">
        {label} · {w} px
      </h3>
      <div className="overflow-x-auto">
        <div
          className="overflow-hidden rounded-[8px] bg-background ring-1 ring-hairline"
          style={{ width: w }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
export function WebSpecimens() {
  const [l1] = listings;
  return (
    <VpContext.Provider value="desktop">
      <Block
        title="Web · public website"
        note="Milestone 2 desktop parts, built from the same tokens, fields, buttons, pills and badges as the mobile app."
      >
        <Wide label="Header with search">
          <SiteHeader search="big" />
        </Wide>
        <Wide label="Compact header">
          <SiteHeader />
        </Wide>
        <Wide label="Search bar · shortlet" w={960}>
          <div className="p-8">
            <SearchPill mode="shortlet" />
          </div>
        </Wide>
        <Wide label="Filter bar">
          <FilterRow chips={["Lekki", "3+ beds"]} count={3} />
        </Wide>
        <div className="flex flex-wrap items-start gap-8">
          <Wide label="Filter panel" w={340}>
            <FilterPanel />
          </Wide>
          <Wide label="Listing card" w={300}>
            <div className="p-4">
              <PropCard l={l1} pro />
            </div>
          </Wide>
          <Wide label="Fields & buttons" w={420}>
            <div className="flex flex-col gap-4 p-6">
              <F label="Email" value="amaka.eze@email.com" />
              <F
                label="Referral code (optional)"
                value="TUNDE7K2"
                state="success"
                hint="Applied · sample code"
              />
              <F label="Topic" value="Account & verification" select />
              <B className="w-full">Primary</B>
              <B v="line" className="w-full">
                Secondary
              </B>
              <span className="flex gap-2">
                <S tone="success">Active</S>
                <S tone="warning">Pending</S>
                <S tone="error">Suspended</S>
                <S tone="info">Info</S>
              </span>
            </div>
          </Wide>
        </div>
        <Wide label="Footer">
          <SiteFooter />
        </Wide>
      </Block>
      <Block title="Web · admin" note="KPI card and data table used across the 10 admin pages.">
        <div className="flex flex-wrap items-start gap-8">
          <Wide label="KPI card" w={300}>
            <div className="bg-paper p-4">
              <Stat
                icon={Users}
                label="Total users"
                value="12,480"
                delta="+8.2%"
                pts={[4, 5, 5, 6, 7, 6, 8, 9]}
                note="Sample figure"
              />
            </div>
          </Wide>
          <Wide label="Data table" w={760}>
            <div className="bg-paper p-4">
              <Table
                cols={["User", "Account type", "Status"]}
                rows={[
                  [
                    <Who key="a" i="AE" name="Amaka Eze" sub="amaka.eze@email.com" />,
                    "Tenant",
                    <S key="s" tone="success">
                      Active
                    </S>,
                  ],
                  [
                    <Who key="b" i="TA" name="Tunde Adeyemi" sub="tunde@email.com" />,
                    "Yearly agent",
                    <S key="s" tone="warning">
                      Pending
                    </S>,
                  ],
                ]}
              />
            </div>
          </Wide>
        </div>
      </Block>
    </VpContext.Provider>
  );
}
