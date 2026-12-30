import { z } from "zod";
import { hostels } from "./data/hostels";

const slugs = hostels.map((h) => h.slug) as [string, ...string[]];

const name = z.string().trim().min(2, "Please enter your name").max(80, "That name is too long");
const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"));
const message = z.string().trim().max(600, "Please keep it under 600 characters").optional().or(z.literal(""));

export const enquirySchema = z.object({
  gender: z.enum(["men", "women"], { error: "Choose who the room is for" }),
  hostel: z.enum(slugs, { error: "Choose a location" }),
  sharing: z.string({ error: "Choose a room type" }).regex(/^(any|[1-9]\d?)$/, "Choose a room type"),
  food: z.enum(["with", "without", "any"]),
  name,
  phone,
  message,
});
export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export const visitTimes = ["Morning (9 am to 12 pm)", "Afternoon (12 pm to 4 pm)", "Evening (4 pm to 7 pm)"] as const;

export const visitSchema = z.object({
  name,
  phone,
  hostel: z.enum(slugs, { error: "Choose a property" }),
  date: z
    .string()
    .min(1, "Pick a date")
    .refine((d) => !Number.isNaN(Date.parse(d)) && d >= new Date().toISOString().slice(0, 10), "Pick today or a later date"),
  time: z.enum(visitTimes, { error: "Pick a time" }),
  message,
});
export type VisitInput = z.input<typeof visitSchema>;
export type Visit = z.output<typeof visitSchema>;
