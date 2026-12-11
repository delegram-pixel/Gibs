// Keep each file preview interactive using the same exported app and local assets.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import parser from "next/dist/compiled/node-html-parser/index.js";

const root = "out";
async function makePreview(directory) {
  const source = await readFile(path.join(directory, "index.html"), "utf8");
  const document = parser.parse(source, { comment: true });
  const relativeRoot = path.relative(directory, root).split(path.sep).join("/");
  const prefix = relativeRoot ? relativeRoot + "/" : "";
  for (const sheet of document.querySelectorAll('link[rel="stylesheet"]')) {
    const css = await readFile(path.join(root, sheet.getAttribute("href").split("?")[0]), "utf8");
    sheet.replaceWith("<style>" + css + "</style>");
  }
  // Register the page bundles in document order before the runtime hydrates.
  // Otherwise Webpack can race the local scripts and request their server URLs.
  for (const script of document.querySelectorAll("script[src][async]")) {
    script.removeAttribute("async");
    script.setAttribute("defer", "");
  }
  for (const element of document.querySelectorAll("[crossorigin]")) element.removeAttribute("crossorigin");
  const html = document.toString().replace(/(?<![\w./])\/(images|fonts|_next)\//g, prefix + "$1/");
  await writeFile(path.join(directory, "preview.html"), html);
}

async function makePagePreviews(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  if (entries.some((entry) => entry.name === "index.html")) await makePreview(directory);
  for (const entry of entries) {
    if (entry.isDirectory() && !entry.name.startsWith("_") && !["images", "scripts", "fonts"].includes(entry.name)) {
      await makePagePreviews(path.join(directory, entry.name));
    }
  }
}

await makePagePreviews(root);
