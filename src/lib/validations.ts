import { z } from "zod";

export const orderSchema = z.object({
  model: z.enum(["black-dragon", "white-dragon"], {
    error: "Please select a model.",
  }),
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  phone: z
    .string()
    .min(9, "Please enter a valid phone number.")
    .regex(/^[0-9+\s\-()]+$/, "Invalid phone number format."),
  email: z.string().email("Invalid email address.").optional().or(z.literal("")),
  city: z.string().min(2, "City is required."),
  address: z.string().min(5, "Please enter your full address."),
  notes: z.string().optional(),
});

export type OrderSchema = z.infer<typeof orderSchema>;

/**
 * Checkout schema — the client only says WHAT and HOW MANY (by slug).
 * Product IDs, prices and the free-gift rule are resolved on the server.
 */
export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(80),
  phone:    z.string().trim().min(9, "Valid phone required.").max(25).regex(/^[0-9+\s\-()]+$/, "Invalid number."),
  city:     z.string().trim().min(2, "City is required.").max(60),
  address:  z.string().trim().min(5, "Full address is required.").max(200),
  items: z
    .array(
      z.object({
        slug:     z.string().regex(/^[a-z0-9-]+$/i).max(120),
        quantity: z.number().int().min(1).max(20),
        /** Pack choice (katana slugs); checked against PACKS on the server */
        options:  z.array(z.string().regex(/^[a-z0-9-]+$/i).max(120)).max(10).optional(),
      }),
    )
    .min(1, "Your cart is empty.")
    .max(30),
  /** Promo code (WooCommerce coupon), checked again on the server */
  coupon:   z.string().trim().max(50).optional(),
});

export type CheckoutSchema = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name:    z.string().trim().min(2).max(80),
  phone:   z.string().trim().min(9).max(25).regex(/^[0-9+\s\-()]+$/),
  city:    z.string().trim().min(2).max(60),
  message: z.string().trim().max(2000).optional().default(""),
});

/** Promo code check from the checkout page. */
export const couponCheckSchema = z.object({
  code: z.string().trim().min(1).max(50),
  items: z
    .array(z.object({ slug: z.string().regex(/^[a-z0-9-]+$/i).max(120), quantity: z.number().int().min(1).max(20) }))
    .min(1)
    .max(30),
});
