import { readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { zipSync } from "fflate";

export function GET() {
  const root = join(process.cwd(), "public/brand-assets");
  const files: Record<string, Uint8Array> = {};
  for (const file of readdirSync(root, { recursive: true, encoding: "utf8" }).sort()) {
    const path = file.split(sep).join("/");
    if (
      /^(art|icons|logos)\/[\w/-]+\.(svg|png)$/.test(path) ||
      ["README.md", "BRAND.md", "tokens.css"].includes(path)
    ) {
      files["soundskip-brand/" + path] = readFileSync(join(root, file));
    }
  }
  const archive = zipSync(files, { mtime: new Date(2000, 0, 1) });
  return new Response(new Uint8Array(archive), {
    headers: { "Content-Type": "application/zip" },
  });
}
