"use client";

// Drag orchestration:
// We use @hello-pangea/dnd because it simplifies cross-column moves.
// The `onDragEnd` handler maps a drag event into either a reorder within a
// column or a move across columns without mutating state directly.

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { useBoardStore, useColumnOrder } from "@/store/board";
import { Column } from "./Column";
import React from "react";

export function KanbanBoard() {
  const columnOrder = useColumnOrder();
  const moveWithinColumn = useBoardStore((s) => s.moveWithinColumn);
  const moveAcrossColumns = useBoardStore((s) => s.moveAcrossColumns);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    const fromCol = source.droppableId;
    const toCol = destination.droppableId;

    if (fromCol === toCol) {
      if (source.index === destination.index) return;
      moveWithinColumn(fromCol, source.index, destination.index);
    } else {
      moveAcrossColumns(fromCol, toCol, draggableId, destination.index);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto p-4">
        {columnOrder.map((colId) => (
          <Column key={colId} id={colId} />
        ))}
      </div>
    </DragDropContext>
  );
}
