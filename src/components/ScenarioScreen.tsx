"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Sliders, Sparkles } from "lucide-react";
import type {
  DecisionAction,
  Lang,
  PortalMode,
  ScreenId,
  SimulationResult,
} from "@/lib/types";

interface ScenarioScreenProps {
  lang: Lang;
  portal: PortalMode;
  onDecisionCreated: (created: DecisionAction) => void;
  onNavigate: (screen: ScreenId) => void;
}

export default function ScenarioScreen({
  lang,
  portal,
  onDecisionCreated,
  onNavigate,
}: ScenarioScreenProps) {
  const [omsExpansionPct, setOmsExpansionPct] = useState(55);
  const [fuelDutyCutPct, setFuelDutyCutPct] = useState(20);
  const [importTariffCutPct, setImportTariffCutPct] = useState(25);
  const [marketMonitoringPct, setMarketMonitoringPct] = useState(65);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [dispatching, setDispatching] = useState(false);
  const [dispatchedId, setDispatchedId] = useState<string | null>(null);

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/simulate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            issueId: "food-price-pressure",
            omsExpansionPct,
            fuelDutyCutPct,
            importTariffCutPct,
            marketMonitoringPct,
          }),
        });
        const data = (await res.json()) as { result: SimulationResult };
        setResult(data.result);
      } catch {
        // Ignore aborted fetches during fast slider drag
      }
    }, 80);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [omsExpansionPct, fuelDutyCutPct, importTariffCutPct, marketMonitoringPct]);

  async function handleSendToTracker() {
    if (!result || portal === "citizen") return;
    setDispatching(true);
    try {
      const res = await fetch("/api/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          issueId: "food-price-pressure",
          title: {
            bn: `Scenario Lab প্যাকেজ: OMS +${omsExpansionPct}%, পরিবহন রিবেট ${fuelDutyCutPct}%`,
            en: `Scenario Lab Package: OMS +${omsExpansionPct}%, Freight Cut ${fuelDutyCutPct}%`,
          },
          selectedOption: {
            bn: `কাস্টম সিমুলেটেড নীতি (শুল্ক -${importTariffCutPct}%, মনিটরিং ${marketMonitoringPct}%)`,
            en: `Simulated Mix (Tariff -${importTariffCutPct}%, Monitoring ${marketMonitoringPct}%)`,
          },
          approvedBy: "PMO Scenario Lab Authorization",
          budgetCr: result.fiscalCostCr,
          expectedOutcome: result.summary,
        }),
      });
      const data = (await res.json()) as { created: DecisionAction };
      setDispatchedId(data.created.id);
      onDecisionCreated(data.created);
    } finally {
      setDispatching(false);
    }
  }

  // Build SVG projection chart coordinates
  const chartW = 520;
  const chartH = 200;
  const padX = 38;
  const padY = 22;
  const minVal = 5.5;
  const maxVal = 12.8;

  const toX = (idx: number, len: number) =>
    padX + (idx / Math.max(1, len - 1)) * (chartW - padX * 2);
  const toY = (val: number) =>
    chartH - padY - ((val - minVal) / (maxVal - minVal)) * (chartH - padY * 2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Sliders className="h-4 w-4 text-emerald-700" />
            {t(
              "Scenario Lab — নীতিগত সিদ্ধান্তের তাৎক্ষণিক প্রভাব সিমুলেশন",
              "Scenario Lab — Interactive Policy Impact Simulator"
            )}
          </h2>
          <p className="text-xs text-slate-500">
            {t(
              "স্লাইডার পরিবর্তন করে দেখুন—কোন নীতিতে কত বাজেট লাগবে এবং খাদ্যদাম ও পরিবারে কী প্রভাব পড়বে",
              "Adjust policy levers to compare fiscal outlay, food inflation curve & household protection"
            )}
          </p>
        </div>

        <button
          onClick={() => {
            setOmsExpansionPct(55);
            setFuelDutyCutPct(20);
            setImportTariffCutPct(25);
            setMarketMonitoringPct(65);
            setDispatchedId(null);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t("রিসেট", "Reset Levers")}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Policy Levers */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-5">
          <h3 className="text-sm font-bold text-slate-900">
            {t("নীতিগত লিভার (Policy Levers)", "Policy Intervention Levers")}
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>{t("১. মোবাইল OMS ও ভর্তুকি সম্প্রসারণ", "1. Mobile OMS & Subsidy Expansion")}</span>
                <span className="font-mono text-emerald-700">+{omsExpansionPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={omsExpansionPct}
                onChange={(e) => setOmsExpansionPct(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700"
              />
              <div className="text-[11px] text-slate-500">
                {t("উচ্চ-ঝুঁকির ১৪ জেলায় সরাসরি ন্যায্যমূল্যে চাল-ডাল-তেল সরবরাহ", "Direct low-price staple distribution across 14 high-risk districts")}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>{t("২. কৃষি পরিবহনে ডিজেল/টোল ছাড়", "2. Agri-Freight Diesel & Toll Rebate")}</span>
                <span className="font-mono text-emerald-700">-{fuelDutyCutPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={fuelDutyCutPct}
                onChange={(e) => setFuelDutyCutPct(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700"
              />
              <div className="text-[11px] text-slate-500">
                {t("উত্তরবঙ্গ-ঢাকা কৃষি করিডোরে পণ্য পরিবহন ব্যয় কমানো", "Lowers North-to-Dhaka freight cost on perishable & grain cargo")}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>{t("৩. অত্যাবশ্যকীয় আমদানি শুল্ক হ্রাস", "3. Essential Import Tariff Reduction")}</span>
                <span className="font-mono text-emerald-700">-{importTariffCutPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={importTariffCutPct}
                onChange={(e) => setImportTariffCutPct(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700"
              />
              <div className="text-[11px] text-slate-500">
                {t("ভোজ্যতেল ও ডাল আমদানিতে শুল্ক ছাড় (বেশি ছাড়ে রাজস্ব চাপ বাড়ে)", "Reduces landed cost of oil/lentils (trades off NBR customs revenue)")}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>{t("৪. পাইকারি-খুচরা বাজার ও বন্দর তদারকি", "4. Wholesale Market & Port Green-Lane")}</span>
                <span className="font-mono text-emerald-700">{marketMonitoringPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={marketMonitoringPct}
                onChange={(e) => setMarketMonitoringPct(Number(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700"
              />
              <div className="text-[11px] text-slate-500">
                {t("সিন্ডিকেট মার্জিন কমায় ও সরবরাহের সময়সীমা দ্রুত করে", "Compresses intermediary markup & accelerates port clearance")}
              </div>
            </div>
          </div>

          {portal !== "citizen" && result && (
            <div className="border-t border-slate-100 pt-3">
              <button
                onClick={handleSendToTracker}
                disabled={dispatching}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800"
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                {dispatching
                  ? t("পাঠানো হচ্ছে...", "Dispatching...")
                  : t(
                      "এই সিমুলেটেড প্যাকেজটি অনুমোদন ও ট্র্যাকারে পাঠান",
                      "Authorize & Send Package to Action Tracker"
                    )}
              </button>
              {dispatchedId && (
                <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 p-2 text-xs text-emerald-900">
                  <span className="font-mono font-bold">Created {dispatchedId}</span>
                  <button
                    onClick={() => onNavigate("actions")}
                    className="inline-flex items-center gap-1 font-bold text-emerald-800 underline"
                  >
                    {t("ট্র্যাকারে দেখুন", "View Tracker")}
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Real-Time Simulation Output & Chart */}
        <div className="space-y-4 lg:col-span-7">
          {result && (
            <>
              {/* 4 Live Outcome Metrics */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                  <div className="text-[11px] text-slate-500">
                    {t("সম্ভাব্য মূল্যহ্রাস", "Price Relief")}
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-emerald-700">
                    -{result.priceReliefPct}%
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                  <div className="text-[11px] text-slate-500">
                    {t("বাজেট ব্যয়", "Fiscal Cost")}
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    ৳{result.fiscalCostCr} Cr
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                  <div className="text-[11px] text-slate-500">
                    {t("সুরক্ষিত পরিবার", "Households")}
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-emerald-700">
                    {result.householdsProtectedLakhs}L
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                  <div className="text-[11px] text-slate-500">
                    {t("ঝুঁকি সূচক", "Risk Drop")}
                  </div>
                  <div className="mt-1 font-mono text-xl font-bold text-slate-900">
                    {result.baselineRiskIndex} →{" "}
                    <span className="text-emerald-700">{result.riskIndexAfter}</span>
                  </div>
                </div>
              </div>

              {/* 6-Month Inflation Trajectory SVG Chart */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {t(
                      "৬-মাসের খাদ্য মূল্যস্ফীতি প্রক্ষেপণ (কিছু না করা বনাম হস্তক্ষেপ)",
                      "6-Month Food Inflation Trajectory (Baseline vs. Policy Mix)"
                    )}
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] font-semibold">
                    <span className="flex items-center gap-1 text-rose-600">
                      <span className="h-2 w-4 rounded bg-rose-500" />
                      {t("হস্তক্ষেপ ছাড়া", "No Action")}
                    </span>
                    <span className="flex items-center gap-1 text-emerald-700">
                      <span className="h-2 w-4 rounded bg-emerald-600" />
                      {t("সিমুলেটেড নীতি", "Simulated Policy")}
                    </span>
                  </div>
                </div>

                <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full overflow-visible">
                  {[6, 8, 10, 12].map((tick) => {
                    const y = toY(tick);
                    return (
                      <g key={tick}>
                        <line
                          x1={padX}
                          y1={y}
                          x2={chartW - padX}
                          y2={y}
                          stroke="#e2e8f0"
                          strokeDasharray="3 3"
                        />
                        <text
                          x={padX - 8}
                          y={y + 3}
                          textAnchor="end"
                          fontSize="10"
                          fill="#64748b"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Baseline polyline */}
                  <polyline
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    points={result.monthlyProjection
                      .map((p, i) => `${toX(i, result.monthlyProjection.length)},${toY(p.baselinePriceIndex)}`)
                      .join(" ")}
                  />

                  {/* Simulated polyline */}
                  <polyline
                    fill="none"
                    stroke="#059669"
                    strokeWidth="3"
                    points={result.monthlyProjection
                      .map((p, i) => `${toX(i, result.monthlyProjection.length)},${toY(p.simulatedPriceIndex)}`)
                      .join(" ")}
                  />

                  {result.monthlyProjection.map((p, i) => {
                    const x = toX(i, result.monthlyProjection.length);
                    const ySim = toY(p.simulatedPriceIndex);
                    const yBase = toY(p.baselinePriceIndex);
                    return (
                      <g key={p.month.en}>
                        <circle cx={x} cy={yBase} r="3.5" fill="#e11d48" />
                        <circle cx={x} cy={ySim} r="4.5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
                        <text
                          x={x}
                          y={ySim - 9}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="#065f46"
                        >
                          {p.simulatedPriceIndex}%
                        </text>
                        <text
                          x={x}
                          y={chartH - 4}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="600"
                          fill="#475569"
                        >
                          {p.month[lang]}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 rounded-lg bg-emerald-50 p-2.5 text-xs font-medium text-emerald-950">
                  {result.summary[lang]}
                </div>
              </div>

              {/* Cross-Sector Spillover Summary */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {result.crossSectorImpact.map((cs, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-xs"
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{cs.sector[lang]}</span>
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          cs.effect === "positive"
                            ? "text-emerald-600"
                            : cs.effect === "fiscal_load"
                              ? "text-amber-600"
                              : "text-slate-400"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-slate-600">{cs.deltaLabel[lang]}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
