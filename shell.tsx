import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chatUrl } from "@/lib/shop";

export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Flesh home">
      <span className="brand-symbol" aria-hidden="true" />
      Flesh<small>studio</small>
    </Link>
  );
}
const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="shop-header">
      <div className="container-shop nav-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="nav-link" activeOptions={{ exact: true }}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link to="/contact">
              Order Now <ArrowUpRight />
            </Link>
          </Button>
          <Button
            className="mobile-menu"
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="mobile-links" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className="nav-link" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="shop-footer">
      <div className="container-shop">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>
              Thoughtful design. Lasting impressions.
              <br />
              Let’s make something remarkable.
            </p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            {links.slice(1).map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <strong>Let’s connect</strong>
            <a
              href={chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle size={13} /> WhatsApp
            </a>
            <span>0816 521 2604</span>
            <span className="flex items-center gap-2">
              <Instagram size={13} /> Instagram · coming soon
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Flesh Studio. All rights reserved.</p>
          <p>Made with care. Designed to stand out.</p>
        </div>
      </div>
    </footer>
  );
}
