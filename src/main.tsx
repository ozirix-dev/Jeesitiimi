import "./styles/global.css";
import { enhance } from "./enhance";
async function start() {
  if (import.meta.env.DEV) {
    const { App, pages } = await import("./app/router");
    const { pageAt } = await import("./lib/catalog");
    const { createRoot } = await import("react-dom/client");
    const { flushSync } = await import("react-dom");
    const page = pageAt(pages, location.pathname);
    document.documentElement.lang = page.lang;
    document.title = page.title + " | Jeesitiimi";
    const root = createRoot(document.getElementById("root")!);
    flushSync(() => root.render(<App page={page} />));
  }
  enhance();
}
void start();
