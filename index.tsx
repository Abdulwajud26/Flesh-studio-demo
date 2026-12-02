import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Check, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Services,
  Portfolio,
  WhyUs,
  Pricing,
  Testimonials,
  Contact,
} from "@/components/shop/sections";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flesh Studio — Designs That Make Your Brand Stand Out" },
      {
        name: "description",
        content:
          "Thoughtful logos, brand identities, print and social media designs. Discover Flesh Studio and start your next design project.",
      },
      { property: "og:title", content: "Flesh Studio — Designs That Make Your Brand Stand Out" },
      {
        property: "og:description",
        content: "Premium graphic design, thoughtfully made for your brand.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <>
      <section className="hero">
        <div className="container-shop">
          <div className="reveal">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" /> YOUR VISION, BEAUTIFULLY DESIGNED
            </span>
            <h1>
              Designs That Make
              <br />
              Your Brand <span>Stand Out.</span>
            </h1>
            <p className="hero-subtitle">
              Thoughtful design for ambitious brands. From your first logo
              <br className="hidden sm:block" /> to your next big idea, we bring your vision to
              life.
            </p>
            <div className="hero-actions">
              <Button asChild className="h-11 px-6">
                <Link to="/contact">
                  Order a Design <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-11 px-6">
                <Link to="/portfolio">
                  View Portfolio <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack">
                <span className="portrait" />
                <span className="portrait portrait-center" />
                <span className="portrait portrait-right" />
              </div>
              <span>A creative partner for your next chapter.</span>
            </div>
          </div>
          <div className="hero-visual reveal">
            <img
              src="/images/studio-collection.png"
              alt="Premium cobalt blue and ivory brand stationery, business cards and editorial design"
              fetchPriority="high"
            />
            <div className="visual-caption">
              <div className="text-primary">
                <Sparkles size={20} />
              </div>
              <div>
                <strong>Small details. Big impressions.</strong>
                <p>Designed with purpose. Made for your brand.</p>
              </div>
            </div>
          </div>
          <div className="trust-line">
            <span>
              <Check size={13} /> Thoughtfully crafted
            </span>
            <span>
              <ShieldCheck size={13} /> Clear, upfront pricing
            </span>
            <span>
              <Check size={13} /> Unlimited revisions
            </span>
          </div>
        </div>
      </section>
      <Services />
      <Portfolio />
      <WhyUs />
      <Pricing />
      <Testimonials />
      <Contact />
    </>
  );
}
