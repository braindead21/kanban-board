"use client";

// Page composition:
// - Initializes network monitoring hook (online/offline events)
// - Shows a subtle banner when offline
// - Renders the Kanban board with columns and cards

import { KanbanBoard } from "@/components/Kanban";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { useIsOnline } from "@/store/board";

export default function Home() {
  useNetworkStatus();
  const isOnline = useIsOnline();

  return (
    <div className="no-caret min-h-screen bg-slate-100">
      {/* Top bar approximating the reference look */}
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between p-3">
          <div className="text-sm font-semibold text-slate-700">Recruitment</div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            {!isOnline && (
              <span className="rounded bg-amber-100 px-2 py-1 text-amber-700">
                Offline: drag disabled
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px]">
        <KanbanBoard />
      </div>
    </div>
  );
}
