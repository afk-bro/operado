# AGENTS.md

# Work Management System — Project Instructions

## 1. Project Overview

Work Management System is a personal productivity and workplace information management application.

The primary objective is to simplify the management of workplace information by transforming spreadsheets, documents, and operational data into structured, searchable, editable interfaces.

The initial focus is Excel workbook importing and data management.

The long-term vision is a modular application that centralizes workplace information and provides tools to manage, organize, analyze, and interact with operational data.

This is intended to become a polished, professional software application rather than a basic personal utility.

## 2. Development Philosophy

Development should prioritize:

- Professional UI/UX.
- Clean, maintainable architecture.
- Modular and reusable components.
- Strong TypeScript practices.
- Data integrity and reliability.
- Consistent design patterns.
- Scalability without unnecessary complexity.
- Good documentation.

Avoid premature optimization and unnecessary abstractions.

Do not introduce additional technologies, dependencies, or architectural complexity without a clear reason.

Work incrementally. Complete and verify one logical task before moving to the next.

Do not make large, unrelated changes without explicit approval.

## 3. Technology Stack

The approved initial technology stack is:

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Application framework |
| React | UI development |
| TypeScript | Programming language |
| Tailwind CSS | Styling |
| shadcn/ui | UI component system |
| Lucide | Icons |
| AG Grid Community | Interactive data tables |
| Supabase | PostgreSQL database and file storage |
| ExcelJS | Excel workbook processing |
| Zod | Data validation |
| Vercel | Application hosting |
| pnpm | Package management |

Development environment:

- Windows with WSL2.
- Ubuntu Linux.
- VS Code connected through WSL.
- Git for version control.

Do not add Supabase, ExcelJS, or Zod integrations until their respective development stages.

## 4. Application Architecture

Use a feature-oriented architecture.

Keep application-wide components separate from feature-specific components.

Current planned structure:

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
│
├── features/
│   └── spreadsheets/
│       ├── components/
│       ├── hooks/
│       ├── lib/
│       └── types/
│
├── hooks/
├── lib/
└── types/
```

Architecture guidelines:

- `app/`: Next.js routing, layouts, and pages.
- `components/ui/`: shadcn/ui components.
- `components/layout/`: Application shell, sidebar, navigation, and headers.
- `components/shared/`: Reusable application components.
- `features/`: Independent application features.
- `lib/`: Shared utilities and integrations.
- `hooks/`: Shared React hooks.
- `types/`: Shared TypeScript definitions.

Keep business logic outside presentation components wherever practical.

Use Server Components by default. Introduce Client Components only when interactivity or browser APIs require them.

## 5. Initial Product Scope

The first major feature is spreadsheet management.

Expected functionality:

1. Upload Excel workbooks.
2. Read and inspect workbook contents.
3. Identify worksheets, columns, and data types.
4. Validate imported information.
5. Transform spreadsheet data into structured records.
6. Display information in an interactive table.
7. Search, sort, filter, and edit records.
8. Persist information in PostgreSQL.
9. Export modified information back to Excel.

Important architectural principle:

**Excel is an import/export format, not the primary database.**

Supabase PostgreSQL will eventually serve as the source of truth for structured application data.

Preserve original uploaded workbooks so imported information can be traced back to its source.

Do not assume every uploaded spreadsheet has the same structure. The import system should eventually support different workbook formats and column configurations.

## 6. UI/UX Standards

The application should have a modern, professional business-software aesthetic.

Design priorities:

- Clean and minimal interface.
- Neutral colour palette.
- Consistent spacing and typography.
- Clear visual hierarchy.
- Intuitive navigation.
- Responsive layouts.
- Accessible interactions.
- Consistent component behaviour.

Use shadcn/ui as the primary component foundation.

Use Lucide icons consistently.

Use Tailwind CSS for styling.

Avoid:

- Excessive colours and gradients.
- Unnecessary animations.
- Cluttered interfaces.
- Inconsistent spacing.
- Oversized headings.
- Decorative elements that reduce usability.

Prioritize usability and information density, particularly for spreadsheet and data-management interfaces.

## 7. Coding Standards

### TypeScript

- Use TypeScript throughout the application.
- Avoid `any` wherever possible.
- Define explicit interfaces and types for application data.
- Keep shared types centralized.
- Use Zod for runtime validation where appropriate.

### React and Next.js

- Prefer functional components.
- Use Server Components by default.
- Keep components focused and reusable.
- Avoid unnecessary client-side state.
- Follow Next.js App Router conventions.
- Keep data access and business logic separated from UI components.

### Styling

- Use Tailwind CSS.
- Prefer existing shadcn/ui components.
- Avoid unnecessary custom CSS.
- Maintain consistent design tokens.
- Do not introduce additional styling frameworks.

### Dependencies

- Use pnpm for package management.
- Avoid installing dependencies for functionality that can be implemented cleanly with existing tools.
- Keep dependencies up to date when practical.

## 8. Data Management Principles

Data integrity is a priority.

- Validate information before database insertion.
- Handle missing or malformed spreadsheet data.
- Preserve original source information.
- Avoid silently discarding imported data.
- Provide meaningful error messages.
- Keep database operations predictable.
- Design for future import/export compatibility.

Never expose database credentials, API keys, or secrets in client-side code.

Use environment variables for sensitive configuration.

## 9. Development Workflow

Follow this workflow when implementing changes:

1. Understand the existing codebase before modifying it.
2. Identify the specific task and expected outcome.
3. Propose an implementation approach for significant changes.
4. Make focused, incremental changes.
5. Follow existing architectural and styling conventions.
6. Run relevant linting, type checks, and tests.
7. Fix errors introduced by the changes.
8. Summarize what changed and any remaining issues.

Do not:

- Rewrite working code unnecessarily.
- Modify unrelated files.
- Introduce speculative features.
- Install dependencies without justification.
- Change established architecture without explaining why.

Ask for clarification when requirements are ambiguous or a decision could materially affect the architecture.

## 10. Current Development Status

### Completed

- [x] Created initial README.md.
- [x] Installed development prerequisites in WSL2 Ubuntu.
- [x] Configured Git.
- [x] Connected VS Code to WSL2.
- [x] Initialized Next.js application.
- [x] Initialized Git repository.
- [x] Installed and configured shadcn/ui.
- [x] Installed AG Grid Community.
- [x] Established initial feature-oriented folder structure.

### Current Stage

Application foundation and UI architecture.

### Next Priorities

1. Design the application shell.
2. Implement sidebar navigation.
3. Establish typography, spacing, colours, and design tokens.
4. Build the initial dashboard.
5. Establish reusable layout components.
6. Begin spreadsheet import functionality.

Do not jump ahead to database integration or spreadsheet processing until the initial application foundation is established.

## 11. Working With the Project Owner

The project is being developed incrementally with a strong emphasis on understanding architectural decisions.

The project owner prefers:

- One development step at a time.
- Concise explanations.
- Clear instructions.
- Explicit installation commands.
- Understanding the purpose of significant architectural decisions.
- Professional implementation over rushing features.

When providing instructions, focus on the immediate next step rather than presenting a large list of future tasks.

Explain important decisions briefly, but avoid unnecessary technical explanations.

Do not assume approval for major architectural changes or additional dependencies.