/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");
module.exports = {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue,mjs}"],
	darkMode: "class",
	theme: {
		extend: {
			fontFamily: {
				sans: ["'Lora'", "Georgia", ...defaultTheme.fontFamily.serif],
				serif: ["'Lora'", "Georgia", ...defaultTheme.fontFamily.serif],
				display: ["'Fraunces Variable'", "'Lora'", "Georgia", ...defaultTheme.fontFamily.serif],
				mono: ["'JetBrains Mono Variable'", ...defaultTheme.fontFamily.mono],
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
};
