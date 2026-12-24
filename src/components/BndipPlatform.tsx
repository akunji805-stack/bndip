"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CheckSquare,
  ClipboardCheck,
  FileText,
  Globe,
  LayoutDashboard,
  ShieldCheck,
  Sliders,
  Video,
} from "lucide-react";
import ActionsScreen from "./ActionsScreen";
import BriefScreen from "./BriefScreen";
import CommitmentsScreen from "./CommitmentsScreen";
import OverviewScreen from "./OverviewScreen";
import ScenarioScreen from "./ScenarioScreen";
import SectorsScreen from "./SectorsScreen";
import TransparencyScreen from "./TransparencyScreen";
import type {
  AuditEntry,
  CommitmentItem,
  DecisionAction,
  DivisionRisk,
  Lang,
  NationalIssue,
  PortalMode,
  ScreenId,
  SectorMetric,
} from "@/lib/types";

interface PlatformPayload {
  portal: PortalMode;
  sectors: SectorMetric[];
  divisions: DivisionRisk[];
  issues: NationalIssue[];
  commitments: CommitmentItem[];
  decisions: DecisionAction[];
  auditLogs: AuditEntry[];
  securityZones: {
    activePortal: PortalMode;
    restrictedHiddenCount: number;
  };
}

export default function BndipPlatform({ initialData }: { initialData: PlatformPayload }) {
  const [data, setData] = useState<PlatformPayload>(initialData);
  const [screen, setScreen] = useState<ScreenId>("overview");
  const [portal, setPortal] = useState<PortalMode>(initialData.portal);
  const [lang, setLang] = useState<Lang>("bn");
  const [selectedIssueId, setSelectedIssueId] = useState<string>("food-price-pressure");
  const [showVideoGuide, setShowVideoGuide] = useState<boolean>(false);

  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  const loadPortalData = useCallback(async (mode: PortalMode) => {
    setPortal(mode);
    const res = await fetch(`/api/platform?portal=${mode}`, { cache: "no-store" });
    const next = (await res.json()) as PlatformPayload;
    setData(next);
  }, []);

  useEffect(() => {
    // Keep synced if user switches portal
  }, []);

  const navItems: { id: ScreenId; label: { bn: string; en: string }; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: { bn: "১. জাতীয় পরিস্থিতি", en: "1. National Overview" }, icon: LayoutDashboard },
    { id: "commitments", label: { bn: "২. প্রতিশ্রুতি পর্যবেক্ষণ", en: "2. Commitment Monitor" }, icon: ClipboardCheck },
    { id: "sectors", label: { bn: "৩. সেক্টর ইন্টেলিজেন্স", en: "3. Sector Intelligence" }, icon: Activity },
    { id: "brief", label: { bn: "৪. AI সিদ্ধান্তপত্র", en: "4. AI Decision Brief" }, icon: FileText },
    { id: "scenario", label: { bn: "৫. সিনারিও ল্যাব", en: "5. Scenario Lab" }, icon: Sliders },
    { id: "actions", label: { bn: "৬. অ্যাকশন ট্র্যাকার", en: "6. Action Tracker" }, icon: CheckSquare },
    { id: "transparency", label: { bn: "৭. জনস্বচ্ছতা পোর্টাল", en: "7. Citizen Transparency" }, icon: ShieldCheck },
  ];

  const activeDecisionsCount = data.decisions.length;
  const delayedDecisionsCount = data.decisions.filter((d) => d.status === "delayed").length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/70">
      {/* Top Sovereign Command Header */}
      <header className="sticky top-0 z-30 border-b border-emerald-950/15 bg-[#062019] text-white shadow-sm">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          {/* Brand Crest */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-900/70">
              <svg viewBox="0 0 32 32" className="h-6 w-6">
                <rect width="32" height="32" rx="6" fill="#006A4E" />
                <circle cx="15" cy="16" r="7" fill="#F42A41" />
                <path
                  d="M20 9 L26 16 L20 23"
                  fill="none"
                  stroke="#A7F3D0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold tracking-tight text-white">
                  BNDIP
                </span>
                <span className="hidden rounded bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300 sm:inline-block">
                  PROTOTYPE · SIMULATED DATA
                </span>
              </div>
              <div className="text-[11px] text-emerald-200/90">
                {t(
                  "বাংলাদেশ জাতীয় উন্নয়ন ও সিদ্ধান্ত বুদ্ধিমত্তা প্ল্যাটফর্ম",
                  "Bangladesh National Development Intelligence Platform"
                )}
              </div>
            </div>
          </div>

          {/* Right Controls: 3-Portal Switcher + Language + Video Cue */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 3-Portal Role Switcher */}
            <div className="flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5 text-[11px]">
              {(["pmo", "audit", "citizen"] as PortalMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => void loadPortalData(mode)}
                  className={`rounded-md px-2.5 py-1 font-semibold transition ${
                    portal === mode
                      ? "bg-emerald-500 text-slate-950"
                      : "text-emerald-100 hover:bg-white/10"
                  }`}
                >
                  {mode === "pmo"
                    ? t("PMO রুম", "PMO Room")
                    : mode === "audit"
                      ? t("অডিট জোন", "Audit Zone")
                      : t("নাগরিক পোর্টাল", "Citizen View")}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLang((l) => (l === "bn" ? "en" : "bn"))}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-300" />
              {lang === "bn" ? "EN" : "বাংলা"}
            </button>

            {/* 2-Min Video Presenter Cue Toggle */}
            <button
              onClick={() => setShowVideoGuide((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                showVideoGuide
                  ? "border-amber-300 bg-amber-400 text-slate-950"
                  : "border-white/15 bg-white/5 text-amber-200 hover:bg-white/10"
              }`}
            >
              <Video className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {t("২-মিনিট ভিডিও গাইড", "2-Min Video Cue")}
              </span>
            </button>
          </div>
        </div>

        {/* 7-Screen Navigation Strip */}
        <nav className="border-t border-white/10 bg-[#041812]">
          <div className="mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-4 py-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setScreen(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-emerald-500 text-slate-950 shadow-xs"
                      : "text-emerald-100/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label[lang]}</span>
                  {item.id === "actions" && (
                    <span
                      className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                        active ? "bg-slate-950 text-white" : "bg-white/15 text-emerald-200"
                      }`}
                    >
                      {activeDecisionsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Optional 2-Minute Video Script Cue Strip */}
      {showVideoGuide && (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
            <div>
              <strong>{t("২-মিনিট প্রেজেন্টেশন ফ্লো:", "2-Min Video Flow:")}</strong>{" "}
              {t(
                "(১) ১-এ বিভাগীয় ম্যাপ ও সংকট দেখান → (২) ৩-এ ক্রস-সেক্টর গ্রাফ → (৩) ৪-এ AI Decision Brief ও 'Approve' বাটনে ক্লিক → (৪) ৫-এ স্লাইডার সরান → (৫) ৬-এ নতুন DEC আইডি ও মাইলস্টোন টগল → (৬) ৭-এ Citizen Mode সুইচ!",
                "(1) Overview Map (0:00–0:25) → (2) Cross-Sector Graph (0:25–0:45) → (3) AI Brief & Approve Button (0:45–1:15) → (4) Scenario Sliders (1:15–1:35) → (5) Action Tracker & Audit (1:35–1:50) → (6) Citizen Portal Masking (1:50–2:00)"
              )}
            </div>
            <button
              onClick={() => setShowVideoGuide(false)}
              className="rounded bg-amber-200 px-2 py-0.5 font-bold hover:bg-amber-300"
            >
              {t("লুকান (রেকর্ডিং শুরু)", "Hide for Recording")}
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5">
        {screen === "overview" && (
          <OverviewScreen
            lang={lang}
            portal={portal}
            sectors={data.sectors}
            divisions={data.divisions}
            issues={data.issues}
            activeDecisionsCount={activeDecisionsCount}
            delayedDecisionsCount={delayedDecisionsCount}
            onNavigate={setScreen}
            onSelectIssueForBrief={setSelectedIssueId}
          />
        )}

        {screen === "commitments" && (
          <CommitmentsScreen
            lang={lang}
            commitments={data.commitments}
            sectors={data.sectors}
          />
        )}

        {screen === "sectors" && (
          <SectorsScreen
            lang={lang}
            sectors={data.sectors}
            onNavigate={setScreen}
          />
        )}

        {screen === "brief" && (
          <BriefScreen
            lang={lang}
            portal={portal}
            issues={data.issues}
            selectedIssueId={selectedIssueId}
            onSelectIssue={setSelectedIssueId}
            onDecisionCreated={() => void loadPortalData(portal)}
            onNavigate={setScreen}
          />
        )}

        {screen === "scenario" && (
          <ScenarioScreen
            lang={lang}
            portal={portal}
            onDecisionCreated={() => void loadPortalData(portal)}
            onNavigate={setScreen}
          />
        )}

        {screen === "actions" && (
          <ActionsScreen
            lang={lang}
            portal={portal}
            decisions={data.decisions}
            auditLogs={data.auditLogs}
            onRefreshDecisions={(decisions, auditLogs) =>
              setData((prev) => ({ ...prev, decisions, auditLogs }))
            }
          />
        )}

        {screen === "transparency" && (
          <TransparencyScreen
            lang={lang}
            portal={portal}
            commitments={data.commitments}
            decisions={data.decisions}
            restrictedHiddenCount={data.securityZones.restrictedHiddenCount}
            onChangePortal={(mode) => void loadPortalData(mode)}
          />
        )}
      </main>

      {/* Sovereign Footer */}
      <footer className="border-t border-slate-200 bg-white px-4 py-3 text-[11px] text-slate-500">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
          <span>
            <strong>BNDIP</strong> ·{" "}
            {t(
              "প্রস্তাবিত জাতীয় উন্নয়ন ও সিদ্ধান্ত বুদ্ধিমত্তা প্ল্যাটফর্ম (প্রোটোটাইপ ডেমো)",
              "Proposed Bangladesh National Development Intelligence Platform (Prototype Demo)"
            )}
          </span>
          <span>
            {t(
              "নীতি: AI পরামর্শ দেয়; চূড়ান্ত সিদ্ধান্ত নেন দায়িত্বপ্রাপ্ত মানুষ",
              "Principle: AI advises with evidence; authorized humans decide"
            )}
          </span>
        </div>
      </footer>
    </div>
  );
}
