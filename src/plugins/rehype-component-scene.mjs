import { h } from "hastscript";

/**
 * Renders a scroll-sentinel marker for `::scene{image="..." mood="..."}` directives.
 */
export function SceneComponent(properties) {
	const image = (properties?.image || "").trim();
	const mood = (properties?.mood || "").trim();

	return h("div", {
		class: "hearthwood-scene-marker",
		"data-scene-image": image,
		"data-scene-mood": mood,
		"aria-hidden": "true",
		"data-pagefind-ignore": "true",
	});
}
