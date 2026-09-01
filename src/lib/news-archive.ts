export type NewsArticleType = "reporting" | "analysis" | "commentary" | "documentary";

export type NewsArchiveItem = {
  id: string;
  publishedAt: string; // YYYY-MM-DD
  title: string;
  publisher: string;
  geography: string;
  county: string; // Bay Area county or "California" / "Regional"
  topic: string;
  articleType: NewsArticleType;
  sourceUrl: string;
  intakeSource: "IFTTT · Google News RSS";
  editorNote?: string;
};

/**
 * News Archive
 * -----------------------------------------------------------------
 * Automated intake from an IFTTT → Google News RSS pipeline into the
 * "Bay Evidence News Intake" sheet, then filtered by a human editor for
 * regional relevance and obvious false positives (Oakland County MI,
 * Richmond Hill ON, hazmat shelter-in-place, Concord NH, and duplicate
 * CBS Antioch City Hall camp posts). Inclusion here is a relevance
 * signal, not an endorsement of the underlying reporting.
 */
export const NEWS_ARCHIVE: NewsArchiveItem[] = [
  // ---------- JUNE 2026 ----------
  {
    id: "NA-2026-06-22-001",
    publishedAt: "2026-06-22",
    title: "‘Wood Street’ doc follows Oakland homeless community as sweep looms",
    publisher: "The Oaklandside",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Encampment · Documentary",
    articleType: "documentary",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMilgFBVV95cUxNb1pPLU96NVl4UjYwNXdjY0JRRFpHYkFMeUxTeHVWaGx6Sl9GQ1M4NXJlRXQ2V0FqNkY0ekZZQnhOQ2tweW9iUng0V0xTYnp3dmdJX3JTWVVxNm5RaW0waW9FUWhzdFotcEpwa3gxcjlwUVNQa1RaNVdCM21rUWRncnJBR21kY0M3aERXRWNKRU5xY005VEE?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-23-002",
    publishedAt: "2026-06-23",
    title: "More Drug Arrests At Concord Coalition To End Homelessness Apartment Building: Concord Police Log",
    publisher: "Patch",
    geography: "Concord · Contra Costa County",
    county: "Contra Costa",
    topic: "Supportive housing · Enforcement",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMitAFBVV95cUxQS0hKMjY5dTBFU3EybTRXUkltTHdtQ0pYcHNBY2xHT1dfbXpYZi1PRUFXNjg1MjhfNWVycFFjajgxREYtUm9TRUlFbXlodmdJMUd2WVR6OFZLVFlfV3NfLXBBd3BtUk5nY0oxdDlUd3VjazZ0c1dVeks1RWhheGZJdFBabkE3WnRvZVdlY1BpUG0tUTJnNnpybUwta09rd0xLdHJOOUs2YVVqcGxlSmoxbzVTb2c?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-24-003",
    publishedAt: "2026-06-24",
    title: "Antioch City Council Punts HomeKey+ Decision, Schedule Study Session",
    publisher: "Contra Costa News",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Homekey+ · City council",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMipgFBVV95cUxNTWFHbTRhcXZabjNuWWJYZzBVMnJYemltdlYwRmxFaVh4a2N2X182Y0ZObTNsZWtDWkFWNlc4eFlRaDQtQU95aVJUZmkwdVNIN1Y5VUhDTFdVVUhFb0I1Y3FXTXZzOW5GRXNhcV9wWERfTDZiTm1vSkxqaklDMzlTNDRHQ2h1T3BRN3pfY0liYnpEOE8tMmNkeHNsbXNpVmRqUjZGdnln?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-25-004",
    publishedAt: "2026-06-25",
    title: "New dog park opens in South Berkeley at site of former ‘Here There’ encampment",
    publisher: "Berkeleyside",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Post-encampment site use",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMitwFBVV95cUxNOGoyaWNlMjdEOVNoRk13UHFzTW1NVkNPZmhtSTBTV1ZNWnNZRlBYb2dtVnppR0hMTnBDT0I2NjJmU1lsdHZJVzBKOHB5Vm9TUVF6QVg3SXo3SkxGS3pkQnVtS1VqMzlkSk1kbUw0WDNqeGN2bUlvWEpmdFVBZVVkQV9zY1hNbEFnOGVGOHBaQUdpa2xGNUlrenlJX2lwRjNFOThlSnlla01qOFk5Vm42NzR3cldjLTg?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-25-005",
    publishedAt: "2026-06-25",
    title: "Concord makes concessions to push motel-to-homeless housing project ahead",
    publisher: "The Mercury News",
    geography: "Concord · Contra Costa County",
    county: "Contra Costa",
    topic: "Motel conversion · Supportive housing",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMigwFBVV95cUxQNkhyWmZvaVhxUm9oRGdzQzlIbWZtcWUtWWVMc0xpUDVwNHAyUTFQVW9HejBselMydFNDcDNOVTNXaEp3dV9FajVNb3VaR3UxVXNpMU16WWw5WVRPVEluTEdxbHBBQXc2QzhvWjZKNmEzVkxtTTdnb0FDZDdTLXVYU2duQdIBiAFBVV95cUxQR3RxdFFFZDRlTUw3V2s3eW5aWW14d2FvSEJyakJKeGtQTkVvcWtMZkVCSFpBV0N3ZnIzOVVFdXdBTnV0VVZQVUp4dkJJTU80SUdVTjhLZmR2c0xsRDVOWlctRWpiQWlldXZrcWstQ2RGeU9paDBycGJSYTBuVTFKNVZIU1piODI2?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-29-006",
    publishedAt: "2026-06-29",
    title: "Antioch to decide on Homekey grant in July in effort to help city’s homeless",
    publisher: "The Mercury News",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Homekey+ · Funding decision",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMitgFBVV95cUxOMC1zZTRoUzJPWjJqQkFYTEp2alhsN0UzSU04anYxZjY0TXJQS1NCWUV4Nzhwb3BMZ21HS1RwQi1Hc1VGM1FRaFlHMFdLYVJFaUpLTnFpZk1yRjZKVlBmbmd2WnpZaEotZ1RMSlh5MlNMZTRxRzZyNmpwX3gyMTc0amk2YVUxSDUxam5vWlNnNkFiS1JCRmk3THRSZWJXNE1YZnI0N1hLb3pjdDlZMjhZNVNVNU5ZZ9IBuwFBVV95cUxQaWxRc1VBdTAyTjNZQlJPTzd1Q1M2cDQwdHpfYk02cnNPOWJ4WE1ORzJyd3NEOUZqYng2QlhEbXo4M2dSU1k3aFNqWlZ5MTBtak5xZkUxdzkyNTFMaXpkNERpT0N5WDZZR25LRzFpUHVBUW9RZ1A2dURKcmdSbmw1Vl9UTmdMSE5EX2diTFdLYk9ReFJYOTh2WXRCODVmTzFrNDBiOXJueVdOT2F0alhlUUFmM0xueEhhY2dB?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },

  // ---------- JULY 2026 ----------
  {
    id: "NA-2026-07-02-007",
    publishedAt: "2026-07-02",
    title: "Antioch clears out homeless camp at City Hall ahead of July 4th festivities",
    publisher: "CBS News",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Encampment clearing · City Hall",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiuwFBVV95cUxQTTlieWxSakpWNWE4b3R4b2VmM3c2TUE1TEs2a2R4R2tkYk1NejJMVEtmWUNTZzZqcU41aV82UnVYTGpKQ1hESUwtWlJ5ZHNZbUZBenpKVjIwM1YxaXJ3eEgtbnEyc0NPTjFKS25uX1dHNk5heDU1X2w4eFF3b05BdmR2dkF6dFhGcUp1di16SEs0QW9iNkpiOUtWRXo2TDJoaEdIbG1JVjdmVU8zdUY0b3gxZjlRTXBRRFMw?oc=5",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Retained one CBS City Hall clearance item; duplicate CBS variants covering the same event were dropped in intake review.",
  },
  {
    id: "NA-2026-07-02-008",
    publishedAt: "2026-07-02",
    title: "Members of unhoused community urge Antioch to approve housing project",
    publisher: "NBC Bay Area",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Homekey+ · Community input",
    articleType: "reporting",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/unhoused-urge-antioch-housing-project/4108274/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-06-009",
    publishedAt: "2026-07-06",
    title: "Berkeley slashes 2 safety net programs — a mental health crisis team and a homeless shelter",
    publisher: "Berkeleyside",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Budget · Behavioral health · Shelter",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMilgFBVV95cUxOSzBCNE1fUldoSGxYMkxCMHlQcWJaZi1ZVjhMV0NMc3BORFdUNXQ2LV9LNW91Y3dSR3JIcnNpbHB1QWMzTlc3TWhlRzJQZXMyRzJudFpWMGFISzdRZ1FqdUFSamZxYlh3ZE1FZk5yOHlHaS02ZDR5V1NpUlpQczc2ZlVLQXJZV0pKLTNuLVJ3NlNaVmN0UXc?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-07-010",
    publishedAt: "2026-07-07",
    title: "Video shows Antioch cop punch unhoused woman after being bitten",
    publisher: "NBC Bay Area",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Use of force · Encampment clearing",
    articleType: "reporting",
    sourceUrl: "https://www.nbcbayarea.com/news/local/antioch-cop-punches-unhoused-woman/4110372/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-08-011",
    publishedAt: "2026-07-08",
    title: "Amid youth homelessness crisis, Covenant House California in Oakland opens 20 new beds",
    publisher: "Bay Area Reporter",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Youth housing · Capacity expansion",
    articleType: "reporting",
    sourceUrl:
      "https://www.ebar.com/story/168105/News/Amid%20youth%20homelessness%20crisis%2C%20Covenant%20House%20California%20in%20Oakland%20opens%2020%20new%20beds",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-09-012",
    publishedAt: "2026-07-09",
    title: "What Berkeley’s Homeless Encampment Lawsuit Means for Cities and Unhoused Residents",
    publisher: "FindLaw",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Litigation · Encampment policy",
    articleType: "analysis",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiywFBVV95cUxQcWllWFpFT201M3FxWFhSdk0yQ043TVRCYXZtbHlHNGR1MlBocF9STERWQlhESlZ0dU5pT0VTRDZvZFVUNXRMU3pfQ3VUdklTck9LSHdjOUxWODNoX0dRbHFyamdHUm9fU1JlMWZtNlBRNXBNdkxpeGNGbS1ub1ZfSV9henFBNzZzV1FaeFRaVkg5VnlWNVBxeWp6LUNPQXpjVEpvclhXeE1IN3RKZEpmMHctRU85UDUxRERqMENKcjVXR2plNmxyN3A5bw?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-13-013",
    publishedAt: "2026-07-13",
    title: "Berkeley zoning board approves Shattuck mixed-use development, debates waiving affordable housing requirement",
    publisher: "Daily Cal",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Zoning · Affordable housing requirement",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiqAJBVV95cUxPQzEyU3ZpLV90aF9iOEdlbDFWNm14Vi1HZzJRZV9OLTIwMXNRVG9Da3VOWlBFR1UtbzZHMGZBTnJJbHgwQnZicnJ5Y2xDUHVGNlV0eDhIRGl4Y2VaV0lGRnZnVnBNME8yZWVtd19qSzE4NW1zMnR0Y0hBcEZjZmV0UlV5WjZ1UzM2ZkF6cEQzQ2UzNEdBOUJqOXFKSlJCSVBDOVNlSmdmOTV6azd3T1dOakhmRXhkZ3VLaXlZYjVBWkNKWDFRTHRHNXRqOEU0Ukh0dHo5V210d05lUEEydHlGZndkMENaYUNwQXFYRTZ5Z05uWE90U0k4dEQ1bVVYWlJWWnRHeGRoMTRCaURxaWhLTkpJR1hhUjE3aHdmOFVBYkh4WXJqX25oLQ?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-13-014",
    publishedAt: "2026-07-13",
    title: "Valley Motel Conversion into Homeless Housing Heads to Concord Planning Commission",
    publisher: "Contra Costa News",
    geography: "Concord · Contra Costa County",
    county: "Contra Costa",
    topic: "Motel conversion · Planning commission",
    articleType: "reporting",
    sourceUrl:
      "https://contracosta.news/2026/07/13/valley-motel-conversion-into-homeless-housing-heads-to-concord-planning-commission/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-14-015",
    publishedAt: "2026-07-14",
    title: "Newsom signs affordable housing bill in Oakland",
    publisher: "NBC Bay Area",
    geography: "California · Oakland",
    county: "California",
    topic: "State law · Affordable housing finance",
    articleType: "reporting",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/newsom-affordable-housing-bill-oakland/4113424/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-15-016",
    publishedAt: "2026-07-15",
    title: "Alameda County supervisors approve sale of East Oakland property for affordable housing",
    publisher: "Local News Matters",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Public property transfer · Affordable housing",
    articleType: "reporting",
    sourceUrl:
      "https://localnewsmatters.org/2026/07/15/alameda-county-supervisors-approve-sale-of-east-oakland-property-for-affordable-housing/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-16-017",
    publishedAt: "2026-07-16",
    title: "In Oakland, one nonprofit looks beyond the dog days",
    publisher: "KALW",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Nonprofit response",
    articleType: "reporting",
    sourceUrl: "https://www.kalw.org/2026-07-16/in-oakland-one-nonprofit-looks-beyond-the-dog-days",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-16-018",
    publishedAt: "2026-07-16",
    title: "Encampments cover sidewalks in East Oakland, leaving school kids to walk in the street",
    publisher: "KTVU",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Sidewalks · School access · Safety",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiakFVX3lxTE9XQkl0eHZSa0xMT3hMM21WbWV4VUMyQWZrX25BUk1PYWRWREl2SkRweWowUHM3Nms1cVdHcFE2eHJzY1NSVG0walB5Qjl3MFpvM3cySUwzUjdQdTMtcDExaENFZVRTMEEwekHSAW9BVV95cUxPZ0VKVVpZZGhTS0pWOUgwRk1saVlfTFpWQV9Vc0xnek9NX05XYTJsazE4ZTVSWHltWDItZXFfWmdTT0dqalI3T1QySkJIRjlZc0FUcUxDWFJpOHgwVm5XTnJIRE42S2g4Q3QyV3hhREU?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-17-019",
    publishedAt: "2026-07-17",
    title: "Student contempt exacerbates Berkeley’s lack of support for unhoused people",
    publisher: "Daily Cal",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Campus attitudes · Commentary",
    articleType: "commentary",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMi_wFBVV95cUxNdE9qRjYyUHhGMmU3RlBWMzdnSndlY2Q0dHlSOVZXeTF4alV2d1hlMVNFMTNTcFkzN3ZEc1NFblgxRWhWbGVVY3o3NGM4S3NKaXhEemJYTW5CcEU2TmVVNUNocVNwV1lTM2NYRjc3QVJzWjlmSUE3SHlsVUo2N1JwRXNidE04SkdDbmhxYWhra0dlaWxwN2FHSWNkcnNfWnpQb3Q1aDhOSUZmUkdlT0xKVlk4aVNWQWxCMHNYWm1xaUs4dzFZSkNJZm1VcUFLREcxMlRDWDZwR01YbzJNb1BLR0xNSEhzeHpvaDRtN2V4OEtBNnA1ak4xdTJvWDl2MTQ?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {

    id: "NA-2026-07-20-020",
    publishedAt: "2026-07-20",
    title: "Court Certifies Class of Unhoused People with Disabilities in Lawsuit Challenging Berkeley's Encampment Sweep Practices",
    publisher: "Disability Rights Advocates",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Civil-rights litigation · Disability accommodation · Encampment policy",
    articleType: "reporting",
    sourceUrl: "https://dralegal.org/press/berkeley-encampment-sweeps-class-certification/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Advocacy press release; class certification is procedural and not a merits judgment.",
  },
  {
    id: "NA-2026-07-14-021",
    publishedAt: "2026-07-14",
    title: "California allocates dedicated funding to identify homeless students",
    publisher: "EdSource",
    geography: "California statewide",
    county: "California",
    topic: "Student homelessness · State budget · Identification",
    articleType: "reporting",
    sourceUrl: "https://edsource.org/2026/california-schools-allocate-dedicated-funding-to-identify-homeless-students/762013",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-13-022",
    publishedAt: "2026-07-13",
    title: "In 'Wood Street,' Encampment Residents Fight to Remain",
    publisher: "KQED",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Wood Street · Documentary review · Displacement",
    articleType: "analysis",
    sourceUrl: "https://www.kqed.org/arts/13991605/wood-street-oakland-documentary-caron-creighton",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Distinct critical review of the documentary, not a duplicate of the existing Oaklandside archive entry.",
  },
  {
    id: "NA-2026-07-10-023",
    publishedAt: "2026-07-10",
    title: "How two California cities are reducing street homelessness",
    publisher: "The Washington Post / City Journal",
    geography: "San Francisco · San José",
    county: "Regional",
    topic: "PIT decline interpretation · Enforcement · Recovery policy",
    articleType: "commentary",
    sourceUrl: "https://www.washingtonpost.com/ripple/2026/07/07/san-francisco-san-jose-homeless-encampments/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Commentary arguing a causal interpretation; listed for debate tracking, not treated as a verified Bay Evidence finding.",
  },
  {
    id: "NA-2026-07-01-024",
    publishedAt: "2026-07-01",
    title: "California Debuts the California Housing and Homelessness Agency (CHHA)",
    publisher: "California Housing and Homelessness Agency",
    geography: "California statewide",
    county: "California",
    topic: "State governance · Agency restructuring · Primary source",
    articleType: "reporting",
    sourceUrl: "https://housing.ca.gov/news/california-debuts-the-chha/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Government announcement; performance claims require independent verification.",
  },
  {
    id: "NA-2026-06-29-025",
    publishedAt: "2026-06-29",
    title: "Nonprofit that runs Sacramento, CA homeless programs pays $3M settlement in fraud suit",
    publisher: "Sacramento Bee",
    geography: "California statewide",
    county: "California",
    topic: "Contractor oversight · Civil settlement · Homekey",
    articleType: "reporting",
    sourceUrl: "https://www.sacbee.com/news/local/article316152763.html",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-25-026",
    publishedAt: "2026-06-25",
    title: "What is the California Legislature doing about homelessness this year? These are the bills to watch",
    publisher: "CalMatters",
    geography: "California statewide",
    county: "California",
    topic: "State legislation · Prevention · Sober housing · Reporting",
    articleType: "analysis",
    sourceUrl: "https://calmatters.org/housing/homelessness/2026/06/legislature-homelessness-bills-2026/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-25-027",
    publishedAt: "2026-06-25",
    title: "San Rafael's city-sanctioned homeless encampment closes; council takes steps to prevent new arrivals",
    publisher: "Northern California Public Media / Bay City News",
    geography: "San Rafael · Marin County",
    county: "Marin",
    topic: "Sanctioned encampment · Interim cabins · Camping restrictions",
    articleType: "reporting",
    sourceUrl: "https://norcalpublicmedia.org/20260625101344/news-feed/san-rafaels-city-sanctioned-homeless-encampment-closes-council-takes-steps-to-prevent-new-arrivals",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Related to existing Top Development No. 24; archive as source coverage without creating a duplicate development.",
  },
  // ---------- REVIEWED FROM JULY 29–AUGUST 1 IFTTT DIGESTS ----------
  {
    id: "NA-2026-07-05-028",
    publishedAt: "2026-07-05",
    title: "Supreme Court ruling allows San Jose to penalize homeless people",
    publisher: "San José Spotlight",
    geography: "San José · Santa Clara County",
    county: "Santa Clara",
    topic: "Encampment enforcement · Grants Pass · Shelter capacity",
    articleType: "reporting",
    sourceUrl:
      "https://sanjosespotlight.com/supreme-court-ruling-allows-san-jose-to-penalize-homeless-people/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Reported policy review following City of Grants Pass v. Johnson; the Supreme Court decision permits enforcement of generally applicable public-camping laws but does not itself validate every local practice described.",
  },
  {
    id: "NA-2026-07-06-029",
    publishedAt: "2026-07-06",
    title: "$900M in homelessness funding restored to California local governments",
    publisher: "Smart Cities Dive",
    geography: "California statewide",
    county: "California",
    topic: "HHAP · State budget · Local accountability",
    articleType: "reporting",
    sourceUrl:
      "https://www.smartcitiesdive.com/news/900m-in-homeless-funding-restored-to-california-local-governments/824480/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "State-budget reporting; funding availability, allocations, and compliance conditions should be checked against final state budget and HHAP program records before reuse in a Bay Evidence finding.",
  },
  {
    id: "NA-2026-07-29-030",
    publishedAt: "2026-07-29",
    title: "Homelessness in California Declined in 2025",
    publisher: "Public Policy Institute of California",
    geography: "California statewide · Bay Area counties included",
    county: "California",
    topic: "Point-in-time counts · Sheltered and unsheltered trends · HHAP",
    articleType: "analysis",
    sourceUrl:
      "https://www.ppic.org/blog/homelessness-in-california-declined-in-2025/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Secondary analysis of federal PIT data. County counts reflect local PIT methodologies and are not a causal evaluation of state spending or enforcement policy.",
  },
  {
    id: "NA-2026-07-30-031",
    publishedAt: "2026-07-30",
    title: "City of Antioch turns down homelessness funding from state. Here's why.",
    publisher: "CBS News Bay Area",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Homekey+ · City council · State grant",
    articleType: "reporting",
    sourceUrl:
      "https://www.cbsnews.com/sanfrancisco/video/city-of-antioch-turns-down-homelessness-funding-from-state-heres-why/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Video report on a council funding decision; confirm the adopted motion, vote, grant amount, and any application deadline in Antioch meeting records before presenting the outcome as a verified finding.",
  },
  {
    id: "NA-2026-07-22-032",
    publishedAt: "2026-07-22",
    title: "Over 3 years, homeless nonprofit paid more than $1.7 million to companies owned by its chief executive",
    publisher: "Los Angeles Times",
    geography: "Los Angeles County · California contractor-oversight relevance",
    county: "California",
    topic: "Contractor oversight · Related-party transactions · Public funds",
    articleType: "reporting",
    sourceUrl:
      "https://www.latimes.com/california/story/2026-07-22/over-3-years-homeless-nonprofit-paid-more-than-1-7-million-to-companies-owned-by-its-chief-executive",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Investigative reporting based on tax filings and internal records. The nonprofit disputed that the related-party food contracts harmed the organization; Los Angeles County required a formal conflict disclosure and repayment for separate unapproved work. Retained for contractor-governance comparison, not as evidence about Bay Area provider conduct.",
  },
  {
    id: "NA-2026-07-07-033",
    publishedAt: "2026-07-07",
    title: "California can move the needle on homelessness — if local governments deliver",
    publisher: "San Francisco Chronicle · Open Forum",
    geography: "California statewide · San Francisco example",
    county: "California",
    topic: "Proposition 1 · Behavioral health housing · County implementation",
    articleType: "commentary",
    sourceUrl:
      "https://www.sfchronicle.com/opinion/openforum/article/homelessness-california-mental-health-newsom-22328865.php",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Contributor commentary by former Newsom administration officials Mark Ghaly and Jason Elliott. Retained as an implementation argument and source of claims to test; not treated as an independent evaluation of Proposition 1 outcomes.",
  },

  // ---------- REVIEWED FROM AUGUST 2026 IFTTT DIGESTS ----------
  {
    id: "NA-2026-08-31-034",
    publishedAt: "2026-08-31",
    title: "San Francisco overhauls how it contracts for homelessness services",
    publisher: "Axios San Francisco",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Contract reprocurement · Outcomes-based contracting · Provider accountability",
    articleType: "reporting",
    sourceUrl:
      "https://www.axios.com/local/san-francisco/2026/08/31/sf-homeless-services-funding-nonprofits-overhaul",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Reports the launch of a full HSH contract reprocurement through May 2029. Outcomes-based contracting is an announced policy direction, not evidence that outcomes have improved.",
  },
  {
    id: "NA-2026-08-24-035",
    publishedAt: "2026-08-24",
    title: "Lurie rejects core reforms of homelessness oversight audit",
    publisher: "The San Francisco Standard",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Civil grand jury · Contract oversight · Supportive-housing safety",
    articleType: "reporting",
    sourceUrl: "https://sfstandard.com/2026/08/24/lurie-homelessness-oversight/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Reporting on the mayor's formal response to a civil grand jury report. The underlying grand jury recommendations and city response are the controlling primary records.",
  },
  {
    id: "NA-2026-08-21-036",
    publishedAt: "2026-08-21",
    title: "Cops say shelter staffers harbored a gunman; the nonprofit says they defused a standoff",
    publisher: "The San Francisco Standard",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Navigation-center operations · Staff conduct · Public safety",
    articleType: "reporting",
    sourceUrl:
      "https://sfstandard.com/2026/08/21/two-shelter-staffers-arrested-allegedly-harboring-man-who-shot-sfpd-officer/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "The employees were arrested and the operator disputes the police account. Allegations are not findings; retain for provider-governance and shelter-safety follow-up.",
  },
  {
    id: "NA-2026-08-25-037",
    publishedAt: "2026-08-25",
    title: "Student homelessness increases 10% in California",
    publisher: "UCLA Newsroom",
    geography: "California statewide · Bay Area districts included",
    county: "California",
    topic: "Student homelessness · McKinney-Vento · Administrative data",
    articleType: "analysis",
    sourceUrl:
      "https://newsroom.ucla.edu/releases/student-homelessness-increases-10-percent-california",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Research release based on California Department of Education administrative data. McKinney-Vento student homelessness includes doubled-up and motel situations and is not comparable to the HUD PIT definition.",
  },
  {
    id: "NA-2026-08-14-038",
    publishedAt: "2026-08-14",
    title: "City must hit the streets to find homeless tent sites, judge says",
    publisher: "The Berkeley Scanner",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Encampment litigation · Disability accommodation · Court-ordered process",
    articleType: "reporting",
    sourceUrl:
      "https://www.berkeleyscanner.com/2026/08/15/community/berkeley-harrison-homeless-camp-tent-survey/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Procedural development in the Harrison Street litigation. The court-directed site search does not resolve the underlying merits or establish durable housing placements.",
  },
  {
    id: "NA-2026-08-06-039",
    publishedAt: "2026-08-06",
    title: "Why did a judge halt Harrison encampment closure?",
    publisher: "The Berkeley Scanner",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Encampment litigation · Fire safety · Disability accommodation",
    articleType: "reporting",
    sourceUrl:
      "https://www.berkeleyscanner.com/2026/08/06/community/harrison-encampment-closure-update/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Earlier procedural stage of the same litigation, retained because it documents the factual and legal questions that preceded the August 14 court-directed process.",
  },
  {
    id: "NA-2026-08-06-040",
    publishedAt: "2026-08-06",
    title: "The battle over People's Park is over. Berkeley hasn't yet kept its promise",
    publisher: "The San Francisco Standard",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "People's Park · Student housing · Supportive-housing commitment",
    articleType: "reporting",
    sourceUrl:
      "https://sfstandard.com/2026/08/06/peoples-park-berkeley-dorm-unhoused/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Compares construction progress on the student dormitory with the status of separately promised supportive housing. A construction timetable is not an occupancy outcome.",
  },
  {
    id: "NA-2026-08-11-041",
    publishedAt: "2026-08-11",
    title: "Report finds weak oversight may put San Francisco supportive housing residents at risk",
    publisher: "ABC7 Bay Area",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Permanent supportive housing · Safety · Contract oversight",
    articleType: "reporting",
    sourceUrl:
      "https://abc7news.com/post/san-francisco-grand-jury-report-raises-safety-concerns-supportive-housing-system/19625009/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Broadcast coverage of a San Francisco Civil Grand Jury report. Safety statistics and recommendations should be traced to the report and agency records before reuse as findings.",
  },
  {
    id: "NA-2026-07-23-042",
    publishedAt: "2026-07-23",
    title: "Oakland revives controversial plan to pay unhoused residents to clean areas around encampments",
    publisher: "ABC7 Bay Area",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Encampment sanitation · Paid work · Pilot program",
    articleType: "reporting",
    sourceUrl:
      "https://abc7news.com/post/oakland-mayor-revives-controversial-sanitation-first-homeless-encampment-pilot-program/19558856/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Reports a planned pilot and anticipated announcement. Program launch, participant pay, sanitation outputs, displacement effects, and housing outcomes require implementation records.",
  },
  {
    id: "NA-2026-07-28-043",
    publishedAt: "2026-07-28",
    title: "Governor Newsom expands statewide partnerships with additional cities to clean up encampments on highways",
    publisher: "Governor of California",
    geography: "California statewide",
    county: "California",
    topic: "Highway encampments · State-local agreements · Enforcement and services",
    articleType: "reporting",
    sourceUrl:
      "https://www.gov.ca.gov/2026/07/28/governor-newsom-expands-statewide-partnerships-with-additional-cities-to-clean-up-encampments-on-highways/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Government announcement describing agreements and program activity. Cleanup counts and service contacts do not by themselves establish permanent-housing placements or retention.",
  },
];


export const NEWS_ARCHIVE_COUNTIES = Array.from(
  new Set(NEWS_ARCHIVE.map((item) => item.county)),
).sort();

export const NEWS_ARCHIVE_ARTICLE_TYPES: NewsArticleType[] = [
  "reporting",
  "analysis",
  "commentary",
  "documentary",
];

export function newsArchiveMonthKey(item: NewsArchiveItem): string {
  return item.publishedAt.slice(0, 7); // YYYY-MM
}

export function formatNewsArchiveMonth(monthKey: string): string {
  const [y, m] = monthKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
    new Date(y, m - 1, 1),
  );
}
