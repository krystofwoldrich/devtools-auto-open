import { cpSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const dist = join(root, "dist");
const src = join(root, "src");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

cpSync(join(src, "manifest.json"), join(dist, "manifest.json"));
cpSync(join(src, "devtools.html"), join(dist, "devtools.html"));
cpSync(join(src, "panel.html"), join(dist, "panel.html"));
cpSync(join(src, "popup.html"), join(dist, "popup.html"));
mkdirSync(join(dist, "assets"), { recursive: true });
cpSync(join(src, "assets", "panel-icon.png"), join(dist, "assets", "panel-icon.png"));

const result = await Bun.build({
  entrypoints: [
    join(src, "devtools.ts"),
    join(src, "panel.ts"),
    join(src, "popup.ts"),
  ],
  outdir: dist,
  naming: "[name].[ext]",
  target: "browser",
  format: "iife",
  minify: false,
  sourcemap: "none",
});

if (!result.success) {
  console.error(result.logs);
  process.exit(1);
}

console.log("Built extension to dist/");
