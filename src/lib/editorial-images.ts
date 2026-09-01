export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl?: string;
  license: string;
  position?: string;
}

const supplied = (file: string) => `/images/bay-evidence/${file}`;
const suppliedCredit = "Bay Evidence · user-provided photograph";
const suppliedLicense = "Provided for Bay Evidence site use";

export const EDITORIAL_IMAGES = {
  region: {
    src: supplied("bay-bridge-view-night.jpg"),
    alt: "San Francisco–Oakland Bay Bridge and surrounding Bay Area lights at night",
    caption: "One regional housing market, many local governments and service systems.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  bay: {
    src: supplied("bay-bridge-day.webp"),
    alt: "San Francisco–Oakland Bay Bridge crossing the Bay under a bright daytime sky",
    caption: "Housing pressure and displacement cross city and county lines.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  housing: {
    src: supplied("bay-bridge-view-night.jpg"),
    alt: "Bay Area waterfront neighborhoods and the Bay Bridge viewed at night",
    caption: "Housing instability begins long before a person appears in a shelter or street count.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  city: {
    src: supplied("bart-19th-street-oakland.jpg"),
    alt: "BART trains at the 19th Street Oakland station",
    caption: "Regional patterns become visible only when data are compared across places and over time.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  construction: {
    src: supplied("bay-bridge-day.webp"),
    alt: "Bay Bridge crossing and Bay Area infrastructure viewed from above",
    caption: "Housing supply, preservation, affordability, and public subsidy affect different parts of the crisis.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  civic: {
    src: supplied("bart-19th-street-oakland.jpg"),
    alt: "Accessible BART platform and trains at 19th Street Oakland",
    caption: "Accountability requires tracing decisions across agencies, contracts, providers, and outcomes.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  records: {
    src: supplied("bay-bridge-night.jpg"),
    alt: "Bay Bridge roadway and downtown San Francisco lights at night",
    caption: "Audits, count reports, court decisions, contracts, and public records are evidence objects—not decoration.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  street: {
    src: supplied("bay-bridge-day.webp"),
    alt: "Bay Bridge and surrounding water viewed from an aerial perspective",
    caption: "Street conditions are local, but the forces producing housing loss are regional and institutional.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
