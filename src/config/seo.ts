import { siteConfig } from "./site";
export function canonical(path: string) {
  return siteConfig.url + (path === "/" ? "" : path);
}
