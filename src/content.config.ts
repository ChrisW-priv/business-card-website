import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Entry ids are `<locale>/<slug>`, e.g. `pl/axpo-battery`.
const bio = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/bio" }),
});

const projects = defineCollection({
	loader: glob({ pattern: "*/*.md", base: "./src/content/projects" }),
	schema: z.object({
		order: z.number(),
		company: z.string(),
		category: z.string(),
		title: z.string(),
		link: z.object({ label: z.string(), url: z.url() }).optional(),
	}),
});

export const collections = { bio, projects };
