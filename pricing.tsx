import { createFileRoute } from "@tanstack/react-router";
import { Pricing, PageHeading } from "@/components/shop/sections";
export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Design Packages & Pricing — Flesh Studio" },
      {
        name: "description",
        content: "Compare Basic, Standard and Premium graphic design packages in US dollars.",
      },
      { property: "og:title", content: "Design Packages & Pricing — Flesh Studio" },
      {
        property: "og:description",
        content: "Find the right starting point for your next design project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});
function PricingPage() {
  return (
    <>
      <PageHeading
        label="An investment in your brand"
        title="Great design, without the guesswork."
        description="Flexible starting points for your next chapter."
      />
      <Pricing />
    </>
  );
}
