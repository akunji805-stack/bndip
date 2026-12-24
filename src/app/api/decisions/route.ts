import { readStore, resetStore, writeStore } from "@/lib/store";
import type { AuditEntry, BiText, DecisionAction } from "@/lib/types";

export async function GET() {
  const store = readStore();
  return Response.json({ decisions: store.decisions, auditLogs: store.auditLogs });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    action?: "create" | "reset";
    issueId?: string;
    title?: BiText;
    selectedOption?: BiText;
    approvedBy?: string;
    leadMinistry?: BiText;
    budgetCr?: number;
    expectedOutcome?: BiText;
  };

  if (body.action === "reset") {
    const fresh = resetStore();
    return Response.json({ reset: true, decisions: fresh.decisions, auditLogs: fresh.auditLogs });
  }

  const store = readStore();
  const nextNum = 105 + store.decisions.length;
  const newId = `DEC-2026-${nextNum}`;
  const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

  const newDecision: DecisionAction = {
    id: newId,
    issueId: body.issueId || "food-price-pressure",
    title: body.title || {
      bn: "PMO অনুমোদিত সমন্বিত খাদ্যমূল্য স্থিতিশীলতা ও পরিবহন প্যাকেজ",
      en: "PMO-Approved Integrated Food Price & Freight Relief Package",
    },
    selectedOption: body.selectedOption || {
      bn: "সমন্বিত প্যাকেজ: মোবাইল OMS + পরিবহন রিবেট + পোর্ট গ্রিন-লেন",
      en: "Integrated Package: Mobile OMS + Freight Rebate + Port Green-Lane",
    },
    approvedBy: body.approvedBy?.trim() || "Prime Minister's Office (Cabinet Decision)",
    approvedAt: nowStr.slice(0, 10),
    leadMinistry: body.leadMinistry || {
      bn: "খাদ্য ও বাণিজ্য মন্ত্রণালয় (যৌথ)",
      en: "Ministries of Food & Commerce (Joint)",
    },
    supportingMinistries: [
      { bn: "অর্থ বিভাগ", en: "Finance Division" },
      { bn: "সড়ক পরিবহন ও মহাসড়ক বিভাগ", en: "Road Transport Division" },
    ],
    budgetCr: Number(body.budgetCr ?? 920),
    deadline: "2027-02-15",
    progress: 33,
    status: "active",
    expectedOutcome: body.expectedOutcome || {
      bn: "৩০–৪৫ দিনের মধ্যে খাদ্য মূল্যস্ফীতি ২.৬–৩.৪% হ্রাস ও ৫৮ লক্ষ পরিবার সুরক্ষা",
      en: "2.6–3.4% food inflation reduction within 30–45 days; 5.8M households shielded",
    },
    actualOutcome: {
      bn: "আদেশ জারি সম্পন্ন; অর্থ ছাড় ও জেলা টাস্কফোর্স সক্রিয়করণ চলমান",
      en: "Directive issued; fund release & district taskforce activation underway",
    },
    publicVisible: true,
    isNew: true,
    milestones: [
      {
        id: `${newId}-M1`,
        title: { bn: "আন্তঃমন্ত্রণালয় যৌথ আদেশ ও বাজেট অনুমোদন", en: "Inter-Ministerial Joint Directive & Budget Approval" },
        dueDate: "2026-12-26",
        completed: true,
      },
      {
        id: `${newId}-M2`,
        title: { bn: "১৪ অগ্রাধিকার জেলায় মাঠপর্যায়ের কার্যক্রম শুরু", en: "Field Deployment Across 14 Priority Districts" },
        dueDate: "2027-01-08",
        completed: false,
      },
      {
        id: `${newId}-M3`,
        title: { bn: "স্বাধীন ফলাফল ও বাজারদর প্রভাব যাচাই", en: "Independent Outcome & Market Price Verification" },
        dueDate: "2027-02-15",
        completed: false,
      },
    ],
  };

  const newAudit: AuditEntry = {
    id: `AUD-${910 + store.auditLogs.length}`,
    timestamp: nowStr,
    actor: newDecision.approvedBy,
    zone: "PMO",
    action: {
      bn: `নতুন সিদ্ধান্ত ${newId} অনুমোদিত ও Action Tracker-এ প্রেরিত (৳${newDecision.budgetCr} কোটি)`,
      en: `Approved directive ${newId} & dispatched to Action Tracker (BDT ${newDecision.budgetCr} Cr)`,
    },
    targetId: newId,
  };

  store.decisions = [newDecision, ...store.decisions];
  store.auditLogs = [newAudit, ...store.auditLogs];
  writeStore(store);

  return Response.json({
    created: newDecision,
    decisions: store.decisions,
    auditLogs: store.auditLogs,
  });
}

export async function PATCH(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    decisionId?: string;
    milestoneId?: string;
    toggleDelay?: boolean;
  };

  if (!body.decisionId) {
    return Response.json({ error: "decisionId is required" }, { status: 400 });
  }

  const store = readStore();
  const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");
  let updatedDecision: DecisionAction | undefined;

  store.decisions = store.decisions.map((dec) => {
    if (dec.id !== body.decisionId) return dec;

    const milestones = dec.milestones.map((m) => {
      if (body.milestoneId && m.id === body.milestoneId) {
        const nextCompleted = !m.completed;
        return {
          ...m,
          completed: nextCompleted,
          delayed: nextCompleted ? false : body.toggleDelay ? !m.delayed : m.delayed,
        };
      }
      return m;
    });

    const completedCount = milestones.filter((m) => m.completed).length;
    const progress = Math.round((completedCount / Math.max(1, milestones.length)) * 100);
    const hasDelayed = milestones.some((m) => !m.completed && m.delayed);
    const status: DecisionAction["status"] =
      progress === 100 ? "completed" : hasDelayed ? "delayed" : "active";

    updatedDecision = {
      ...dec,
      milestones,
      progress,
      status,
      actualOutcome:
        progress === 100
          ? {
              bn: "সকল মাইলস্টোন সম্পন্ন; স্বাধীন মূল্যায়নে লক্ষ্যমাত্রা অর্জন যাচাইকৃত",
              en: "All milestones complete; target outcomes verified by independent review",
            }
          : dec.actualOutcome,
    };
    return updatedDecision;
  });

  if (!updatedDecision) {
    return Response.json({ error: "Decision not found" }, { status: 404 });
  }

  const newAudit: AuditEntry = {
    id: `AUD-${910 + store.auditLogs.length}`,
    timestamp: nowStr,
    actor: "PMO-Delivery-Officer",
    zone: "PMO",
    action: {
      bn: `${updatedDecision.id} এর মাইলস্টোন হালনাগাদ (অগ্রগতি: ${updatedDecision.progress}%)`,
      en: `Updated milestone on ${updatedDecision.id} (Progress: ${updatedDecision.progress}%)`,
    },
    targetId: updatedDecision.id,
  };

  store.auditLogs = [newAudit, ...store.auditLogs];
  writeStore(store);

  return Response.json({
    updated: updatedDecision,
    decisions: store.decisions,
    auditLogs: store.auditLogs,
  });
}
