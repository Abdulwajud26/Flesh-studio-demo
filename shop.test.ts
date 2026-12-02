import { describe, it, expect } from "vitest";
import { orderSchema, orderUrl, shopName } from "@/lib/shop";
const valid = {
  name: "Ada Smith",
  phone: "+2348012345678",
  designType: "Logo Design",
  message: "A modern logo for my flower shop.",
};
describe("Flesh order requests", () => {
  it("uses the user supplied shop name", () => {
    expect(shopName).toBe("Flesh");
  });
  it("validates the full brief before building an external request", () => {
    expect(orderSchema.safeParse(valid).success).toBe(true);
    expect(() => orderUrl({ ...valid, phone: "javascript:alert(1)" })).toThrow();
  });
  it("rejects unsupported design types", () => {
    expect(orderSchema.safeParse({ ...valid, designType: "Unknown" }).success).toBe(false);
  });
  it("requires a substantive brief", () => {
    expect(orderSchema.safeParse({ ...valid, message: "short" }).success).toBe(false);
  });
  it("safely encodes special characters in the WhatsApp request", () => {
    const url = new URL(orderUrl({ ...valid, message: "Flowers & more? #brand=lovely" }));
    expect(url.searchParams.get("text")).toContain("Flowers & more? #brand=lovely");
    expect(url.searchParams.size).toBe(1);
  });
});
