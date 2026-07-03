import { Suspense } from "react";
import { CanonGraphClient } from "@/components/CanonGraphClient";

export default function GraphPage() {
  return (
    <Suspense fallback={<div className="text-cyan-50">HUD ładuje graf kanonu...</div>}>
      <CanonGraphClient />
    </Suspense>
  );
}
