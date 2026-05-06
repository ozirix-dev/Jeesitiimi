import { useEffect, useId, useState } from "react";
import { useConsent } from "./ConsentContext";

function providerLabel(provider: string): string {
  if (provider === "ga4") {
    return "Google Analytics 4";
  }

  if (provider === "cloudflare") {
    return "Cloudflare Web Analytics";
  }

  return provider;
}

export function ConsentManager() {
  const {
    analyticsConfig,
    consent,
    isSettingsOpen,
    shouldShowBanner,
    acceptAnalytics,
    rejectAnalytics,
    saveAnalyticsPreference,
    openSettings,
    closeSettings,
  } = useConsent();
  const analyticsToggleId = useId();
  const [analyticsSelection, setAnalyticsSelection] = useState(false);

  useEffect(() => {
    if (isSettingsOpen) {
      setAnalyticsSelection(Boolean(consent?.analytics));
    }
  }, [consent?.analytics, isSettingsOpen]);

  useEffect(() => {
    if (!isSettingsOpen) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        closeSettings();
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [closeSettings, isSettingsOpen]);

  if (!shouldShowBanner && !isSettingsOpen) {
    return null;
  }

  const providersText =
    analyticsConfig.providers.length > 0
      ? analyticsConfig.providers.map(providerLabel).join(" ja ")
      : "analytiikka ei ole tällä hetkellä käytössä";

  return (
    <>
      {shouldShowBanner ? (
        <section className="consent-banner" aria-labelledby="consent-banner-title">
          <div className="consent-banner__content">
            <p className="consent-banner__eyebrow">Evästeet ja analytiikka</p>
            <h2 id="consent-banner-title">Haluatko sallia kevyen analytiikan?</h2>
            <p>
              Sivusto toimii välttämättömillä teknisillä toiminnoilla ilman erillistä lupaa. Analytiikka
              auttaa näkemään, mitkä ohjeet ovat hyödyllisiä. Se käynnistyy vain, jos hyväksyt sen.
            </p>
          </div>
          <div className="consent-banner__actions" aria-label="Evästevalinnat">
            <button type="button" onClick={rejectAnalytics}>
              Hylkää
            </button>
            <button type="button" onClick={openSettings}>
              Asetukset
            </button>
            <button type="button" className="consent-button--primary" onClick={acceptAnalytics}>
              Hyväksy analytiikka
            </button>
          </div>
        </section>
      ) : null}

      {isSettingsOpen ? (
        <div className="consent-modal" role="dialog" aria-modal="true" aria-labelledby="consent-settings-title">
          <div className="consent-modal__panel">
            <div className="consent-modal__header">
              <div>
                <p className="consent-banner__eyebrow">Evästeasetukset</p>
                <h2 id="consent-settings-title">Valitse analytiikan käyttö</h2>
              </div>
              <button type="button" className="consent-modal__close" onClick={closeSettings} aria-label="Sulje asetukset">
                Sulje
              </button>
            </div>

            <div className="consent-choice">
              <div>
                <h3>Välttämättömät tekniset toiminnot</h3>
                <p>
                  Nämä pitävät sivuston toiminnassa ja suojaavat liikennettä. Niitä ei voi poistaa käytöstä
                  tästä asetuksesta.
                </p>
              </div>
              <span className="consent-choice__status">Aina päällä</span>
            </div>

            <label className="consent-choice consent-choice--toggle" htmlFor={analyticsToggleId}>
              <div>
                <h3>Analytiikka</h3>
                <p>
                  Käytössä olevat palvelut: {providersText}. Analytiikkaa käytetään vain sivuston ohjeiden
                  kehittämiseen, ei mainospikseleihin tai asiakasprofilointiin.
                </p>
              </div>
              <input
                id={analyticsToggleId}
                type="checkbox"
                checked={analyticsSelection}
                disabled={!analyticsConfig.enabled}
                onChange={(event) => setAnalyticsSelection(event.currentTarget.checked)}
              />
            </label>

            <p className="consent-modal__note">
              Markkinointi- ja mainospikseleitä ei ole käytössä. Jos sellaisia lisätään myöhemmin, valinta
              kysytään erikseen.
            </p>

            <div className="consent-banner__actions consent-banner__actions--modal">
              <button type="button" onClick={rejectAnalytics}>
                Hylkää analytiikka
              </button>
              <button type="button" className="consent-button--primary" onClick={() => saveAnalyticsPreference(analyticsSelection)}>
                Tallenna valinta
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
