// Architectural note:
// We use a normalized board structure to minimize re-renders and enable
// efficient immutable updates. Columns only store `cardIds`, and the actual
// card data lives in a dictionary. This avoids copying whole card objects
// when reordering cards and keeps selectors focused on small slices.

export type CardId = string;
export type ColumnId = string;

export interface Card {
  id: CardId;
  name: string;
  role: string;
  phone?: string;
  stars?: number; // lightweight rating to mimic UI
}

export interface Column {
  id: ColumnId;
  title: string;
  cardIds: CardId[];
}

export interface BoardState {
  cards: Record<CardId, Card>;
  columns: Record<ColumnId, Column>;
  columnOrder: ColumnId[];
  isOnline: boolean;
}

export interface BoardActions {
  moveWithinColumn: (columnId: ColumnId, from: number, to: number) => void;
  moveAcrossColumns: (
    sourceColumnId: ColumnId,
    destColumnId: ColumnId,
    cardId: CardId,
    destIndex: number
  ) => void;
  setOnline: (online: boolean) => void;
}
