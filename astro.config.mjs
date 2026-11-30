import vue from "@astrojs/vue";
import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n.ts";

export default defineConfig({
	site: "https://krzysztofwatras.pl",
	output: "static",
	integrations: [vue()],
	i18n: {
		locales: [...locales],
		defaultLocale,
		// Keep /en/ URLs. `/` and `/blog/` stay real pages (they detect the visitor's language).
		routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
	},
});
