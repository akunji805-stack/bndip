"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  CheckSquare,
  Clock,
  Lock,
  RotateCcw,
  Shield,
  Square,
} from "lucide-react";
import type { AuditEntry, DecisionAction, Lang, PortalMode } from "@/lib/types";

interface ActionsScreenProps {
  lang: Lang;
  portal: PortalMode;
  decisions: DecisionAction[];
  auditLogs: AuditEntry[];
  onRefreshDecisions: (decisions: DecisionAction[], auditLogs: AuditEntry[]) => void;
}

export default function ActionsScreen({
  lang,
  portal,
  decisions,
  auditLogs,
  onRefreshDecisions,
}: ActionsScreenProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [scanOpen, setScanOpen] = useState(false);

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  async function toggleMilestone(decisionId: string, milestoneId: string) {
    if (portal === "citizen") return;
    setBusyId(milestoneId);
    try {
      const res = await fetch("/api/decisions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decisionId, milestoneId }),
      });
      const data = (await res.json()) as {
        decisions: DecisionAction[];
        auditLogs: AuditEntry[];
      };
      onRefreshDecisions(data.decisions, data.auditLogs);
    } finally {
      setBusyId(null);
    }
  }

  async function handleResetDemo() {
    setBusyId("reset");
    try {
      const res = await fetch("/api/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json()) as {
        decisions: DecisionAction[];
        auditLogs: AuditEntry[];
      };
      onRefreshDecisions(data.decisions, data.auditLogs);
      setScanOpen(false);
    } finally {
      setBusyId(null);
    }
  }

  const delayedList = decisions.filter((d) => d.status === "delayed");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {t(
              "Government Action Management System — বাস্তবায়ন ও জবাবদিহি",
              "Government Action Tracker — Directives, Milestones & Bottlenecks"
            )}
          </h2>
          <p className="text-xs text-slate-500">
            {t(
              "যেকোনো মাইলস্টোনে ক্লিক করে সরাসরি অগ্রগতি আপডেট করুন এবং Audit Log-এ রেকর্ড দেখুন",
              "Click any milestone to update live delivery status and record a tamper-evident audit entry"
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setScanOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-900"
          >
            <Bot className="h-3.5 w-3.5 text-emerald-300" />
            {t("AI Bottleneck Scan চালান", "Run AI Bottleneck Scan")}
          </button>

          {portal !== "citizen" && (
            <button
              onClick={handleResetDemo}
              disabled={busyId === "reset"}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t("ডেমো রিসেট", "Reset Demo")}
            </button>
          )}
        </div>
      </div>

      {/* AI Bottleneck Scan Result */}
      {scanOpen && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-950">
            <Bot className="h-4 w-4 text-amber-700" />
            {t(
              "AI স্বয়ংক্রিয় সমন্বয় ও বিলম্ব স্ক্যান ফলাফল",
              "AI Automated Bottleneck & Coordination Scan"
            )}
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2.5 md:grid-cols-3 text-xs">
            <div className="rounded-lg bg-white p-3 border border-amber-200">
              <div className="font-bold text-rose-700">
                {t("১. বিলম্বিত প্রকল্প সতর্কতা", "1. Delayed Directive Alert")}
              </div>
              <p className="mt-1 text-slate-700">
                {delayedList.length > 0
                  ? `${delayedList.map((d) => d.id).join(", ")} — ${t("বাজেট ব্যয় চলমান কিন্তু ডেলিভারি মাইলস্টোন পিছিয়ে আছে।", "Budget spend ongoing while field delivery lags.")}`
                  : t("বর্তমানে কোনো নির্দেশনা বিলম্বিত নেই!", "Zero delayed directives at this moment.")}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-amber-200">
              <div className="font-bold text-amber-800">
                {t("২. আন্তঃমন্ত্রণালয় সমন্বয় প্রয়োজন", "2. Inter-Ministry Handoff")}
              </div>
              <p className="mt-1 text-slate-700">
                {t(
                  "খাদ্য মন্ত্রণালয় (OMS) এবং নৌ/সড়ক পরিবহন মন্ত্রণালয়ের মধ্যে পোর্ট গ্রিন-লেন সিঙ্ক প্রয়োজন।",
                  "Ministry of Food (OMS) & Shipping/Road Transport require port green-lane sync."
                )}
              </p>
            </div>
            <div className="rounded-lg bg-white p-3 border border-amber-200">
              <div className="font-bold text-emerald-800">
                {t("৩. স্বাধীন মূল্যায়ন সুপারিশ", "3. Independent Verification")}
              </div>
              <p className="mt-1 text-slate-700">
                {t(
                  "DEC-2026-098 এর ৮৪টি উপজেলায় সিভিল সার্জন ও নাগরিক এসএমএস ভেরিফিকেশন ট্রিগার করুন।",
                  "Trigger independent Civil Surgeon & Citizen SMS verification for DEC-2026-098."
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Decisions List */}
        <div className="space-y-3 lg:col-span-8">
          {decisions.map((dec) => (
            <div
              key={dec.id}
              className={`rounded-xl border bg-white p-4 shadow-xs ${
                dec.isNew
                  ? "border-emerald-500 ring-2 ring-emerald-500/20"
                  : dec.status === "delayed"
                    ? "border-rose-200"
                    : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {dec.id}
                    </span>
                    {dec.isNew && (
                      <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        {t("নতুন অনুমোদিত", "NEWLY APPROVED")}
                      </span>
                    )}
                    <span className="text-xs font-medium text-slate-500">
                      {dec.leadMinistry[lang]}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                    {dec.title[lang]}
                  </h3>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {t("অনুমোদন:", "Approved by:")} {dec.approvedBy} ·{" "}
                    {t("বাজেট:", "Budget:")} <span className="font-mono font-bold text-slate-800">৳{dec.budgetCr} Cr</span> ·{" "}
                    {t("সময়সীমা:", "Deadline:")} <span className="font-mono">{dec.deadline}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      dec.status === "completed"
                        ? "bg-emerald-100 text-emerald-800"
                        : dec.status === "delayed"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-sky-100 text-sky-800"
                    }`}
                  >
                    {dec.status === "completed" ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : dec.status === "delayed" ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <Clock className="h-3 w-3" />
                    )}
                    {dec.progress}% {dec.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    dec.status === "completed"
                      ? "bg-emerald-600"
                      : dec.status === "delayed"
                        ? "bg-rose-600"
                        : "bg-emerald-700"
                  }`}
                  style={{ width: `${dec.progress}%` }}
                />
              </div>

              {dec.delayReason && (
                <div className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs text-rose-900">
                  <strong>{t("বিলম্বের কারণ:", "Delay Cause:")}</strong>{" "}
                  {dec.delayReason[lang]}
                </div>
              )}

              {/* Interactive Milestones */}
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <span>{t("কাজের মাইলস্টোন (ক্লিক করে আপডেট করুন)", "Execution Milestones (Click to Toggle)")}</span>
                  {portal === "citizen" && (
                    <span className="inline-flex items-center gap-1 text-amber-700">
                      <Lock className="h-3 w-3" /> Read-only in Citizen Mode
                    </span>
                  )}
                </div>
                {dec.milestones.map((m) => (
                  <button
                    key={m.id}
                    disabled={portal === "citizen" || busyId === m.id}
                    onClick={() => toggleMilestone(dec.id, m.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                      m.completed
                        ? "border-emerald-200 bg-emerald-50/50 text-slate-700"
                        : m.delayed
                          ? "border-rose-200 bg-rose-50/40 text-slate-900 hover:border-rose-300"
                          : "border-slate-200 bg-slate-50/70 text-slate-900 hover:border-emerald-400"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {m.completed ? (
                        <CheckSquare className="h-4 w-4 shrink-0 text-emerald-700" />
                      ) : (
                        <Square className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span className={m.completed ? "line-through text-slate-500" : "font-medium"}>
                        {m.title[lang]}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-slate-500">
                      {m.dueDate}
                    </span>
                  </button>
                ))}
              </div>

              {/* Expected vs Actual Outcome */}
              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-100 pt-2.5 text-xs sm:grid-cols-2">
                <div className="rounded bg-slate-50 p-2">
                  <div className="text-[10px] font-bold uppercase text-slate-500">
                    {t("প্রত্যাশিত ফলাফল", "Expected Outcome")}
                  </div>
                  <div className="mt-0.5 text-slate-700">{dec.expectedOutcome[lang]}</div>
                </div>
                <div className="rounded bg-emerald-50/60 p-2">
                  <div className="text-[10px] font-bold uppercase text-emerald-800">
                    {t("প্রকৃত/বর্তমান ফলাফল", "Observed Outcome")}
                  </div>
                  <div className="mt-0.5 font-medium text-emerald-950">
                    {dec.actualOutcome[lang]}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Tamper-Evident Audit Trail */}
        <div className="lg:col-span-4">
          <div className="sticky top-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Shield className="h-4 w-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-900">
                {t("অডিট ও জবাবদিহি লগ (Audit Trail)", "Tamper-Evident Audit Trail")}
              </h3>
            </div>
            <div className="mt-3 max-h-[520px] space-y-2.5 overflow-y-auto pr-1">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                    <span>{log.id} · {log.zone}</span>
                    <span>{log.timestamp}</span>
                  </div>
                  <p className="mt-1 font-medium text-slate-800">{log.action[lang]}</p>
                  <div className="mt-1 text-[10px] text-slate-500">
                    {t("ব্যবহারকারী:", "Actor:")} {log.actor}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
