import { createFileRoute } from "@tanstack/react-router";
import { Services, WhyUs, PageHeading } from "@/components/shop/sections";
export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Graphic Design Services — Flesh Studio" },
      {
        name: "description",
        content:
          "Explore logo design, flyers, business cards, social media designs, brand identity and event stationery from Flesh.",
      },
      { property: "og:title", content: "Graphic Design Services — Flesh Studio" },
      {
        property: "og:description",
        content: "A thoughtful design service for every part of your brand.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});
function ServicesPage() {
  return (
    <>
      <PageHeading
        label="Made for your brand"
        title="Your idea. Beautifully brought to life."
        description="Six creative services. One thoughtful design partner."
      />
      <Services />
      <WhyUs />
    </>
  );
}
