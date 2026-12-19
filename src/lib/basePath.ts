/** Prefixes a public-folder path with the configured basePath (e.g. GitHub Pages sub-path). */
export const withBasePath = (path: string) =>
  path.startsWith("/") ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}` : path;
