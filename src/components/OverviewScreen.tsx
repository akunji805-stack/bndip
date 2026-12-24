"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  MapPin,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type {
  DivisionRisk,
  Lang,
  NationalIssue,
  PortalMode,
  ScreenId,
  SectorMetric,
} from "@/lib/types";

interface OverviewScreenProps {
  lang: Lang;
  portal: PortalMode;
  sectors: SectorMetric[];
  divisions: DivisionRisk[];
  issues: NationalIssue[];
  activeDecisionsCount: number;
  delayedDecisionsCount: number;
  onNavigate: (screen: ScreenId) => void;
  onSelectIssueForBrief: (issueId: string) => void;
}

function Sparkline({ data, trend }: { data: number[]; trend: "up" | "down" | "stable" }) {
  const min = Math.min(...data) - 2;
  const max = Math.max(...data) + 2;
  const w = 88;
  const h = 28;
  const pts = data
    .map((v, i) => {
      const x = (i / Math.max(1, data.length - 1)) * w;
      const y = h - ((v - min) / Math.max(1, max - min)) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const stroke =
    trend === "up" ? "#059669" : trend === "down" ? "#e11d48" : "#d97706";

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  );
}

export default function OverviewScreen({
  lang,
  portal,
  sectors,
  divisions,
  issues,
  activeDecisionsCount,
  delayedDecisionsCount,
  onNavigate,
  onSelectIssueForBrief,
}: OverviewScreenProps) {
  const [selectedDivId, setSelectedDivId] = useState<string>("dhaka");
  const selectedDiv =
    divisions.find((d) => d.id === selectedDivId) ?? divisions[0];

  const urgentIssues = issues.filter((i) => i.category === "urgent");
  const longTermIssues = issues.filter((i) => i.category === "long_term");

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  const layers = [
    {
      num: "01",
      title: t("ন্যাশনাল ডেটা ইউনিভার্স", "National Data Universe"),
      desc: t("৫ সেক্টর · ১১+ সরকারি উৎস", "5 Sectors · 11+ Govt Feeds"),
      screen: "sectors" as ScreenId,
    },
    {
      num: "02",
      title: t("ইন্টেলিজেন্স ও ট্রেন্ড ইঞ্জিন", "Intelligence Engine"),
      desc: t("প্রবণতা, কারণ ও কনফিডেন্স", "Trends, Root Cause & Flags"),
      screen: "sectors" as ScreenId,
    },
    {
      num: "03",
      title: t("ডিসিশন ইন্টেলিজেন্স", "Decision Intelligence"),
      desc: t("১২-দফা যাচাই ও সিমুলেশন", "12-Point Brief & Scenario"),
      screen: "brief" as ScreenId,
    },
    {
      num: "04",
      title: t("সরকারি অ্যাকশন ট্র্যাকার", "Action & Coordination"),
      desc: t(`${activeDecisionsCount} সক্রিয় নির্দেশনা`, `${activeDecisionsCount} Active Directives`),
      screen: "actions" as ScreenId,
    },
    {
      num: "05",
      title: t("জনস্বার্থ ও স্বচ্ছতা", "Public Accountability"),
      desc: t("নাগরিক ফলাফল যাচাই", "Verified Outcome Portal"),
      screen: "transparency" as ScreenId,
    },
  ];

  const riskColor = (score: number) => {
    if (score >= 76) return { fill: "#fecdd3", stroke: "#e11d48", text: "#9f1239" };
    if (score >= 70) return { fill: "#fed7aa", stroke: "#ea580c", text: "#9a3412" };
    return { fill: "#bbf7d0", stroke: "#059669", text: "#065f46" };
  };

  return (
    <div className="space-y-5">
      {/* 5-Layer BNDIP Architecture Strip */}
      <div className="rounded-xl border border-emerald-900/15 bg-gradient-to-r from-[#07261e] via-[#0a382c] to-[#0f2942] p-4 text-white shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-300" />
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
              {t(
                "BNDIP ৫-স্তরের সমন্বিত সিদ্ধান্ত লুপ (Data → Decision → Action → Outcome)",
                "BNDIP 5-Layer National Decision Loop (Data → Decision → Action → Outcome)"
              )}
            </span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100">
            {t("পাইলট ধাপ-১ · ৫টি অগ্রাধিকার সেক্টর", "Phase-1 Pilot · 5 Priority Sectors")}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {layers.map((layer) => (
            <button
              key={layer.num}
              onClick={() => onNavigate(layer.screen)}
              className="group flex flex-col items-start rounded-lg border border-white/10 bg-white/5 p-2.5 text-left transition hover:border-emerald-300/50 hover:bg-white/10"
            >
              <div className="flex w-full items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-emerald-300">
                  L{layer.num}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-emerald-300" />
              </div>
              <div className="mt-1 text-xs font-semibold leading-snug text-white">
                {layer.title}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">{layer.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Top Executive KPI & Alert Banner */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            {t("গড় ডেটা কনফিডেন্স (১১+ উৎস)", "National Data Confidence")}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-emerald-700">88.8%</span>
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700">
              {t("২টি গরমিল ফ্ল্যাগড", "2 Conflict Flags")}
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {t("BBS, iBAS++, DAM, DGHS, BANBEIS সংযুক্ত", "BBS, iBAS++, DAM, DGHS, BANBEIS linked")}
          </div>
        </div>

        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-rose-700">
            <span>{t("জরুরি অগ্রাধিকার সংকট", "Urgent National Issues")}</span>
            <ShieldAlert className="h-4 w-4" />
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-rose-700">
              {urgentIssues.length}
            </span>
            <span className="text-xs font-medium text-rose-600">
              {t("খাদ্যমূল্য ও গ্রামীণ ওষুধ", "Food Inflation & Rural Health")}
            </span>
          </div>
          <button
            onClick={() => {
              onSelectIssueForBrief("food-price-pressure");
              onNavigate("brief");
            }}
            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 underline-offset-2 hover:underline"
          >
            {t("AI Decision Brief খুলুন", "Open AI Decision Brief")}
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            {t("সক্রিয় সরকারি নির্দেশনা", "Active Directives (Tracker)")}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-slate-900">
              {activeDecisionsCount}
            </span>
            {delayedDecisionsCount > 0 && (
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">
                {delayedDecisionsCount} {t("বিলম্বিত", "Delayed")}
              </span>
            )}
          </div>
          <button
            onClick={() => onNavigate("actions")}
            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:underline"
          >
            {t("মাইলস্টোন ও বিলম্ব দেখুন", "Inspect Milestones & Delays")}
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="text-xs font-medium text-slate-500">
            {t("সক্রিয় নিরাপত্তা ও পোর্টাল জোন", "Active Portal Security Zone")}
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-lg font-bold uppercase text-slate-900">
              {portal === "pmo"
                ? t("PMO রুম", "PMO ROOM")
                : portal === "audit"
                  ? t("অডিট জোন", "AUDIT ZONE")
                  : t("নাগরিক পোর্টাল", "CITIZEN ZONE")}
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {portal === "citizen"
              ? t("অভ্যন্তরীণ নথি সুরক্ষিত ও মাস্কড", "Internal cabinet memos masked")
              : t("সম্পূর্ণ প্রমাণ ও বাজেট অ্যাক্সেস সক্রিয়", "Full provenance & budget access")}
          </div>
        </div>
      </div>

      {/* Main Split: Urgent vs Long-Term Issues + Interactive Bangladesh Division Map */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Priority Issues (Urgent vs Long-term) */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {t(
                    "জাতীয় অগ্রাধিকার তালিকা (জরুরি বনাম দীর্ঘমেয়াদি)",
                    "National Priority Queue (Urgent vs. Long-Term)"
                  )}
                </h2>
                <p className="text-xs text-slate-500">
                  {t(
                    "জরুরি সংকট যেন শিক্ষা বা কাঠামোগত উন্নয়নকে আড়াল না করে সেজন্য পৃথক তালিকা",
                    "Dual-track ranking ensures urgent shocks do not crowd out long-term goals"
                  )}
                </p>
              </div>
              <button
                onClick={() => onNavigate("scenario")}
                className="rounded-lg border border-emerald-700/20 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                {t("Scenario Lab চালান", "Run Scenario Lab")}
              </button>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                {t("১. জরুরি পদক্ষেপ প্রয়োজন (Urgent Action)", "1. Urgent Action Required")}
              </div>
              {urgentIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="rounded-lg border border-rose-200/80 bg-rose-50/40 p-3.5 transition hover:border-rose-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="max-w-lg">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                        <h3 className="text-sm font-bold text-slate-900">
                          {issue.title[lang]}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {issue.summary[lang]}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="rounded-full bg-rose-600 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                        {t("জরুরিতা", "Urgency")}: {issue.urgency}/100
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {t("প্রমাণ আস্থা", "Confidence")}: {issue.confidence}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rose-200/60 pt-2.5 text-xs">
                    <span className="text-slate-600">
                      <strong className="text-slate-800">{t("প্রভাবিত:", "Affected:")}</strong>{" "}
                      {issue.affectedPopulation[lang]} ·{" "}
                      <span className="font-medium text-rose-700">
                        {issue.deteriorationRate[lang]}
                      </span>
                    </span>
                    <button
                      onClick={() => {
                        onSelectIssueForBrief(issue.id);
                        onNavigate("brief");
                      }}
                      className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-emerald-800"
                    >
                      {t("সিদ্ধান্তপত্র দেখুন", "Generate Decision Brief")}
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                {t("২. দীর্ঘমেয়াদি কাঠামোগত অগ্রাধিকার (Long-Term)", "2. Long-Term Structural Priority")}
              </div>
              {longTermIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 transition hover:border-emerald-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="max-w-lg">
                      <h3 className="text-sm font-bold text-slate-900">
                        {issue.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {issue.summary[lang]}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                      {t("তীব্রতা", "Severity")}: {issue.severity}/100
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-slate-200 pt-2 text-xs">
                    <span className="text-slate-600">{issue.affectedPopulation[lang]}</span>
                    <button
                      onClick={() => {
                        onSelectIssueForBrief(issue.id);
                        onNavigate("brief");
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                    >
                      {t("ব্রিফ দেখুন", "View Brief")}
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive Bangladesh 8-Division Risk Map */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h2 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <MapPin className="h-4 w-4 text-emerald-700" />
                  {t("ভৌগোলিক ঝুঁকি মানচিত্র (৮ বিভাগ)", "Geospatial Division Risk Map")}
                </h2>
                <p className="text-xs text-slate-500">
                  {t("বিভাগের ওপর ক্লিক করে আঞ্চলিক চাপ দেখুন", "Click any division to inspect regional indicators")}
                </p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-semibold">
                <span className="flex items-center gap-1 text-rose-700">
                  <span className="h-2 w-2 rounded-full bg-rose-500" /> 76+
                </span>
                <span className="flex items-center gap-1 text-orange-700">
                  <span className="h-2 w-2 rounded-full bg-orange-500" /> 70+
                </span>
                <span className="flex items-center gap-1 text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" /> &lt;70
                </span>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 items-center gap-3 sm:grid-cols-12 lg:grid-cols-1 xl:grid-cols-12">
              <div className="flex justify-center rounded-lg bg-slate-50 p-2 sm:col-span-6 lg:col-span-12 xl:col-span-6">
                <svg
                  viewBox="20 10 330 405"
                  className="h-64 w-full max-w-[260px]"
                  role="img"
                  aria-label="Bangladesh Division Risk Topology"
                >
                  {divisions.map((div) => {
                    const palette = riskColor(div.riskScore);
                    const active = div.id === selectedDiv.id;
                    return (
                      <g
                        key={div.id}
                        onClick={() => setSelectedDivId(div.id)}
                        className="cursor-pointer transition-opacity hover:opacity-90"
                      >
                        <path
                          d={div.path}
                          fill={palette.fill}
                          stroke={active ? "#0f172a" : palette.stroke}
                          strokeWidth={active ? 2.8 : 1.4}
                        />
                        <text
                          x={div.cx}
                          y={div.cy - 2}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          fill={palette.text}
                        >
                          {div.name[lang]}
                        </text>
                        <text
                          x={div.cx}
                          y={div.cy + 11}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill="#0f172a"
                        >
                          {div.riskScore}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-3 sm:col-span-6 lg:col-span-12 xl:col-span-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {t("নির্বাচিত বিভাগ", "Selected Division")}
                    </div>
                    <div className="text-base font-bold text-slate-900">
                      {selectedDiv.name[lang]}
                    </div>
                  </div>
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    {t("ঝুঁকি", "Risk")}: {selectedDiv.riskScore}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded bg-white p-2 shadow-2xs">
                    <div className="text-[10px] text-slate-500">
                      {t("খাদ্য মূল্যস্ফীতি", "Food Inflation")}
                    </div>
                    <div className="font-mono text-sm font-bold text-rose-700">
                      {selectedDiv.foodInflation}
                    </div>
                  </div>
                  <div className="rounded bg-white p-2 shadow-2xs">
                    <div className="text-[10px] text-slate-500">
                      {t("স্বাস্থ্য প্রস্তুতি", "Health Ready")}
                    </div>
                    <div className="font-mono text-sm font-bold text-emerald-700">
                      {selectedDiv.healthReadiness}%
                    </div>
                  </div>
                  <div className="rounded bg-white p-2 shadow-2xs">
                    <div className="text-[10px] text-slate-500">
                      {t("স্কুল উপস্থিতি", "Retention")}
                    </div>
                    <div className="font-mono text-sm font-bold text-slate-800">
                      {selectedDiv.schoolRetention}%
                    </div>
                  </div>
                  <div className="rounded bg-white p-2 shadow-2xs">
                    <div className="text-[10px] text-slate-500">
                      {t("সক্রিয় প্রকল্প", "Projects")}
                    </div>
                    <div className="font-mono text-sm font-bold text-slate-800">
                      {selectedDiv.activeProjects}
                    </div>
                  </div>
                </div>

                <div className="rounded border border-amber-200 bg-amber-50 p-2 text-[11px] leading-snug text-amber-900">
                  <strong>{t("সতর্কতা:", "Alert:")}</strong> {selectedDiv.topAlert[lang]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Phase-1 Sectors Live Pulse Cards */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Database className="h-4 w-4 text-emerald-700" />
            {t("পাইলট ৫ সেক্টরের তাৎক্ষণিক অবস্থা (Phase-1 Sectors)", "Phase-1 5-Sector Live Pulse")}
          </h2>
          <button
            onClick={() => onNavigate("sectors")}
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            {t("ক্রস-সেক্টর বিশ্লেষণ দেখুন →", "Explore Cross-Sector Causality →")}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">
          {sectors.map((sec) => (
            <div
              key={sec.id}
              onClick={() => onNavigate("sectors")}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-emerald-400 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-bold text-slate-900">
                  {sec.shortName[lang]}
                </div>
                <span
                  className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    sec.trend === "up"
                      ? "bg-emerald-50 text-emerald-700"
                      : sec.trend === "down"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {sec.trend === "up" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : sec.trend === "down" ? (
                    <TrendingDown className="h-3 w-3" />
                  ) : null}
                  {sec.score}/100
                </span>
              </div>

              <div className="mt-2 flex items-end justify-between">
                <div>
                  <div className="text-[11px] text-slate-500">
                    {sec.headlineMetric.label[lang]}
                  </div>
                  <div className="font-mono text-lg font-bold text-slate-900">
                    {sec.headlineMetric.value}
                  </div>
                </div>
                <Sparkline data={sec.sparkline} trend={sec.trend} />
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500">
                <span className="font-mono">{sec.sourceTag}</span>
                <span className="flex items-center gap-0.5 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" /> {sec.confidence}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
