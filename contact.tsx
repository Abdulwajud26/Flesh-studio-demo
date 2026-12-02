import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Contact, PageHeading } from "@/components/shop/sections";
const searchSchema = z.object({
  design: z.string().max(80).optional().catch(""),
  plan: z.enum(["Basic", "Standard", "Premium"]).optional().catch("Basic"),
});
export const Route = createFileRoute("/contact")({
  validateSearch: (input) => searchSchema.parse(input),
  head: () => ({
    meta: [
      { title: "Order a Design — Flesh Studio" },
      {
        name: "description",
        content: "Share your design brief and start a conversation with Flesh Studio on WhatsApp.",
      },
      { property: "og:title", content: "Order a Design — Flesh Studio" },
      { property: "og:description", content: "Your next great design starts with a conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
function ContactPage() {
  const { design, plan } = Route.useSearch();
  return (
    <>
      <PageHeading
        label="Let’s create together"
        title="Something great is just a hello away."
        description="Tell us your idea. We’ll help you find its visual voice."
      />
      <Contact
        {...(design ? { initialDesign: design } : {})}
        {...(plan ? { initialPlan: plan } : {})}
      />
    </>
  );
}
