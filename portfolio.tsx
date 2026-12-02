import { createFileRoute } from "@tanstack/react-router";
import { Portfolio, PageHeading } from "@/components/shop/sections";
export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Design Portfolio — Flesh Studio" },
      {
        name: "description",
        content: "Browse our original branding, print and social media design concept collection.",
      },
      { property: "og:title", content: "Design Portfolio — Flesh Studio" },
      {
        property: "og:description",
        content: "Explore distinct visual identities and thoughtful design concepts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});
function PortfolioPage() {
  return (
    <>
      <PageHeading
        label="The concept collection"
        title="Design with a point of view."
        description="A collection of visual stories, crafted with care."
      />
      <Portfolio />
    </>
  );
}
