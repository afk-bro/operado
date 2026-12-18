# opero

A personal work management application designed to organize, manage, and interact with workplace information through a centralized interface.

The application aims to simplify working with spreadsheets, documents, and operational data by transforming them into structured, searchable, and editable interfaces.

## Project Goals

- Import and process Excel workbooks.
- Transform spreadsheet data into user-friendly interfaces.
- View, search, filter, and edit imported information.
- Maintain structured records in a centralized database.
- Export modified information back into Excel.
- Build a modular foundation for additional workplace management tools.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | UI development |
| TypeScript | Programming language |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| AG Grid | Data tables |
| Supabase | Database and file storage |
| ExcelJS | Excel processing |
| Zod | Data validation |
| Vercel | Deployment |

## Project Structure

```text
work-management-system/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── lib/
│   ├── hooks/
│   └── types/
├── README.md
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (LTS)
- pnpm
- Supabase account

### Installation

```bash
git clone <repository-url>
cd work-management-system
pnpm install
pnpm dev
```

Open http://localhost:3000 to access the application.

## Development Roadmap

- [ ] Initialize application and project structure.
- [ ] Establish UI design system.
- [ ] Configure Supabase.
- [ ] Implement Excel file uploads.
- [ ] Implement Excel data extraction and validation.
- [ ] Build interactive data tables.
- [ ] Implement data editing and persistence.
- [ ] Implement Excel export functionality.

## Development Principles

- Maintain modular, reusable components.
- Use TypeScript throughout the application.
- Prioritize clean, maintainable architecture.
- Validate imported data before database insertion.
- Preserve original uploaded files.
- Prioritize usability and consistency in the interface.

## License

Private project. Not intended for public distribution.
