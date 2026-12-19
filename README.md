# Operado

Operado is a mobile-first workplace information app for building operators. It helps operators find a building, look up its contractors and services, and maintain contact information from a phone or desktop.

## Product direction

- Buildings are the primary way to navigate the app.
- Contractors can serve multiple buildings.
- Contractor and contact details should be reusable; services and notes can be specific to a building.
- Existing Excel workbooks are an import source. Daily use should not require navigating worksheet tabs.
- Phone use is a first-class requirement: prioritize readable layouts, touch-friendly controls, quick search, and simple editing.

## Current stage

The project is establishing its application foundation and core workflow. The UI currently has a basic app shell and placeholder routes. Database and Excel integrations are planned after the building and contractor records are defined.

## Technology

| Technology | Purpose |
|---|---|
| Next.js App Router | Application framework |
| React and TypeScript | UI and application code |
| Tailwind CSS and shadcn/ui | Styling and components |
| Lucide | Icons |
| AG Grid Community | Data tables where appropriate |
| Supabase | Planned database and file storage |
| ExcelJS | Planned workbook import and export |
| Zod | Planned runtime validation |
| pnpm | Package management |

## Repository layout

```text
.
├── README.md
└── opero/
    ├── AGENTS.md
    ├── public/
    ├── src/
    │   ├── app/
    │   ├── components/
    │   ├── features/
    │   ├── hooks/
    │   ├── lib/
    │   └── types/
    ├── package.json
    └── pnpm-lock.yaml
```

## Getting started

From the repository root:

```bash
cd opero
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Development principles

- Build and review one focused slice at a time.
- Design phone workflows first, then extend them for larger screens.
- Keep business logic out of presentation components where practical.
- Use Server Components by default and add client-side behavior only when needed.
- Preserve source workbook data during future imports.
- Avoid adding dependencies or integrations before the relevant product stage.

The detailed contributor and agent guidance is in [`opero/AGENTS.md`](opero/AGENTS.md).
