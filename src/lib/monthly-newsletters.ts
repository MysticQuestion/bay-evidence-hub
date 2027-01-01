import newsletterIndex from "../../data/newsletters/index.json";

/** One published issue. Written by scripts/newsletter/build-newsletter.mjs; do not edit by hand. */
export interface MonthlyNewsletterIssue {
  period: string;
  periodLabel: string;
  issueNumber: number;
  version: string;
  publishedDate: string;
  reviewedThrough: string;
  headline: string;
  summary: string;
  pages: number;
  sizeKb: number;
  pdfUrl: string;
  coverUrl: string;
}

export const MONTHLY_NEWSLETTERS: readonly MonthlyNewsletterIssue[] = [
  ...(newsletterIndex.issues as MonthlyNewsletterIssue[]),
].sort((a, b) => b.period.localeCompare(a.period));

export const LATEST_NEWSLETTER: MonthlyNewsletterIssue | undefined = MONTHLY_NEWSLETTERS[0];

/** File name a reader sees when saving the PDF. */
export function newsletterDownloadName(issue: MonthlyNewsletterIssue): string {
  return `Bay_Evidence_Newsletter_${issue.periodLabel.replace(/\s+/g, "_")}.pdf`;
}
