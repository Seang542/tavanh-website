export { cn } from "cn"

/**
 * Path to a file in /public. On GitHub Pages the site lives under
 * /tavanh-website, so that prefix is added there (and nothing elsewhere).
 */
export function asset(path: string) {
  if (!path.startsWith("/")) return path
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path
}
