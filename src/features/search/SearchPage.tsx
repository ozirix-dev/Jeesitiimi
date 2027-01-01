import type { Page } from "../../lib/catalog";
import { paths } from "../../config/site";
export function SearchPage({ p }: { p: Page }) {
  const fi = p.lang === "fi";
  return (
    <div className="wrap section narrow">
      <h1>{p.title}</h1>
      <form role="search" autoComplete="off">
        <label htmlFor="query">
          {fi ? "Etsi oppituntia, ohjetta tai käsitettä" : "Find a lesson, guide or term"}
        </label>
        <input
          id="query"
          name="q"
          maxLength={120}
          type="search"
          placeholder={fi ? "Kokeile hakua ”ulkoinen levy”" : "Try “external drive”"}
        />
        <select aria-label={fi ? "Sisältö" : "Content"} name="type">
          <option value="">{fi ? "Kaikki" : "All"}</option>
          <option value="lesson">{fi ? "Oppitunnit" : "Lessons"}</option>
          <option value="article">{fi ? "Oppaat" : "Guides"}</option>
          <option value="glossary">{fi ? "Sanasto" : "Glossary"}</option>
          <option value="wiki-concept">Wiki</option>
          <option value="course">{fi ? "Kurssit" : "Courses"}</option>
        </select>
      </form>
      <p role="status" id="count" />
      <div id="results" className="guides" />
      <noscript>{fi ? "Haku vaatii JavaScriptin." : "Search requires JavaScript."}</noscript>
      <a href={paths[p.lang].guides}>{fi ? "Selaa oppaita" : "Browse guides"} →</a>
    </div>
  );
}
