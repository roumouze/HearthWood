/* This script creates a new story folder src/content/posts/<slug>/index.md */

import fs from "node:fs";
import path from "node:path";

function getDate() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, "0");
	const day = String(today.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

const args = process.argv.slice(2);

if (args.length === 0) {
	console.error(
		"Error: No slug provided\nUsage: pnpm new-post <my-story-slug>",
	);
	process.exit(1);
}

const slug = args[0]
	.toLowerCase()
	.replace(/\.(md|mdx)$/i, "")
	.replace(/[^a-z0-9-_]+/g, "-")
	.replace(/^-|-$/g, "");

const targetDir = path.join("./src/content/posts", slug);
const fullPath = path.join(targetDir, "index.md");

if (fs.existsSync(fullPath)) {
	console.error(`Error: File ${fullPath} already exists`);
	process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });

const content = `---
title: "[Title]"
published: ${getDate()}
description: ""
image: ""
tags: []
category: "Quiet Hours"
draft: true
---

::scene{image="forest" mood="fireflies"}

[Write here]
`;

fs.writeFileSync(fullPath, content);
console.log(`Story created at ${fullPath}`);
