import { Suspense } from "react";
import { WorkspaceClient } from "./WorkspaceClient";

export default function WorkspacePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-slate-500">Preparing reconciliation workspace…</div>}>
      <WorkspaceClient />
    </Suspense>
  );
}
