# Kanban Board — Frontend Technical Assessment

Live demo: https://kanban-board-nine-orcin.vercel.app/
Repository: https://github.com/braindead21/kanban-board.git

This single-screen Kanban is built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Zustand with Immer. Drag-and-drop is provided by `@hello-pangea/dnd`. The goal was to match the layout and interaction feel of the provided reference while keeping the codebase small, intentional, and easy to reason about.

## Overview

The board contains five workflow columns — New, Initial Qualification, First Interview, Second Interview, and Contract Proposal. Cards can be reordered within a column and moved across columns using drag-and-drop. Styling is Tailwind-based with compact typographic hierarchy, task counts in headers, subtle shadows, transitions, and hover states. A global toast provider keeps feedback lightweight and consistent.

## Global State and Data Model

State is managed globally with **Zustand** and updated immutably via **Immer**. The data model is normalized: cards live in a dictionary keyed by ID; columns store only ordered `cardIds`; and `columnOrder` determines the rendered sequence of columns. This structure was chosen for global consistency, predictable updates, and performance. Moving a card becomes a clear array operation (remove from source, insert into destination) without cloning entire card objects, which reduces unnecessary re-renders. Components subscribe to narrow selectors so unrelated changes don’t cascade through the tree.

## Offline Guard (Logic)

The app actively listens to browser `online` and `offline` events and reflects connectivity through a global `isOnline` flag. When the user goes offline, drag-and-drop is immediately disabled; drag attempts are intercepted at the gesture start and prevented; and a toast message is shown — “Connection lost: Action disabled.” The board visually communicates a locked state by dimming. Network listeners are registered in a dedicated hook and cleaned up on unmount to avoid memory leaks and keep lifecycle management tidy.

## Drag Handling

`DragDropContext` delegates the end of a gesture to either an in-column reorder or a cross-column move. Because state is normalized, both paths are simple index updates on arrays, and Immer ensures the changes remain immutable and predictable.

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production Build and Deploy

1. Create a GitHub repository and push this folder:
	 ```bash
	 git init
	 git add -A
	 git commit -m "feat: kanban board with offline guard"
	 git branch -M main
	 git remote add origin <YOUR_REPO_URL>
	 git push -u origin main
	 ```
The project builds successfully with `next build` and runs in production mode on Vercel. The live deployment is linked at the top.

## Files

- [src/store/board.ts](src/store/board.ts)
- [src/hooks/useNetworkStatus.ts](src/hooks/useNetworkStatus.ts)
- [src/components/Providers.tsx](src/components/Providers.tsx)
- [src/components/Kanban.tsx](src/components/Kanban.tsx)
- [src/components/Column.tsx](src/components/Column.tsx)
- [src/components/Card.tsx](src/components/Card.tsx)
- [src/app/page.tsx](src/app/page.tsx)

## Notes on Engineering Quality

Immutable updates via Immer; listeners attached once and cleaned on unmount; normalized state + selector-based subscriptions keep re-renders focused; and UI polish includes column counts, spacing, shadows, hover states, and restrained transitions.

On tooling: AI assistants were used as productivity aids for boilerplate and syntax. All logic and architectural decisions—data normalization, offline behavior, state transitions—were implemented intentionally. In-code comments describe the rationale behind key choices.

Thanks for reviewing this submission.
