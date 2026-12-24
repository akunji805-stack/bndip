"use client";

import { useState } from "react";
import { CheckCircle2, Clock, FileCheck2, Filter, Link2, AlertCircle } from "lucide-react";
import type { CommitmentItem, Lang, SectorMetric } from "@/lib/types";

interface CommitmentsScreenProps {
  lang: Lang;
  commitments: CommitmentItem[];
  sectors: SectorMetric[];
}

export default function CommitmentsScreen({
  lang,
  commitments,
  sectors,
}: CommitmentsScreenProps) {
  const [sectorFilter, setSectorFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>(commitments[0]?.id ?? "");

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  const filtered = commitments.filter((c) => {
    const matchSec = sectorFilter === "all" || c.sectorId === sectorFilter;
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchSec && matchStatus;
  });

  const selected =
    commitments.find((c) => c.id === selectedId) ?? filtered[0] ?? commitments[0];

  const statusBadge = (status: CommitmentItem["status"]) => {
    if (status === "on_track")
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
          <CheckCircle2 className="h-3 w-3" />
          {t("সঠিক পথে", "On Track")}
        </span>
      );
    if (status === "needs_coordination")
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
          <Clock className="h-3 w-3" />
          {t("সমন্বয় প্রয়োজন", "Needs Coordination")}
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-semibold text-rose-800">
        <AlertCircle className="h-3 w-3" />
        {t("বিলম্বিত", "Delayed")}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {t(
              "জাতীয় প্রতিশ্রুতি ও ইশতেহার পর্যবেক্ষণ (Commitment Monitor)",
              "National Commitment & Manifesto Monitor"
            )}
          </h2>
          <p className="text-xs text-slate-500">
            {t(
              "প্রতিশ্রুতি → মন্ত্রণালয় → বাজেট → যাচাইকৃত ফলাফল পর্যন্ত পূর্ণাঙ্গ সংযোগ",
              "Traceable chain from Policy Commitment → Ministry → Budget → Verified Outcome"
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
          >
            <option value="all">{t("সব সেক্টর", "All Sectors")}</option>
            {sectors.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName[lang]}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
          >
            <option value="all">{t("সব অবস্থা", "All Statuses")}</option>
            <option value="on_track">{t("সঠিক পথে", "On Track")}</option>
            <option value="needs_coordination">{t("সমন্বয় প্রয়োজন", "Needs Coordination")}</option>
            <option value="delayed">{t("বিলম্বিত", "Delayed")}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-8">
          {filtered.map((item) => {
            const active = selected?.id === item.id;
            const utilPct = Math.round(
              (item.budgetUtilizedCr / Math.max(1, item.budgetAllocatedCr)) * 100
            );
            return (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`cursor-pointer rounded-xl border bg-white p-4 transition ${
                  active
                    ? "border-emerald-600 ring-2 ring-emerald-600/15"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-700">
                        {item.id}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-medium text-slate-600">
                        {item.ministry[lang]}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {item.title[lang]}
                    </h3>
                  </div>
                  {statusBadge(item.status)}
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="text-slate-500">{t("বাস্তবায়ন অগ্রগতি", "Delivery Progress")}</span>
                      <span className="font-mono font-bold text-slate-800">{item.progress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          item.status === "on_track"
                            ? "bg-emerald-600"
                            : item.status === "needs_coordination"
                              ? "bg-amber-500"
                              : "bg-rose-600"
                        }`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-[11px]">
                      <span className="text-slate-500">{t("বাজেট ব্যবহার", "Budget Utilization")}</span>
                      <span className="font-mono font-bold text-slate-800">
                        ৳{item.budgetUtilizedCr.toLocaleString()} / ৳{item.budgetAllocatedCr.toLocaleString()} Cr ({utilPct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-slate-700"
                        style={{ width: `${utilPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Evidence Traceability Inspector */}
        <div className="lg:col-span-4">
          {selected && (
            <div className="sticky top-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <FileCheck2 className="h-4 w-4 text-emerald-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {t("প্রমাণ ও উৎস যাচাই (Traceability)", "Evidence & Source Traceability")}
                </h3>
              </div>

              <div className="mt-3 space-y-3 text-xs">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">
                    {t("প্রতিশ্রুতি কোড", "Commitment ID")}
                  </div>
                  <div className="font-mono font-bold text-slate-900">{selected.id}</div>
                </div>

                <div>
                  <div className="text-[11px] font-medium text-slate-500">
                    {t("প্রাথমিক তথ্যসূত্র", "Primary Source Reference")}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 rounded bg-slate-100 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-800">
                    <Link2 className="h-3.5 w-3.5 text-emerald-700" />
                    {selected.sourceRef}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[10px] text-slate-500">
                      {t("যাচাই অবস্থা", "Verification")}
                    </div>
                    <div className="mt-0.5 font-semibold text-emerald-700 uppercase">
                      {selected.evidenceStatus.replace("_", " ")}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[10px] text-slate-500">
                      {t("সর্বশেষ হালনাগাদ", "Last Updated")}
                    </div>
                    <div className="mt-0.5 font-mono font-semibold text-slate-800">
                      {selected.lastUpdated}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
                  <div className="text-[11px] font-bold text-emerald-900">
                    {t("মাঠপর্যায়ের ফলাফল সারসংক্ষেপ", "Field Outcome Summary")}
                  </div>
                  <p className="mt-1 leading-relaxed text-emerald-950">
                    {selected.outcomeNote[lang]}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
