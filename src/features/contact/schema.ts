import { z } from "zod";
export const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Enter your name")
      .max(100, "Name is too long"),
    email: z
      .string()
      .trim()
      .max(254, "Email is too long")
      .email("Enter a valid email address"),
    subject: z.enum(
      [
        "A question about the collection",
        "A note about the demo",
        "Something else",
      ],
      { error: "Choose a subject" },
    ),
    message: z
      .string()
      .trim()
      .min(10, "Write a little more, at least 10 characters")
      .max(2000, "Keep your note under 2,000 characters"),
  })
  .strict();
