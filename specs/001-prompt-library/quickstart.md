# Quick Start Guide: AI Prompt Management Library

**Date**: 2025-11-05 | **Phase**: 1 (Design)

This guide walks through setting up the development environment and running the prompt library locally.

## Prerequisites

- Node.js 18+ and npm (already installed, based on existing package-lock.json)
- Git (for version control)
- A code editor (VS Code recommended)
- Modern web browser (Chrome, Firefox, Safari, or Edge)

## Project Already Configured

The repository already has all dependencies and configuration in place:
- ✓ Next.js 15.5.3 installed
- ✓ React 19.1.0 configured
- ✓ Tailwind CSS 4 set up
- ✓ shadcn/ui components available
- ✓ Playwright for E2E testing configured
- ✓ ESLint configured
- ✓ TypeScript strict mode enabled

## Local Development Setup

### 1. Install Dependencies

If not already installed:

```bash
npm install
```

This installs all packages from package.json including:
- Next.js 15.5.3
- React 19.1.0
- Tailwind CSS 4
- shadcn/ui components
- Playwright for testing

### 2. Start Development Server

```bash
npm run dev
```

Output:
```
> prompt-library@0.1.0 dev
> next dev --turbopack

  ▲ Next.js 15.5.3
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
```

Open http://localhost:3000 in your browser.

The app will hot-reload as you make changes.

### 3. Project Structure to Create

Create the following directories and files in `src/`:

```
src/
├── app/
│   ├── page.tsx                    # Main page (create)
│   ├── layout.tsx                  # Update existing
│   └── globals.css                 # Update existing
│
├── components/
│   ├── PromptLibrary.tsx           # Main container
│   ├── SearchBar.tsx               # Search input
│   ├── TagFilter.tsx               # Tag buttons
│   ├── PromptList.tsx              # List display
│   ├── PromptCard.tsx              # Card component
│   └── PromptDetail.tsx            # Detail view
│
├── lib/
│   ├── storage.ts                  # localStorage service
│   ├── prompts.ts                  # Business logic
│   ├── seedData.ts                 # Pre-seeded data
│   └── utils.ts                    # Utilities
│
├── hooks/
│   ├── usePrompts.ts               # Prompts state hook
│   └── useFilters.ts               # Filters state hook
│
└── types/
    └── index.ts                    # TypeScript types
```

## Implementation Checklist

### Phase 1: Core Data & Hooks

- [ ] Create `src/lib/seedData.ts` with 15-20 IT prompts
- [ ] Create `src/lib/storage.ts` for localStorage operations
- [ ] Create `src/lib/prompts.ts` for filtering logic
- [ ] Create `src/hooks/usePrompts.ts` hook
- [ ] Create `src/hooks/useFilters.ts` hook
- [ ] Create `src/types/index.ts` with types

### Phase 2: UI Components

- [ ] Create `src/components/PromptLibrary.tsx` (main container)
- [ ] Create `src/components/SearchBar.tsx`
- [ ] Create `src/components/TagFilter.tsx`
- [ ] Create `src/components/PromptList.tsx`
- [ ] Create `src/components/PromptCard.tsx`
- [ ] Create `src/components/PromptDetail.tsx`

### Phase 3: Pages & Integration

- [ ] Create `src/app/page.tsx` (main page)
- [ ] Update `src/app/layout.tsx` with root layout
- [ ] Update `src/app/globals.css` with Tailwind imports

### Phase 4: Testing

- [ ] Create `tests/e2e/library.spec.ts` (search tests)
- [ ] Create `tests/e2e/filters.spec.ts` (tag filter tests)
- [ ] Create `tests/e2e/viewing.spec.ts` (viewing tests)

## Running the Application

### Development Mode

```bash
npm run dev
```

- Hot-reload enabled
- Console logs visible
- Slower performance (but easier debugging)

### Production Build

```bash
npm run build
```

Creates optimized build in `.next/` directory.

### Preview Production Build

```bash
npm run build
npm run preview
```

Starts production server (simulates deployment).

### Run Linting

```bash
npm run lint
```

Checks code style and TypeScript issues.

## Testing

### Run E2E Tests

```bash
npx playwright test
```

Runs all tests in `tests/e2e/` directory.

### Run Specific Test File

```bash
npx playwright test tests/e2e/library.spec.ts
```

### Run Tests in UI Mode

```bash
npx playwright test --ui
```

Opens interactive test runner in browser.

### Debug Test

```bash
npx playwright test --debug
```

Step through test execution.

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Edit code** in `src/` directory
3. **Browser auto-reloads** (hot-reload)
4. **Check console** for errors (http://localhost:3000 → F12 → Console)
5. **Test in browser** (manual testing for POC)
6. **Run E2E tests**: `npx playwright test`
7. **Lint before commit**: `npm run lint`

## File Editing Tips

### TypeScript Strict Mode
- Use explicit types for all functions
- Import types from `src/types/`
- Use `interface` for objects, `type` for unions

### React Best Practices
- Use functional components with hooks
- `use 'use client'` at top of interactive components
- Keep Server Components by default (App Router philosophy)
- Use custom hooks for state logic

### Tailwind CSS
- Use utility classes directly in JSX
- Common: `flex`, `gap-4`, `p-4`, `rounded`, `bg-white`, `border`
- Responsive: `md:flex`, `lg:grid`, `sm:text-sm`
- Documentation: https://tailwindcss.com/docs

### shadcn/ui
- Pre-styled components ready to use
- Import from `@/components/ui/`
- Example: `import { Button } from '@/components/ui/button'`
- Add new components: `npx shadcn-ui@latest add button`

## Debugging

### Browser DevTools (F12)
- Console tab: JavaScript errors and logs
- Elements tab: Inspect HTML
- Application tab: View localStorage data
  - Path: Application → Local Storage → http://localhost:3000
  - Key: `"prompt-library"`

### Next.js Dev Server
- Terminal shows rebuild logs
- Errors appear in console and in-browser overlay

### React DevTools
- Install React DevTools browser extension
- Inspect component props and state
- Track hook changes in real-time

## Common Issues

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows (then taskkill)
```

### localStorage Not Persisting
- Check browser privacy mode (auto-deletes storage)
- Check Application → Storage → Clear Site Data
- Verify key is `"prompt-library"` in code

### TypeScript Errors
- Run `npm run lint` to see all errors
- Check `tsconfig.json` for strict settings
- Add explicit return types to functions

### Hot-Reload Not Working
- Hard refresh browser: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
- Restart dev server: `npm run dev`

## Environment Variables (Optional)

Create `.env.local` for local development (not checked into git):

```
# Example (not needed for POC):
# NEXT_PUBLIC_API_URL=http://localhost:3000
```

The `NEXT_PUBLIC_` prefix makes variables available in browser.

## Next Steps

1. ✓ Set up development environment (this guide)
2. → Implement core data structures and hooks
3. → Build UI components
4. → Integrate and test
5. → Run E2E tests
6. → Deploy or prepare for production

## Additional Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com
- **TypeScript**: https://www.typescriptlang.org/docs
- **Playwright**: https://playwright.dev

## Support

For issues or questions:
1. Check error message in browser console (F12)
2. Check Next.js terminal output
3. Run `npm run lint` to catch TypeScript issues
4. Review code against contract definitions in `specs/001-prompt-library/contracts/`

---

**Ready to start development! Begin with Phase 1: Core Data & Hooks.**
