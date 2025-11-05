# API Contracts: AI Prompt Management Library

**Date**: 2025-11-05 | **Phase**: 1 (Design)

This directory contains the interface contracts for the prompt library implementation.

## Files

### types.ts
TypeScript interfaces defining core data structures:
- `Prompt` - Main prompt entity
- `Tag` - Category label derived from prompts
- `PromptLibraryStorage` - localStorage JSON structure
- `UsePromptsReturn` - Custom hook return type
- `UseFiltersReturn` - Custom hook return type

### services.ts
Service interfaces defining business logic contracts:
- `IStorageService` - localStorage persistence operations
- `IPromptService` - Prompt filtering and validation logic
- UI component prop types (SearchBarProps, TagFilterProps, etc.)

## Usage

Import types in component and hook files:

```typescript
import type { Prompt, Tag, UsePromptsReturn } from '@/contracts/types'
import type { IPromptService } from '@/contracts/services'
```

## Implementation Notes

- All services are defined as interfaces (contracts)
- Services should be implemented in `src/lib/` directory
- React hooks implement the hook contracts from types.ts
- Components receive props matching the contract interfaces

## No Backend API

This is a client-side only application. All contracts are for internal component/hook communication and localStorage persistence.
