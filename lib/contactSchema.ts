import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.enum(["SA", "EG", "OTHER"]),
  service: z.array(
    z.enum(["website", "business-system", "mobile-app", "saas", "not-sure"]),
  ).min(1),
  budget: z.string().optional().or(z.literal("")),
  timeline: z
    .enum(["asap", "1-3", "3-6", "exploring", ""])
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(20).max(2000),
  consent: z.literal(true).or(z.literal("on")).or(z.literal("true")),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
  locale: z.enum(["en", "ar"]).optional(),
  pageUrl: z.string().optional(),
  startedAt: z.string().optional(),
  turnstileToken: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
