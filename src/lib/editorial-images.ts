import { REGION_IMAGE } from "@/assets/editorial/region.data";
import { HOUSING_IMAGE } from "@/assets/editorial/housing.data";
import { RECORDS_IMAGE } from "@/assets/editorial/records.data";
import { STREET_IMAGE } from "@/assets/editorial/street.data";

export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  position?: string;
}

const ORIGINAL_CREDIT = "Original editorial image · Bay Evidence";

export const EDITORIAL_IMAGES = {
  region: {
    src: REGION_IMAGE,
    alt: "Older and newer Bay Area housing, transit infrastructure, the Bay Bridge, and San Francisco layered across an after-rain regional view",
    caption: "One housing market connects neighborhoods, transit, infrastructure, and public systems across the Bay.",
    credit: ORIGINAL_CREDIT,
    position: "center",
  },
  bay: {
    src: REGION_IMAGE,
    alt: "Bay Area homes and transit in the foreground with the Bay Bridge and San Francisco across the water",
    caption: "Regional housing pressure is experienced block by block, but it crosses every jurisdictional line.",
    credit: ORIGINAL_CREDIT,
    position: "center 58%",
  },
  housing: {
    src: HOUSING_IMAGE,
    alt: "The worn entrance of an occupied apartment building beside active housing construction and a passing transit vehicle after rain",
    caption: "Housing pressure appears at the threshold between existing homes, new construction, mobility, and displacement.",
    credit: ORIGINAL_CREDIT,
    position: "center",
  },
  city: {
    src: STREET_IMAGE,
    alt: "An Oakland corridor where elevated transit, older homes, service vehicles, public works, and street infrastructure meet",
    caption: "Urban conditions emerge where housing, transportation, maintenance, and service systems overlap.",
    credit: ORIGINAL_CREDIT,
    position: "center 58%",
  },
  construction: {
    src: HOUSING_IMAGE,
    alt: "An older apartment entrance facing a multi-story housing project under construction along a transit corridor",
    caption: "New supply, preservation, affordability, and displacement pressures occupy the same neighborhoods.",
    credit: ORIGINAL_CREDIT,
    position: "center 44%",
  },
  civic: {
    src: RECORDS_IMAGE,
    alt: "An investigative desk layered with Bay Area maps, contracts, audit pages, redactions, receipts, and a spreadsheet",
    caption: "Accountability begins by connecting decisions, contracts, places, expenditures, and outcomes.",
    credit: ORIGINAL_CREDIT,
    position: "center",
  },
  records: {
    src: RECORDS_IMAGE,
    alt: "Public-record research materials including maps, redacted documents, tabs, receipts, notes, and data",
    caption: "Audits, contracts, court filings, public data, and records are evidence objects—not decoration.",
    credit: ORIGINAL_CREDIT,
    position: "center 54%",
  },
  street: {
    src: STREET_IMAGE,
    alt: "A textured Oakland industrial-residential corridor beneath elevated transit with public works staging and street infrastructure",
    caption: "The subject is the condition of the place—and the public systems responsible for it.",
    credit: ORIGINAL_CREDIT,
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
