import fs from "node:fs";
import path from "node:path";

export function ensureDir(targetPath: string) {
  fs.mkdirSync(targetPath, { recursive: true });
}

export function writeJson(targetPath: string, data: unknown) {
  ensureDir(path.dirname(targetPath));
  fs.writeFileSync(targetPath, `${JSON.stringify(data, null, 2)}\n`);
}

export function normalizeUrl(baseUrl: string, href: string) {
  return new URL(href, baseUrl).toString();
}

export function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toNumber(value: string) {
  const normalized = value.replace(/[^0-9.]/g, "");
  return normalized ? Number(normalized) : null;
}
