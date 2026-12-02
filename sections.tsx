import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  PenTool,
  FileImage,
  ContactRound,
  LayoutGrid,
  Shapes,
  Heart,
  Zap,
  Gem,
  BadgeDollarSign,
  RefreshCw,
  Check,
  Star,
  MessageCircle,
  ShieldCheck,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { chatUrl, designTypes, orderSchema, orderUrl } from "@/lib/shop";

const services = [
  {
    name: "Logo Design",
    description: "A distinctive mark that captures the heart of your brand.",
    price: 30,
    icon: PenTool,
  },
  {
    name: "Flyers & Posters",
    description: "Eye-catching designs that turn heads and get your message across.",
    price: 20,
    icon: FileImage,
  },
  {
    name: "Business Cards",
    description: "Make every introduction a memorable first impression.",
    price: 15,
    icon: ContactRound,
  },
  {
    name: "Social Media Designs",
    description: "Scroll-stopping visuals made for your online presence.",
    price: 25,
    icon: LayoutGrid,
  },
  {
    name: "Brand Identity",
    description: "A cohesive visual world that makes your brand unmistakable.",
    price: 100,
    icon: Shapes,
  },
  {
    name: "Wedding / Event Designs",
    description: "Beautiful invitations and details for your special moments.",
    price: 35,
    icon: Heart,
  },
];
export function Services() {
  return (
    <section className="section" id="services">
      <div className="container-shop scroll-reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">What we create</span>
            <h2>Good design. Great possibilities.</h2>
            <p>From your first logo to your next big launch, we’ve got you covered.</p>
          </div>
          <Button variant="link" asChild>
            <Link to="/contact">
              Let’s talk about your project <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="service-grid">
          {services.map(({ name, description, price, icon: Icon }) => (
            <article className="service-card" key={name}>
              <div className="service-icon">
                <Icon size={21} strokeWidth={1.6} />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
              <div className="service-bottom">
                <span>
                  Starting at <strong>${price}</strong>
                </span>
                <Button asChild variant="ghost" size="icon" aria-label={`Order ${name}`}>
                  <Link to="/contact" search={{ design: name }}>
                    <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const projects = [
  {
    name: "Forma — a fresh perspective",
    category: "Logos",
    detail: "Logo & stationery concept",
    image: "/images/studio-collection.png",
  },
  {
    name: "Olive — naturally distinctive",
    category: "Flyers",
    detail: "Brand collateral & print concept",
    image: "/images/olive-brand.png",
  },
  {
    name: "Soft — a little self-care",
    category: "Social Media",
    detail: "Social media campaign concept",
    image: "/images/soft-campaign.png",
  },
];
export function Portfolio() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.category === filter);
  return (
    <section className="section section-soft" id="portfolio">
      <div className="container-shop scroll-reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>A little inspiration. A lot of impact.</h2>
            <p>Different brands. Different stories. The same attention to detail.</p>
          </div>
          <div className="portfolio-filters" aria-label="Portfolio filters">
            {["All", "Logos", "Flyers", "Social Media"].map((f) => (
              <Button
                key={f}
                variant={filter === f ? "default" : "ghost"}
                size="sm"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
        <div className="portfolio-grid">
          {visible.map((p) => (
            <article className="project reveal" key={p.name}>
              <div className="project-image">
                <img src={p.image} alt={p.name + " graphic design concept"} loading="lazy" />
              </div>
              <div className="project-caption">
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.detail}</p>
                </div>
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  aria-label={`Order a design like ${p.name}`}
                >
                  <Link to="/contact">
                    <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
        <p className="sample-note">
          Original concept collection · a glimpse of what we can create for your brand.
        </p>
      </div>
    </section>
  );
}
export function WhyUs() {
  const reasons = [
    {
      title: "Fast Delivery",
      text: "Your next big idea, brought to life without the long wait.",
      icon: Zap,
    },
    {
      title: "Premium Quality",
      text: "Thoughtful details. Beautiful execution. Nothing ordinary.",
      icon: Gem,
    },
    {
      title: "Affordable Prices",
      text: "Exceptional design that makes sense for your budget.",
      icon: BadgeDollarSign,
    },
    {
      title: "Unlimited Revisions",
      text: "We fine-tune your chosen direction until it feels just right.",
      icon: RefreshCw,
    },
  ];
  return (
    <section className="section">
      <div className="container-shop scroll-reveal">
        <div className="section-heading center-heading">
          <div>
            <span className="eyebrow">The Flesh difference</span>
            <h2>Your vision. Our attention to detail.</h2>
            <p>A creative partner you can count on, from the first idea to the final file.</p>
          </div>
        </div>
        <div className="why-grid">
          {reasons.map(({ title, text, icon: Icon }) => (
            <div className="why-item" key={title}>
              <div className="why-icon">
                <Icon size={21} strokeWidth={1.6} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
const plans = [
  {
    name: "Basic",
    price: 30,
    description: "A beautiful place to start.",
    features: [
      "1 custom design",
      "1 initial creative concept",
      "High-resolution PNG & JPG",
      "Unlimited revisions",
    ],
  },
  {
    name: "Standard",
    price: 75,
    description: "More possibilities for your brand.",
    features: [
      "3 coordinated designs",
      "2 initial creative concepts",
      "Print-ready & digital files",
      "Unlimited revisions",
    ],
  },
  {
    name: "Premium",
    price: 150,
    description: "Your brand, beautifully complete.",
    features: [
      "Logo + brand identity essentials",
      "5 social media designs",
      "Editable source files",
      "Unlimited revisions",
    ],
  },
] as const;
export function Pricing() {
  return (
    <section className="section section-soft">
      <div className="container-shop scroll-reveal">
        <div className="section-heading center-heading">
          <div>
            <span className="eyebrow">Simple, transparent pricing</span>
            <h2>Big ideas. Sensible prices.</h2>
            <p>Choose your starting point. We’ll take care of the creative part.</p>
          </div>
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <article className={`price-card ${i === 1 ? "featured" : ""}`} key={p.name}>
              {i === 1 && <span className="popular">MOST POPULAR</span>}
              <h3>{p.name}</h3>
              <p className="plan-description">{p.description}</p>
              <p className="price">
                ${p.price} <span>/ project</span>
              </p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={14} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant={i === 1 ? "default" : "outline"} className="w-full" asChild>
                <Link to="/contact" search={{ plan: p.name }}>
                  Choose {p.name} <ArrowRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>
        <p className="sample-note">
          Illustrative starting prices in USD. Final scope and quote are confirmed before work
          begins.
        </p>
      </div>
    </section>
  );
}
export function Testimonials() {
  const reviews = [
    {
      name: "Amara Johnson",
      role: "Small business owner",
      quote:
        "The kind of design that makes you proud to share your business. Thoughtful, polished, and exactly the feel I was looking for.",
      position: "",
    },
    {
      name: "David Okafor",
      role: "Startup founder",
      quote:
        "A fresh identity that brings everything together. From the logo to the final details, the whole brand feels more confident.",
      position: "portrait-center",
    },
    {
      name: "Sarah Williams",
      role: "Content creator",
      quote:
        "Beautiful visuals and a genuinely collaborative experience. It’s amazing how much a cohesive design can change your brand.",
      position: "portrait-right",
    },
  ];
  return (
    <section className="section">
      <div className="container-shop scroll-reveal">
        <div className="section-heading center-heading">
          <div>
            <span className="eyebrow">Kind words</span>
            <h2>Great design starts with good connections.</h2>
            <p>The experience we aim to deliver with every project.</p>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((r) => (
            <article className="review" key={r.name}>
              <div className="stars" aria-label="5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </div>
              <blockquote>“{r.quote}”</blockquote>
              <div className="reviewer">
                <div
                  className={`portrait ${r.position}`}
                  role="img"
                  aria-label="Illustrative customer portrait"
                />
                <div>
                  <strong>{r.name}</strong>
                  <p>{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="sample-note">
          Sample testimonials and illustrative portraits. Verified customer reviews coming soon.
        </p>
      </div>
    </section>
  );
}
export function Contact({
  initialDesign = "",
  initialPlan = "",
}: {
  initialDesign?: string;
  initialPlan?: string;
}) {
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = orderSchema.safeParse(data);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setError("");
    window.location.assign(orderUrl(result.data));
  }
  return (
    <section className="section section-soft" id="order">
      <div className="container-shop contact-grid scroll-reveal">
        <div className="contact-copy">
          <span className="eyebrow">Let’s make it happen</span>
          <h2>
            Your next great design
            <br />
            starts right here.
          </h2>
          <p>
            Tell us a little about your idea. We’ll turn it into something you’ll love to put your
            name on.
          </p>
          <div className="contact-points">
            <span>
              <MessageCircle size={15} /> A real conversation, not a complicated process
            </span>
            <span>
              <ShieldCheck size={15} /> Clear pricing before we start
            </span>
            <span>
              <Heart size={15} /> Made with care, just for you
            </span>
          </div>
          <Button asChild variant="outline">
            <a href={chatUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Chat on WhatsApp <ArrowUpRight />
            </a>
          </Button>
        </div>
        <form className="order-form" onSubmit={submit} noValidate>
          <div className="form-field">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              name="name"
              placeholder="Your full name"
              maxLength={100}
              autoComplete="name"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="phone">WhatsApp number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Include country code"
              maxLength={20}
              autoComplete="tel"
              required
            />
          </div>
          <div className="form-field full">
            <label htmlFor="designType">What are we designing?</label>
            <select
              id="designType"
              name="designType"
              defaultValue={designTypes.some((t) => t === initialDesign) ? initialDesign : ""}
              required
            >
              <option value="" disabled>
                Select a design type
              </option>
              {designTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="form-field full">
            <label htmlFor="message">Tell us about your project</label>
            <textarea
              id="message"
              name="message"
              placeholder="Your idea, your brand, and anything we should know…"
              defaultValue={initialPlan ? `I'm interested in the ${initialPlan} plan. ` : ""}
              maxLength={1500}
              required
            />
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" className="col-span-2 h-11">
            Send Design Request <Send />
          </Button>
          <p className="form-note">
            Your request opens in WhatsApp for you to review and send. Your details are not stored
            on this website.
          </p>
        </form>
      </div>
    </section>
  );
}
export function PageHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="container-shop page-heading reveal">
      <span className="eyebrow">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
