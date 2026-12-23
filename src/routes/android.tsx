import { createFileRoute } from "@tanstack/react-router";
import { Showcase } from "@/components/kit/Showcase";
import { AllScreens } from "@/components/v2/AllScreens";

export const Route = createFileRoute("/android")({
  head: () => ({
    meta: [
      { title: "Cribbay Android Screens — Mobile UI" },
      {
        name: "description",
        content: "Every Cribbay app screen designed for Android in deep navy and porcelain.",
      },
      { property: "og:title", content: "Cribbay Android Screens — Mobile UI" },
      { property: "og:description", content: "The complete Cribbay mobile app UI for Android." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Showcase platform="android">
      <AllScreens platform="android" />
    </Showcase>
  );
}
