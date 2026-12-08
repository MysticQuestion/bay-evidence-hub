import { createFileRoute, Link } from "@tanstack/react-router";
import { NEWS_ARCHIVE_LISTED as NEWS_ARCHIVE } from "@/lib/news-archive";
import { BREAKING_DEVELOPMENTS } from "@/lib/breaking-developments";
import { PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";
import { SPEND_ROWS } from "@/lib/data/spending";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence · Housing and homelessness reporting" },
      { name: "description", content: "Independent reporting and research on housing, homelessness, and public spending in the San Francisco Bay Area." },
    ],
  }),
  component: HomePage,
});

const ACCOUNTABILITY_STAGES = [
  { label: "Announced", description: "An institution says it will act." },
  { label: "Authorized", description: "Law, policy, or administrative authority exists." },
  { label: "Funded", description: "Money is appropriated, awarded, or budgeted." },
  { label: "Contracted", description: "A provider or agency is formally responsible." },
  { label: "Implemented", description: "The program, project, service, or enforcement action occurs." },
  { label: "Measured", description: "Outputs and conditions are documented." },
  { label: "Durable", description: "A result persists long enough to be assessed as an outcome." },
] as const;

function HomePage() {
  const recent = [...NEWS_ARCHIVE]
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt))
    .slice(0, 5);
  return (
    <div className="home-page">

      <section className="home-resource-feature" aria-labelledby="oakland-211-heading">
        <div className="home-resource-feature__media">
          <a
            href="/downloads/bay-evidence-oakland-211-shelter-resources.pdf"
            download="Bay_Evidence_Oakland_211_Shelter_Resources_Flyer.pdf"
            type="application/pdf"
            aria-label="Download the Bay Evidence Oakland 2-1-1 shelter and services flyer as a PDF"
          >
            <img
              src="/images/bay-evidence-oakland-211-shelter-resources.jpg"
              alt="Bay Evidence 2-1-1 flyer for Oakland: shelter, housing referrals, food, rent and utility support, healthcare, transportation, legal aid, and severe-weather information."
              width={1188}
              height={1536}
              loading="eager"
              decoding="async"
            />
            <span className="home-resource-feature__download-label">Download this flyer · PDF</span>
          </a>
        </div>
        <div className="home-resource-feature__copy">
          <p className="home-resource-feature__eyebrow">Public service notice · Oakland / Alameda County</p>
          <h2 id="oakland-211-heading">Need shelter or help in Oakland?</h2>
          <p>
            Call <a href="tel:211">2-1-1</a> for shelter referrals and local assistance.
            The service is free, confidential, and available 24 hours a day.
          </p>
          <p>
            Shelter availability and emergency arrangements can change. Call before traveling
            to a listed site.
          </p>
          <a
            className="home-resource-feature__download-button"
            href="/downloads/bay-evidence-oakland-211-shelter-resources.pdf"
            download="Bay_Evidence_Oakland_211_Shelter_Resources_Flyer.pdf"
            type="application/pdf"
          >
            Download the flyer (PDF)
          </a>
          <p className="home-resource-feature__note">
            Updated November 2026 · For immediate danger or medical emergencies, call 911.
          </p>
        </div>
      </section>
      <header className="home-intro">
        <h1>Bay Area housing and homelessness</h1>
        <p>Independent reporting on public decisions, spending, implementation, and outcomes.</p>
      </header>
      <section aria-labelledby="recent-heading">
        <div className="home-section-heading">
          <h2 id="recent-heading">Latest news</h2>
          <Link to="/news">All coverage</Link>
        </div>
        <p className="home-section-note">Selected reporting and official releases, with source notes.</p>
        <ul className="home-headlines">
          {recent.map((item) => (
            <li key={item.id}>
              <p className="home-meta">
                {item.geography} · {item.updatedAt ? "Updated" : (item.dateLabel ?? "Source published")}{" "}
                <time dateTime={item.updatedAt ?? item.publishedAt}>{item.updatedAt ?? item.publishedAt}</time>
              </p>
              <h3><Link to="/news" hash={item.id}>{item.title}</Link></h3>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="reports-heading">
        <div className="home-section-heading">
          <h2 id="reports-heading">Research reports</h2>
          <Link to="/reports">All reports</Link>
        </div>
        <div className="home-report-list">
          <article>
            <p className="home-meta">Literature review · July 2026</p>
            <h3><Link to="/reports/california-at-edge-of-the-american-housing-crisis">California at the Edge of the American Housing Crisis</Link></h3>
            <p>A review of research on poverty, housing insecurity, and homelessness.</p>
          </article>
          <article>
            <p className="home-meta">Evidence brief · July 2026 · Method advisory</p>
            <h3><Link to="/reports/2026-pit-demographic-divergence">Beyond Visibility</Link></h3>
            <p>San Francisco’s 2026 homelessness count. This descriptive review does not establish causes or measure individual housing retention.</p>
          </article>
        </div>
      </section>
      <section aria-labelledby="resources-heading">
        <div className="home-section-heading"><h2 id="resources-heading">Research resources</h2></div>
        <ul className="home-resource-list">
          <li><Link to="/library">Evidence library</Link><p>Search research, records, and reporting.</p></li>
          <li><Link to="/data">Housing and homelessness data</Link><p>Counts, definitions, and comparisons.</p></li>
          <li><Link to="/follow-the-money">Public spending</Link><p>Funding records and a partial spending ledger.</p></li>
          <li><Link to="/counties">County coverage</Link><p>Alameda, San Francisco, and Contra Costa.</p></li>
          <li><Link to="/developments">Development tracking</Link><p>Documented public actions, with dates and source limitations.</p></li>
          <li><Link to="/unknowns">Unresolved questions</Link><p>What the available evidence does not yet establish.</p></li>
        </ul>
      </section>
      <details className="home-accountability home-method-details">
        <summary>Research methods and publication records</summary>
        <div className="home-section-heading">
          <h2 id="accountability-heading">Public accountability desk</h2>
          <Link to="/methodology">Research methods</Link>
        </div>
        <p className="home-accountability-intro">
          Bay Evidence follows public commitments through official decisions, contracts,
          service delivery, and documented results. The research library, newsroom,
          developments desk, and spending ledger remain separately accessible.
        </p>
        <dl className="home-publish-counts" aria-label="Current publication inventory">
          <div>
            <dt>Public evidence records</dt>
            <dd>{PUBLIC_CORPUS_RECORD_COUNT}</dd>
          </div>
          <div>
            <dt>Newsroom records</dt>
            <dd>{NEWS_ARCHIVE.length}</dd>
          </div>
          <div>
            <dt>Tracked developments</dt>
            <dd>{BREAKING_DEVELOPMENTS.length}</dd>
          </div>
          <div>
            <dt>Spending ledger entries</dt>
            <dd>{SPEND_ROWS.length}</dd>
          </div>
        </dl>
        <p className="home-section-note">
          These figures describe publication records. They do not measure people housed,
          services delivered, or program effectiveness.
        </p>
        <details className="home-method-details">
          <summary>How public actions are classified</summary>
          <ol>
            {ACCOUNTABILITY_STAGES.map((stage) => (
              <li key={stage.label}>
                <strong>{stage.label}</strong>
                <span>{stage.description}</span>
              </li>
            ))}
          </ol>
          <p>
            An appropriation is not an expenditure. An expenditure does not, by itself,
            demonstrate service delivery or durable housing outcomes.
            {" "}<Link to="/unknowns">Review unresolved questions.</Link>
          </p>
        </details>
      </details>
    </div>
  );
}
