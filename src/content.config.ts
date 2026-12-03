import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    standfirst: z.string().optional(),
    category: z.string().optional(),
    author: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    heroCredit: z.string().optional(),
    keyTakeaways: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
  }),
});

// "How X grows" teardown series. One YAML file per issue, written from a rea-growth run.
// The schema is the series format: every issue answers Why (who, what category, how big),
// Insights (what the public evidence shows) and Recommendations (a handful of moves any
// early-stage founder can run). Caps keep issues from drifting back into 10-play memos.
const evidence = z.enum(["seen", "inferred"]);
const teardowns = defineCollection({
  loader: glob({ base: "./src/content/teardowns", pattern: "*.yaml" }),
  schema: z.object({
    issue: z.number().int().positive(),
    company: z.string(),
    domain: z.string(),
    title: z.string(), // a finding, not a label
    standfirst: z.string(),
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    pulled: z.coerce.date(), // when the evidence was collected
    draft: z.boolean().optional(),
    why: z.object({
      category: z.string(),
      background: z.array(z.string()).min(1).max(4),
      stats: z.array(z.object({ n: z.string(), l: z.string(), s: z.string() })).min(2).max(4),
    }),
    insights: z
      .array(
        z.object({
          claim: z.string(),
          body: z.string(),
          evidence,
          inference: z.string().optional(),
          source: z.string(),
          chart: z
            .object({
              title: z.string(),
              subtitle: z.string(),
              x: z.array(z.string()),
              series: z.array(z.object({ name: z.string(), values: z.array(z.number()) })).min(1).max(2),
            })
            .optional(),
        }),
      )
      .min(3)
      .max(6),
    moves: z.array(z.object({ date: z.string(), channel: z.string(), move: z.string() })).max(10).optional(),
    recommendations: z
      .array(
        z.object({
          title: z.string(),
          what: z.string(), // what the company did, with its number
          do: z.string(), // what a founder does on Monday
          signal: z.string(), // first result to look for
          when: z.string(),
          effort: z.string(),
        }),
      )
      .min(3)
      .max(5),
    start: z.string(),
    skip: z.array(z.object({ title: z.string(), text: z.string() })).max(3).optional(),
    method: z.array(z.string()).min(2),
  }),
});

export const collections = { blog, teardowns };
