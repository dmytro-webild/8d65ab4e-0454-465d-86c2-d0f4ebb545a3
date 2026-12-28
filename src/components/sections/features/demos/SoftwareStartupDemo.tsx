import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Activity, ArrowUpRight, BarChart3, Check, Layers, Rocket, ShieldCheck, Users } from "lucide-react";
import ButtonMagnetic from "@/components/buttons/ButtonMagnetic";
import { useKitMotion } from "@/components/kit/kitMotion";
import type { DemoLocale } from "./types";

type ModuleKey = "overview" | "workflows" | "analytics";

const COPY: Record<
  DemoLocale,
  {
    brand: string;
    eyebrow: string;
    headline: string;
    subline: string;
    monthly: string;
    annual: string;
    saveBadge: string;
    perSeat: string;
    ctaPrimary: string;
    ctaSecondary: string;
    tabs: { id: ModuleKey; label: string }[];
    metrics: { label: string; value: string; delta: string }[];
    workflows: { id: string; title: string; team: string; defaultDone: boolean }[];
    overviewSummary: {
      title: string;
      statusBadge: string;
      progressLabel: string;
      activityTitle: string;
      activity: { id: string; text: string; team: string; time: string }[];
      openWorkflowsLabel: string;
    };
    chartTitle: string;
    chartBars: { label: string; value: number }[];
    planNote: string;
  }
> = {
  en: {
    brand: "Axis Cloud",
    eyebrow: "Enterprise SaaS Platform",
    headline: "One command workspace for modern teams.",
    subline: "Switch modules, toggle annual pricing, and check off live approvals inside this preview.",
    monthly: "Monthly",
    annual: "Annual",
    saveBadge: "Save 20%",
    perSeat: "/ seat · month",
    ctaPrimary: "Start Free Workspace",
    ctaSecondary: "Request Custom Demo",
    tabs: [
      { id: "overview", label: "Overview" },
      { id: "workflows", label: "Workflows" },
      { id: "analytics", label: "Analytics" },
    ],
    metrics: [
      { label: "Active Workspaces", value: "1,284", delta: "+18%" },
      { label: "Automation Rate", value: "94.2%", delta: "+6.4%" },
      { label: "System Uptime", value: "99.99%", delta: "SLA" },
    ],
    workflows: [
      { id: "wf-1", title: "SOC-2 Security Review", team: "Compliance", defaultDone: true },
      { id: "wf-2", title: "Regional SSO Rollout", team: "Engineering", defaultDone: true },
      { id: "wf-3", title: "Q4 Revenue Forecast Sync", team: "Finance", defaultDone: false },
      { id: "wf-4", title: "Client Portal Onboarding", team: "Operations", defaultDone: false },
    ],
    overviewSummary: {
      title: "Workspace Pulse",
      statusBadge: "On Track",
      progressLabel: "Q4 Launch Readiness",
      activityTitle: "Recent Activity",
      activity: [
        { id: "act-1", text: "SSO policy deployed to 3 regional clusters", team: "Engineering", time: "12m ago" },
        { id: "act-2", text: "SOC-2 evidence pack approved by auditor", team: "Compliance", time: "1h ago" },
        { id: "act-3", text: "Automated billing webhook synced 142 seats", team: "Operations", time: "3h ago" },
      ],
      openWorkflowsLabel: "Open checklist",
    },
    chartTitle: "Weekly Deployment Velocity",
    chartBars: [
      { label: "W1", value: 42 },
      { label: "W2", value: 58 },
      { label: "W3", value: 71 },
      { label: "W4", value: 64 },
      { label: "W5", value: 89 },
      { label: "W6", value: 96 },
    ],
    planNote: "Scale Plan · Unlimited SSO & Audit Logs",
  },
  ar: {
    brand: "أكسيس كلاود",
    eyebrow: "منصة برمجيات للشركات",
    headline: "مساحة عمل موحّدة لقيادة الفرق الحديثة.",
    subline: "بدّل بين الوحدات، فعّل الفوترة السنوية، وجرّب اعتماد المهام داخل هذه المعاينة.",
    monthly: "شهري",
    annual: "سنوي",
    saveBadge: "وفر 20%",
    perSeat: "/ مستخدم · شهر",
    ctaPrimary: "ابدأ مساحة عمل",
    ctaSecondary: "اطلب عرضاً مخصصاً",
    tabs: [
      { id: "overview", label: "نظرة عامة" },
      { id: "workflows", label: "سير العمل" },
      { id: "analytics", label: "التحليلات" },
    ],
    metrics: [
      { label: "المساحات النشطة", value: "1,284", delta: "+18%" },
      { label: "معدل الأتمتة", value: "94.2%", delta: "+6.4%" },
      { label: "استقرار النظام", value: "99.99%", delta: "SLA" },
    ],
    workflows: [
      { id: "wf-1", title: "مراجعة أمان SOC-2", team: "الامتثال", defaultDone: true },
      { id: "wf-2", title: "تفعيل الدخول الموحّد SSO", team: "الهندسة", defaultDone: true },
      { id: "wf-3", title: "مزامنة توقعات الإيرادات", team: "المالية", defaultDone: false },
      { id: "wf-4", title: "تهيئة بوابة العملاء", team: "العمليات", defaultDone: false },
    ],
    overviewSummary: {
      title: "نبض مساحة العمل",
      statusBadge: "ضمن الخطة",
      progressLabel: "جاهزية إطلاق الربع الرابع",
      activityTitle: "أحدث الأنشطة",
      activity: [
        { id: "act-1", text: "تم نشر سياسة الدخول الموحّد على 3 مناطق", team: "الهندسة", time: "منذ 12 د" },
        { id: "act-2", text: "تم اعتماد ملف الامتثال الأمني SOC-2", team: "الامتثال", time: "منذ ساعة" },
        { id: "act-3", text: "مزامنة تلقائية لفوترة 142 مستخدماً نشطاً", team: "العمليات", time: "منذ 3 س" },
      ],
      openWorkflowsLabel: "فتح قائمة المهام",
    },
    chartTitle: "سرعة الإطلاقات الأسبوعية",
    chartBars: [
      { label: "أ1", value: 42 },
      { label: "أ2", value: 58 },
      { label: "أ3", value: 71 },
      { label: "أ4", value: 64 },
      { label: "أ5", value: 89 },
      { label: "أ6", value: 96 },
    ],
    planNote: "خطة النمو · دخول موحّد وسجلات تدقيق غير محدودة",
  },
};

export default function SoftwareStartupDemo({ locale }: { locale: DemoLocale }) {
  const c = COPY[locale];
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
  const [moduleTab, setModuleTab] = useState<ModuleKey>("overview");
  const [annual, setAnnual] = useState(true);
  const [doneIds, setDoneIds] = useState<string[]>(() => c.workflows.filter((w) => w.defaultDone).map((w) => w.id));

  const toggleWorkflow = (id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const price = annual ? 24 : 30;
  const completedCount = doneIds.length;
  const completionPct = Math.round((completedCount / c.workflows.length) * 100);

  return (
    <div className="bg-card text-foreground">
      {/* Crisp SaaS Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-deep/10 bg-background/70 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-lg bg-deep text-secondary">
            <Layers size={14} aria-hidden="true" />
          </span>
          <span className="text-[length:var(--text-small)] font-extrabold tracking-[-0.02em] text-deep">{c.brand}</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-deep/10 bg-card p-1">
          {c.tabs.map((tab) => {
            const active = moduleTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setModuleTab(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-[length:var(--text-label)] font-semibold transition-colors ${
                  active ? "bg-deep text-secondary" : "text-muted-foreground hover:text-deep"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Product Layout */}
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] lg:items-center lg:gap-10">
        {/* Left: Startup Value Prop + Interactive Billing Toggle */}
        <div className="min-w-0 text-start">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/70 px-3 py-1 text-[length:var(--text-label)] font-bold text-deep">
            <Rocket size={12} aria-hidden="true" />
            {c.eyebrow}
          </span>
          <h3 className="mt-4 text-balance text-[length:var(--text-h2)] font-extrabold leading-[1.12] text-deep">
            {c.headline}
          </h3>
          <p className="mt-3 text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">{c.subline}</p>

          {/* Interactive Plan Card */}
          <div className="mt-6 rounded-[var(--radius-card)] border border-deep/12 bg-background p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-deep/10 bg-card p-1">
                <button
                  type="button"
                  onClick={() => setAnnual(false)}
                  className={`rounded-full px-3 py-1 text-[length:var(--text-label)] font-semibold transition-colors ${
                    !annual ? "bg-deep text-primary-foreground" : "text-muted-foreground hover:text-deep"
                  }`}
                >
                  {c.monthly}
                </button>
                <button
                  type="button"
                  onClick={() => setAnnual(true)}
                  className={`rounded-full px-3 py-1 text-[length:var(--text-label)] font-semibold transition-colors ${
                    annual ? "bg-deep text-primary-foreground" : "text-muted-foreground hover:text-deep"
                  }`}
                >
                  {c.annual}
                </button>
              </div>
              {annual && (
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[length:var(--text-label)] font-bold text-deep">
                  {c.saveBadge}
                </span>
              )}
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <AnimatePresence mode="wait">
                <motion.p
                  key={price}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease }}
                  className="text-[length:var(--text-h1)] font-extrabold leading-none tabular-nums text-deep"
                >
                  ${price}
                </motion.p>
              </AnimatePresence>
              <span className="text-[length:var(--text-small)] text-muted-foreground">{c.perSeat}</span>
            </div>
            <p className="mt-2 inline-flex items-center gap-1.5 text-[length:var(--text-label)] font-medium text-muted-foreground">
              <ShieldCheck size={14} className="text-deep" aria-hidden="true" />
              {c.planNote}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ButtonMagnetic href="#contact" className="btn-primary">
              <span>{c.ctaPrimary}</span>
              <ArrowUpRight size={15} aria-hidden="true" className="rtl:-scale-x-100" />
            </ButtonMagnetic>
            <ButtonMagnetic onClick={() => setModuleTab(moduleTab === "workflows" ? "analytics" : "workflows")} className="btn-secondary">
              <span>{moduleTab === "workflows" ? c.tabs[2].label : c.tabs[1].label}</span>
            </ButtonMagnetic>
          </div>
        </div>

        {/* Right: Interactive SaaS Dashboard Canvas */}
        <div className="min-w-0 rounded-[var(--radius-card)] border border-deep/12 bg-deep p-4 text-primary-foreground shadow-[0_24px_50px_-24px_rgba(20,40,32,0.42)] sm:p-5">
          {/* Metric Strip */}
          <div className="grid gap-3 sm:grid-cols-3">
            {c.metrics.map((m) => (
              <div key={m.label} className="rounded-[var(--radius)] border border-white/10 bg-white/[0.06] p-3.5 text-start">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[length:var(--text-label)] text-primary-foreground/65">{m.label}</p>
                  <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-bold text-deep">{m.delta}</span>
                </div>
                <p className="mt-2 text-[length:var(--text-h3)] font-extrabold tabular-nums text-primary-foreground">{m.value}</p>
              </div>
            ))}
          </div>

          {/* Interactive Module Content */}
          <div className="mt-4 rounded-[var(--radius)] border border-white/10 bg-white/[0.04] p-4">
            <AnimatePresence mode="wait">
              {moduleTab === "analytics" ? (
                <motion.div
                  key="analytics"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-bold">
                      <BarChart3 size={15} className="text-secondary" aria-hidden="true" />
                      {c.chartTitle}
                    </p>
                    <span className="text-[length:var(--text-label)] tabular-nums text-secondary">+28% QoQ</span>
                  </div>
                  <div className="mt-5 flex h-44 items-end gap-3">
                    {c.chartBars.map((bar, idx) => (
                      <div key={bar.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                        <div className="relative flex h-full w-full items-end">
                          <motion.div
                            initial={reduce ? false : { scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.5, ease, delay: idx * 0.05 }}
                            style={{ height: `${bar.value}%` }}
                            className={`w-full origin-bottom rounded-t-md ${
                              idx === c.chartBars.length - 1 ? "bg-secondary" : "bg-white/25"
                            }`}
                          />
                        </div>
                        <span className="text-[length:var(--text-label)] text-primary-foreground/65">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : moduleTab === "overview" ? (
                <motion.div
                  key="overview"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease }}
                  className="text-start"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-bold">
                      <Users size={15} className="text-secondary" aria-hidden="true" />
                      {c.overviewSummary.title}
                    </p>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-bold text-deep">
                      {c.overviewSummary.statusBadge}
                    </span>
                  </div>

                  {/* Live Launch Readiness Bar */}
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3.5">
                    <div className="flex items-center justify-between gap-2 text-[length:var(--text-label)]">
                      <span className="font-medium text-primary-foreground/80">{c.overviewSummary.progressLabel}</span>
                      <span className="font-bold tabular-nums text-secondary">{completionPct}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/12">
                      <motion.div
                        animate={{ width: `${completionPct}%` }}
                        transition={{ duration: reduce ? 0 : 0.45, ease }}
                        className="h-full rounded-full bg-secondary"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-primary-foreground/65">
                      <span className="tabular-nums">
                        {completedCount} / {c.workflows.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setModuleTab("workflows")}
                        className="font-semibold text-secondary underline-offset-2 hover:underline"
                      >
                        {c.overviewSummary.openWorkflowsLabel}
                      </button>
                    </div>
                  </div>

                  {/* Recent Activity Feed */}
                  <div className="mt-4">
                    <p className="mb-2 text-[length:var(--text-label)] font-semibold text-primary-foreground/65">
                      {c.overviewSummary.activityTitle}
                    </p>
                    <ul className="space-y-2">
                      {c.overviewSummary.activity.map((item) => (
                        <li
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-[length:var(--text-label)]"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <span className="size-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                            <span className="truncate text-primary-foreground/90">{item.text}</span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2 text-[11px] text-primary-foreground/60">
                            <span className="rounded-full bg-white/10 px-2 py-0.5 font-medium text-primary-foreground/75">
                              {item.team}
                            </span>
                            <span className="tabular-nums">{item.time}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="workflows"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-2 text-[length:var(--text-small)] font-bold">
                      <Activity size={15} className="text-secondary" aria-hidden="true" />
                      {c.tabs[1].label}
                    </p>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[length:var(--text-label)] tabular-nums text-secondary">
                      {completedCount} / {c.workflows.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {c.workflows.map((wf) => {
                      const done = doneIds.includes(wf.id);
                      return (
                        <button
                          key={wf.id}
                          type="button"
                          onClick={() => toggleWorkflow(wf.id)}
                          className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-start transition-colors hover:border-secondary/45 hover:bg-white/[0.08]"
                        >
                          <span
                            className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors ${
                              done ? "border-secondary bg-secondary text-deep" : "border-white/35 bg-transparent"
                            }`}
                          >
                            {done && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                          </span>
                          <span className={`min-w-0 flex-1 truncate text-[length:var(--text-small)] font-medium ${done ? "text-primary-foreground/65 line-through" : "text-primary-foreground"}`}>
                            {wf.title}
                          </span>
                          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground/80">
                            {wf.team}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
