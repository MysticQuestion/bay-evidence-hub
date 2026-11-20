import { createFileRoute, Link } from "@tanstack/react-router";
import { NEWS_ARCHIVE } from "@/lib/news-archive";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bay Evidence · Housing and homelessness reporting" },
      { name: "description", content: "Independent reporting and research on housing, homelessness, and public spending in the San Francisco Bay Area." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const recent = [...NEWS_ARCHIVE]
    .sort((a, b) => (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt))
    .slice(0, 3);
  return (
    <div className="home-page">
      <header className="home-intro">
        <h1>Bay Area housing and homelessness</h1>
        <p>Independent reporting, research, and public records.</p>
      </header>
      <section aria-labelledby="recent-heading">
        <div className="home-section-heading">
          <h2 id="recent-heading">Recent coverage</h2>
          <Link to="/news">All coverage</Link>
        </div>
        <p className="home-section-note">Selected reporting and official releases, with source notes.</p>
        <ul className="home-headlines">
          {recent.map((item) => (
            <li key={item.id}>
              <p className="home-meta">
                {item.geography} · {item.updatedAt ? "Updated" : "Source published"}{" "}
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
        </ul>
      </section>
    </div>
  );
}
