# Kanban Board — Frontend Assessment

Single-screen Kanban built with Next.js App Router, Zustand (with Immer), and `@hello-pangea/dnd`. Includes an Offline Guard that disables drag-and-drop and surfaces a toast when the user attempts to drag while offline.

## Tech Choices

- State management: **Zustand + Immer** — minimal, fast, with ergonomic immutable updates.
- Drag-and-drop: **@hello-pangea/dnd** — clean cross-column reordering with great accessibility.
- Styling: **Tailwind CSS** — quick iteration and consistent design tokens.
- Toasts: **react-hot-toast** — lightweight feedback system.

## Data Model (Why)

- Normalized structure to minimize re-renders and enable efficient updates:
	- `cards: Record<CardId, Card>` — all card data keyed by id.
	- `columns: Record<ColumnId, { id, title, cardIds: string[] }>` — columns hold only card ids.
	- `columnOrder: ColumnId[]` — ordered list of columns for rendering.
	- `isOnline: boolean` — global connectivity state.

This avoids copying whole card objects when reordering. Components subscribe to small slices via selectors, improving performance.

## Offline Guard (How)

- We listen to browser `online`/`offline` events in `src/hooks/useNetworkStatus.ts` and update `isOnline` in the store.
- Cards intercept `pointerdown` via `Card` and:
	- Prevent the gesture when offline.
	- Show a toast: "Connection lost: Action disabled".
- Draggable also sets `isDragDisabled={!isOnline}` for complete safety.
- The UI reflects offline mode with a dimmed board and a banner.

## Drag Handling (How)

- `KanbanBoard` wraps content in `DragDropContext` and handles `onDragEnd`:
	- Reorder within a column → `moveWithinColumn(columnId, from, to)`.
	- Move across columns → `moveAcrossColumns(srcId, dstId, cardId, destIndex)`.
- All updates are immutable and confined to the normalized arrays.

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

1. Create a GitHub repository and push this folder:
	 ```bash
	 git init
	 git add -A
	 git commit -m "feat: kanban board with offline guard"
	 git branch -M main
	 git remote add origin <YOUR_REPO_URL>
	 git push -u origin main
	 ```
2. Vercel: Import the repo and deploy (defaults work). The app uses Next.js 16 App Router and static rendering for the board page.

## File Map

- `src/store/board.ts` — Zustand store, actions, selectors.
- `src/hooks/useNetworkStatus.ts` — connectivity listener with cleanup.
- `src/components/Providers.tsx` — global `<Toaster />` provider.
- `src/components/Kanban.tsx` — `DragDropContext` orchestration.
- `src/components/Column.tsx` — droppable column container.
- `src/components/Card.tsx` — draggable card with offline guard.
- `src/app/page.tsx` — single-screen Kanban page.

## Notes on Engineering Quality

- Immutable updates via Immer (no direct mutation of state objects exposed to components).
- Clean lifecycle management: listeners attached once and cleaned on unmount.
- Performance: normalized data + slice selectors + `React.memo` for `Card`.
- UI polish: spacing, headers, counters, shadows, and subtle transitions echo the reference video.
