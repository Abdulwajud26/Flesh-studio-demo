import { z } from "zod";

export const shopName = "Flesh";
// Nigerian country code confirmed by the shop owner.
export const whatsappNumber = "2348165212604";
export const designTypes = [
  "Logo Design",
  "Flyers & Posters",
  "Business Cards",
  "Social Media Designs",
  "Brand Identity",
  "Wedding / Event Designs",
] as const;
export const orderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a valid WhatsApp number."),
  designType: z.enum(designTypes, { error: "Please choose a design type." }),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(1500, "Please keep your message under 1,500 characters."),
});
export function orderUrl(input: unknown) {
  const data = orderSchema.parse(input);
  const message = `Hi Flesh! I'd like to order a design.\n\nName: ${data.name}\nWhatsApp: ${data.phone}\nDesign: ${data.designType}\nBrief: ${data.message}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
export const chatUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Flesh! I would like to discuss a design project.")}`;
