// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import paper from "./paper.config.ts";
import { socialEmbeds, storyBodies } from "./src/theme/markdown.ts";

// https://astro.build/config
export default defineConfig({
	site: paper.site,
	// Every page is a directory, served at its slashed URL; links match.
	trailingSlash: "always",
	// Astro's own Markdown processor, with the theme's rules for a recipe's
	// and a headline's body, and its social embeds (src/theme/markdown.ts).
	// No syntax highlighting: it writes inline styles, which the HTML check forbids.
	markdown: { processor: satteri({ mdastPlugins: [storyBodies, socialEmbeds] }), syntaxHighlight: false },
	// The whole stylesheet is ~1.5 KB gzipped, cheaper inline than as a
	// render-blocking request (the default only inlines sheets under 4 KB).
	build: { inlineStylesheets: "always" },
});
