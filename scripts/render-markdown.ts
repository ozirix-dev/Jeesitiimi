import { Marked } from "marked";

type ContentLanguage = "fi" | "en";

// Name only the disabled native checkboxes generated for Markdown task tokens.
// Their checked state stays available to assistive technology; raw HTML and
// real form controls are not rewritten.
function parser(label: string) {
  return new Marked({
    renderer: {
      checkbox({ checked }) {
        return '<input ' + (checked ? 'checked="" ' : '') +
          'disabled="" type="checkbox" aria-label="' + label + '"> ';
      },
    },
  });
}

const parsers = {
  fi: parser("Tehtävän tila"),
  en: parser("Task status"),
};

export async function renderMarkdown(markdown: string, lang: ContentLanguage) {
  // Keyboard users must be able to scroll long examples even with scripts disabled.
  return (await parsers[lang].parse(markdown))
    .replaceAll("<pre>", '<pre tabindex="0">')
    // A wide table must scroll on its own instead of breaking the page. Wrapping
    // it keeps the table a real table, so thead and tbody share column widths.
    .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>");
}
