import {
	DARK_MODE,
	DEFAULT_THEME,
	LIGHT_MODE,
} from "@constants/constants.ts";
import { expressiveCodeConfig } from "@/config";
import type { LIGHT_DARK_MODE } from "@/types/config";

const CALM_KEY = "hearthwood-calm-mode";

export function applyThemeToDocument(theme: LIGHT_DARK_MODE) {
	if (theme === LIGHT_MODE) {
		document.documentElement.classList.remove("dark");
	} else {
		document.documentElement.classList.add("dark");
	}

	// Keep Expressive Code themed consistently
	document.documentElement.setAttribute(
		"data-theme",
		expressiveCodeConfig.theme,
	);
}

export function setTheme(theme: LIGHT_DARK_MODE): void {
	localStorage.setItem("theme", theme);
	applyThemeToDocument(theme);
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	const stored = localStorage.getItem("theme");
	if (stored === LIGHT_MODE || stored === DARK_MODE) {
		return stored;
	}
	return DEFAULT_THEME;
}

export function getStoredCalmMode(): boolean {
	try {
		const stored = localStorage.getItem(CALM_KEY);
		if (stored === "true") return true;
		if (stored === "false") return false;
	} catch {
		// ignore storage restrictions
	}
	return (
		typeof window !== "undefined" &&
		window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
	);
}

export function applyCalmModeToDocument(calm: boolean): void {
	document.documentElement.classList.toggle("calm-mode", calm);
	window.dispatchEvent(
		new CustomEvent("hearthwood:calm-change", { detail: { calm } }),
	);
}

export function setCalmMode(calm: boolean): void {
	try {
		localStorage.setItem(CALM_KEY, String(calm));
	} catch {
		// ignore
	}
	applyCalmModeToDocument(calm);
}
