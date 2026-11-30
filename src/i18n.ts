// Locale list (also read by astro.config.mjs) and the per-component translation helper.
export const locales = ["en", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const asLocale = (locale: string | undefined): Locale =>
	(locales as readonly string[]).includes(locale ?? "")
		? (locale as Locale)
		: defaultLocale;

/**
 * Pick the translations for `locale`. `en` defines the shape; every other
 * locale must match it exactly (missing/extra keys are type errors).
 * Runs in component frontmatter, so only the chosen strings reach the HTML.
 */
export const i18n = <T>(
	locale: string | undefined,
	messages: { en: T } & Record<Exclude<Locale, "en">, NoInfer<T>>,
): T => messages[asLocale(locale)];
