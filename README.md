# Save the Children — Official NGO Website (Prototype)

A complete, responsive, multi-page website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, `lucide-react`, and `react-icons`.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Editing Content & Replacing Placeholders

All editable copy, statistics, navigation items, program details, stories, resources, contact information, team profiles, and legal draft text are centralized in:

- `src/data/content.ts`

Before publishing publicly, replace every item marked **`PLACEHOLDER`**:
1. Statistics in `HOME_STATS` and `PROGRAM_DETAILS` impact counters.
2. Registration number, office address, phones, emails, and safeguarding helpline in `SITE_INFO` and `REGIONAL_OFFICES`.
3. Bank transfer details in `DONATION_DATA.bankDetails` and connect a real PCI-compliant payment gateway on `src/pages/DonatePage.tsx`.
4. Allocation breakdown (`85/8/7`) with audited figures.
5. Legal pages (`LEGAL_DOCS`) reviewed by qualified legal counsel.
6. Confirm authorization for use of the Save the Children name, emblem, and photography.
