export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  license: string;
  position?: string;
}

const unsplash = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1800&q=82`;

export const EDITORIAL_IMAGES = {
  region: {
    src: unsplash("photo-1500530855697-b586d89ba3ee"),
    alt: "Wide coastal landscape under a blue-gray sky",
    caption: "One regional housing market, many local governments and service systems.",
    credit: "Unsplash · editorial landscape photograph",
    sourceUrl: "https://unsplash.com/s/photos/coastal-landscape",
    license: "Unsplash License",
    position: "center",
  },
  bay: {
    src: unsplash("photo-1500530855697-b586d89ba3ee"),
    alt: "Open water and shoreline viewed from a distance",
    caption: "Housing pressure and displacement cross city and county lines.",
    credit: "Unsplash · public-landscape photograph",
    sourceUrl: "https://unsplash.com/s/photos/bay-area-landscape",
    license: "Unsplash License",
    position: "center",
  },
  housing: {
    src: unsplash("photo-1486406146926-c627a92ad1ab"),
    alt: "Dense residential and commercial buildings forming an urban streetscape",
    caption: "Housing instability begins long before a person appears in a shelter or street count.",
    credit: "Unsplash · urban housing photograph",
    sourceUrl: "https://unsplash.com/s/photos/urban-housing",
    license: "Unsplash License",
    position: "center",
  },
  city: {
    src: unsplash("photo-1449824913935-59a10b8d2000"),
    alt: "Urban street corridor viewed through a city center",
    caption: "Regional patterns become visible only when data are compared across places and over time.",
    credit: "Unsplash · urban streetscape photograph",
    sourceUrl: "https://unsplash.com/s/photos/city-street",
    license: "Unsplash License",
    position: "center",
  },
  construction: {
    src: unsplash("photo-1511818966892-d7d671e672a2"),
    alt: "Construction site with structural work in progress",
    caption: "Housing supply, preservation, affordability, and public subsidy affect different parts of the crisis.",
    credit: "Unsplash · construction photograph",
    sourceUrl: "https://unsplash.com/s/photos/housing-construction",
    license: "Unsplash License",
    position: "center",
  },
  civic: {
    src: unsplash("photo-1497366754035-f200968a6e72"),
    alt: "Institutional interior with desks and architectural lines",
    caption: "Accountability requires tracing decisions across agencies, contracts, providers, and outcomes.",
    credit: "Unsplash · institutional interior photograph",
    sourceUrl: "https://unsplash.com/s/photos/public-meeting",
    license: "Unsplash License",
    position: "center",
  },
  records: {
    src: unsplash("photo-1450101499163-c8848c66ca85"),
    alt: "Documents and writing materials arranged on a work surface",
    caption: "Audits, count reports, court decisions, contracts, and public records are evidence objects—not decoration.",
    credit: "Unsplash · documents photograph",
    sourceUrl: "https://unsplash.com/s/photos/public-records",
    license: "Unsplash License",
    position: "center",
  },
  street: {
    src: unsplash("photo-1519501025264-65ba15a82390"),
    alt: "Dense urban street grid viewed from above",
    caption: "Street conditions are local, but the forces producing housing loss are regional and institutional.",
    credit: "Unsplash · urban geography photograph",
    sourceUrl: "https://unsplash.com/s/photos/urban-geography",
    license: "Unsplash License",
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
