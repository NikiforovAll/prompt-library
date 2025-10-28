<!--
Sync Impact Report
==================
Version Change: Initial → 1.0.0
Modified Principles: N/A (initial creation)
Added Sections: All sections (initial creation)
Removed Sections: N/A
Templates Requiring Updates:
  ✅ plan-template.md - Reviewed, aligns with POC simplicity principle
  ✅ spec-template.md - Reviewed, aligns with user-centric testing approach
  ✅ tasks-template.md - Reviewed, aligns with incremental delivery principle
Follow-up TODOs: None
-->

# Prompt Library Constitution

## Core Principles

### I. POC Simplicity & Speed
This is a proof-of-concept application prioritizing rapid validation over production-ready architecture. All technical decisions MUST favor simplicity and speed to market. Features are implemented with minimal infrastructure: browser storage over databases, seeded data over migrations, client-side logic over API layers. Trade-offs that reduce complexity are acceptable and encouraged. The goal is demonstrating core value quickly, not building production systems.

**Rationale**: POCs exist to validate assumptions and gather feedback. Over-engineering at this stage wastes time and creates technical debt that may never see production use.

### II. Modern UI Standards
User interface MUST follow contemporary design patterns using Shadcn components and Tailwind CSS. Visual design should feel familiar and professional without custom design work. Component composition over custom CSS. Accessibility basics (semantic HTML, keyboard navigation, ARIA where needed) are non-negotiable even in POC state. Responsive design for desktop and tablet viewports is required; mobile optimization is secondary.

**Rationale**: Users evaluate POCs based on perceived quality. A modern, accessible UI builds credibility even when underlying architecture is simplified.

### III. Client-First Architecture
All business logic, state management, and data persistence MUST occur in the browser. No backend services, no API calls, no server-side rendering beyond Next.js defaults. Use React hooks for state, browser localStorage for persistence, and client-side routing for navigation. This constraint forces simplicity and eliminates deployment complexity.

**Rationale**: Backend infrastructure adds setup time, deployment complexity, and maintenance burden inappropriate for POC validation. Client-first architecture enables instant deployment and simpler iteration cycles.

### IV. Seeded Data & Realistic Examples
Application MUST ship with meaningful seeded data demonstrating real-world usage patterns. Sample prompts should span multiple categories, demonstrate the folder hierarchy, include realistic tags and metadata, and showcase search capabilities. Users should find immediate value without creating content first.

**Rationale**: Empty state is the enemy of POC validation. Seeded data lets users experience the value proposition immediately and provides concrete examples of intended usage.

### V. Incremental Feature Delivery
Features are delivered in priority order as independently testable user stories. Each story MUST be demonstrable on its own and add clear user value. MVP is the smallest set of features that meaningfully demonstrates the core value proposition. Additional features are gated behind validation of prior work. No speculative features or "nice-to-have" additions until core value is validated.

**Rationale**: POCs fail when scope expands faster than validation occurs. Incremental delivery enables rapid pivots based on user feedback and prevents overinvestment in unvalidated directions.

## Technical Constraints

### Technology Stack (Fixed)
- **Framework**: Next.js 15.5.3 with App Router
- **UI Library**: React 19.1.0
- **Component System**: Shadcn (class-variance-authority, clsx, tailwind-merge, lucide-react)
- **Styling**: Tailwind CSS 4.x
- **Type Safety**: TypeScript 5.x
- **Storage**: Browser localStorage API only
- **Deployment**: Static export or Vercel (no server runtime dependencies)

### Forbidden Complexity
The following are explicitly FORBIDDEN in this POC:
- Backend APIs or server-side business logic
- Database systems (PostgreSQL, MongoDB, etc.)
- Authentication/authorization systems
- Real-time synchronization or WebSocket connections
- State management libraries beyond React hooks (Redux, Zustand, etc.)
- Build tool customization beyond Next.js defaults
- Custom webpack/babel configuration
- Testing infrastructure (unit tests, integration tests, E2E tests) unless explicitly requested

**Justification**: Each forbidden item adds complexity that delays validation. They may be appropriate for production systems but are premature for POC validation.

## Development Workflow

### Code Organization
- **App Router Structure**: Use Next.js 15 app directory conventions
- **Components**: Place reusable UI components in `components/` directory using Shadcn patterns
- **Utils**: Helper functions and utilities in `lib/` directory
- **Types**: TypeScript definitions colocated with implementation or in shared `types/` directory
- **Public Assets**: Static resources in `public/` directory
- **Seeded Data**: Sample content in dedicated `data/` or `lib/seed-data.ts` file

### UI Development Standards
- Use Shadcn components as base building blocks
- Follow Tailwind utility-first patterns (avoid custom CSS files)
- Maintain consistent spacing scale (Tailwind defaults)
- Use lucide-react for iconography
- Implement dark mode only if trivial with Tailwind CSS variables
- Keep component files focused (<200 lines) and single-responsibility

### Data Handling Patterns
- Use `localStorage.setItem()` and `localStorage.getItem()` directly (no wrapper libraries)
- Store data as JSON strings with `JSON.stringify()` and `JSON.parse()`
- Implement simple error handling for localStorage quota exceeded
- Seed initial data on first load (check for existence key)
- Use React `useState` + `useEffect` for localStorage synchronization
- No data migration strategies needed (POC can reset data)

## Governance

### Amendment Process
Constitution changes MUST be documented with version bumps following semantic versioning:
- **MAJOR**: Fundamental principle changes (e.g., allowing backend infrastructure)
- **MINOR**: New principles or constraint additions
- **PATCH**: Clarifications, typo fixes, non-semantic improvements

### Compliance Verification
All feature implementations MUST align with constitution principles:
- **Design Phase**: Verify feature can be implemented within Client-First Architecture
- **Implementation Phase**: Ensure no forbidden complexity is introduced
- **Review Phase**: Confirm POC simplicity maintained and no scope creep

### Complexity Justification
Any deviation from core principles MUST be documented with:
1. **Specific problem** the complexity solves
2. **Simpler alternatives** considered and why they were insufficient
3. **Impact assessment** on POC validation timeline
4. **Rollback plan** if added complexity doesn't provide value

### Transition to Production
When POC is validated and production development begins, a NEW constitution MUST be created. This constitution is explicitly scoped to POC phase and is NOT designed to scale to production. Production constitution should reference this document as historical context but establish new principles appropriate for production systems.

**Version**: 1.0.0 | **Ratified**: 2025-10-28 | **Last Amended**: 2025-10-28
