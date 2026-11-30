import { type CollectionEntry, getCollection } from "astro:content";
import { defaultLocale, type Locale, locales } from "./i18n";

const slugOf = (id: string) => id.split("/").pop()!;

/** Project entries for one locale, sorted by `order`. Fails the build if any locale lacks a translation. */
export async function getProjects(
	locale: Locale,
): Promise<CollectionEntry<"projects">[]> {
	const all = await getCollection("projects");
	const slugsFor = (l: Locale) =>
		all
			.filter((e) => e.id.startsWith(`${l}/`))
			.map((e) => slugOf(e.id))
			.sort()
			.join(",");
	for (const l of locales) {
		if (slugsFor(l) !== slugsFor(defaultLocale)) {
			throw new Error(
				`projects: locale "${l}" does not have the same files as "${defaultLocale}"`,
			);
		}
	}
	return all
		.filter((e) => e.id.startsWith(`${locale}/`))
		.sort((a, b) => a.data.order - b.data.order);
}
