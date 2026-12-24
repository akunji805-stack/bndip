"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type {
  DecisionAction,
  DecisionBrief,
  Lang,
  NationalIssue,
  PortalMode,
  ScreenId,
} from "@/lib/types";

interface BriefScreenProps {
  lang: Lang;
  portal: PortalMode;
  issues: NationalIssue[];
  selectedIssueId: string;
  onSelectIssue: (id: string) => void;
  onDecisionCreated: (created: DecisionAction) => void;
  onNavigate: (screen: ScreenId) => void;
}

export default function BriefScreen({
  lang,
  portal,
  issues,
  selectedIssueId,
  onSelectIssue,
  onDecisionCreated,
  onNavigate,
}: BriefScreenProps) {
  const [focusNote, setFocusNote] = useState("");
  const [brief, setBrief] = useState<DecisionBrief | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string>("");
  const [approver, setApprover] = useState("Cabinet Committee / PMO");
  const [approving, setApproving] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  async function fetchBrief(issueId: string, note: string) {
    setLoading(true);
    setCreatedId(null);
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueId, focusNote: note }),
      });
      const data = (await res.json()) as { brief: DecisionBrief };
      setBrief(data.brief);
      const rec =
        data.brief.policyOptions.find((o) => o.recommended) ??
        data.brief.policyOptions[0];
      setSelectedOptionId(rec?.id ?? "");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/brief", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({ issueId: selectedIssueId, focusNote: "" }),
    })
      .then((res) => res.json() as Promise<{ brief: DecisionBrief }>)
      .then((data) => {
        setBrief(data.brief);
        setCreatedId(null);
        const rec =
          data.brief.policyOptions.find((o) => o.recommended) ??
          data.brief.policyOptions[0];
        setSelectedOptionId(rec?.id ?? "");
      })
      .catch(() => {
        // Ignore aborted requests
      });
    return () => controller.abort();
  }, [selectedIssueId]);

  async function handleApproveDecision() {
    if (!brief || portal === "citizen") return;
    const chosen =
      brief.policyOptions.find((o) => o.id === selectedOptionId) ??
      brief.policyOptions[0];
    if (!chosen) return;

    setApproving(true);
    try {
      const res = await fetch("/api/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          issueId: brief.issueId,
          title: brief.title,
          selectedOption: chosen.title,
          approvedBy: approver,
          budgetCr: chosen.estimatedCostCr,
          expectedOutcome: chosen.projectedRelief,
        }),
      });
      const data = (await res.json()) as { created: DecisionAction };
      setCreatedId(data.created.id);
      onDecisionCreated(data.created);
    } finally {
      setApproving(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Control Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-700" />
              <h2 className="text-base font-bold text-slate-900">
                {t(
                  "AI Decision Brief — প্রমাণ-লকড নির্বাহী সিদ্ধান্তপত্র",
                  "AI Decision Brief — Evidence-Locked Executive Memo"
                )}
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {t(
                "AI কেবল বিকল্প ও প্রমাণ উপস্থাপন করে; চূড়ান্ত অনুমোদন দেন দায়িত্বপ্রাপ্ত মানুষ।",
                "AI synthesizes verified evidence & options; authorized humans make the decision."
              )}
            </p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
            {t("১২-দফা ন্যাশনাল ফ্রেমওয়ার্ক সক্রিয়", "12-Point Framework Active")}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-12">
          <select
            value={selectedIssueId}
            onChange={(e) => onSelectIssue(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 md:col-span-5"
          >
            {issues.map((iss) => (
              <option key={iss.id} value={iss.id}>
                {iss.title[lang]}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={focusNote}
            onChange={(e) => setFocusNote(e.target.value)}
            placeholder={t(
              "ঐচ্ছিক PMO নির্দেশনা (যেমন: উত্তরাঞ্চল বা রমজান প্রস্তুতি)",
              "Optional PMO Focus (e.g., Northern districts or Eid supply)"
            )}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 md:col-span-4"
          />

          <button
            onClick={() => fetchBrief(selectedIssueId, focusNote)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-900 disabled:opacity-60 md:col-span-3"
          >
            <FileText className="h-3.5 w-3.5" />
            {loading
              ? t("বিশ্লেষণ তৈরি হচ্ছে...", "Synthesizing...")
              : t("সিদ্ধান্তপত্র হালনাগাদ করুন", "Generate Brief")}
          </button>
        </div>
      </div>

      {brief && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Main 2-Page Brief Canvas */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              {/* Disclaimer & Provenance Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    BNDIP · DECISION BRIEF · {brief.generatedAt}
                  </div>
                  <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                    {brief.title[lang]}
                  </h3>
                </div>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {t("প্রমাণ আস্থা", "Confidence")}: {brief.confidenceScore}%
                </span>
              </div>

              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-900">
                {brief.disclaimer[lang]}
              </div>

              {/* 1. Problem */}
              <div className="mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t("১. সমস্যা ও প্রভাব (Problem Definition)", "1. Problem Definition")}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  {brief.problemStatement[lang]}
                </p>
              </div>

              {/* 2. Evidence & Citations */}
              <div className="mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t("২. যাচাইকৃত প্রমাণ ও তথ্যের উৎস", "2. Validated Evidence & Citations")}
                </h4>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {brief.evidenceMetrics.map((ev) => (
                    <div
                      key={ev.sourceId}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                    >
                      <div className="text-[11px] font-medium text-slate-500">
                        {ev.label[lang]}
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-slate-900">
                        {ev.value}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500">
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono font-bold text-emerald-800">
                          {ev.sourceId}
                        </span>
                        <span>{ev.publishedDate}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {brief.dataGaps.length > 0 && (
                  <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-700">
                    <span className="font-bold text-amber-700">
                      {t("তথ্যের ঘাটতি (Data Gap): ", "Data Gaps Flagged: ")}
                    </span>
                    {brief.dataGaps.map((g) => g[lang]).join(" · ")}
                  </div>
                )}
              </div>

              {/* 3. Root Causes For & Against */}
              <div className="mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t(
                    "৩. সম্ভাব্য মূল কারণ (পক্ষে ও বিপক্ষে প্রমাণসহ)",
                    "3. Root Causes (Evidence For & Against)"
                  )}
                </h4>
                <div className="mt-2 space-y-2">
                  {brief.rootCauses.map((rc, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{rc.cause[lang]}</span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-bold text-slate-700">
                          {t("প্রভাব ভার", "Weight")}: {rc.weightPct}%
                        </span>
                      </div>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div className="rounded bg-emerald-50/70 p-2 text-emerald-950">
                          <span className="font-bold text-emerald-800">
                            {t("পক্ষে প্রমাণ: ", "Supporting: ")}
                          </span>
                          {rc.evidenceFor[lang]}
                        </div>
                        <div className="rounded bg-slate-50 p-2 text-slate-700">
                          <span className="font-bold text-slate-900">
                            {t("সীমাবদ্ধতা/বিপক্ষে: ", "Counter-note: ")}
                          </span>
                          {rc.evidenceAgainst[lang]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Policy Options Comparison */}
              <div className="mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t(
                    "৪. সিদ্ধান্তের বিকল্পসমূহ (অনুমোদনের জন্য একটি নির্বাচন করুন)",
                    "4. Policy Options Comparison (Select One for Approval)"
                  )}
                </h4>
                <div className="mt-2 space-y-2">
                  {brief.policyOptions.map((opt) => {
                    const checked = selectedOptionId === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`block cursor-pointer rounded-xl border p-3.5 transition ${
                          checked
                            ? "border-emerald-700 bg-emerald-50/60 ring-2 ring-emerald-700/15"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="policyOption"
                            checked={checked}
                            onChange={() => setSelectedOptionId(opt.id)}
                            className="mt-1 accent-emerald-700"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-bold text-slate-900">
                                {opt.title[lang]}
                              </span>
                              {opt.recommended && (
                                <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-bold text-white">
                                  {t("প্রস্তাবিত", "Recommended")}
                                </span>
                              )}
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                              <div>
                                <span className="text-slate-500">{t("ব্যয়:", "Cost:")} </span>
                                <span className="font-mono font-bold text-slate-900">
                                  ৳{opt.estimatedCostCr} Cr
                                </span>
                              </div>
                              <div>
                                <span className="text-slate-500">{t("সময়:", "Impact:")} </span>
                                <span className="font-mono font-bold text-slate-900">
                                  {opt.timeToImpactDays}d
                                </span>
                              </div>
                              <div className="col-span-2 text-emerald-800 font-semibold">
                                {opt.projectedRelief[lang]}
                              </div>
                            </div>
                            <div className="mt-1 text-[11px] text-slate-600">
                              {opt.socialImpact[lang]}
                            </div>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar: 12-Point Readiness + Human Approval Gate */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                {t("সিদ্ধান্ত-পূর্ব যাচাই (Pre-Decision Checks)", "Pre-Decision Governance Checks")}
              </h4>
              <div className="mt-3 space-y-2">
                {brief.frameworkChecks.map((chk) => (
                  <div
                    key={chk.key}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{chk.label[lang]}</span>
                      {chk.status === "attention" ? (
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">{chk.note[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Human Approval Gate */}
            <div className="rounded-xl border-2 border-emerald-800/20 bg-gradient-to-b from-emerald-950 to-slate-900 p-4 text-white shadow-sm">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-emerald-300" />
                <h4 className="text-sm font-bold">
                  {t("মানবিক অনুমোদন গেট (Human Approval)", "Human Authority Approval Gate")}
                </h4>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                {t(
                  "AI কোনো নির্দেশ জারি করতে পারে না। অনুমোদন দিলে Action Tracker-এ লাইভ Decision ID তৈরি হবে।",
                  "AI cannot authorize directives. Approval creates a live Decision ID in the Action Tracker."
                )}
              </p>

              {portal === "citizen" ? (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/10 p-3 text-xs text-amber-200">
                  <Lock className="h-4 w-4 shrink-0" />
                  <span>
                    {t(
                      "সিদ্ধান্ত অনুমোদন কেবল PMO Decision Room মোডে অনুমোদিত।",
                      "Decision approval is restricted to PMO Decision Room mode."
                    )}
                  </span>
                </div>
              ) : (
                <div className="mt-3 space-y-2.5">
                  <div>
                    <label className="text-[11px] font-medium text-emerald-200">
                      {t("অনুমোদনকারী কর্তৃপক্ষ", "Approving Authority")}
                    </label>
                    <input
                      type="text"
                      value={approver}
                      onChange={(e) => setApprover(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    onClick={handleApproveDecision}
                    disabled={approving}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
                  >
                    {approving
                      ? t("সংরক্ষণ হচ্ছে...", "Dispatching...")
                      : t(
                          "সিদ্ধান্ত অনুমোদন ও Action Tracker-এ পাঠান",
                          "Approve & Dispatch to Action Tracker"
                        )}
                  </button>

                  {createdId && (
                    <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/20 p-2.5 text-xs">
                      <div className="font-bold text-emerald-200">
                        {t("সফলভাবে অনুমোদিত:", "Directive Approved:")}{" "}
                        <span className="font-mono">{createdId}</span>
                      </div>
                      <button
                        onClick={() => onNavigate("actions")}
                        className="mt-1.5 inline-flex items-center gap-1 font-semibold text-white underline"
                      >
                        {t("Action Tracker-এ লাইভ দেখুন", "Inspect Live in Action Tracker")}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
