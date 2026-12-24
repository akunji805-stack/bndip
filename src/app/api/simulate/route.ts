import { runPolicySimulation } from "@/lib/bndip-data";
import type { SimulationInput } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Partial<SimulationInput>;

  const input: SimulationInput = {
    issueId: body.issueId || "food-price-pressure",
    omsExpansionPct: Math.max(0, Math.min(100, Number(body.omsExpansionPct ?? 55))),
    fuelDutyCutPct: Math.max(0, Math.min(50, Number(body.fuelDutyCutPct ?? 20))),
    importTariffCutPct: Math.max(0, Math.min(100, Number(body.importTariffCutPct ?? 25))),
    marketMonitoringPct: Math.max(0, Math.min(100, Number(body.marketMonitoringPct ?? 65))),
  };

  const result = runPolicySimulation(input);
  return Response.json({ input, result });
}
