# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Help Me Pray is a Next.js 15 application that generates personalized Christian prayers using OpenAI. Users can customize prayers based on denomination, church father, and length.

## Development Commands

- `npm run dev` - Start development server with Turbopack at http://localhost:3000
- `npm run build` - Build production bundle with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

### Server Actions Pattern
The app uses Next.js server actions for form handling. The `getResponse` function in `src/actions.ts` is a server action that:
- Accepts FormData from the client-side form
- Constructs prompts based on user selections (denomination/church father, prayer length)
- Will call OpenAI API (currently commented out)

### Client-Server Boundary
- `GeneratePrayer` component (client component) handles form state and UI
- Uses `useActionState` hook to manage server action state and pending status
- Form submissions automatically invoke the server action

### UI Components
The app uses shadcn/ui components built on Radix UI primitives:
- All UI components in `src/components/ui/` follow shadcn conventions
- Uses Tailwind CSS v4 for styling
- Utility function in `src/lib/utils.ts` combines Tailwind classes with `clsx` and `tailwind-merge`

### OpenAI Integration
- OpenAI client configured in `src/config/openai.ts`
- Requires `OPENAI_API_KEY` environment variable in `.env`
- API call currently commented out in `src/actions.ts`

### Path Aliases
TypeScript configured with `@/*` alias pointing to `src/*`