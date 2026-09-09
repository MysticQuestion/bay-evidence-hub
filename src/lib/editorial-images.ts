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
    src: supplied("oakland-night-moon.webp"),
    alt: "Clouded moon above a lit urban streetscape at night",
    caption: "Housing policy is regional, but its consequences are experienced block by block.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center 42%",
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
    src: supplied("west-oakland-sunset-dog.webp"),
    alt: "Dog beside packed belongings on a city sidewalk at sunset",
    caption: "Housing instability is lived at street level; evidence should preserve human context without reducing people to a count.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center 58%",
  },
  city: {
    src: supplied("union-machine-works.webp"),
    alt: "Union Machine Works industrial building behind chain-link fencing at night",
    caption: "Land use, redevelopment, employment, and housing policy meet on the same blocks.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  construction: {
    src: supplied("oakland-wake-mural.webp"),
    alt: "Painted utility cabinet reading Wake Up beside an industrial street at night",
    caption: "Housing production, preservation, and redevelopment change neighborhoods through specific sites and decisions.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  civic: {
    src: supplied("oakland-wake-mural.webp"),
    alt: "Painted utility cabinet reading Wake Up beside an industrial street at night",
    caption: "Accountability begins with attention to what residents can see, document, and verify in public space.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  records: {
    src: supplied("west-oakland-night-street.webp"),
    alt: "Industrial city street at night with a parked box truck and streetlights",
    caption: "Records gain meaning when they are tested against places, timelines, contracts, and observable conditions.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
  street: {
    src: supplied("west-oakland-night-street.webp"),
    alt: "Industrial city street at night with a parked box truck and streetlights",
    caption: "Street conditions are local observations; the forces producing housing loss are institutional and regional.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
