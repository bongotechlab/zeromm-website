/**
 * Downloads every photograph listed in src/data/photography.ts into
 * public/images, cropped to the shape declared for it.
 * Usage: npm run images          (skips files that already exist)
 *        npm run images -- --force
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { library, SHAPES } from "../src/data/photography.ts";

const outDir = join(import.meta.dirname, "..", "public", "images");
const force = process.argv.includes("--force");
mkdirSync(outDir, { recursive: true });

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
let failed = 0;

for (const [key, entry] of Object.entries(library)) {
  if (!entry.unsplash) continue;
  const file = join(outDir, `${kebab(key)}.jpg`);
  if (existsSync(file) && !force) continue;
  const { width, height } = SHAPES[entry.shape];
  const url = `https://images.unsplash.com/photo-${entry.unsplash}?w=${width}&h=${height}&fit=crop&crop=entropy&fm=jpg&q=78`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(`ok    ${key}`);
  } catch (error) {
    failed++;
    console.error(`fail  ${key}  ${(error as Error).message}`);
  }
}

if (failed) process.exitCode = 1;
