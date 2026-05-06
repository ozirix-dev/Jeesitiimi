import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getArticleBySlug, getLatestArticles } from "@/lib/content";
import { formatLongDate } from "@/lib/format";
import { NotFoundPage } from "@/features/system/NotFoundPage";

function getSpeechText(bodyHtml: string): string {
  const [htmlBeforeSources] = bodyHtml.split(/<h[1-6][^>]*>\s*Lähteet ja linkit\s*<\/h[1-6]>/i);

  return htmlBeforeSources
    .replace(/<br\s*\/?>/gi, ", ")
    .replace(/<\/h[1-6]>/gi, ", ")
    .replace(/<\/p>/gi, ". ")
    .replace(/<\/li>/gi, ". ")
    .replace(/<\/tr>/gi, ". ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\bhttps?:\/\/\S+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

function normalizeVoiceLang(lang: string): string {
  return lang.toLowerCase().replace("_", "-");
}

function isFinnishVoice(voice: SpeechSynthesisVoice): boolean {
  return normalizeVoiceLang(voice.lang).startsWith("fi");
}

function isFinnishFinlandVoice(voice: SpeechSynthesisVoice): boolean {
  return normalizeVoiceLang(voice.lang) === "fi-fi";
}

function isHeidiVoice(voice: SpeechSynthesisVoice): boolean {
  return voice.name.toLowerCase().includes("heidi");
}

function isEnglishVoice(voice: SpeechSynthesisVoice): boolean {
  return normalizeVoiceLang(voice.lang).startsWith("en");
}

function getPreferredFinnishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return (
    voices.find((voice) => isFinnishFinlandVoice(voice) && voice.localService && isHeidiVoice(voice)) ??
    voices.find((voice) => isFinnishFinlandVoice(voice) && isHeidiVoice(voice)) ??
    voices.find((voice) => isFinnishVoice(voice) && voice.localService && isHeidiVoice(voice)) ??
    voices.find((voice) => isFinnishVoice(voice) && isHeidiVoice(voice)) ??
    voices.find((voice) => isFinnishFinlandVoice(voice) && voice.localService) ??
    voices.find((voice) => isFinnishFinlandVoice(voice)) ??
    voices.find((voice) => isFinnishVoice(voice) && voice.localService) ??
    voices.find((voice) => isFinnishVoice(voice))
  );
}

function getPreferredFallbackVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return (
    voices.find((voice) => voice.default) ??
    voices.find((voice) => normalizeVoiceLang(voice.lang) === "en-us" && voice.localService) ??
    voices.find((voice) => isEnglishVoice(voice) && voice.localService) ??
    voices.find((voice) => isEnglishVoice(voice)) ??
    voices[0]
  );
}

function getSpeechNote(
  speechAvailable: boolean,
  speechVoicesLoaded: boolean,
  finnishVoice: SpeechSynthesisVoice | undefined,
  fallbackVoice: SpeechSynthesisVoice | undefined,
): string {
  if (!speechAvailable) {
    return "Selaimesi ei tue ohjeen puhetoistoa.";
  }

  if (!speechVoicesLoaded) {
    return "Puheääniä ladataan. Ohje luetaan ilman lähdeluettelon URL-listaa.";
  }

  if (finnishVoice) {
    return `Puhetoisto käyttää suomenkielistä ääntä: ${finnishVoice.name}. Lähdeluettelon URL-lista ohitetaan.`;
  }

  if (fallbackVoice) {
    return `Suomenkielistä puheääntä ei löytynyt. Voit lisätä Windowsiin suomen puheäänen ja käynnistää selaimen uudelleen. Nyt kuuntelu voi käyttää selaimen oletusääntä (${fallbackVoice.name}), joten suomi voi kuulostaa englanniksi luetulta.`;
  }

  return "Puheääniä ei löytynyt tästä selaimesta tai Windowsista. Voit lukea ohjeen normaalisti ja yrittää kuuntelua uudelleen, kun suomen puheääni on asennettu.";
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [speechStatus, setSpeechStatus] = useState<"idle" | "speaking">("idle");
  const [speechVoices, setSpeechVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speechVoicesLoaded, setSpeechVoicesLoaded] = useState(false);
  const speechAvailable =
    typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const speechText = article ? getSpeechText(article.bodyHtml) : "";
  const finnishVoice = getPreferredFinnishVoice(speechVoices);
  const fallbackVoice = getPreferredFallbackVoice(speechVoices);
  const speechNote = getSpeechNote(speechAvailable, speechVoicesLoaded, finnishVoice, fallbackVoice);

  useEffect(() => {
    return () => {
      if (speechAvailable) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechAvailable, slug]);

  useEffect(() => {
    if (!speechAvailable) {
      return undefined;
    }

    const synth = window.speechSynthesis;
    let fallbackTimer: number | undefined;

    const updateVoices = () => {
      const voices = synth.getVoices();
      setSpeechVoices(voices);

      if (voices.length > 0) {
        setSpeechVoicesLoaded(true);
      }
    };

    updateVoices();
    fallbackTimer = window.setTimeout(() => {
      setSpeechVoicesLoaded(true);
    }, 1200);

    synth.addEventListener("voiceschanged", updateVoices);

    return () => {
      synth.removeEventListener("voiceschanged", updateVoices);

      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, [speechAvailable]);

  if (!article) {
    return <NotFoundPage />;
  }

  const moreArticles = getLatestArticles(3).filter((entry) => entry.slug !== article.slug);

  function handleSpeak() {
    if (!speechAvailable || !speechText) {
      return;
    }

    window.speechSynthesis.cancel();

    const currentVoices = speechVoices.length > 0 ? speechVoices : window.speechSynthesis.getVoices();
    const currentFinnishVoice = getPreferredFinnishVoice(currentVoices);
    const currentFallbackVoice = getPreferredFallbackVoice(currentVoices);

    if (currentVoices.length > speechVoices.length) {
      setSpeechVoices(currentVoices);
      setSpeechVoicesLoaded(true);
    }

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = "fi-FI";
    if (currentFinnishVoice) {
      utterance.voice = currentFinnishVoice;
      utterance.lang = currentFinnishVoice.lang || "fi-FI";
    } else if (currentFallbackVoice) {
      utterance.voice = currentFallbackVoice;
      utterance.lang = currentFallbackVoice.lang || "en-US";
    }
    utterance.rate = 0.95;
    utterance.onend = () => {
      utteranceRef.current = null;
      setSpeechStatus("idle");
    };
    utterance.onerror = () => {
      utteranceRef.current = null;
      setSpeechStatus("idle");
    };

    utteranceRef.current = utterance;
    setSpeechStatus("speaking");
    window.speechSynthesis.speak(utterance);
  }

  function handleStop() {
    if (!speechAvailable) {
      return;
    }

    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setSpeechStatus("idle");
  }

  return (
    <>
      <article className="article-page">
        <div className="container container--narrow">
          <div className="article-breadcrumbs">
            <Link to="/">Etusivu</Link>
            <span>/</span>
            <Link to="/articles">Oppaat</Link>
          </div>
          <header className="article-header">
            <p className="eyebrow">Opas</p>
            <h1>{article.title}</h1>
            <p className="article-excerpt">{article.excerpt}</p>
            <div className="article-meta">
              <span>{formatLongDate(article.publishedAt)}</span>
              <span>{article.readingTimeMinutes} min lukuaika</span>
              <span>{article.author}</span>
            </div>
            <div className="article-audio">
              <div className="article-audio__actions">
                <button
                  type="button"
                  className="article-audio__button article-audio__button--primary"
                  onClick={handleSpeak}
                  disabled={!speechAvailable || !speechVoicesLoaded || speechStatus === "speaking" || !speechText}
                >
                  <span>Kuuntele ohje</span>
                  <span className="article-audio__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 9.5v5h3.6l4.4 4V5.5l-4.4 4z" />
                      <path d="M16.2 9.2a4 4 0 0 1 0 5.6" />
                      <path d="M18.8 6.8a7.4 7.4 0 0 1 0 10.4" />
                    </svg>
                  </span>
                </button>
                <button
                  type="button"
                  className="article-audio__button"
                  onClick={handleStop}
                  disabled={!speechAvailable || speechStatus !== "speaking"}
                >
                  Lopeta kuuntelu
                </button>
              </div>
              <p className="article-audio__note">{speechNote}</p>
            </div>
          </header>

          <div className="article-layout rich-text" dangerouslySetInnerHTML={{ __html: article.bodyHtml }} />
        </div>
      </article>

      {moreArticles.length > 0 ? (
        <section className="page-section page-section--muted">
          <div className="container container--narrow">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Seuraavaksi</p>
                <h2>Muut oppaat</h2>
              </div>
            </div>
            <div className="post-grid">
              {moreArticles.map((entry) => (
                <article key={entry.slug} className="post-card">
                  <p className="post-card__meta">{formatLongDate(entry.publishedAt)}</p>
                  <h3>
                    <Link to={entry.routePath}>{entry.title}</Link>
                  </h3>
                  <p>{entry.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
