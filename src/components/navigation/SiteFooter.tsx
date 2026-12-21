import { paths, labels, type Lang } from "../../config/site";
import { Logo } from "./SiteHeader";
export function SiteFooter({ lang: l }: { lang: Lang }) {
  return (
    <footer>
      <div className="wrap bar">
        <Logo lang={l} />
        <nav aria-label={l === "fi" ? "Lisätietoa" : "Information"}>
          {(["start", "about", "contact", "privacy"] as const).map((k) => (
            <a key={k} href={paths[l][k]}>
              {labels[l][k]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
