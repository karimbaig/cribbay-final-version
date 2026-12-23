import { createFileRoute } from "@tanstack/react-router";
import { Showcase } from "@/components/kit/Showcase";
import { WebDesigns } from "@/components/web/flows";

export const Route = createFileRoute("/desktop")({
  head: () => ({
    meta: [
      { title: "Cribbay Desktop Design — Milestone 2" },
      {
        name: "description",
        content: "Static desktop screens for the Cribbay website, web app and admin dashboard.",
      },
      { property: "og:title", content: "Cribbay Desktop Design — Milestone 2" },
      {
        property: "og:description",
        content: "Static desktop screens for the Cribbay website, web app and admin dashboard.",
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
      <WebDesigns vp="desktop" />
    </Showcase>
  );
}
