# Bay Evidence Accessibility Standard

Bay Evidence should be usable by residents, researchers, journalists, public employees, advocates, and people navigating crisis conditions on low-cost devices and assistive technology.

## Baseline requirements

- semantic page landmarks;
- one logical primary heading per page;
- hierarchical headings;
- keyboard-operable controls;
- visible focus states;
- meaningful labels and validation errors;
- state represented with text or symbols in addition to color;
- adequate contrast;
- reduced-motion support;
- meaningful external-link text;
- accessible tables and mobile alternatives;
- screen-reader announcements for dynamic result counts where appropriate.

## Forms

Community-input and future search forms must:

- associate labels with controls;
- identify required fields;
- provide actionable errors;
- preserve entered values after validation failure;
- avoid unnecessary cognitive load;
- not require account creation for basic public contribution;
- expose privacy and safety rules before submission.

## Data tables

Large evidence tables should include:

- proper table headings;
- clear column names;
- a caption or nearby explanation of the table's purpose;
- horizontal overflow behavior when necessary;
- a card/list alternative when table density becomes unusable on narrow screens.

## Status communication

Evidence state, freshness, quality, community status, and help-resource verification must not rely on color alone.

Use explicit text such as:

- VERIFIED
- PENDING REVIEW
- PARTIAL DIRECTORY
- METHOD BREAK
- SOURCE NEEDED

## Language

Use plain explanations around technical concepts without removing methodological precision.

Avoid language that reduces people to categories such as “the homeless.” Prefer precise descriptions of populations, systems, programs, or conditions.

## Testing

Before major releases, test:

- keyboard-only navigation;
- focus order;
- mobile zoom and reflow;
- screen-reader labeling for forms and dialogs;
- color contrast;
- reduced-motion preference;
- dynamic result announcements;
- table usability at narrow widths.

Automated accessibility testing is useful but is not a substitute for manual keyboard and screen-reader review.
