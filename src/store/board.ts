"use client";

// Rationale:
// Zustand + Immer gives us a small, fast global store with ergonomic
// immutable updates. We keep board state normalized (cards map + column cardIds)
// to avoid O(n) object copies when reordering/moving cards.

import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { BoardState, BoardActions, ColumnId, CardId, Card } from "@/types/board";

// Seed data closely matching the reference video labels
const initialCards: Record<CardId, Card> = {
  c1: { id: "c1", name: "Beatrice Barista", role: "Roaster", phone: "+1-444-222-1111", stars: 3 },
  c2: { id: "c2", name: "Rita Roastinghouse", role: "Roaster", phone: "+1-333-666-5555", stars: 2 },
  c3: { id: "c3", name: "Gerard Guatemala", role: "Roaster", phone: "+1-777-888-9999", stars: 2 },
  c4: { id: "c4", name: "Barry Black", role: "Roaster", phone: "+1-777-555-7777", stars: 1 },
  c5: { id: "c5", name: "Larry Liquid", role: "Roaster", phone: "+1-888-555-5555", stars: 1 },
  c6: { id: "c6", name: "Abigail Affogato", role: "Roaster", phone: "+1-555-555-5555", stars: 4 },
  c7: { id: "c7", name: "Maggie Milk", role: "Roaster", phone: "+1-999-555-5555", stars: 3 },
  c8: { id: "c8", name: "Maxwell Macchiato", role: "Roaster", phone: "+1-555-5555", stars: 3 },
  c9: { id: "c9", name: "Pam Pourover", role: "Roaster", phone: "+1-555-333-5555", stars: 2 },
  c10: { id: "c10", name: "Candice Cafe", role: "Roaster", phone: "+1-777-333-1111", stars: 3 },
  c11: { id: "c11", name: "Donnie Drip", role: "Roaster", phone: "+1-555-777-5555", stars: 4 },
};

const initialColumns: Record<ColumnId, { id: ColumnId; title: string; cardIds: CardId[] }> = {
  colNew: { id: "colNew", title: "New", cardIds: ["c1", "c2", "c3", "c4", "c5"] },
  colQual: { id: "colQual", title: "Initial Qualification", cardIds: [] },
  colFirst: { id: "colFirst", title: "First Interview", cardIds: ["c6", "c7", "c8", "c9"] },
  colSecond: { id: "colSecond", title: "Second Interview", cardIds: ["c10", "c11"] },
  colContract: { id: "colContract", title: "Contract Proposal", cardIds: [] },
};

type Store = BoardState & BoardActions;

export const useBoardStore = create<Store>()(
  immer((set) => ({
    cards: initialCards,
    columns: initialColumns,
    columnOrder: ["colNew", "colQual", "colFirst", "colSecond", "colContract"],
    isOnline: true,

    // Reorder within the same column using immutable array manipulation.
    moveWithinColumn: (columnId, from, to) =>
      set((state) => {
        const ids = state.columns[columnId].cardIds;
        const [moved] = ids.splice(from, 1);
        ids.splice(to, 0, moved);
        state.columns[columnId].cardIds = [...ids];
      }),

    // Move a card from source column to dest column at target index.
    moveAcrossColumns: (sourceColumnId, destColumnId, cardId, destIndex) =>
      set((state) => {
        const srcIds = state.columns[sourceColumnId].cardIds;
        const dstIds = state.columns[destColumnId].cardIds;
        const srcIndex = srcIds.indexOf(cardId);
        if (srcIndex !== -1) {
          srcIds.splice(srcIndex, 1);
        }
        dstIds.splice(destIndex, 0, cardId);
        state.columns[sourceColumnId].cardIds = [...srcIds];
        state.columns[destColumnId].cardIds = [...dstIds];
      }),

    setOnline: (online) => set((s) => void (s.isOnline = online)),
  }))
);

// Selectors for performance: subscribe components to the smallest slice needed.
export const useIsOnline = () => useBoardStore((s) => s.isOnline);
export const useColumnOrder = () => useBoardStore((s) => s.columnOrder);
export const useColumnById = (id: ColumnId) =>
  useBoardStore((s) => s.columns[id]);
export const useCardById = (id: CardId) => useBoardStore((s) => s.cards[id]);
