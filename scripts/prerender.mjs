/* Writes the rendered page into dist/index.html, so all text is there without JS. */
import { readFile, rm, writeFile } from "node:fs/promises";

const { render } = await import("../dist-ssr/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error("prerender: #root not found in dist/index.html");
await writeFile(file, html.replace(slot, () => `<div id="root">${render()}</div>`));
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true });
console.log("prerendered dist/index.html");
