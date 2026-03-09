import { defineCollection, z } from "astro:content";

const docs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum([
      "getting-started",
      "how-to-guides",
      "workflows",
      "troubleshooting",
      "reference",
    ]),
    order: z.number().int().nonnegative().default(0),
    sidebarTitle: z.string().optional(),
    summary: z.string().optional(),
    video: z
      .object({
        url: z.string().url(),
        title: z.string().optional(),
      })
      .optional(),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs };
