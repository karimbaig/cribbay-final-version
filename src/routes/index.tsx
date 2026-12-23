import { createFileRoute } from "@tanstack/react-router";
import { Showcase } from "@/components/kit/Showcase";
import { AllScreens } from "@/components/v2/AllScreens";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cribbay iOS Screens — Mobile UI" },
      {
        name: "description",
        content: "Every Cribbay app screen designed for iOS in deep navy and porcelain.",
      },
      { property: "og:title", content: "Cribbay iOS Screens — Mobile UI" },
      { property: "og:description", content: "The complete Cribbay mobile app UI for iOS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Showcase platform="ios">
      <AllScreens platform="ios" />
    </Showcase>
  );
}
