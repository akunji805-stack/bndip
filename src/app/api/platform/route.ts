import type { NextRequest } from "next/server";
import { DIVISION_RISKS, NATIONAL_ISSUES, SECTORS } from "@/lib/bndip-data";
import { readStore } from "@/lib/store";
import type { PortalMode } from "@/lib/types";

export async function GET(request: NextRequest) {
  const portal = (request.nextUrl.searchParams.get("portal") ?? "pmo") as PortalMode;
  const store = readStore();

  const commitments =
    portal === "citizen"
      ? store.commitments.filter((c) => c.publicVisible)
      : store.commitments;

  const decisions =
    portal === "citizen"
      ? store.decisions
          .filter((d) => d.publicVisible)
          .map((d) => ({
            ...d,
            // Redact internal delay rationale or cabinet approval specifics in Citizen Zone
            delayReason: undefined,
            approvedBy: "Approved Government Directive (Public Summary)",
          }))
      : store.decisions;

  const auditLogs =
    portal === "citizen"
      ? store.auditLogs.filter((a) => a.zone !== "PMO")
      : store.auditLogs;

  return Response.json({
    portal,
    timestamp: new Date().toISOString(),
    sectors: SECTORS,
    divisions: DIVISION_RISKS,
    issues: NATIONAL_ISSUES,
    commitments,
    decisions,
    auditLogs,
    securityZones: {
      activePortal: portal,
      restrictedHiddenCount:
        portal === "citizen"
          ? store.commitments.filter((c) => !c.publicVisible).length +
            store.decisions.filter((d) => !d.publicVisible).length
          : 0,
    },
  });
}
