export interface DreamLantern {
	id: string;
	title: string;
	note: string;
	lit: boolean;
	date?: string;
}

export const dreams: DreamLantern[] = [
	{
		id: "quiet-room",
		title: "[Dream Title One]",
		note: "[Write a short wish or memory here. Set lit: true when it comes true.]",
		lit: false,
	},
	{
		id: "lantern-desk",
		title: "[Dream Title Two]",
		note: "[Write a short wish or memory here.]",
		lit: true,
		date: "2026",
	},
	{
		id: "winter-hearth",
		title: "[Dream Title Three]",
		note: "[Write a short wish or memory here.]",
		lit: false,
	},
];
