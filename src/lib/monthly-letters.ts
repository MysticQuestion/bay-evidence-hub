import monthlyLettersPayload from "../../data/digests/monthly-letters.json";

export interface MonthlyLetterInvestigation {
  slug: string;
  number: string;
  series: string;
  publishedDate: string;
  title: string;
  summary: string;
  geography: string;
  url: string;
}

export interface MonthlyLetterDevelopment {
  id: string;
  status: string;
  geography: string;
  date: string;
  title: string;
  whatChanged: string;
  boundary: string;
  sourceUrl: string;
}

export interface MonthlyLetterFundingItem {
  id: string;
  title: string;
  amount: string;
  stage: string;
  geography: string;
  boundary: string;
  sourceUrl: string;
}

export interface MonthlyEvidenceLetter {
  period: string;
  periodLabel: string;
  statusLabel: string;
  isFinal: boolean;
  generatedAt: string;
  updatedDate: string;
  title: string;
  subtitle: string;
  editorSynthesis: string;
  counts: { label: string; value: string }[];
  majorInvestigations: MonthlyLetterInvestigation[];
  developments: MonthlyLetterDevelopment[];
  fundingItems: MonthlyLetterFundingItem[];
  correctionsCount: number;
  unresolvedQuestions: string[];
}

export const MONTHLY_EVIDENCE_LETTERS: MonthlyEvidenceLetter[] = (
  (monthlyLettersPayload.letters ?? []) as MonthlyEvidenceLetter[]
).sort((a, b) => b.period.localeCompare(a.period));

export function getMonthlyEvidenceLetter(
  period: string,
): MonthlyEvidenceLetter | undefined {
  return MONTHLY_EVIDENCE_LETTERS.find((item) => item.period === period);
}
