"use client";

import { useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, GitBranch, Network } from "lucide-react";
import type { Lang, ScreenId, SectorMetric } from "@/lib/types";

interface SectorsScreenProps {
  lang: Lang;
  sectors: SectorMetric[];
  onNavigate: (screen: ScreenId) => void;
}

interface CausalNode {
  id: string;
  label: { bn: string; en: string };
  sector: { bn: string; en: string };
  impact: string;
  role: "driver" | "hub" | "spillover";
  detail: { bn: string; en: string };
}

const CAUSAL_NODES: CausalNode[] = [
  {
    id: "fuel",
    label: { bn: "ডিজেল ও সড়ক পরিবহন ব্যয়", en: "Diesel & Road Freight Cost" },
    sector: { bn: "অর্থনীতি ও জ্বালানি", en: "Economy & Transport" },
    impact: "+19% Freight",
    role: "driver",
    detail: {
      bn: "উত্তরবঙ্গ থেকে ঢাকায় কৃষিপণ্য পরিবহনে ট্রাক ভাড়া ও সড়ক বাধার কারণে প্রতি কেজিতে ৪–৬ টাকা যুক্ত হচ্ছে।",
      en: "North-to-Dhaka truck freight and corridor delays add BDT 4–6/kg before urban retail.",
    },
  },
  {
    id: "port",
    label: { bn: "বন্দর খালাস ও শুল্ক বিলম্ব", en: "Port Dwell & Import Tariff" },
    sector: { bn: "বাণিজ্য ও জনপ্রশাসন", en: "Commerce & Admin" },
    impact: "+4.8 Days",
    role: "driver",
    detail: {
      bn: "ভোজ্যতেল ও ডাল খালাসে গড় ৪.৮ দিন বেশি সময় লাগায় পাইকারি বাজারে কৃত্রিম টান তৈরি হয়।",
      en: "4.8-day port clearance lag on edible oil & lentils tightens wholesale liquidity.",
    },
  },
  {
    id: "spread",
    label: { bn: "পাইকারি–খুচরা মার্জিন ব্যবধান", en: "Wholesale–Retail Markup" },
    sector: { bn: "কৃষি ও বাজার", en: "Agri & Market (DAM)" },
    impact: "+18.4% Spread",
    role: "driver",
    detail: {
      bn: "সরকারি মজুত ১৪.৮ লক্ষ টন থাকার পরও মধ্যস্বত্বভোগী স্তরে মূল্য সংযোজন স্বাভাবিকের চেয়ে ৮% বেশি।",
      en: "Despite 14.8L MT public grain stock, intermediary margins exceed baseline by 8%.",
    },
  },
  {
    id: "food_hub",
    label: { bn: "জাতীয় খাদ্যমূল্য চাপ (১১.২%)", en: "National Food Price Pressure (11.2%)" },
    sector: { bn: "আন্তঃসেক্টর সংকট কেন্দ্র", en: "Cross-Sector Crisis Hub" },
    impact: "Urgency 92/100",
    role: "hub",
    detail: {
      bn: "এটি একক মন্ত্রণালয়ের সমস্যা নয়—কৃষি, অর্থ, বাণিজ্য ও পরিবহনের সমন্বিত সিদ্ধান্ত ছাড়া স্থায়ী সমাধান অসম্ভব।",
      en: "Not a single-ministry issue—requires joint Food, Finance, Commerce & Transport action.",
    },
  },
  {
    id: "nutrition",
    label: { bn: "পারিবারিক পুষ্টি ও স্বাস্থ্য ব্যয়", en: "Household Nutrition & Health Stress" },
    sector: { bn: "স্বাস্থ্য সেক্টর", en: "Health Sector" },
    impact: "67% OOP Burden",
    role: "spillover",
    detail: {
      bn: "খাদ্যব্যয় বেড়ে যাওয়ায় নিম্ন-আয়ের পরিবার প্রোটিন কমায় ও চিকিৎসা ব্যয়ের চাপে পড়ে।",
      en: "Higher food spend forces lower-income families to cut nutrition and defer care.",
    },
  },
  {
    id: "dropout",
    label: { bn: "কিশোর শ্রম ও স্কুল ঝরে পড়া", en: "Youth Labor & School Dropout" },
    sector: { bn: "শিক্ষা সেক্টর", en: "Education Sector" },
    impact: "18.7% Dropout",
    role: "spillover",
    detail: {
      bn: "মূল্যস্ফীতি ১০%+ জেলাগুলোতে মাধ্যমিক শিক্ষার্থীদের অনুপস্থিতি ৪.৬% বেশি দেখা গেছে।",
      en: "Districts with >10% food inflation show 4.6% higher secondary absenteeism.",
    },
  },
];

export default function SectorsScreen({
  lang,
  sectors,
  onNavigate,
}: SectorsScreenProps) {
  const [activeSectorId, setActiveSectorId] = useState<string>(sectors[1]?.id ?? "food_agri");
  const [activeNodeId, setActiveNodeId] = useState<string>("food_hub");

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);
  const activeSector = sectors.find((s) => s.id === activeSectorId) ?? sectors[0];
  const activeNode = CAUSAL_NODES.find((n) => n.id === activeNodeId) ?? CAUSAL_NODES[3];

  return (
    <div className="space-y-5">
      {/* Sector Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {sectors.map((sec) => {
          const isActive = sec.id === activeSector.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSectorId(sec.id)}
              className={`rounded-xl border px-3.5 py-2 text-left transition ${
                isActive
                  ? "border-emerald-700 bg-emerald-800 text-white shadow-xs"
                  : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
              }`}
            >
              <div className="text-xs font-bold">{sec.shortName[lang]}</div>
              <div
                className={`mt-0.5 font-mono text-[11px] ${
                  isActive ? "text-emerald-200" : "text-slate-500"
                }`}
              >
                {t("সূচক", "Index")}: {sec.score}/100 ({sec.delta})
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Sector Deep Dive */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                {activeSector.leadMinistry[lang]}
              </div>
              <h2 className="text-base font-bold text-slate-900">
                {activeSector.name[lang]}
              </h2>
            </div>
            <div className="text-right">
              <div className="font-mono text-xs text-slate-500">
                {t("তথ্য নির্ভরযোগ্যতা", "Data Confidence")}
              </div>
              <div className="font-mono text-lg font-bold text-emerald-700">
                {activeSector.confidence}%
              </div>
            </div>
          </div>

          {activeSector.dataConflictFlag && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <span className="font-bold">
                  {t("ডেটা কনফ্লিক্ট ফ্ল্যাগ: ", "Data Reconciliation Flag: ")}
                </span>
                {activeSector.dataConflictFlag[lang]}
              </div>
            </div>
          )}

          <div className="mt-4 space-y-2.5">
            {activeSector.subIndicators.map((ind) => (
              <div
                key={ind.source}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-800">
                    {ind.label[lang]}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                    {t("উৎস", "Source")}: {ind.source} · {t("তারিখ", "Updated")}: {ind.updatedAt}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-slate-900">
                    {ind.value}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      ind.status === "good"
                        ? "bg-emerald-100 text-emerald-800"
                        : ind.status === "warn"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {ind.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Sector Causality Explorer */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <Network className="h-4 w-4 text-emerald-700" />
                {t(
                  "আন্তঃসেক্টর কারণ-প্রভাব গ্রাফ (Cross-Sector Intelligence)",
                  "Cross-Sector Causality Graph"
                )}
              </h3>
              <p className="text-[11px] text-slate-500">
                {t("নোডে ক্লিক করে আন্তঃমন্ত্রণালয় সংযোগ দেখুন", "Click any node to inspect cross-ministry links")}
              </p>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {t("মূল কারণসমূহ (Drivers)", "Upstream Drivers")}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {CAUSAL_NODES.filter((n) => n.role === "driver").map((node) => (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeId(node.id)}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                    activeNodeId === node.id
                      ? "border-amber-500 bg-amber-50 font-semibold text-slate-900"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300"
                  }`}
                >
                  <span>{node.label[lang]}</span>
                  <span className="font-mono text-[11px] font-bold text-amber-700">
                    {node.impact}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-center py-0.5 text-slate-400">
              <GitBranch className="h-4 w-4" />
            </div>

            {CAUSAL_NODES.filter((n) => n.role === "hub").map((node) => (
              <button
                key={node.id}
                onClick={() => setActiveNodeId(node.id)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs transition ${
                  activeNodeId === node.id
                    ? "border-rose-600 bg-rose-600 text-white"
                    : "border-rose-200 bg-rose-50 font-bold text-rose-900"
                }`}
              >
                <span>{node.label[lang]}</span>
                <span className="font-mono text-[11px] font-bold">{node.impact}</span>
              </button>
            ))}

            <div className="pt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {t("অন্য সেক্টরে প্রভাব (Downstream Spillover)", "Downstream Spillover")}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CAUSAL_NODES.filter((n) => n.role === "spillover").map((node) => (
                <button
                  key={node.id}
                  onClick={() => setActiveNodeId(node.id)}
                  className={`rounded-lg border p-2 text-left text-xs transition ${
                    activeNodeId === node.id
                      ? "border-emerald-700 bg-emerald-50 font-semibold text-emerald-950"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300"
                  }`}
                >
                  <div className="font-semibold">{node.label[lang]}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-500">
                    {node.impact}
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Node Insight */}
            <div className="mt-2 rounded-lg border border-slate-200 bg-slate-900 p-3 text-xs text-slate-100">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-300">{activeNode.sector[lang]}</span>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              </div>
              <p className="mt-1 leading-relaxed text-slate-200">
                {activeNode.detail[lang]}
              </p>
              <button
                onClick={() => onNavigate("brief")}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 hover:underline"
              >
                {t("AI Decision Brief-এ সমাধান দেখুন", "Analyze Options in AI Brief")}
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
