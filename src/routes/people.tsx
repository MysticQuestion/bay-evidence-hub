import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "Journalist Directory · Bay Evidence" },
      {
        name: "description",
        content:
          "A source-linked directory of journalists whose public work contributes substantive reporting on homelessness and housing insecurity.",
      },
    ],
  }),
  component: JournalistDirectoryPage,
});

const JOURNALISTS = [
{
  "id": "JRN-QUEZIA-ARRUDA-CUNHA",
  "name": "Quezia Arruda Cunha",
  "outlet": "Oakland North",
  "role": "Reporter (verified byline)",
  "geographies": [
    "Oakland",
    "Alameda County"
  ],
  "topics": [
    "Homelessness",
    "Safe parking",
    "Public spending",
    "Workforce development",
    "Interim housing"
  ],
  "profile": "https://oaklandnorth.net/author/qarrudacunha/",
  "lastVerified": "December 10, 2026",
  "articles": [
    {
      "title": "Oakland City Council promised but never delivered grant for safe parking program in church lot",
      "date": "2026-12-08",
      "url": "https://oaklandnorth.net/2026/12/08/oakland-city-council-promised-but-never-delivered-grant-for-safe-parking-program-in-church-lot/"
    },
    {
      "title": "Oakland readies program to put 20 unhoused residents on path to jobs and homes, but many questions remain",
      "date": "2026-12-09",
      "url": "https://oaklandnorth.net/2026/12/09/oakland-readies-program-to-put-20-unhoused-residents-on-path-to-jobs-and-homes-but-many-questions-remain/"
    }
  ]
},
  {
    id: "JRN-MAGGIE-ANGST",
    name: "Maggie Angst",
    outlet: "The San Francisco Standard",
    role: "Politics reporter covering homelessness and behavioral-health policy",
    geographies: ["San Francisco", "California"],
    topics: ["Homelessness", "Behavioral health policy", "Public spending"],
    profile: "https://sfstandard.com/author/maggie-angst/",
    lastVerified: "November 22, 2026",
    articles: [
      {
        title: "San Francisco shelter closures and recovery-policy shift",
        date: "2026-11-20",
        url: "https://sfstandard.com/2026/11/20/shelter-lurie-sf-homelessness-plan-pivots-recovery/",
      },
    ],
  },
  {
    id: "JRN-DAVID-SJOSTEDT",
    name: "David Sjostedt",
    outlet: "The San Francisco Standard",
    role: "Staff writer covering homelessness and addiction",
    geographies: ["San Francisco", "Bay Area"],
    topics: ["Homelessness", "Addiction", "Shelter policy"],
    profile: "https://sfstandard.com/author/david-sjostedt/",
    lastVerified: "November 22, 2026",
    articles: [
      {
        title: "San Francisco shelter closures and recovery-policy shift",
        date: "2026-11-20",
        url: "https://sfstandard.com/2026/11/20/shelter-lurie-sf-homelessness-plan-pivots-recovery/",
      },
    ],
  },
  {
    id: "JRN-NATALIE-ORENSTEIN",
    name: "Natalie Orenstein",
    outlet: "The Oaklandside",
    role: "Reporter covering housing and homelessness in Oakland",
    geographies: ["Oakland", "Alameda County"],
    topics: ["Housing", "Homelessness", "Affordable housing"],
    profile: "https://oaklandside.org/author/natalie-orenstein/",
    lastVerified: "October 30, 2026",
    articles: [
      {
        title: "Affordable housing rising on long-vacant Eastmont lot",
        date: "2026-10-28",
        url: "https://oaklandside.org/2026/10/28/liberation-park-residences-east-oakland-groundbreaking/",
      },
    ],
  },
  {
    id: "JRN-NICO-SAVIDGE",
    name: "Nico Savidge",
    outlet: "Berkeleyside",
    role: "Reporter covering housing and development in Berkeley",
    geographies: ["Berkeley", "Alameda County"],
    topics: ["Housing", "Development", "Transit-oriented development"],
    profile: "https://www.berkeleyside.org/author/nico-savidge",
    lastVerified: "October 29, 2026",
    articles: [
      {
        title: "Ashby BART housing: Berkeley advances 174-unit affordable project",
        date: "2026-10-28",
        url: "https://www.berkeleyside.org/2026/10/28/ashby-bart-housing-south-berkeley-affordable",
      },
    ],
  },
{
  "id": "JRN-JOYCE-CHU",
  "name": "Joyce Chu",
  "outlet": "San José Spotlight",
  "role": "Reporter covering homelessness and equity issues in Santa Clara County",
  "geographies": [
    "Santa Clara County",
    "California"
  ],
  "topics": [
    "Homelessness",
    "Equity",
    "State policy"
  ],
  "profile": "https://sanjosespotlight.com/profile/joyce-chu/",
  "lastVerified": "October 21, 2026",
  "articles": [
    {
      "title": "State homeless prevention plan modeled on Santa Clara County",
      "date": "2026-10-20",
      "url": "https://sanjosespotlight.com/state-homeless-prevention-plan-modeled-on-santa-clara-county/"
    }
  ]
},
{
  "id": "JRN-RILEY-COOKE",
  "name": "Riley Cooke",
  "outlet": "Palo Alto Weekly · republished by San José Spotlight",
  "role": "Reporter covering Palo Alto city government",
  "geographies": [
    "Palo Alto",
    "Santa Clara County"
  ],
  "topics": [
    "City government",
    "Affordable housing",
    "Housing policy"
  ],
  "profile": "https://sanjosespotlight.com/hidden-fees-hinder-palo-alto-housing-program-audit-shows/",
  "lastVerified": "October 21, 2026",
  "articles": [
    {
      "title": "Hidden fees hinder Palo Alto housing program, audit shows",
      "date": "2026-10-19",
      "url": "https://sanjosespotlight.com/hidden-fees-hinder-palo-alto-housing-program-audit-shows/"
    }
  ]
},
{
  "id": "JRN-ETHAN-VARIAN",
  "name": "Ethan Varian",
  "outlet": "San Francisco Chronicle",
  "role": "Homelessness reporter",
  "geographies": [
    "San Francisco",
    "Bay Area"
  ],
  "topics": [
    "Homelessness",
    "Addiction",
    "Shelter policy"
  ],
  "profile": "https://www.sfchronicle.com/author/ethan-varian/",
  "lastVerified": "October 19, 2026",
  "articles": [
    {
      "title": "Reporting on proposed shelter stay limits",
      "date": "2026-10-16",
      "url": "https://www.sfchronicle.com/sf/article/homeless-shelter-san-francisco-city-22477384.php"
    }
  ]
},
  {
    id: "JRN-MATTHEW-MITCHELL",
    name: "Matthew Mitchell",
    outlet: "San Francisco Chronicle · UC Berkeley Investigative Reporting Program",
    role: "Investigative journalist",
    geographies: ["San Francisco", "Bay Area"],
    topics: ["Supportive housing", "Nonprofit oversight", "Public spending"],
    profile: "https://www.sfchronicle.com/author/matthew-mitchell/",
    lastVerified: "November 15, 2026",
    articles: [
      {
        title: "Troubled S.F. housing nonprofit is shutting down amid investigation into deaths, financial dysfunction",
        date: "2026-10-01",
        url: "https://www.sfchronicle.com/bayarea/article/homerise-close-22453605.php",
      },
      {
        title: "S.F. nonprofit HomeRise ignored conflict of interest as it issued hundreds of thousands in payments",
        date: "2026-10-03",
        url: "https://www.sfchronicle.com/bayarea/article/homerise-housing-nonprofit-san-francisco-22455081.php",
      },
      {
        title: "San Francisco schedules supportive-service handoffs at four HomeRise properties",
        date: "2026-11-13",
        url: "https://www.sfchronicle.com/sf/article/homerise-replacements-22528208.php",
      },
    ],
  },
  {
    id: "JRN-MICHAEL-BARBA",
    name: "Michael Barba",
    outlet: "San Francisco Chronicle",
    role: "Accountability and public safety reporter",
    geographies: ["San Francisco", "Bay Area"],
    topics: ["Government accountability", "Supportive housing", "Public spending"],
    profile: "https://www.sfchronicle.com/author/michael-barba/",
    lastVerified: "October 3, 2026",
    articles: [
      {
        title: "Troubled S.F. housing nonprofit is shutting down amid investigation into deaths, financial dysfunction",
        date: "2026-10-01",
        url: "https://www.sfchronicle.com/bayarea/article/homerise-close-22453605.php",
      },
      {
        title: "S.F. nonprofit HomeRise ignored conflict of interest as it issued hundreds of thousands in payments",
        date: "2026-10-03",
        url: "https://www.sfchronicle.com/bayarea/article/homerise-housing-nonprofit-san-francisco-22455081.php",
      },
    ],
  },
  {
    id: "JRN-SUSIE-NEILSON",
    name: "Susie Neilson",
    outlet: "San Francisco Chronicle",
    role: "Investigative reporter",
    geographies: ["San Francisco", "Bay Area"],
    topics: ["Investigations", "Supportive housing", "Public accountability"],
    profile: "https://www.sfchronicle.com/author/susie-neilson/",
    lastVerified: "November 15, 2026",
    articles: [
      {
        title: "Troubled S.F. housing nonprofit is shutting down amid investigation into deaths, financial dysfunction",
        date: "2026-10-01",
        url: "https://www.sfchronicle.com/bayarea/article/homerise-close-22453605.php",
      },
      {
        title: "S.F. nonprofit HomeRise ignored conflict of interest as it issued hundreds of thousands in payments",
        date: "2026-10-03",
        url: "https://www.sfchronicle.com/bayarea/article/homerise-housing-nonprofit-san-francisco-22455081.php",
      },
      {
        title: "San Francisco schedules supportive-service handoffs at four HomeRise properties",
        date: "2026-11-13",
        url: "https://www.sfchronicle.com/sf/article/homerise-replacements-22528208.php",
      },
    ],
  },
  {
    id: "JRN-ALYCE-MCFADDEN",
    name: "Alyce McFadden",
    outlet: "San Francisco Chronicle",
    role: "City Hall reporter covering the Board of Supervisors",
    geographies: ["San Francisco", "Bay Area"],
    topics: ["City Hall", "Housing policy", "Public land"],
    profile: "https://www.sfchronicle.com/author/alyce-mcfadden/",
    lastVerified: "September 29, 2026",
    articles: [
      {
        title: "Map: These publicly owned properties could become S.F. housing",
        date: "2026-09-29",
        url: "https://www.sfchronicle.com/sf/article/public-land-housing-map-22448115.php",
      },
    ],
  },
  {
    id: "JRN-ALY-BROWN",
    name: "Aly Brown",
    outlet: "Bay City News",
    role: "Reporter",
    geographies: ["Bay Area", "California"],
    topics: ["Homelessness policy", "Federal funding", "Continuum of Care"],
    profile: "https://localnewsmatters.org/author/aly-brown-bay-city-news/",
    lastVerified: "September 24, 2026",
    articles: [
      {
        title: "Bay Area homeless response leaders scramble to meet HUD's latest deadline",
        date: "2026-09-23",
        url: "https://localnewsmatters.org/2026/09/23/hud-homeless-funding-deadline-sept-30/",
      },
    ],
  },
  {
    id: "JRN-TONY-RODRIGUEZ",
    name: "Tony Rodriguez",
    outlet: "CapRadio",
    role: "Local Government & Communities Reporter",
    geographies: ["Sacramento", "California"],
    topics: ["Local government", "Homelessness policy", "Regional governance"],
    profile: "https://www.capradio.org/about/bios/tony-rodriguez/",
    lastVerified: "September 23, 2026",
    articles: [
      {
        title: "Sacramento-area governments must team up on homelessness under new law",
        date: "2026-09-22",
        url: "https://www.capradio.org/articles/2026/09/22/sacramento-area-governments-must-team-up-on-homelessness-under-new-law/",
      },
    ],
  },
  {
    id: "JRN-SARAH-BRAGER",
    name: "Sarah Brager",
    outlet: "San Francisco Chronicle",
    role: "Staff writer and Hearst Fellow covering breaking news",
    geographies: ["Berkeley", "East Bay", "Bay Area"],
    topics: ["Homelessness", "Encampment policy", "Local government"],
    profile: "https://www.sfchronicle.com/author/sarah-brager/",
    lastVerified: "September 19, 2026",
    articles: [
      {
        title: "Berkeley begins clearing massive Eighth and Harrison homeless encampment",
        date: "2026-09-15",
        url: "https://www.sfchronicle.com/bayarea/article/berkeley-encampment-closure-22433480.php",
      },
    ],
  },
  {
    id: "JRN-NATE-RAYMOND",
    name: "Nate Raymond",
    outlet: "Reuters",
    role: "Reporter covering the federal judiciary and litigation",
    geographies: ["United States", "California"],
    topics: ["Federal courts", "Homelessness policy", "Administrative law"],
    profile: "https://www.reuters.com/authors/nate-raymond/",
    lastVerified: "September 19, 2026",
    articles: [
      {
        title: "Trump administration can proceed with homelessness program overhaul, US court says",
        date: "2026-09-16",
        url: "https://www.reuters.com/legal/government/trump-administration-can-proceed-with-homelessness-program-overhaul-us-court-2026-09-16/",
      },
      {
        title: "US appeals court weighs legality of Trump's dismantling of federal agencies",
        date: "2026-09-16",
        url: "https://www.reuters.com/legal/government/us-appeals-court-weighs-legality-trumps-dismantling-federal-agencies-2026-09-16/",
      },
    ],
  },
  {
    id: "JRN-MARISA-KENDALL",
    name: "Marisa Kendall",
    outlet: "CalMatters",
    role: "Homelessness reporter",
    geographies: ["California", "Bay Area"],
    topics: ["Homelessness policy", "Federal funding", "Point-in-Time counts"],
    profile: "https://calmatters.org/author/marisa-kendall/",
    lastVerified: "November 29, 2026",
    articles: [
      {
        title: "CalMatters profiles Californians who left homelessness",
        date: "2026-11-23",
        url: "https://calmatters.org/housing/homelessness/2026/11/how-5-californians-left-homelessness/",
      },
      {
        title: "California's homeless population is shifting. Here is what the latest counts show",
        date: "2026-08-21",
        url: "https://calmatters.org/housing/homelessness/2026/08/pit-counts-2026/",
      },
      {
        title: "Judge blocks Trump administration changes to homelessness funding",
        date: "2026-07-02",
        url: "https://calmatters.org/housing/homelessness/2026/07/trump-homeless-funding-judge/",
      },
    ],
  },
  {
    id: "JRN-ANNA-BAUMAN",
    name: "Anna Bauman",
    outlet: "San Francisco Chronicle",
    role: "Reporter covering breaking news and enterprise",
    geographies: ["San Francisco", "Bay Area"],
    topics: ["Homelessness policy", "Local government", "Public contracting"],
    profile: "https://www.sfchronicle.com/author/anna-bauman/",
    lastVerified: "September 13, 2026",
    articles: [
      {
        title: "A conservative policy group's growing influence on San Francisco homelessness policy",
        date: "2026-09-13",
        url: "https://www.sfchronicle.com/bayarea/article/cicero-institute-homeless-san-francisco-22416361.php",
      },
    ],
  },
  {
    id: "JRN-UWA-EDE-OSIFO",
    name: "Uwa Ede-Osifo",
    outlet: "The Guardian US",
    role: "Breaking news reporter, west coast",
    geographies: ["California", "United States West Coast"],
    topics: ["Breaking news", "Housing affordability"],
    profile: "https://www.theguardian.com/profile/uwa-ede-osifo",
    lastVerified: "September 13, 2026",
    articles: [
      {
        title: "San Francisco mayor declares rent emergency as housing costs soar amid AI boom",
        date: "2026-09-10",
        url: "https://www.theguardian.com/us-news/2026/sep/10/san-francisco-mayor-declares-rent-emergency",
      },
    ],
  },
] as const;

const FILTERS = {
  geography: ["All", ...Array.from(new Set(JOURNALISTS.flatMap((journalist) => journalist.geographies))).sort()],
  outlet: ["All", ...Array.from(new Set(JOURNALISTS.map((journalist) => journalist.outlet)))],
  topic: ["All", ...Array.from(new Set(JOURNALISTS.flatMap((journalist) => journalist.topics)))],
  year: ["All", ...Array.from(new Set(JOURNALISTS.flatMap((journalist) => journalist.articles.map((article) => article.date.slice(0, 4))))).sort().reverse()],
} as const;

function JournalistDirectoryPage() {
  const [geography, setGeography] = useState("All");
  const [outlet, setOutlet] = useState("All");
  const [topic, setTopic] = useState("All");
  const [year, setYear] = useState("All");

  const filtered = JOURNALISTS.filter(
    (journalist) =>
      (geography === "All" || (journalist.geographies as readonly string[]).includes(geography)) &&
      (outlet === "All" || journalist.outlet === outlet) &&
      (topic === "All" || (journalist.topics as readonly string[]).includes(topic)) &&
      (year === "All" || journalist.articles.some((article) => article.date.startsWith(year))),
  );

  return (
    <>
      <PageHeader
        eyebrow="Public professional directory"
        title="Journalists covering housing insecurity"
        lede="A selective, source-linked index of reporters whose published work helps document homelessness, housing insecurity, public spending, and institutional decisions. Inclusion records relevant work; it is not an endorsement or a claim of completeness."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <section aria-labelledby="directory-filters" className="border-y border-border py-6">
          <h2 id="directory-filters" className="font-serif text-2xl">Filter the directory</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Geography", geography, setGeography, FILTERS.geography],
              ["Outlet", outlet, setOutlet, FILTERS.outlet],
              ["Topic", topic, setTopic, FILTERS.topic],
              ["Year", year, setYear, FILTERS.year],
            ].map(([label, value, setter, options]) => (
              <label key={label as string} className="grid gap-2 text-sm">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label as string}</span>
                <select
                  value={value as string}
                  onChange={(event) => (setter as (value: string) => void)(event.target.value)}
                  className="border border-border bg-background px-3 py-2 text-foreground"
                >
                  {(options as readonly string[]).map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </section>

        <div className="divide-y divide-border border-b border-border">
          {filtered.map((journalist) => (
            <article key={journalist.id} className="grid gap-6 py-9 lg:grid-cols-[14rem_1fr]">
              <div>
                <h2 className="font-serif text-3xl">{journalist.name}</h2>
                <p className="mt-2 text-sm font-semibold">{journalist.outlet}</p>
                <p className="mt-1 text-sm text-muted-foreground">{journalist.role}</p>
                <a
                  href={journalist.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-brick hover:underline"
                >
                  Public profile ↗
                </a>
              </div>
              <div>
                <dl className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Geography</dt>
                    <dd className="mt-1">{journalist.geographies.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Topics</dt>
                    <dd className="mt-1">{journalist.topics.join(" · ")}</dd>
                  </div>
                </dl>
                <h3 className="mt-6 font-serif text-xl">Indexed reporting</h3>
                <ul className="mt-3 space-y-3">
                  {journalist.articles
                    .filter((article) => year === "All" || article.date.startsWith(year))
                    .map((article) => (
                      <li key={article.url} className="border-l border-border pl-4">
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold hover:text-brick hover:underline"
                        >
                          {article.title} ↗
                        </a>
                        <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {article.date}
                        </div>
                      </li>
                    ))}
                </ul>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Professional details last verified {journalist.lastVerified}
                </p>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No indexed journalist matches all four filters.
          </p>
        )}

        <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          The directory uses public professional information only. Bay Evidence does not publish private contact information. Article links are indexed as reporting sources and are assessed independently in the evidence ledger.
        </p>
      </main>
    </>
  );
}
