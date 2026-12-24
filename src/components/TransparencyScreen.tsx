"use client";

import { CheckCircle2, Eye, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import type { CommitmentItem, DecisionAction, Lang, PortalMode } from "@/lib/types";

interface TransparencyScreenProps {
  lang: Lang;
  portal: PortalMode;
  commitments: CommitmentItem[];
  decisions: DecisionAction[];
  restrictedHiddenCount: number;
  onChangePortal: (mode: PortalMode) => void;
}

export default function TransparencyScreen({
  lang,
  portal,
  commitments,
  decisions,
  restrictedHiddenCount,
  onChangePortal,
}: TransparencyScreenProps) {
  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  const zones = [
    {
      id: "public",
      title: t("১. Public Zone", "1. Public Zone"),
      desc: t(
        "প্রকাশযোগ্য জাতীয় সূচক, প্রতিশ্রুতির অগ্রগতি ও নাগরিক ফলাফল",
        "Public indicators, verified commitments & citizen outcomes"
      ),
      active: portal === "citizen",
    },
    {
      id: "internal",
      title: t("২. Govt Internal Zone", "2. Govt Internal Zone"),
      desc: t(
        "মন্ত্রণালয়ের সমন্বয়, বিলম্বের কারণ ও নীতিগত বিকল্প",
        "Inter-ministry coordination, bottleneck logs & policy drafts"
      ),
      active: portal === "pmo" || portal === "audit",
    },
    {
      id: "restricted",
      title: t("৩. Restricted Zone", "3. Restricted Zone"),
      desc: t(
        "ব্যক্তিগত তদন্ত, গোপন অডিট ও সীমিত প্রবেশাধিকারযোগ্য নথি",
        "Investigation records & role-restricted audit evidence"
      ),
      active: false,
    },
    {
      id: "critical",
      title: t("৪. Critical Security Zone", "4. Critical Security Zone"),
      desc: t(
        "জাতীয় নিরাপত্তার সংবেদনশীল তথ্য (পাবলিক AI বা ওয়েব ড্যাশবোর্ডে উন্মুক্ত নয়)",
        "Air-gapped national security (excluded from public AI & web portal)"
      ),
      active: false,
    },
  ];

  const publicCommitments = commitments.filter((c) => c.publicVisible);

  return (
    <div className="space-y-5">
      {/* Security Zone Architecture Visualizer */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              {t(
                "Public Transparency & ৪-স্তরের নিরাপত্তা অঞ্চল (Security Zones)",
                "Public Transparency & 4-Zone Access Control"
              )}
            </h2>
            <p className="text-xs text-slate-500">
              {t(
                "একই জাতীয় ডেটাবেসের ওপর ৩টি পোর্টাল — প্রতিটি ব্যবহারকারীর অনুমতি অনুযায়ী তথ্য ফিল্টার হয়",
                "Three experiences on one sovereign data core — strictly filtered by role & security zone"
              )}
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg bg-slate-100 p-1">
            {(["pmo", "audit", "citizen"] as PortalMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => onChangePortal(mode)}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                  portal === mode
                    ? "bg-emerald-800 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {mode === "pmo"
                  ? t("PMO রুম", "PMO Room")
                  : mode === "audit"
                    ? t("অডিট পোর্টাল", "Audit Portal")
                    : t("নাগরিক পোর্টাল", "Citizen Portal")}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {zones.map((z) => (
            <div
              key={z.id}
              className={`rounded-xl border p-3 text-xs ${
                z.active
                  ? "border-emerald-600 bg-emerald-50/70"
                  : "border-slate-200 bg-slate-50/70"
              }`}
            >
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>{z.title}</span>
                {z.id === "critical" || z.id === "restricted" ? (
                  <Lock className="h-3.5 w-3.5 text-rose-600" />
                ) : (
                  <Eye className="h-3.5 w-3.5 text-emerald-700" />
                )}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{z.desc}</p>
            </div>
          ))}
        </div>

        {portal === "citizen" && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-950">
            <ShieldAlert className="h-4 w-4 text-emerald-700" />
            <span>
              {t(
                `নাগরিক মোড সক্রিয়: ${restrictedHiddenCount}টি অভ্যন্তরীণ মন্ত্রিপরিষদ নথি ও সংবেদনশীল বিলম্ব-নোট স্বয়ংক্রিয়ভাবে গোপন করা হয়েছে।`,
                `Citizen Mode Active: ${restrictedHiddenCount} internal cabinet items & sensitive administrative notes are automatically masked.`
              )}
            </span>
          </div>
        )}
      </div>

      {/* Citizen-Facing Outcome Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900">
            {t(
              "নাগরিকের জন্য প্রকাশযোগ্য সরকারি প্রতিশ্রুতির অগ্রগতি",
              "Publicly Verified Commitment Progress"
            )}
          </h3>
          <div className="mt-3 space-y-2.5">
            {publicCommitments.map((c) => (
              <div
                key={c.id}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-slate-900">{c.title[lang]}</div>
                  <span className="shrink-0 font-mono font-bold text-emerald-700">
                    {c.progress}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                  <span>{c.outcomeNote[lang]}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-800">
                    <CheckCircle2 className="h-3 w-3" /> {c.evidenceStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900">
            {t(
              "সিদ্ধান্তের পর মানুষের জীবনে প্রভাব (Outcome Tracker)",
              "Post-Decision Citizen Impact Summary"
            )}
          </h3>
          <div className="mt-3 space-y-2.5">
            {decisions.map((d) => (
              <div
                key={d.id}
                className="rounded-lg border border-slate-200 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-emerald-800">{d.id}</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {t("বাজেট:", "Budget:")} ৳{d.budgetCr} Cr
                  </span>
                </div>
                <div className="mt-1 font-bold text-slate-900">{d.title[lang]}</div>
                <div className="mt-1.5 rounded bg-emerald-50 p-2 text-emerald-950">
                  <strong>{t("বর্তমান ফল:", "Measured Result:")}</strong>{" "}
                  {d.actualOutcome[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
