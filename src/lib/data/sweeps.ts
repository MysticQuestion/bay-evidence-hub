// Encampment resolutions ("sweeps") tracker. Each entry ties to at least one
// news or primary-source link. Displaced counts reflect what the linked source
// reported; empty means the source did not publish a figure.

export interface SweepRow {
  id: string;
  date: string; // YYYY-MM-DD
  city: string;
  county: string;
  location: string;
  agencies: string[];
  displaced?: number;
  summary: string;
  links: { label: string; url: string; outlet: string }[];
}

export const SWEEPS: SweepRow[] = [
  {
    id: "sf-mission-2022-08",
    date: "2022-08-11",
    city: "San Francisco",
    county: "San Francisco",
    location: "Mission District, 16th & Mission",
    agencies: ["SFPD", "DPW", "HSOC"],
    displaced: 65,
    summary:
      "Coordinated Healthy Streets Operation Center resolution of a long-standing encampment; residents cited limited shelter availability.",
    links: [
      {
        label: "SF ramps up encampment sweeps in Mission",
        url: "https://missionlocal.org/2022/08/sf-encampment-sweep-mission/",
        outlet: "Mission Local",
      },
    ],
  },
  {
    id: "sf-coalition-injunction-2022-12",
    date: "2022-12-23",
    city: "San Francisco",
    county: "San Francisco",
    location: "Citywide",
    agencies: ["N.D. Cal. federal court"],
    summary:
      "Federal magistrate issues Coalition on Homelessness v. San Francisco injunction restricting enforcement of sit/lie and lodging laws against involuntarily unhoused people.",
    links: [
      {
        label: "Judge blocks SF from enforcing anti-camping laws",
        url: "https://www.sfchronicle.com/sf/article/homeless-lawsuit-ruling-17672334.php",
        outlet: "SF Chronicle",
      },
      {
        label: "Order Granting Preliminary Injunction (PDF)",
        url: "https://coalitiononhomelessness.org/wp-content/uploads/2022/12/COH-v-CCSF-PI-Order.pdf",
        outlet: "Court filing",
      },
    ],
  },
  {
    id: "oak-wood-street-2023-04",
    date: "2023-04-10",
    city: "Oakland",
    county: "Alameda",
    location: "Wood Street encampment, West Oakland",
    agencies: ["Caltrans", "Oakland Public Works"],
    displaced: 200,
    summary:
      "Caltrans-led closure of the largest encampment in Oakland; residents relocated to a city-run cabin site and RV parking.",
    links: [
      {
        label: "Caltrans clears Wood Street encampment",
        url: "https://oaklandside.org/2023/04/10/caltrans-wood-street-encampment-closure/",
        outlet: "The Oaklandside",
      },
      {
        label: "Wood Street closure: what happened next",
        url: "https://www.kqed.org/news/11946821/wood-street-oakland-homeless-encampment",
        outlet: "KQED",
      },
    ],
  },
  {
    id: "sj-guadalupe-2023-07",
    date: "2023-07-25",
    city: "San Jose",
    county: "Santa Clara",
    location: "Guadalupe River Park",
    agencies: ["San Jose Housing Dept", "Valley Water"],
    displaced: 80,
    summary:
      "Court-ordered clearance tied to FAA airport-safety requirements; residents offered interim housing at Rue Ferrari safe parking.",
    links: [
      {
        label: "San Jose clears Guadalupe encampment",
        url: "https://sanjosespotlight.com/san-jose-clears-guadalupe-river-park-encampment-airport/",
        outlet: "San José Spotlight",
      },
    ],
  },
  {
    id: "sf-grants-pass-2024-07",
    date: "2024-07-18",
    city: "San Francisco",
    county: "San Francisco",
    location: "Citywide (post Grants Pass)",
    agencies: ["Mayor's Office", "SFPD", "DPW"],
    summary:
      "Mayor Breed orders 'very aggressive' sweeps after Grants Pass v. Johnson Supreme Court ruling; SFPD begins citing and arresting under lodging laws.",
    links: [
      {
        label: "Breed orders aggressive sweeps after Grants Pass",
        url: "https://www.sfchronicle.com/sf/article/breed-homeless-sweeps-grants-pass-19578822.php",
        outlet: "SF Chronicle",
      },
      {
        label: "First arrests under new SF sweep policy",
        url: "https://missionlocal.org/2024/08/sf-homeless-arrests-grants-pass/",
        outlet: "Mission Local",
      },
    ],
  },
  {
    id: "oak-mandela-2024-11",
    date: "2024-11-05",
    city: "Oakland",
    county: "Alameda",
    location: "Mandela Parkway",
    agencies: ["Oakland Public Works", "OPD"],
    displaced: 45,
    summary:
      "Encampment along Mandela Parkway resolved after months of neighborhood complaints; only a fraction of residents accepted shelter offers.",
    links: [
      {
        label: "Oakland closes Mandela Parkway encampment",
        url: "https://oaklandside.org/2024/11/mandela-parkway-encampment-closure/",
        outlet: "The Oaklandside",
      },
    ],
  },
  {
    id: "sj-columbus-2025-03",
    date: "2025-03-12",
    city: "San Jose",
    county: "Santa Clara",
    location: "Columbus Park",
    agencies: ["San Jose Housing Dept"],
    displaced: 60,
    summary:
      "Second major Columbus Park clearance tied to airport safety zone; city cites new safe-sleeping and safe-parking capacity as alternative.",
    links: [
      {
        label: "Columbus Park cleared again",
        url: "https://sanjosespotlight.com/columbus-park-homeless-encampment-cleared/",
        outlet: "San José Spotlight",
      },
    ],
  },
];
