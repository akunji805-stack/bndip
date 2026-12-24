import { generateDeterministicBrief } from "@/lib/bndip-data";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    issueId?: string;
    focusNote?: string;
  };

  const issueId = body.issueId || "food-price-pressure";
  const brief = generateDeterministicBrief(issueId, body.focusNote?.trim());

  return Response.json({ brief });
}
