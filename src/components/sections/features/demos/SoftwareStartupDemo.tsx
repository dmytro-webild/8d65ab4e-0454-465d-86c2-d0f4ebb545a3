import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Circle,
  Clock,
  Code2,
  Copy,
  GitBranch,
  Layers,
  Lock,
  Minus,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import type { DemoLocale } from "./types";
import {
  AXIS_CLOUD_COPY,
  AXIS_WEBHOOK_SNIPPET,
  type AxisFeatureCategory,
  type AxisModule,
  type AxisPeriod,
  type AxisPlanId,
  type AxisTaskStatus,
  type AxisView,
  type AxisWorkflowTemplateId,
} from "./axisCloudData";

const NEXT_STATUS: Record<AxisTaskStatus, AxisTaskStatus> = {
  todo: "progress",
  progress: "done",
  done: "todo",
};

const FEATURE_ICON_MAP = {
  roadmap: Layers,
  rules: Zap,
  insights: BarChart3,
  roles: ShieldCheck,
  webhooks: Code2,
  approvals: Check,
} as const;

function slugifyWorkspace(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 28);
  return cleaned || "your-team";
}

function getTrialEndLabel(locale: DemoLocale): string {
  const end = new Date();
  end.setDate(end.getDate() + 14);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    month: "short",
    day: "numeric",
  }).format(end);
}

export default function SoftwareStartupDemo({ locale }: { locale: DemoLocale }) {
  const c = AXIS_CLOUD_COPY[locale];
  const reduce = useReducedMotion() ?? false;
  const { ease } = useKitMotion();

  const [view, setView] = useState<AxisView>("overview");
  const demoTopRef = useRef<HTMLDivElement | null>(null);

  const navigateTo = (nextView: AxisView) => {
    setView(nextView);
    requestAnimationFrame(() => {
      const el = demoTopRef.current;
      if (!el) return;
      if (el.getBoundingClientRect().top < 96) {
        el.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }
    });
  };

  // Overview live workspace preview
  const [moduleTab, setModuleTab] = useState<AxisModule>("board");
  const [taskStatuses, setTaskStatuses] = useState<Record<string, AxisTaskStatus>>(() =>
    Object.fromEntries(c.workspace.tasks.map((t) => [t.id, t.defaultStatus])),
  );

  // Features interactive controls
  const [featureCat, setFeatureCat] = useState<AxisFeatureCategory>("all");
  const [enabledRules, setEnabledRules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(c.features.rules.map((r) => [r.id, r.defaultEnabled])),
  );
  const [period, setPeriod] = useState<AxisPeriod>("30d");
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Workflow walkthrough
  const [stepIdx, setStepIdx] = useState(0);
  const [connectedTools, setConnectedTools] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(c.workflow.integrations.map((tool) => [tool.id, tool.defaultOn])),
  );
  const [templateId, setTemplateId] = useState<AxisWorkflowTemplateId>("launch");
  const [simStep, setSimStep] = useState(-1);
  const [simRunning, setSimRunning] = useState(false);
  const simTimersRef = useRef<number[]>([]);

  // Pricing controls
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(8);
  const [showCompare, setShowCompare] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string | null>(c.pricing.faqs[0]?.id ?? null);

  // Free trial flow
  const [selectedPlan, setSelectedPlan] = useState<AxisPlanId>("growth");
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [workspaceName, setWorkspaceName] = useState("");
  const [teamSize, setTeamSize] = useState(c.trial.teamSizes[1]);
  const [focusGoalIdx, setFocusGoalIdx] = useState(0);
  const [formError, setFormError] = useState("");
  const [trialCreated, setTrialCreated] = useState(false);
  const [checkDone, setCheckDone] = useState<Record<string, boolean>>({ "c-1": true });

  useEffect(() => {
    return () => {
      simTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearSimTimers = () => {
    simTimersRef.current.forEach((id) => window.clearTimeout(id));
    simTimersRef.current = [];
  };

  const runSimulation = () => {
    clearSimTimers();
    if (reduce) {
      setSimStep(c.workflow.simNodes.length);
      setSimRunning(false);
      return;
    }
    setSimRunning(true);
    setSimStep(0);
    c.workflow.simNodes.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setSimStep(idx);
      }, idx * 420);
      simTimersRef.current.push(t);
    });
    const endTimer = window.setTimeout(() => {
      setSimStep(c.workflow.simNodes.length);
      setSimRunning(false);
    }, c.workflow.simNodes.length * 420 + 180);
    simTimersRef.current.push(endTimer);
  };

  const resetSimulation = () => {
    clearSimTimers();
    setSimRunning(false);
    setSimStep(-1);
  };

  const cycleTaskStatus = (id: string) => {
    setTaskStatuses((prev) => ({
      ...prev,
      [id]: NEXT_STATUS[prev[id] ?? "todo"],
    }));
  };

  const shippedCount = c.workspace.tasks.filter((t) => (taskStatuses[t.id] ?? t.defaultStatus) === "done").length;
  const readinessPct = Math.round((shippedCount / c.workspace.tasks.length) * 100);

  const filteredFeatures = useMemo(() => {
    if (featureCat === "all") return c.features.items;
    return c.features.items.filter((item) => item.category === featureCat);
  }, [c.features.items, featureCat]);

  const activeTemplate = useMemo(
    () => c.workflow.templates.find((tpl) => tpl.id === templateId) ?? c.workflow.templates[0],
    [c.workflow.templates, templateId],
  );

  const connectedCount = useMemo(
    () => c.workflow.integrations.filter((t) => connectedTools[t.id]).length,
    [c.workflow.integrations, connectedTools],
  );

  const selectedPlanObj = useMemo(
    () => c.pricing.plans.find((p) => p.id === selectedPlan) ?? c.pricing.plans[1],
    [c.pricing.plans, selectedPlan],
  );

  const openTrialWithPlan = (planId: AxisPlanId) => {
    setSelectedPlan(planId);
    setTrialCreated(false);
    setFormError("");
    navigateTo("trial");
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(AXIS_WEBHOOK_SNIPPET);
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 1800);
    }
  };

  const handleTrialSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim());
    if (!fullName.trim() || !validEmail || !workspaceName.trim()) {
      setFormError(c.trial.validationMsg);
      return;
    }
    setFormError("");
    setTrialCreated(true);
  };

  const trialEndLabel = useMemo(() => getTrialEndLabel(locale), [locale]);
  const workspaceSlug = useMemo(() => slugifyWorkspace(workspaceName), [workspaceName]);
  const completedChecklistCount = c.trial.checklist.filter((item) => checkDone[item.id]).length;

  const statusPillClass = (status: AxisTaskStatus) => {
    if (status === "done") return "bg-[#14533c]/10 text-[#14533c] border-[#14533c]/20";
    if (status === "progress") return "bg-[#b45309]/10 text-[#92400e] border-[#b45309]/20";
    return "bg-black/[0.04] text-[#526058] border-black/10";
  };

  const unitPrice = (plan: (typeof c.pricing.plans)[number]) => (annual ? plan.annualPrice : plan.monthlyPrice);
  const series = c.features.periodSeries[period];

  return (
    <div ref={demoTopRef} className="scroll-mt-24 bg-[#f8faf9] text-[#0c1c16]">
      {/* Clean Sticky-style Product Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] bg-white px-4 py-3 sm:px-7">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateTo("overview")}
            className="flex items-center gap-2.5 text-start"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-[#0c1c16] text-[#c5f4a4]">
              <Layers size={15} aria-hidden="true" />
            </span>
            <span className="text-[14px] font-extrabold tracking-[-0.025em] text-[#0c1c16]">{c.brand}</span>
          </button>
          <span className="hidden items-center gap-1.5 rounded-full border border-[#14533c]/15 bg-[#14533c]/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-[#14533c] sm:inline-flex">
            <span className="size-1.5 rounded-full bg-[#1f8a5b]" aria-hidden="true" />
            {c.statusPill}
          </span>
        </div>

        {/* Center Segmented Nav */}
        <nav
          aria-label={c.brand}
          className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full border border-black/[0.08] bg-[#f3f6f4] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:order-none sm:w-auto"
        >
          {c.nav.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`relative shrink-0 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                  active ? "text-white" : "text-[#4a5d54] hover:text-[#0c1c16]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="axis-cloud-active-nav"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#0c1c16]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => openTrialWithPlan(selectedPlan)}
          className="hidden items-center gap-1.5 rounded-full bg-[#14533c] px-4 py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#0c1c16] lg:inline-flex"
        >
          <span>{c.headerCta}</span>
          <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
        </button>
      </div>

      {/* Animated View Body */}
      <div className="p-4 sm:p-7 lg:p-8">
        <AnimatePresence mode="wait">
          {view === "overview" && (
            <motion.div
              key="axis-overview"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="space-y-7"
            >
              {/* Product-Led Hero Split */}
              <div className="grid gap-7 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-10">
                <div className="min-w-0 text-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14533c]/15 bg-[#14533c]/[0.07] px-3 py-1 text-[11px] font-bold text-[#14533c]">
                    <Sparkles size={12} aria-hidden="true" />
                    {c.hero.eyebrow}
                  </span>
                  <h3 className="mt-4 text-balance text-[length:var(--text-h1)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0c1c16]">
                    {c.hero.headline}
                  </h3>
                  <p className="mt-4 max-w-[48ch] text-[length:var(--text-body)] leading-[1.65] text-[#4d6058]">
                    {c.hero.subline}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openTrialWithPlan("growth")}
                      className="inline-flex items-center gap-2 rounded-full bg-[#14533c] px-5 py-2.5 text-[length:var(--text-small)] font-bold text-white shadow-[0_12px_24px_-12px_rgba(20,83,60,0.65)] transition-colors hover:bg-[#0c1c16]"
                    >
                      <span>{c.hero.primaryCta}</span>
                      <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo("workflow")}
                      className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-2.5 text-[length:var(--text-small)] font-semibold text-[#0c1c16] transition-colors hover:border-[#14533c]/35 hover:bg-[#f3f6f4]"
                    >
                      <Play size={13} aria-hidden="true" />
                      <span>{c.hero.secondaryCta}</span>
                    </button>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-medium text-[#526058]">
                    {c.hero.trustItems.map((trust) => (
                      <span key={trust} className="inline-flex items-center gap-1.5">
                        <Check size={13} className="text-[#14533c]" aria-hidden="true" />
                        {trust}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Interactive Product Workspace Frame */}
                <div className="min-w-0 overflow-hidden rounded-2xl border border-black/[0.09] bg-white shadow-[0_24px_56px_-28px_rgba(12,28,22,0.22)]">
                  {/* App Chrome */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.07] bg-[#f4f7f5] px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-[#14533c]" aria-hidden="true" />
                      <span className="text-[12px] font-bold text-[#0c1c16]">{c.workspace.title}</span>
                      <span className="rounded-full bg-[#c5f4a4] px-2 py-0.5 text-[10px] font-bold text-[#0c1c16]">
                        {c.workspace.envBadge}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 rounded-full border border-black/[0.08] bg-white p-0.5">
                      {c.workspace.modules.map((mod) => {
                        const active = moduleTab === mod.id;
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => setModuleTab(mod.id)}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              active ? "bg-[#0c1c16] text-white" : "text-[#526058] hover:text-[#0c1c16]"
                            }`}
                          >
                            {mod.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Readiness Strip */}
                  <div className="border-b border-black/[0.06] px-4 py-3">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold text-[#3f524a]">{c.workspace.progressLabel}</span>
                      <span className="font-extrabold tabular-nums text-[#14533c]">
                        {readinessPct}% · {shippedCount}/{c.workspace.tasks.length}
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6ece8]">
                      <motion.div
                        animate={{ width: `${readinessPct}%` }}
                        transition={{ duration: reduce ? 0 : 0.4, ease }}
                        className="h-full rounded-full bg-[#14533c]"
                      />
                    </div>
                  </div>

                  {/* Module Body */}
                  <div className="p-4">
                    <AnimatePresence mode="wait">
                      {moduleTab === "board" && (
                        <motion.div
                          key="ws-board"
                          initial={reduce ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease }}
                        >
                          <div className="space-y-2">
                            {c.workspace.tasks.map((task) => {
                              const st = taskStatuses[task.id] ?? task.defaultStatus;
                              return (
                                <button
                                  key={task.id}
                                  type="button"
                                  onClick={() => cycleTaskStatus(task.id)}
                                  className="flex w-full items-center gap-3 rounded-xl border border-black/[0.07] bg-[#f8faf9] px-3 py-2.5 text-start transition-colors hover:border-[#14533c]/30 hover:bg-white"
                                >
                                  <span
                                    className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                                      st === "done"
                                        ? "border-[#14533c] bg-[#14533c] text-white"
                                        : st === "progress"
                                          ? "border-[#b45309] bg-[#b45309]/10 text-[#92400e]"
                                          : "border-black/20 bg-white text-transparent"
                                    }`}
                                  >
                                    {st === "done" ? (
                                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                                    ) : st === "progress" ? (
                                      <Clock size={11} aria-hidden="true" />
                                    ) : (
                                      <Circle size={8} aria-hidden="true" />
                                    )}
                                  </span>
                                  <span
                                    className={`min-w-0 flex-1 truncate text-[13px] font-semibold ${
                                      st === "done" ? "text-[#63746d] line-through" : "text-[#0c1c16]"
                                    }`}
                                  >
                                    {task.title}
                                  </span>
                                  <span className="hidden rounded-full bg-black/[0.05] px-2 py-0.5 text-[10px] font-semibold text-[#526058] sm:inline-flex">
                                    {task.tag}
                                  </span>
                                  <span
                                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusPillClass(st)}`}
                                  >
                                    {c.workspace.statusLabels[st]}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                          <p className="mt-3 text-end text-[11px] font-medium text-[#63746d]">
                            {c.workspace.cycleHint}
                          </p>
                        </motion.div>
                      )}

                      {moduleTab === "automations" && (
                        <motion.div
                          key="ws-auto"
                          initial={reduce ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease }}
                          className="space-y-2.5"
                        >
                          {c.features.rules.map((rule) => {
                            const on = enabledRules[rule.id] ?? false;
                            return (
                              <button
                                key={rule.id}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setEnabledRules((prev) => ({ ...prev, [rule.id]: !on }))}
                                className="flex w-full items-center justify-between gap-3 rounded-xl border border-black/[0.07] bg-[#f8faf9] p-3 text-start transition-colors hover:border-[#14533c]/30"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-[12px] font-bold text-[#0c1c16]">{rule.trigger}</p>
                                  <p className="mt-0.5 truncate text-[11px] text-[#526058]">{rule.action}</p>
                                </div>
                                <span
                                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                    on ? "bg-[#14533c]" : "bg-black/15"
                                  }`}
                                >
                                  <span
                                    className={`inline-block size-3.5 rounded-full bg-white shadow transition-transform ${
                                      on ? "translate-x-4 rtl:-translate-x-4" : "translate-x-1 rtl:-translate-x-1"
                                    }`}
                                  />
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}

                      {moduleTab === "insights" && (
                        <motion.div
                          key="ws-insights"
                          initial={reduce ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.22, ease }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0c1c16]">
                              <Activity size={14} className="text-[#14533c]" aria-hidden="true" />
                              {c.workspace.insightsHeading}
                            </p>
                            <span className="rounded-full bg-[#c5f4a4] px-2 py-0.5 text-[11px] font-bold text-[#0c1c16]">
                              {c.workspace.insightsDelta}
                            </span>
                          </div>
                          <div className="mt-4 flex h-36 items-end gap-2.5">
                            {c.features.periodSeries["30d"].map((bar, idx) => (
                              <div key={bar.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                                <div className="flex h-full w-full items-end">
                                  <motion.div
                                    initial={reduce ? false : { scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.45, ease, delay: idx * 0.04 }}
                                    style={{ height: `${bar.value}%` }}
                                    className={`w-full origin-bottom rounded-t-md ${
                                      idx === 5 ? "bg-[#14533c]" : "bg-[#14533c]/25"
                                    }`}
                                  />
                                </div>
                                <span className="text-[10px] font-semibold text-[#526058]">{bar.label}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Clean Metric Strip */}
              <div className="grid gap-3 rounded-2xl border border-black/[0.08] bg-white p-4 sm:grid-cols-3 sm:divide-x sm:divide-black/[0.07] rtl:sm:divide-x-reverse">
                {c.metrics.map((metric) => (
                  <div key={metric.label} className="px-2 py-1 text-start sm:px-5">
                    <p className="text-[length:var(--text-h2)] font-extrabold leading-none tabular-nums text-[#0c1c16]">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[13px] font-bold text-[#25372f]">{metric.label}</p>
                    <p className="text-[11px] text-[#63746d]">{metric.note}</p>
                  </div>
                ))}
              </div>

              {/* 3 Interactive Pillar Cards (Features, How it works, Pricing) */}
              <div className="grid gap-4 md:grid-cols-3">
                {c.teasers.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => navigateTo(card.id)}
                    className="group flex h-full flex-col rounded-2xl border border-black/[0.08] bg-white p-5 text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-[#14533c]/35 hover:shadow-[0_18px_36px_-24px_rgba(12,28,22,0.22)]"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#14533c]">
                      {card.eyebrow}
                    </span>
                    <h4 className="mt-2.5 text-[length:var(--text-h3)] font-extrabold leading-snug text-[#0c1c16]">
                      {card.title}
                    </h4>
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#526058]">{card.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[12px] font-bold text-[#14533c] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                      <span>{card.cta}</span>
                      <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                    </span>
                  </button>
                ))}
              </div>

              {/* High-Contrast Free Trial Banner */}
              <div className="flex flex-col justify-between gap-5 rounded-2xl bg-[#0c1c16] p-6 text-white sm:flex-row sm:items-center sm:p-7">
                <div className="max-w-[44ch] text-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c5f4a4]/15 px-3 py-1 text-[11px] font-bold text-[#c5f4a4]">
                    {c.overviewBanner.eyebrow}
                  </span>
                  <h4 className="mt-3 text-[length:var(--text-h2)] font-extrabold leading-tight text-white">
                    {c.overviewBanner.title}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.6] text-white/75">{c.overviewBanner.desc}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openTrialWithPlan("growth")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#c5f4a4] px-5 py-2.5 text-[13px] font-bold text-[#0c1c16] transition-opacity hover:opacity-90"
                  >
                    <span>{c.overviewBanner.cta}</span>
                    <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo("pricing")}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:border-white/45"
                  >
                    {c.overviewBanner.secondaryCta}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === "features" && (
            <motion.div
              key="axis-features"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="space-y-6"
            >
              {/* Header + Filters */}
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-[46ch] text-start">
                  <span className="inline-flex items-center rounded-full bg-[#14533c]/[0.08] px-3 py-1 text-[11px] font-bold text-[#14533c]">
                    {c.features.eyebrow}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-extrabold leading-[1.12] text-[#0c1c16]">
                    {c.features.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#526058]">{c.features.subline}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {c.features.filters.map((filter) => {
                    const active = featureCat === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => setFeatureCat(filter.id)}
                        className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                          active
                            ? "border-[#0c1c16] bg-[#0c1c16] text-white"
                            : "border-black/10 bg-white text-[#4a5d54] hover:border-[#14533c]/35"
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filterable Capabilities Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredFeatures.map((item) => {
                  const Icon = FEATURE_ICON_MAP[item.id as keyof typeof FEATURE_ICON_MAP] ?? Layers;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col rounded-2xl border border-black/[0.08] bg-white p-5 text-start"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="grid size-9 place-items-center rounded-xl bg-[#14533c]/[0.08] text-[#14533c]">
                          <Icon size={17} aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#f3f6f4] px-2.5 py-0.5 text-[11px] font-bold text-[#14533c]">
                          {item.metric}
                        </span>
                      </div>
                      <h4 className="mt-4 text-[length:var(--text-h3)] font-extrabold text-[#0c1c16]">{item.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[#526058]">{item.summary}</p>
                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {item.highlights.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-black/[0.07] bg-[#f8faf9] px-2.5 py-0.5 text-[11px] font-semibold text-[#3f524a]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Product Preview Bento */}
              <div className="grid gap-4 lg:grid-cols-2">
                {/* Analytics Period Switcher */}
                <div className="rounded-2xl border border-black/[0.08] bg-white p-5 text-start">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#14533c]">
                        {c.features.livePreviewLabel}
                      </p>
                      <h4 className="mt-1 text-[16px] font-extrabold text-[#0c1c16]">{c.features.analyticsTitle}</h4>
                    </div>
                    <div className="inline-flex rounded-full border border-black/[0.08] bg-[#f3f6f4] p-0.5">
                      {(["7d", "30d", "90d"] as AxisPeriod[]).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPeriod(p)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                            period === p ? "bg-[#0c1c16] text-white" : "text-[#526058] hover:text-[#0c1c16]"
                          }`}
                        >
                          {c.features.periodLabels[p]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-[12px] font-semibold text-[#14533c]">{c.features.periodDeltas[period]}</p>
                  <div className="mt-4 flex h-40 items-end gap-2.5">
                    {series.map((bar, idx) => (
                      <div key={`${period}-${bar.label}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                        <div className="flex h-full w-full items-end">
                          <motion.div
                            initial={reduce ? false : { scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.4, ease, delay: idx * 0.03 }}
                            style={{ height: `${bar.value}%` }}
                            className={`w-full origin-bottom rounded-t-md ${
                              idx === series.length - 1 ? "bg-[#14533c]" : "bg-[#c5f4a4]"
                            }`}
                          />
                        </div>
                        <span className="text-[11px] font-semibold text-[#526058]">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Automation Rule Toggles */}
                <div className="rounded-2xl border border-black/[0.08] bg-white p-5 text-start">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[16px] font-extrabold text-[#0c1c16]">{c.features.automationsTitle}</h4>
                    <span className="rounded-full bg-[#14533c]/[0.08] px-2.5 py-0.5 text-[11px] font-bold text-[#14533c]">
                      {Object.values(enabledRules).filter(Boolean).length} / {c.features.rules.length}
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {c.features.rules.map((rule) => {
                      const on = enabledRules[rule.id] ?? false;
                      return (
                        <button
                          key={rule.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setEnabledRules((prev) => ({ ...prev, [rule.id]: !on }))}
                          className="flex w-full items-center justify-between gap-3 rounded-xl border border-black/[0.07] bg-[#f8faf9] p-3 text-start transition-colors hover:border-[#14533c]/30"
                        >
                          <div className="min-w-0">
                            <p className="text-[12px] font-bold text-[#0c1c16]">{rule.trigger}</p>
                            <p className="mt-0.5 text-[11px] text-[#526058]">{rule.action}</p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="hidden text-[10px] font-semibold text-[#63746d] sm:inline">
                              {on ? c.features.automationsEnabledLabel : c.features.automationsPausedLabel}
                            </span>
                            <span
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                on ? "bg-[#14533c]" : "bg-black/15"
                              }`}
                            >
                              <span
                                className={`inline-block size-3.5 rounded-full bg-white shadow transition-transform ${
                                  on ? "translate-x-4 rtl:-translate-x-4" : "translate-x-1 rtl:-translate-x-1"
                                }`}
                              />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Roadmap Progress */}
                <div className="rounded-2xl border border-black/[0.08] bg-white p-5 text-start">
                  <h4 className="text-[16px] font-extrabold text-[#0c1c16]">{c.features.roadmapTitle}</h4>
                  <div className="mt-4 space-y-3.5">
                    {c.features.roadmapItems.map((rm) => (
                      <div key={rm.id}>
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="font-bold text-[#0c1c16]">{rm.title}</span>
                          <span className="shrink-0 font-semibold tabular-nums text-[#526058]">
                            {rm.quarter} · {rm.progress}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#e6ece8]">
                          <div
                            style={{ width: `${rm.progress}%` }}
                            className={`h-full rounded-full ${rm.progress === 100 ? "bg-[#14533c]" : "bg-[#2c7a56]"}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* API Webhook Snippet + Roles */}
                <div className="flex flex-col gap-4 rounded-2xl bg-[#0c1c16] p-5 text-start text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold">
                      <Code2 size={15} className="text-[#c5f4a4]" aria-hidden="true" />
                      {c.features.snippetTitle}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/[0.14]"
                    >
                      {copiedSnippet ? <Check size={12} className="text-[#c5f4a4]" /> : <Copy size={12} />}
                      {copiedSnippet ? c.features.copiedLabel : c.features.copyLabel}
                    </button>
                  </div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto rounded-xl border border-white/10 bg-black/30 p-3.5 text-[11px] leading-[1.6] text-[#c5f4a4]"
                  >
                    <code>{AXIS_WEBHOOK_SNIPPET}</code>
                  </pre>
                  <div className="grid grid-cols-2 gap-2 pt-1 sm:grid-cols-4">
                    {c.features.roles.map((r) => (
                      <div key={r.role} className="rounded-lg border border-white/10 bg-white/[0.05] p-2">
                        <p className="text-[11px] font-bold text-white">{r.role}</p>
                        <p className="text-[10px] text-[#c5f4a4]">{r.access}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === "workflow" && (
            <motion.div
              key="axis-workflow"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="space-y-6"
            >
              <div className="max-w-[54ch] text-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14533c]/[0.08] px-3 py-1 text-[11px] font-bold text-[#14533c]">
                  <Workflow size={12} aria-hidden="true" />
                  {c.workflow.eyebrow}
                </span>
                <h3 className="mt-3 text-[length:var(--text-h2)] font-extrabold leading-[1.12] text-[#0c1c16]">
                  {c.workflow.title}
                </h3>
                <p className="mt-2 text-[14px] text-[#526058]">{c.workflow.subline}</p>
              </div>

              {/* 4-Step Selector Rail */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {c.workflow.steps.map((step, idx) => {
                  const active = idx === stepIdx;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => setStepIdx(idx)}
                      className={`rounded-2xl border p-4 text-start transition-all ${
                        active
                          ? "border-[#14533c] bg-[#0c1c16] text-white shadow-[0_18px_34px_-22px_rgba(12,28,22,0.55)]"
                          : "border-black/[0.08] bg-white text-[#0c1c16] hover:border-[#14533c]/35"
                      }`}
                    >
                      <span
                        className={`text-[11px] font-extrabold tabular-nums ${
                          active ? "text-[#c5f4a4]" : "text-[#14533c]"
                        }`}
                      >
                        {step.num}
                      </span>
                      <p className="mt-2 text-[15px] font-extrabold">{step.title}</p>
                      <p className={`mt-1 text-[12px] ${active ? "text-white/75" : "text-[#526058]"}`}>
                        {step.short}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Interactive Stage */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-7">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.07] pb-5">
                  <div className="max-w-[52ch] text-start">
                    <span className="text-[11px] font-extrabold tabular-nums text-[#14533c]">
                      {c.workflow.steps[stepIdx].num} / 04
                    </span>
                    <h4 className="mt-1 text-[length:var(--text-h2)] font-extrabold text-[#0c1c16]">
                      {c.workflow.steps[stepIdx].title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#526058]">
                      {c.workflow.steps[stepIdx].desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={stepIdx === 0}
                      onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                      aria-label={c.workflow.prevLabel}
                      className="grid size-9 place-items-center rounded-full border border-black/12 bg-white text-[#0c1c16] transition-colors hover:border-[#14533c] disabled:opacity-35"
                    >
                      <ArrowLeft size={14} aria-hidden="true" className="rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      disabled={stepIdx === c.workflow.steps.length - 1}
                      onClick={() => setStepIdx((prev) => Math.min(c.workflow.steps.length - 1, prev + 1))}
                      aria-label={c.workflow.nextLabel}
                      className="grid size-9 place-items-center rounded-full border border-black/12 bg-white text-[#0c1c16] transition-colors hover:border-[#14533c] disabled:opacity-35"
                    >
                      <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {stepIdx === 0 && (
                    <motion.div
                      key="wf-step-0"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease }}
                    >
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <p className="text-[13px] font-bold text-[#0c1c16]">{c.workflow.integrationsTitle}</p>
                        <span className="rounded-full bg-[#c5f4a4] px-2.5 py-0.5 text-[11px] font-bold text-[#0c1c16]">
                          {c.workflow.connectedCountLabel(connectedCount)}
                        </span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {c.workflow.integrations.map((tool) => {
                          const on = connectedTools[tool.id] ?? false;
                          return (
                            <button
                              key={tool.id}
                              type="button"
                              aria-pressed={on}
                              onClick={() => setConnectedTools((prev) => ({ ...prev, [tool.id]: !on }))}
                              className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-start transition-colors ${
                                on
                                  ? "border-[#14533c]/40 bg-[#14533c]/[0.05]"
                                  : "border-black/[0.08] bg-[#f8faf9] hover:border-black/20"
                              }`}
                            >
                              <div>
                                <p className="text-[13px] font-extrabold text-[#0c1c16]">{tool.name}</p>
                                <p className="text-[11px] text-[#526058]">{tool.role}</p>
                              </div>
                              <span
                                className={`grid size-6 shrink-0 place-items-center rounded-full border ${
                                  on ? "border-[#14533c] bg-[#14533c] text-white" : "border-black/20 bg-white"
                                }`}
                              >
                                {on && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {stepIdx === 1 && (
                    <motion.div
                      key="wf-step-1"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease }}
                    >
                      <p className="mb-3 text-[13px] font-bold text-[#0c1c16]">{c.workflow.templatesTitle}</p>
                      <div className="grid gap-3 md:grid-cols-3">
                        {c.workflow.templates.map((tpl) => {
                          const active = tpl.id === templateId;
                          return (
                            <button
                              key={tpl.id}
                              type="button"
                              onClick={() => setTemplateId(tpl.id)}
                              className={`rounded-xl border p-4 text-start transition-colors ${
                                active
                                  ? "border-[#14533c] bg-[#14533c]/[0.06]"
                                  : "border-black/[0.08] bg-[#f8faf9] hover:border-[#14533c]/30"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[14px] font-extrabold text-[#0c1c16]">{tpl.name}</span>
                                {active && <Check size={14} className="text-[#14533c]" aria-hidden="true" />}
                              </div>
                              <p className="mt-1.5 text-[12px] text-[#526058]">{tpl.desc}</p>
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-5 rounded-xl border border-black/[0.08] bg-[#f8faf9] p-4">
                        <div className="mb-3 flex items-center justify-between gap-2 text-[12px]">
                          <span className="font-bold text-[#0c1c16]">{activeTemplate.name}</span>
                          <span className="rounded-full bg-[#c5f4a4] px-2.5 py-0.5 text-[11px] font-bold text-[#0c1c16]">
                            {c.workflow.stageCycleLabel}: {activeTemplate.cycleTime}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {activeTemplate.stages.map((stage, sIdx) => (
                            <div key={stage} className="flex items-center gap-2">
                              <span className="rounded-full border border-black/[0.08] bg-white px-3 py-1 text-[12px] font-semibold text-[#0c1c16]">
                                {sIdx + 1}. {stage}
                              </span>
                              {sIdx < activeTemplate.stages.length - 1 && (
                                <ArrowRight size={13} className="text-[#526058] rtl:rotate-180" aria-hidden="true" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {stepIdx === 2 && (
                    <motion.div
                      key="wf-step-2"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease }}
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <p className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0c1c16]">
                          <GitBranch size={15} className="text-[#14533c]" aria-hidden="true" />
                          {c.workflow.simTitle}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={simRunning}
                            onClick={runSimulation}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#14533c] px-4 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-[#0c1c16] disabled:opacity-60"
                          >
                            <Play size={12} aria-hidden="true" />
                            {simRunning ? c.workflow.simRunningLabel : c.workflow.simRunLabel}
                          </button>
                          {simStep >= 0 && (
                            <button
                              type="button"
                              onClick={resetSimulation}
                              className="inline-flex items-center gap-1 rounded-full border border-black/12 px-3 py-1.5 text-[12px] font-semibold text-[#526058] hover:text-[#0c1c16]"
                            >
                              <RotateCcw size={12} aria-hidden="true" />
                              {c.workflow.simResetLabel}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {c.workflow.simNodes.map((node, idx) => {
                          const completed = simStep > idx || simStep === c.workflow.simNodes.length;
                          const active = simStep === idx && simRunning;
                          return (
                            <div
                              key={node.id}
                              className={`rounded-xl border p-4 text-start transition-all ${
                                completed
                                  ? "border-[#14533c] bg-[#14533c]/[0.06]"
                                  : active
                                    ? "border-[#14533c] bg-[#c5f4a4]/25"
                                    : "border-black/[0.08] bg-[#f8faf9]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#14533c]">
                                  {node.kind}
                                </span>
                                {completed && (
                                  <span className="grid size-5 place-items-center rounded-full bg-[#14533c] text-white">
                                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                                  </span>
                                )}
                              </div>
                              <p className="mt-2 text-[13px] font-extrabold text-[#0c1c16]">{node.title}</p>
                              <p className="mt-1 text-[11px] text-[#526058]">{node.detail}</p>
                            </div>
                          );
                        })}
                      </div>
                      {simStep === c.workflow.simNodes.length && (
                        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#c5f4a4] px-3.5 py-1.5 text-[12px] font-bold text-[#0c1c16]">
                          <Check size={13} aria-hidden="true" />
                          {c.workflow.simDoneText}
                        </p>
                      )}
                    </motion.div>
                  )}

                  {stepIdx === 3 && (
                    <motion.div
                      key="wf-step-3"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease }}
                      className="flex flex-col justify-between gap-6 rounded-xl bg-[#0c1c16] p-6 text-white sm:flex-row sm:items-center"
                    >
                      <div className="text-start">
                        <h5 className="text-[length:var(--text-h3)] font-extrabold text-white">{c.workflow.launchTitle}</h5>
                        <p className="mt-1.5 max-w-[44ch] text-[13px] text-white/75">{c.workflow.launchDesc}</p>
                        <div className="mt-4 flex flex-wrap gap-5">
                          {c.workflow.launchStats.map((st) => (
                            <div key={st.label}>
                              <p className="text-[18px] font-extrabold tabular-nums text-[#c5f4a4]">{st.value}</p>
                              <p className="text-[11px] text-white/65">{st.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openTrialWithPlan("growth")}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c5f4a4] px-5 py-2.5 text-[13px] font-bold text-[#0c1c16] transition-opacity hover:opacity-90"
                      >
                        <span>{c.workflow.launchCta}</span>
                        <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === "pricing" && (
            <motion.div
              key="axis-pricing"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="space-y-6"
            >
              {/* Header + Billing & Team Size Controls */}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-[46ch] text-start">
                  <span className="inline-flex items-center rounded-full bg-[#14533c]/[0.08] px-3 py-1 text-[11px] font-bold text-[#14533c]">
                    {c.pricing.eyebrow}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-extrabold leading-[1.12] text-[#0c1c16]">
                    {c.pricing.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#526058]">{c.pricing.subline}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-black/[0.08] bg-white p-3.5">
                  {/* Monthly / Annual */}
                  <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-full border border-black/[0.08] bg-[#f3f6f4] p-0.5">
                      <button
                        type="button"
                        onClick={() => setAnnual(false)}
                        className={`rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${
                          !annual ? "bg-[#0c1c16] text-white" : "text-[#526058] hover:text-[#0c1c16]"
                        }`}
                      >
                        {c.pricing.monthly}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnnual(true)}
                        className={`rounded-full px-3 py-1 text-[12px] font-bold transition-colors ${
                          annual ? "bg-[#0c1c16] text-white" : "text-[#526058] hover:text-[#0c1c16]"
                        }`}
                      >
                        {c.pricing.annual}
                      </button>
                    </div>
                    {annual && (
                      <span className="rounded-full bg-[#c5f4a4] px-2 py-0.5 text-[10px] font-bold text-[#0c1c16]">
                        {c.pricing.saveBadge}
                      </span>
                    )}
                  </div>

                  {/* Team Seats Slider */}
                  <div className="flex min-w-[11rem] flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#3f524a]">
                      <label htmlFor="axis-seats-slider">{c.pricing.seatsLabel}</label>
                      <span className="tabular-nums text-[#14533c]">{seats}</span>
                    </div>
                    <input
                      id="axis-seats-slider"
                      type="range"
                      min={1}
                      max={50}
                      value={seats}
                      onChange={(e) => setSeats(Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#dce5df] accent-[#14533c]"
                    />
                  </div>
                </div>
              </div>

              {/* 3 Plan Cards */}
              <div className="grid gap-4 lg:grid-cols-3">
                {c.pricing.plans.map((plan) => {
                  const perSeat = unitPrice(plan);
                  const total = perSeat * seats;
                  return (
                    <div
                      key={plan.id}
                      className={`flex flex-col rounded-2xl border p-6 text-start ${
                        plan.featured
                          ? "border-[#0c1c16] bg-[#0c1c16] text-white shadow-[0_24px_48px_-26px_rgba(12,28,22,0.55)]"
                          : "border-black/[0.08] bg-white text-[#0c1c16]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[18px] font-extrabold">{plan.name}</h4>
                        {plan.badge && (
                          <span className="rounded-full bg-[#c5f4a4] px-2.5 py-0.5 text-[10px] font-bold text-[#0c1c16]">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className={`mt-1.5 text-[13px] ${plan.featured ? "text-white/75" : "text-[#526058]"}`}>
                        {plan.tagline}
                      </p>

                      <div className="mt-5 flex items-baseline gap-2">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={`${plan.id}-${perSeat}`}
                            initial={reduce ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? undefined : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease }}
                            className="text-[length:var(--text-h1)] font-extrabold leading-none tabular-nums"
                          >
                            ${perSeat}
                          </motion.span>
                        </AnimatePresence>
                        <span className={`text-[12px] ${plan.featured ? "text-white/65" : "text-[#63746d]"}`}>
                          {perSeat === 0 ? c.pricing.freeForever : c.pricing.perSeatMonth}
                        </span>
                      </div>

                      <p className={`mt-1.5 text-[11px] font-semibold tabular-nums ${plan.featured ? "text-[#c5f4a4]" : "text-[#14533c]"}`}>
                        {perSeat === 0
                          ? plan.seatLabel
                          : `${c.pricing.estTotalLabel}: $${total} ${c.pricing.estPerMonth}`}
                      </p>

                      <button
                        type="button"
                        onClick={() => openTrialWithPlan(plan.id)}
                        className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold transition-colors ${
                          plan.featured
                            ? "bg-[#c5f4a4] text-[#0c1c16] hover:opacity-90"
                            : "bg-[#14533c] text-white hover:bg-[#0c1c16]"
                        }`}
                      >
                        <span>{plan.cta}</span>
                        <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                      </button>

                      <ul className="mt-5 space-y-2.5">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2 text-[13px] ${
                              plan.featured ? "text-white/85" : "text-[#364940]"
                            }`}
                          >
                            <Check
                              size={14}
                              className={`mt-0.5 shrink-0 ${plan.featured ? "text-[#c5f4a4]" : "text-[#14533c]"}`}
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Comparison Matrix Toggle */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[16px] font-extrabold text-[#0c1c16]">{c.pricing.compareTitle}</h4>
                  <button
                    type="button"
                    aria-expanded={showCompare}
                    onClick={() => setShowCompare((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#14533c] hover:underline"
                  >
                    {showCompare ? c.pricing.compareToggleHide : c.pricing.compareToggleShow}
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform ${showCompare ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>

                {showCompare && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[34rem] border-collapse text-start text-[13px]">
                      <thead>
                        <tr className="border-b border-black/[0.08] text-[12px] font-bold text-[#526058]">
                          <th className="py-2.5 pe-4 text-start">{c.pricing.featureCol}</th>
                          {c.pricing.plans.map((p) => (
                            <th key={p.id} className="px-3 py-2.5 text-center text-[#0c1c16]">
                              {p.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {c.pricing.compareRows.map((row) => (
                          <tr key={row.label} className="border-b border-black/[0.05] last:border-b-0">
                            <td className="py-2.5 pe-4 font-medium text-[#2d3f37]">{row.label}</td>
                            {row.values.map((val, colIdx) => (
                              <td key={`${row.label}-${c.pricing.plans[colIdx].id}`} className="px-3 py-2.5 text-center">
                                {typeof val === "boolean" ? (
                                  val ? (
                                    <Check size={15} className="mx-auto text-[#14533c]" aria-hidden="true" />
                                  ) : (
                                    <Minus size={14} className="mx-auto text-black/25" aria-hidden="true" />
                                  )
                                ) : (
                                  <span className="text-[12px] font-bold text-[#0c1c16]">{val}</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Compact Pricing FAQ */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-5 text-start">
                <h4 className="mb-3 text-[16px] font-extrabold text-[#0c1c16]">{c.pricing.faqTitle}</h4>
                <div className="divide-y divide-black/[0.07]">
                  {c.pricing.faqs.map((faq) => {
                    const open = openFaqId === faq.id;
                    return (
                      <div key={faq.id}>
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setOpenFaqId(open ? null : faq.id)}
                          className="flex w-full items-center justify-between gap-3 py-3 text-start text-[13px] font-bold text-[#0c1c16]"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            size={15}
                            aria-hidden="true"
                            className={`shrink-0 text-[#14533c] transition-transform ${open ? "rotate-180" : ""}`}
                          />
                        </button>
                        {open && <p className="pb-3 text-[13px] leading-[1.6] text-[#526058]">{faq.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {view === "trial" && (
            <motion.div
              key="axis-trial"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease }}
              className="grid gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-start"
            >
              {/* Left Summary Column */}
              <div className="space-y-5 text-start">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14533c]/[0.08] px-3 py-1 text-[11px] font-bold text-[#14533c]">
                    <Lock size={11} aria-hidden="true" />
                    {c.trial.eyebrow}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-extrabold leading-[1.12] text-[#0c1c16]">
                    {c.trial.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#526058]">{c.trial.subline}</p>
                </div>

                {/* Switchable Plan Summary */}
                <div className="rounded-2xl border border-black/[0.08] bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#526058]">
                      {c.trial.selectedPlanLabel}
                    </span>
                    <span className="text-[11px] font-medium text-[#14533c]">{c.trial.changePlanHint}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {c.pricing.plans.map((p) => {
                      const active = p.id === selectedPlan;
                      const price = unitPrice(p);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedPlan(p.id)}
                          className={`flex flex-col rounded-xl border px-3 py-2 text-start transition-colors ${
                            active
                              ? "border-[#0c1c16] bg-[#0c1c16] text-white"
                              : "border-black/[0.08] bg-[#f8faf9] text-[#0c1c16] hover:border-[#14533c]/35"
                          }`}
                        >
                          <p className="text-[12px] font-extrabold">{p.name}</p>
                          <p className={`mt-0.5 text-[11px] leading-tight tabular-nums ${active ? "text-[#c5f4a4]" : "text-[#526058]"}`}>
                            {price === 0 ? c.pricing.freeForever : `$${price} ${c.pricing.perSeatMonth}`}
                          </p>
                          {price > 0 && (
                            <p className={`mt-0.5 text-[10px] leading-tight ${active ? "text-white/70" : "text-[#63746d]"}`}>
                              {annual ? c.pricing.annual : c.pricing.monthly}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Trial Inclusions */}
                <div className="rounded-2xl border border-black/[0.08] bg-white p-5">
                  <h4 className="text-[14px] font-extrabold text-[#0c1c16]">{c.trial.includedTitle}</h4>
                  <ul className="mt-3 space-y-2.5">
                    {c.trial.includedItems.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-[13px] text-[#364940]">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#14533c] text-white">
                          <Check size={10} strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Onboarding Form / Confirmation */}
              <div className="rounded-2xl border border-black/[0.09] bg-white p-5 shadow-[0_24px_48px_-28px_rgba(12,28,22,0.18)] sm:p-7">
                {!trialCreated ? (
                  <form onSubmit={handleTrialSubmit} className="space-y-4 text-start" noValidate>
                    <h4 className="text-[18px] font-extrabold text-[#0c1c16]">{c.trial.formTitle}</h4>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="axis-trial-name" className="mb-1.5 block text-[12px] font-bold text-[#25372f]">
                          {c.trial.nameLabel}
                        </label>
                        <input
                          id="axis-trial-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={c.trial.namePlaceholder}
                          className="w-full rounded-xl border border-black/12 bg-[#f8faf9] px-3.5 py-2.5 text-[13px] text-[#0c1c16] placeholder:text-[#7c8c85] focus:border-[#14533c] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="axis-trial-email" className="mb-1.5 block text-[12px] font-bold text-[#25372f]">
                          {c.trial.emailLabel}
                        </label>
                        <input
                          id="axis-trial-email"
                          type="email"
                          dir="ltr"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder={c.trial.emailPlaceholder}
                          className="w-full rounded-xl border border-black/12 bg-[#f8faf9] px-3.5 py-2.5 text-[13px] text-[#0c1c16] placeholder:text-[#7c8c85] focus:border-[#14533c] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="axis-trial-ws" className="mb-1.5 block text-[12px] font-bold text-[#25372f]">
                        {c.trial.workspaceLabel}
                      </label>
                      <input
                        id="axis-trial-ws"
                        type="text"
                        value={workspaceName}
                        onChange={(e) => setWorkspaceName(e.target.value)}
                        placeholder={c.trial.workspacePlaceholder}
                        className="w-full rounded-xl border border-black/12 bg-[#f8faf9] px-3.5 py-2.5 text-[13px] text-[#0c1c16] placeholder:text-[#7c8c85] focus:border-[#14533c] focus:bg-white focus:outline-none"
                      />
                      <p dir="ltr" className="mt-1.5 text-[11px] font-medium text-[#526058]">
                        {c.trial.urlPreviewLabel}:{" "}
                        <span className="font-bold text-[#14533c]">axis.cloud/{workspaceSlug}</span>
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-1.5 text-[12px] font-bold text-[#25372f]">{c.trial.teamSizeLabel}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {c.trial.teamSizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => setTeamSize(sz)}
                              className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${
                                teamSize === sz
                                  ? "border-[#0c1c16] bg-[#0c1c16] text-white"
                                  : "border-black/10 bg-[#f8faf9] text-[#4a5d54] hover:border-[#14533c]/35"
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-1.5 text-[12px] font-bold text-[#25372f]">{c.trial.focusLabel}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {c.trial.focusOptions.map((opt, idx) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFocusGoalIdx(idx)}
                              className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${
                                focusGoalIdx === idx
                                  ? "border-[#14533c] bg-[#14533c]/10 text-[#14533c]"
                                  : "border-black/10 bg-[#f8faf9] text-[#4a5d54] hover:border-[#14533c]/35"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-[12px] font-semibold text-red-700">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14533c] px-5 py-3 text-[13px] font-bold text-white shadow-[0_12px_24px_-12px_rgba(20,83,60,0.65)] transition-colors hover:bg-[#0c1c16]"
                    >
                      <span>{c.trial.submitLabel}</span>
                      <ArrowRight size={14} aria-hidden="true" className="rtl:rotate-180" />
                    </button>

                    <p className="text-center text-[11px] font-medium text-[#63746d]">{c.trial.sampleNote}</p>
                  </form>
                ) : (
                  <div className="space-y-5 text-start">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c5f4a4] px-3 py-1 text-[11px] font-bold text-[#0c1c16]">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                        {c.trial.readyBadge}
                      </span>
                      <span dir="ltr" className="rounded-full bg-[#f3f6f4] px-3 py-1 text-[11px] font-bold text-[#14533c]">
                        axis.cloud/{workspaceSlug}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-[length:var(--text-h2)] font-extrabold text-[#0c1c16]">
                        {c.trial.readyTitle}
                      </h4>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-[#526058]">{c.trial.readyDesc}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-xl border border-black/[0.08] bg-[#f8faf9] p-3.5 text-[12px]">
                      <div>
                        <p className="text-[#63746d]">{c.trial.planSummaryLabel}</p>
                        <p className="mt-0.5 font-extrabold text-[#0c1c16]">
                          {selectedPlanObj.name} · {teamSize}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#63746d]">{c.trial.trialEndsLabel}</p>
                        <p className="mt-0.5 font-extrabold text-[#14533c]">14d → {trialEndLabel}</p>
                      </div>
                    </div>

                    <div>
                      <div className="mb-2.5 flex items-center justify-between text-[12px]">
                        <span className="font-bold text-[#0c1c16]">{c.trial.checklistTitle}</span>
                        <span className="font-bold tabular-nums text-[#14533c]">
                          {completedChecklistCount} / {c.trial.checklist.length}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {c.trial.checklist.map((item) => {
                          const done = checkDone[item.id] ?? false;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setCheckDone((prev) => ({ ...prev, [item.id]: !done }))}
                              className="flex w-full items-center gap-3 rounded-xl border border-black/[0.07] bg-[#f8faf9] px-3.5 py-2.5 text-start transition-colors hover:border-[#14533c]/30"
                            >
                              <span
                                className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                                  done ? "border-[#14533c] bg-[#14533c] text-white" : "border-black/20 bg-white"
                                }`}
                              >
                                {done && <Check size={11} strokeWidth={3} aria-hidden="true" />}
                              </span>
                              <span
                                className={`text-[13px] font-medium ${
                                  done ? "text-[#63746d] line-through" : "text-[#0c1c16]"
                                }`}
                              >
                                {item.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => navigateTo("features")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#14533c] px-4 py-2 text-[12px] font-bold text-white hover:bg-[#0c1c16]"
                      >
                        {c.trial.exploreFeaturesLabel}
                        <ArrowRight size={13} aria-hidden="true" className="rtl:rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setTrialCreated(false)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/12 px-4 py-2 text-[12px] font-semibold text-[#526058] hover:text-[#0c1c16]"
                      >
                        <RotateCcw size={12} aria-hidden="true" />
                        {c.trial.resetLabel}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
