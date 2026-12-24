import { Suspense } from "react";
import { connection } from "next/server";
import BndipPlatform from "@/components/BndipPlatform";
import { DIVISION_RISKS, NATIONAL_ISSUES, SECTORS } from "@/lib/bndip-data";
import { readStore } from "@/lib/store";

async function PlatformLoader() {
  await connection();
  const store = readStore();

  const initialData = {
    portal: "pmo" as const,
    sectors: SECTORS,
    divisions: DIVISION_RISKS,
    issues: NATIONAL_ISSUES,
    commitments: store.commitments,
    decisions: store.decisions,
    auditLogs: store.auditLogs,
    securityZones: {
      activePortal: "pmo" as const,
      restrictedHiddenCount: 0,
    },
  };

  return <BndipPlatform initialData={initialData} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-semibold text-slate-600">
          Loading BNDIP National Command Workspace...
        </div>
      }
    >
      <PlatformLoader />
    </Suspense>
  );
}
