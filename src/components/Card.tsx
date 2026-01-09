"use client";

// UX + guard logic:
// Each card intercepts pointer down when offline to prevent initiating a drag
// and shows a toast. We also pass `isDragDisabled` to the DnD library so no drag
// can start. This dual approach gives both prevention and feedback.

import { Draggable } from "@hello-pangea/dnd";
import { useIsOnline, useCardById } from "@/store/board";
import toast from "react-hot-toast";
import React from "react";

export const Card = React.memo(function Card({ id, index }: { id: string; index: number }) {
  const isOnline = useIsOnline();
  const card = useCardById(id);

  const onPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (!isOnline) {
      e.preventDefault();
      toast.error("Connection lost: Action disabled");
    }
  };

  return (
    <Draggable draggableId={id} index={index} isDragDisabled={!isOnline}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onPointerDown={onPointerDown}
          className={
            "rounded-md border border-slate-200 bg-white p-3 shadow-sm transition " +
            (snapshot.isDragging ? "rotate-1 shadow-md" : "") +
            (!isOnline ? " opacity-70 cursor-not-allowed" : "")
          }
        >
          <div className="text-sm font-semibold text-slate-800">{card.name}</div>
          <div className="text-xs text-slate-500">{card.role}</div>
          {card.phone && (
            <div className="mt-1 text-[11px] text-slate-400">{card.phone}</div>
          )}
          {typeof card.stars === "number" && (
            <div className="mt-2 text-amber-500">
              {"★".repeat(card.stars)}
              {"☆".repeat(Math.max(0, 5 - card.stars))}
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
});
