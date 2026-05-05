import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="page-section">
      <div className="container container--narrow empty-state">
        <p className="eyebrow">404</p>
        <h1>Sivua ei löytynyt</h1>
        <p>Pyydetty osoite ei vastannut mitään julkaistua ohjetta tai sivua.</p>
        <Link to="/">Palaa etusivulle</Link>
      </div>
    </section>
  );
}
