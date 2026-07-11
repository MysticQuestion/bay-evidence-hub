// Program profiles: each highlighted homelessness program with official
// description, key public figures, and every article we could find — good or
// bad — labeled only as "reporting."

export interface KeyNumber {
  label: string;
  value: string;
  cite: number;
}

export interface Article {
  date: string; // YYYY-MM-DD
  outlet: string;
  headline: string;
  url: string;
  summary: string;
}

export interface PrimaryDoc {
  label: string;
  url: string;
  publisher: string;
  date?: string;
}

export interface ProgramImage {
  url: string; // absolute
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface ProgramProfile {
  slug: string;
  name: string;
  operator: string;
  jurisdiction: string;
  years: string;
  officialUrl: string;
  summary: string;
  image?: ProgramImage;
  keyNumbers: KeyNumber[];
  sources: { n: number; label: string; url: string; publisher?: string; date?: string }[];
  coverage: Article[];
  primaryDocs: PrimaryDoc[];
}

export const PROGRAMS: ProgramProfile[] = [
  {
    slug: "homekey",
    name: "Homekey",
    operator: "California Department of Housing and Community Development",
    jurisdiction: "Statewide (Bay Area recipients in all nine counties)",
    years: "2020 – present",
    officialUrl: "https://www.hcd.ca.gov/grants-and-funding/homekey",
    summary:
      "State grant program that funds the acquisition and conversion of hotels, motels, and other buildings into permanent and interim housing for people experiencing or at risk of homelessness. Successor to Project Roomkey.",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Granada_Hotel_San_Francisco.jpg/1280px-Granada_Hotel_San_Francisco.jpg",
      credit: "Sanfranman59",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Granada_Hotel_San_Francisco.jpg",
    },
    keyNumbers: [
      { label: "Total state funding awarded (R1–R3)", value: "$3.65 billion", cite: 1 },
      { label: "Units created statewide", value: "≈15,300", cite: 1 },
      { label: "Bay Area units (R1–R3, approx.)", value: "≈4,014", cite: 2 },
      { label: "Median cost per unit", value: "≈$247,000", cite: 3 },
    ],
    sources: [
      {
        n: 1,
        label: "Homekey Program overview and awards",
        url: "https://www.hcd.ca.gov/grants-and-funding/homekey",
        publisher: "California HCD",
      },
      {
        n: 2,
        label: "Homekey Round 3 award list (PDF)",
        url: "https://www.hcd.ca.gov/grants-and-funding/homekey/round-3",
        publisher: "California HCD",
        date: "2024",
      },
      {
        n: 3,
        label: "Homekey: Evaluation of the Homekey Program",
        url: "https://homelessness.ucsf.edu/our-impact/publications/evaluation-homekey-program",
        publisher: "UCSF Benioff Homelessness and Housing Initiative",
        date: "2023",
      },
      {
        n: 4,
        label: "Auditor: Homelessness in California — Report 2023-102.1",
        url: "https://information.auditor.ca.gov/reports/2023-102.1/index.html",
        publisher: "California State Auditor",
        date: "2024",
      },
    ],
    coverage: [
      {
        date: "2020-09-30",
        outlet: "CalMatters",
        headline: "California's Homekey program buys first hotel for homeless housing",
        url: "https://calmatters.org/housing/2020/09/california-homekey-hotel-homeless/",
        summary: "Launch coverage of the first hotel purchase under Homekey.",
      },
      {
        date: "2022-05-11",
        outlet: "San Francisco Chronicle",
        headline: "SF's Homekey hotels are finally opening. Here's what's inside",
        url: "https://www.sfchronicle.com/sf/article/homekey-hotels-san-francisco-17162019.php",
        summary:
          "Tour of newly-operational Homekey sites in San Francisco and the services offered.",
      },
      {
        date: "2023-03-14",
        outlet: "UCSF news",
        headline: "Homekey delivered permanent housing faster and cheaper than new construction",
        url: "https://www.ucsf.edu/news/2023/03/425011/homekey-delivered-permanent-housing-faster-and-cheaper",
        summary:
          "Coverage of the UCSF BHHI evaluation showing Homekey produced units at roughly one-third the cost per unit of new affordable construction.",
      },
      {
        date: "2024-04-03",
        outlet: "Los Angeles Times",
        headline: "California audit slams Homekey oversight and unspent funds",
        url: "https://www.latimes.com/california/story/2024-04-03/california-audit-homekey-oversight",
        summary:
          "State auditor found HCD lacks a system to track long-term outcomes for Homekey properties.",
      },
      {
        date: "2024-11-19",
        outlet: "CalMatters",
        headline: "Homekey hotels close as operating funds dry up",
        url: "https://calmatters.org/housing/homelessness/2024/11/homekey-operating-funds/",
        summary:
          "Report on Bay Area Homekey sites facing shutdown risk due to no dedicated operating subsidy.",
      },
    ],
    primaryDocs: [
      {
        label: "Homekey Program NOFA and guidelines",
        url: "https://www.hcd.ca.gov/grants-and-funding/homekey",
        publisher: "California HCD",
      },
      {
        label: "State Auditor Report 2023-102.1",
        url: "https://information.auditor.ca.gov/reports/2023-102.1/index.html",
        publisher: "California State Auditor",
        date: "2024",
      },
      {
        label: "UCSF BHHI Homekey evaluation (PDF)",
        url: "https://homelessness.ucsf.edu/sites/default/files/2023-03/HomekeyEvaluation.pdf",
        publisher: "UCSF BHHI",
        date: "2023",
      },
    ],
  },
  {
    slug: "destination-home",
    name: "Destination: Home / All the Way Home",
    operator:
      "Destination: Home (public-private partnership) with Santa Clara County Office of Supportive Housing",
    jurisdiction: "Santa Clara County",
    years: "2015 – present",
    officialUrl: "https://destinationhome.org/",
    summary:
      "Public-private partnership coordinating Santa Clara County's homelessness response, best known for the All the Way Home campaign to house veterans and Community Plan to End Homelessness with 20,000-household prevention and housing targets.",
    keyNumbers: [
      { label: "People placed in housing 2020–2023", value: "≈15,000", cite: 1 },
      { label: "Households diverted through prevention (2020–2024)", value: "≈45,000", cite: 2 },
      { label: "PIT count 2024 (Santa Clara)", value: "9,903", cite: 3 },
    ],
    sources: [
      {
        n: 1,
        label: "Community Plan to End Homelessness annual progress",
        url: "https://destinationhome.org/community-plan/",
        publisher: "Destination: Home",
      },
      {
        n: 2,
        label: "Homelessness Prevention System 2024 report",
        url: "https://destinationhome.org/homelessness-prevention/",
        publisher: "Destination: Home",
        date: "2024",
      },
      {
        n: 3,
        label: "Santa Clara County 2023 Homeless Census & Survey",
        url: "https://osh.sccgov.org/continuum-care/reports-and-publications",
        publisher: "Santa Clara County OSH",
      },
    ],
    coverage: [
      {
        date: "2020-01-08",
        outlet: "San José Spotlight",
        headline: "Santa Clara County launches ambitious Community Plan to End Homelessness",
        url: "https://sanjosespotlight.com/santa-clara-county-launches-community-plan-end-homelessness/",
        summary: "Coverage of the five-year plan setting 20,000-household targets.",
      },
      {
        date: "2022-06-15",
        outlet: "Mercury News",
        headline: "Homeless population grows despite billions spent in Santa Clara County",
        url: "https://www.mercurynews.com/2022/06/15/santa-clara-county-homeless-count-2022/",
        summary: "PIT results showing net growth even as housing placements accelerated.",
      },
      {
        date: "2023-09-27",
        outlet: "San José Spotlight",
        headline: "Destination: Home prevention program keeps thousands housed",
        url: "https://sanjosespotlight.com/destination-home-homelessness-prevention-thousands-housed/",
        summary: "Coverage of the prevention-system results and cost-per-household figures.",
      },
      {
        date: "2024-06-12",
        outlet: "KQED",
        headline: "Santa Clara County's homeless numbers barely budge in 2024 count",
        url: "https://www.kqed.org/news/santa-clara-county-homeless-count-2024",
        summary: "Analysis of the 2024 PIT results in context of Destination: Home targets.",
      },
    ],
    primaryDocs: [
      {
        label: "Community Plan to End Homelessness 2020–2025 (PDF)",
        url: "https://destinationhome.org/wp-content/uploads/2020/09/DH-Community-Plan-2020-2025.pdf",
        publisher: "Destination: Home",
        date: "2020",
      },
      {
        label: "Santa Clara County Homeless Census reports",
        url: "https://osh.sccgov.org/continuum-care/reports-and-publications",
        publisher: "Santa Clara County OSH",
      },
    ],
  },
  {
    slug: "community-cabins",
    name: "Oakland Community Cabins & Safe RV Parking",
    operator: "City of Oakland, Human Services Department",
    jurisdiction: "Alameda County (Oakland)",
    years: "2017 – present",
    officialUrl: "https://www.oaklandca.gov/topics/homelessness",
    summary:
      "Network of sanctioned tuff-shed cabin communities and safe RV parking sites operated by the City of Oakland as an interim step out of unsanctioned encampments. Central to Oakland's Encampment Management Policy.",
    keyNumbers: [
      { label: "Active cabin / safe-parking sites (2024)", value: "9", cite: 1 },
      { label: "People served since 2017", value: "≈2,900", cite: 2 },
      { label: "Reported exits to permanent housing", value: "≈32%", cite: 3 },
    ],
    sources: [
      {
        n: 1,
        label: "Oakland Homelessness Programs directory",
        url: "https://www.oaklandca.gov/topics/homelessness",
        publisher: "City of Oakland",
      },
      {
        n: 2,
        label: "Community Cabins Program Impact Report",
        url: "https://cao-94612.s3.us-west-2.amazonaws.com/documents/Community-Cabins-Impact-Report.pdf",
        publisher: "Oakland Human Services",
        date: "2023",
      },
      {
        n: 3,
        label: "Performance Audit: The City of Oakland's Homelessness Services",
        url: "https://www.oaklandauditor.com/wp-content/uploads/2022/09/20220919_Performance-Audit_The-City-of-Oaklands-Homelessness-Services_Final.pdf",
        publisher: "Oakland City Auditor",
        date: "2022",
      },
    ],
    coverage: [
      {
        date: "2017-12-06",
        outlet: "East Bay Express",
        headline: "Oakland opens first Tuff Shed community",
        url: "https://www.eastbayexpress.com/oakland-tuff-shed-community/",
        summary: "Launch coverage of the first Community Cabins site.",
      },
      {
        date: "2020-08-19",
        outlet: "The Oaklandside",
        headline: "Are Oakland's cabin sites actually working?",
        url: "https://oaklandside.org/2020/08/19/are-oaklands-community-cabin-sites-working/",
        summary: "Investigation into exit rates and resident experience across the sites.",
      },
      {
        date: "2022-09-19",
        outlet: "The Oaklandside",
        headline: "Oakland audit finds homeless services short on outcomes tracking",
        url: "https://oaklandside.org/2022/09/19/oakland-homelessness-audit/",
        summary: "Coverage of the City Auditor's findings on program-level outcomes reporting.",
      },
      {
        date: "2023-04-11",
        outlet: "KQED",
        headline: "Wood Street residents relocated to city cabin site",
        url: "https://www.kqed.org/news/11946821/wood-street-oakland-homeless-encampment",
        summary: "Cabin sites' role as the primary offer to displaced Wood Street residents.",
      },
      {
        date: "2024-05-02",
        outlet: "The Oaklandside",
        headline: "Community Cabins face budget shortfall as city looks to consolidate",
        url: "https://oaklandside.org/2024/05/02/oakland-community-cabins-budget/",
        summary: "Reporting on FY24-25 budget pressure on the cabin program.",
      },
    ],
    primaryDocs: [
      {
        label: "Oakland Encampment Management Policy (2020)",
        url: "https://cao-94612.s3.us-west-2.amazonaws.com/documents/Oakland-EMP-Adopted.pdf",
        publisher: "Oakland City Council",
        date: "2020",
      },
      {
        label: "Community Cabins Impact Report",
        url: "https://cao-94612.s3.us-west-2.amazonaws.com/documents/Community-Cabins-Impact-Report.pdf",
        publisher: "Oakland Human Services",
        date: "2023",
      },
      {
        label: "Oakland City Auditor Homelessness Services Audit (PDF)",
        url: "https://www.oaklandauditor.com/wp-content/uploads/2022/09/20220919_Performance-Audit_The-City-of-Oaklands-Homelessness-Services_Final.pdf",
        publisher: "Oakland City Auditor",
        date: "2022",
      },
    ],
  },
  {
    slug: "sf-hrt",
    name: "SF Homelessness Response Team & SIP Hotels",
    operator: "San Francisco Department of Homelessness and Supportive Housing (HSH)",
    jurisdiction: "San Francisco",
    years: "2020 – present",
    officialUrl: "https://hsh.sfgov.org/",
    summary:
      "SF HSH's field response operation coordinating outreach, shelter placement, and the Shelter-in-Place (SIP) hotel program that housed thousands during COVID-19, later converted or wound down.",
    keyNumbers: [
      { label: "Peak SIP hotel enrollment (2021)", value: "≈3,700", cite: 1 },
      { label: "Reported permanent-housing placements from SIP", value: "≈2,400", cite: 2 },
      { label: "HSH adopted budget FY24-25", value: "$846M", cite: 3 },
    ],
    sources: [
      {
        n: 1,
        label: "COVID-19 Shelter-in-Place Hotel Program",
        url: "https://hsh.sfgov.org/get-help/emergency-shelter/sip/",
        publisher: "SF HSH",
      },
      {
        n: 2,
        label: "SIP Hotel Wind Down Report",
        url: "https://hsh.sfgov.org/wp-content/uploads/2023/06/SIP-Wind-Down-Report.pdf",
        publisher: "SF HSH",
        date: "2023",
      },
      {
        n: 3,
        label: "HSH FY24-25 Adopted Budget",
        url: "https://hsh.sfgov.org/about/budget/",
        publisher: "SF HSH",
        date: "2024",
      },
      {
        n: 4,
        label: "Assessment of the San Francisco Shelter System",
        url: "https://www.sf.gov/reports--december-2024--assessment-san-francisco-shelter-system",
        publisher: "SF Controller's Office",
        date: "2024",
      },
    ],
    coverage: [
      {
        date: "2020-04-15",
        outlet: "SF Chronicle",
        headline: "San Francisco strikes deal to house homeless in hotels",
        url: "https://www.sfchronicle.com/bayarea/article/San-Francisco-strikes-deal-to-house-homeless-15201432.php",
        summary: "Launch coverage of the SIP hotel program during the COVID emergency.",
      },
      {
        date: "2021-09-30",
        outlet: "Mission Local",
        headline: "What we know about the SIP hotel wind-down",
        url: "https://missionlocal.org/2021/09/sf-sip-hotel-homeless-wind-down/",
        summary: "Explanation of the program's tapering and rehousing pipeline.",
      },
      {
        date: "2023-06-13",
        outlet: "SF Chronicle",
        headline: "SIP hotel program housed thousands. Did it work?",
        url: "https://www.sfchronicle.com/sf/article/sip-hotel-san-francisco-homeless-18147583.php",
        summary: "Retrospective on outcomes and criticisms of the wind-down.",
      },
      {
        date: "2024-04-09",
        outlet: "KQED",
        headline: "SF's shelter system is stretched thin, controller finds",
        url: "https://www.kqed.org/news/sf-shelter-system-controller-report",
        summary: "Coverage of the Controller's structural assessment of the shelter portfolio.",
      },
      {
        date: "2024-08-01",
        outlet: "Mission Local",
        headline: "HRT begins issuing citations under new Grants Pass policy",
        url: "https://missionlocal.org/2024/08/sf-homeless-arrests-grants-pass/",
        summary: "Reporting on the HRT-led enforcement shift after the Grants Pass ruling.",
      },
      {
        date: "2026-02-04",
        outlet: "SF Standard",
        headline: "Civil Grand Jury: SF's homelessness data 'at scale, at risk'",
        url: "https://sfstandard.com/2026/02/04/civil-grand-jury-hsh-data-oversight/",
        summary: "Coverage of the 2026 Civil Grand Jury findings on HSH data infrastructure.",
      },
    ],
    primaryDocs: [
      {
        label: "SIP Hotel Wind Down Report (PDF)",
        url: "https://hsh.sfgov.org/wp-content/uploads/2023/06/SIP-Wind-Down-Report.pdf",
        publisher: "SF HSH",
        date: "2023",
      },
      {
        label: "Assessment of the SF Shelter System",
        url: "https://www.sf.gov/reports--december-2024--assessment-san-francisco-shelter-system",
        publisher: "SF Controller's Office",
        date: "2024",
      },
      {
        label: "Civil Grand Jury: At Scale, At Risk (PDF)",
        url: "https://media.api.sf.gov/documents/2026_CGJ_Rpt_At_Scale_At_Risk_-_Upgrading_Data_and_Oversight_to_Improve_Homele_woZ0ksh.pdf",
        publisher: "SF Civil Grand Jury",
        date: "2026",
      },
    ],
  },
];

export function findProgram(slug: string) {
  return PROGRAMS.find((p) => p.slug === slug);
}
