## Website structure
- Keep shared navigation and footer in the root shell and reusable shop sections in the shop component directory so home and dedicated pages remain consistent.
- Order forms validate with the shared Zod schema before creating encoded WhatsApp links; this frontend does not store or send customer data to a server.
- Use semantic design tokens in the global stylesheet for visual roles and respect reduced-motion preferences.
