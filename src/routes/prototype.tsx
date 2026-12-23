import { createFileRoute } from "@tanstack/react-router";
import { Showcase } from "@/components/kit/Showcase";
import { Prototype } from "@/components/prototype/Prototype";

export const Route = createFileRoute("/prototype")({
  head: () => ({
    meta: [
      { title: "Cribbay Clickable Prototype — iOS & Android" },
      {
        name: "description",
        content:
          "Tap through every Cribbay app screen, connected flow by flow, on iOS and Android.",
      },
      { property: "og:title", content: "Cribbay Clickable Prototype — iOS & Android" },
      {
        property: "og:description",
        content: "A clickable prototype linking every Cribbay mobile screen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Showcase>
      <Prototype />
    </Showcase>
  );
}
