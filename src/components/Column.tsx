"use client";

import { Droppable } from "@hello-pangea/dnd";
import { useColumnById, useIsOnline } from "@/store/board";
import { Card } from "./Card";
import React from "react";

export function Column({ id }: { id: string }) {
  const column = useColumnById(id);
  const isOnline = useIsOnline();

  return (
    <div className="flex w-[320px] flex-col">
      {/* Header closely mimicking reference spacing */}
      <div className="mb-2 flex items-center justify-between px-2">
        <div className="text-sm font-semibold text-slate-700">
          {column.title}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="rounded bg-slate-100 px-2 py-0.5">
            {column.cardIds.length}
          </span>
          <button
            className="rounded-full border border-slate-200 p-1 hover:bg-slate-100"
            aria-label="Add card"
            disabled
            title="Disabled in demo"
          >
            +
          </button>
        </div>
      </div>
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={
              "min-h-[120px] rounded-md border border-slate-200 bg-slate-50 p-2 " +
              (snapshot.isDraggingOver ? "bg-slate-100" : "") +
              (!isOnline ? " opacity-70" : "")
            }
          >
            {column.cardIds.map((cardId, idx) => (
              <div key={cardId} className="mb-2 last:mb-0">
                <Card id={cardId} index={idx} />
              </div>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
