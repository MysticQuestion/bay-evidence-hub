export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  position?: string;
}

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=84`;

export const EDITORIAL_IMAGES = {
  region: {
    src: unsplash("photo-1534050359320-02900022671e"),
    alt: "San Francisco Bay and the Golden Gate Bridge viewed across the regional landscape",
    caption: "One regional housing market, many local governments and service systems.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  bay: {
    src: unsplash("photo-1501594907352-04cda38ebc29"),
    alt: "Golden Gate Bridge and San Francisco Bay",
    caption: "Housing pressure and displacement cross city and county lines.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  housing: {
    src: unsplash("photo-1494526585095-c41746248156"),
    alt: "Residential housing and neighborhood street",
    caption: "Housing instability begins long before a person appears in a shelter or street count.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  city: {
    src: unsplash("photo-1480714378408-67cf0d13bc1b"),
    alt: "Dense urban neighborhood viewed across city blocks",
    caption: "Regional patterns become visible only when data are compared across places and over time.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  construction: {
    src: unsplash("photo-1503387762-592deb58ef4e"),
    alt: "Urban construction and housing development activity",
    caption: "Housing supply, preservation, affordability, and public subsidy affect different parts of the crisis.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  civic: {
    src: unsplash("photo-1486406146926-c627a92ad1ab"),
    alt: "Large institutional office building facade",
    caption: "Accountability requires tracing decisions across agencies, contracts, providers, and outcomes.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  records: {
    src: unsplash("photo-1450101499163-c8848c66ca85"),
    alt: "Documents and records arranged on a desk",
    caption: "Audits, count reports, court decisions, contracts, and public records are evidence objects—not decoration.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
  street: {
    src: unsplash("photo-1449157291145-7efd050a4d0e"),
    alt: "Urban street and buildings in a dense city neighborhood",
    caption: "Street conditions are local, but the forces producing housing loss are regional and institutional.",
    credit: "Editorial image · Unsplash",
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
