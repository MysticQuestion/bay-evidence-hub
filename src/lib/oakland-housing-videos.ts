export type OaklandVideoCategory =
  | "Structural causes & affordability"
  | "Homelessness systems & PIT data"
  | "Encampments & displacement"
  | "Solutions & public investment"
  | "First-person & community accounts";

export interface OaklandVideoRecord {
  id: string;
  title: string;
  channel: string;
  year?: number;
  runtime?: string;
  category: OaklandVideoCategory;
  summary: string;
  helpsExplain: string;
  evidenceLabel: string;
  url: string;
  thumbnailUrl: string;
}

const youtubeThumbnail = (id: string) =>
  `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const OAKLAND_HOUSING_VIDEOS: OaklandVideoRecord[] = [
  {
    id: "oak-video-kqed-playlist",
    title: "Homelessness in the Bay Area",
    channel: "KQED News",
    category: "Homelessness systems & PIT data",
    summary:
      "A continuing KQED collection of field reporting on housing loss, encampments, shelters, policy, and lived experience across the region.",
    helpsExplain:
      "How local decisions accumulate across time and why a single episode should be read alongside later reporting and administrative records.",
    evidenceLabel: "Newsroom reporting collection",
    url: "https://www.youtube.com/playlist?list=PLCxtKFQXBuRh16jU0osgNMg77XbJITsqi",
    thumbnailUrl: youtubeThumbnail("W8uZShe8mxY"),
  },
  {
    id: "oak-video-sold-out-eviction",
    title: "Facing Eviction with KQED’s ‘SOLD OUT’ Podcast",
    channel: "KQED",
    category: "Structural causes & affordability",
    summary:
      "A housing-focused discussion connecting eviction, rent pressure, legal process, and the policy choices that determine who can remain housed.",
    helpsExplain:
      "Why prevention and tenant stability belong upstream of the visible homelessness response.",
    evidenceLabel: "Explanatory journalism",
    url: "https://www.youtube.com/watch?v=NIwODvf3NkQ",
    thumbnailUrl: youtubeThumbnail("NIwODvf3NkQ"),
  },
  {
    id: "oak-video-affordable-housing-101",
    title: "UC Berkeley expert explains the affordable housing crisis",
    channel: "KQED / UC Berkeley",
    category: "Structural causes & affordability",
    summary:
      "An expert overview of housing scarcity, production constraints, affordability, and the gap between market supply and deeply affordable need.",
    helpsExplain:
      "The difference between adding housing generally and producing homes reachable by extremely low-income households.",
    evidenceLabel: "Expert interpretation",
    url: "https://www.youtube.com/watch?v=v0A6C82WXNA",
    thumbnailUrl: youtubeThumbnail("v0A6C82WXNA"),
  },
  {
    id: "oak-video-alameda-history",
    title: "A discussion on homelessness in Alameda County: past and present",
    channel: "Alameda County",
    category: "Homelessness systems & PIT data",
    summary:
      "A county-hosted public discussion on the scale, history, and institutional design of Alameda County’s homelessness response.",
    helpsExplain:
      "How county government, cities, providers, and the Continuum of Care divide responsibility.",
    evidenceLabel: "Government-hosted public forum",
    url: "https://www.youtube.com/watch?v=QIdf3pKlXvA",
    thumbnailUrl: youtubeThumbnail("QIdf3pKlXvA"),
  },
  {
    id: "oak-video-pit-2026",
    title: "Alameda County reports a 13% decline in homelessness",
    channel: "Bay Area television news",
    year: 2026,
    category: "Homelessness systems & PIT data",
    summary:
      "Broadcast reporting on preliminary 2026 PIT results, including the reported decline in Oakland and Alameda County.",
    helpsExplain:
      "What the PIT count can indicate about direction of change—and why a one-night estimate still requires method notes and system-flow data.",
    evidenceLabel: "Broadcast reporting · verify against county count files",
    url: "https://www.youtube.com/watch?v=SDYicDvp5nQ",
    thumbnailUrl: youtubeThumbnail("SDYicDvp5nQ"),
  },
  {
    id: "oak-video-moms-magnolia",
    title: "The Moms of Magnolia Street — Episode 1",
    channel: "Moms 4 Housing documentary series",
    category: "First-person & community accounts",
    summary:
      "The opening episode follows working mothers occupying a vacant, investor-owned West Oakland house while arguing for housing as a public necessity.",
    helpsExplain:
      "How vacancy, investor ownership, eviction, race, and community organizing converge in Oakland’s housing politics.",
    evidenceLabel: "Documentary · participant-centered account",
    url: "https://www.youtube.com/watch?v=uGt304OiFPc",
    thumbnailUrl: youtubeThumbnail("uGt304OiFPc"),
  },
  {
    id: "oak-video-empty-houses",
    title: "In Oakland, empty houses outnumber unhoused people",
    channel: "Moms 4 Housing coverage",
    category: "First-person & community accounts",
    summary:
      "A report on the political claim that Oakland’s vacant housing stock and corporate ownership coexist with widespread housing deprivation.",
    helpsExplain:
      "Why gross vacancy counts require careful definitions, but also why property use and ownership are central accountability questions.",
    evidenceLabel: "Advocacy-centered reporting · corroboration required",
    url: "https://www.youtube.com/watch?v=lNGob3Pm540",
    thumbnailUrl: youtubeThumbnail("lNGob3Pm540"),
  },
  {
    id: "oak-video-measure-w",
    title: "Alameda County awards $50 million in Measure W funds for housing",
    channel: "Bay Area television news",
    category: "Solutions & public investment",
    summary:
      "Broadcast coverage of county awards intended to finance housing projects with Measure W revenue.",
    helpsExplain:
      "The beginning of the accountability chain from tax revenue and award decisions to completed units, occupancy, and durable housing outcomes.",
    evidenceLabel: "Broadcast reporting · contracts and award records control",
    url: "https://www.youtube.com/watch?v=z5G0xHEAUiw",
    thumbnailUrl: youtubeThumbnail("z5G0xHEAUiw"),
  },
  {
    id: "oak-video-village",
    title: "City of Oakland shuts down ‘The Village’ homeless camp",
    channel: "KQED News",
    category: "Encampments & displacement",
    summary:
      "KQED field reporting on Oakland’s removal of a volunteer-built encampment and the conflict over safety, legality, autonomy, and shelter alternatives.",
    helpsExplain:
      "How informal community responses collide with municipal land-use, sanitation, and encampment policy.",
    evidenceLabel: "Field reporting",
    url: "https://www.youtube.com/watch?v=W8uZShe8mxY",
    thumbnailUrl: youtubeThumbnail("W8uZShe8mxY"),
  },
];
