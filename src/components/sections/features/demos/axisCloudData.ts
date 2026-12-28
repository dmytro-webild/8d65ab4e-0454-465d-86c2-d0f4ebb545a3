import type { DemoLocale } from "./types";

export type AxisView = "overview" | "features" | "workflow" | "pricing" | "trial";
export type AxisModule = "board" | "automations" | "insights";
export type AxisFeatureCategory = "all" | "planning" | "automation" | "analytics" | "security";
export type AxisPeriod = "7d" | "30d" | "90d";
export type AxisPlanId = "starter" | "growth" | "scale";
export type AxisTaskStatus = "todo" | "progress" | "done";
export type AxisWorkflowTemplateId = "launch" | "triage" | "onboarding";

export interface AxisTask {
  id: string;
  title: string;
  tag: string;
  owner: string;
  defaultStatus: AxisTaskStatus;
}

export interface AxisFeatureItem {
  id: string;
  category: Exclude<AxisFeatureCategory, "all">;
  title: string;
  summary: string;
  metric: string;
  highlights: string[];
}

export interface AxisAutomationRule {
  id: string;
  trigger: string;
  action: string;
  runs: string;
  defaultEnabled: boolean;
}

export interface AxisWorkflowTemplate {
  id: AxisWorkflowTemplateId;
  name: string;
  desc: string;
  stages: string[];
  cycleTime: string;
}

export interface AxisPlan {
  id: AxisPlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  featured: boolean;
  badge?: string;
  seatLabel: string;
  cta: string;
  features: string[];
}

export interface AxisCompareRow {
  label: string;
  values: [boolean | string, boolean | string, boolean | string];
}

export interface AxisFaq {
  id: string;
  q: string;
  a: string;
}

export interface AxisCopy {
  brand: string;
  statusPill: string;
  nav: { id: AxisView; label: string }[];
  headerCta: string;
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: string[];
  };
  workspace: {
    title: string;
    envBadge: string;
    modules: { id: AxisModule; label: string }[];
    statusLabels: Record<AxisTaskStatus, string>;
    cycleHint: string;
    progressLabel: string;
    automationActive: string;
    insightsHeading: string;
    insightsDelta: string;
    tasks: AxisTask[];
  };
  metrics: { label: string; value: string; note: string }[];
  teasers: {
    id: AxisView;
    eyebrow: string;
    title: string;
    desc: string;
    cta: string;
  }[];
  overviewBanner: {
    eyebrow: string;
    title: string;
    desc: string;
    cta: string;
    secondaryCta: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subline: string;
    filters: { id: AxisFeatureCategory; label: string }[];
    items: AxisFeatureItem[];
    livePreviewLabel: string;
    automationsTitle: string;
    automationsEnabledLabel: string;
    automationsPausedLabel: string;
    rules: AxisAutomationRule[];
    analyticsTitle: string;
    periodLabels: Record<AxisPeriod, string>;
    periodSeries: Record<AxisPeriod, { label: string; value: number }[]>;
    periodDeltas: Record<AxisPeriod, string>;
    rolesTitle: string;
    roles: { role: string; scope: string; access: string }[];
    snippetTitle: string;
    copyLabel: string;
    copiedLabel: string;
    roadmapTitle: string;
    roadmapItems: { id: string; title: string; quarter: string; progress: number }[];
  };
  workflow: {
    eyebrow: string;
    title: string;
    subline: string;
    prevLabel: string;
    nextLabel: string;
    steps: {
      num: string;
      title: string;
      short: string;
      desc: string;
    }[];
    integrationsTitle: string;
    connectedCountLabel: (count: number) => string;
    integrations: { id: string; name: string; role: string; defaultOn: boolean }[];
    templatesTitle: string;
    templates: AxisWorkflowTemplate[];
    stageCycleLabel: string;
    simTitle: string;
    simRunLabel: string;
    simRunningLabel: string;
    simResetLabel: string;
    simNodes: { id: string; kind: string; title: string; detail: string }[];
    simDoneText: string;
    launchTitle: string;
    launchDesc: string;
    launchStats: { label: string; value: string }[];
    launchCta: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subline: string;
    monthly: string;
    annual: string;
    saveBadge: string;
    perSeatMonth: string;
    freeForever: string;
    seatsLabel: string;
    estTotalLabel: string;
    estPerMonth: string;
    plans: AxisPlan[];
    compareTitle: string;
    compareToggleShow: string;
    compareToggleHide: string;
    featureCol: string;
    compareRows: AxisCompareRow[];
    faqTitle: string;
    faqs: AxisFaq[];
  };
  trial: {
    eyebrow: string;
    title: string;
    subline: string;
    selectedPlanLabel: string;
    changePlanHint: string;
    includedTitle: string;
    includedItems: string[];
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    workspaceLabel: string;
    workspacePlaceholder: string;
    urlPreviewLabel: string;
    teamSizeLabel: string;
    teamSizes: string[];
    focusLabel: string;
    focusOptions: string[];
    submitLabel: string;
    sampleNote: string;
    validationMsg: string;
    readyBadge: string;
    readyTitle: string;
    readyDesc: string;
    trialEndsLabel: string;
    planSummaryLabel: string;
    checklistTitle: string;
    checklist: { id: string; label: string }[];
    resetLabel: string;
    exploreFeaturesLabel: string;
  };
}

export const AXIS_CLOUD_COPY: Record<DemoLocale, AxisCopy> = {
  en: {
    brand: "Vektor Audio",
    statusPill: "v2.4 Live",
    nav: [
      { id: "overview", label: "Overview" },
      { id: "features", label: "Features" },
      { id: "workflow", label: "How it works" },
      { id: "pricing", label: "Pricing" },
      { id: "trial", label: "Free trial" },
    ],
    headerCta: "Start free trial",
    hero: {
      eyebrow: "Product Operations Platform",
      headline: "Build, automate, and ship software from one calm workspace.",
      subline:
        "Replace scattered docs, trackers, and approval threads with a single product-led hub built for fast-moving software teams.",
      primaryCta: "Start 14-day free trial",
      secondaryCta: "See how it works",
      trustItems: ["No credit card required", "Setup in under 2 minutes", "Full Arabic & English UI"],
    },
    workspace: {
      title: "Q4 Release Hub",
      envBadge: "Interactive",
      modules: [
        { id: "board", label: "Tasks" },
        { id: "automations", label: "Automations" },
        { id: "insights", label: "Velocity" },
      ],
      statusLabels: {
        todo: "To do",
        progress: "In progress",
        done: "Shipped",
      },
      cycleHint: "Click any item to cycle its status",
      progressLabel: "Release readiness",
      automationActive: "Active rule",
      insightsHeading: "Weekly shipped features",
      insightsDelta: "+32% pace",
      tasks: [
        { id: "t-1", title: "Self-serve onboarding flow", tag: "Growth", owner: "LA", defaultStatus: "done" },
        { id: "t-2", title: "Webhook retry monitor", tag: "Platform", owner: "MK", defaultStatus: "done" },
        { id: "t-3", title: "Billing seat auto-sync", tag: "Revenue", owner: "SR", defaultStatus: "progress" },
        { id: "t-4", title: "SSO role audit export", tag: "Security", owner: "TH", defaultStatus: "todo" },
      ],
    },
    metrics: [
      { label: "Cycle time reduction", value: "2.4×", note: "Sample benchmark" },
      { label: "Automated handoffs", value: "94%", note: "Zero manual pings" },
      { label: "Platform availability", value: "99.99%", note: "Multi-region SLA" },
    ],
    teasers: [
      {
        id: "features",
        eyebrow: "01 · Features",
        title: "Everything product teams need, nothing bloated",
        desc: "Explore live roadmaps, rule toggles, analytics charts, role controls, and API webhooks.",
        cta: "Explore features",
      },
      {
        id: "workflow",
        eyebrow: "02 · How it works",
        title: "Go from idea to launch in four guided steps",
        desc: "Connect tools, pick a workflow template, test-run an automation, and track velocity.",
        cta: "Walk through it",
      },
      {
        id: "pricing",
        eyebrow: "03 · Pricing",
        title: "Simple per-seat pricing that grows with you",
        desc: "Start free forever or unlock automation and governance with a 14-day free trial.",
        cta: "View pricing",
      },
    ],
    overviewBanner: {
      eyebrow: "14-day free trial",
      title: "Spin up your Vektor Audio workspace in seconds.",
      desc: "Try every Growth feature with sample product data. Invite teammates anytime, cancel with one click.",
      cta: "Launch free trial",
      secondaryCta: "Compare plans",
    },
    features: {
      eyebrow: "Platform capabilities",
      title: "Built to keep product, engineering, and ops aligned.",
      subline: "Filter capabilities below and interact with live previews of each core module.",
      filters: [
        { id: "all", label: "All" },
        { id: "planning", label: "Planning" },
        { id: "automation", label: "Automation" },
        { id: "analytics", label: "Analytics" },
        { id: "security", label: "Security" },
      ],
      items: [
        {
          id: "roadmap",
          category: "planning",
          title: "Unified Roadmap",
          summary: "Link specs, milestones, and release dates in one timeline stakeholders can actually read.",
          metric: "Live sync",
          highlights: ["Quarter lanes", "Dependency flags", "Public share links"],
        },
        {
          id: "rules",
          category: "automation",
          title: "Smart Automations",
          summary: "Turn repetitive status checks, handoffs, and release notes into reliable one-line rules.",
          metric: "42+ triggers",
          highlights: ["No-code builder", "Retry queue", "Instant alerts"],
        },
        {
          id: "insights",
          category: "analytics",
          title: "Real-Time Velocity",
          summary: "Spot bottlenecks early with cycle-time trends, throughput breakdowns, and weekly digests.",
          metric: "Auto reports",
          highlights: ["7 / 30 / 90 day views", "Team cohorts", "CSV export"],
        },
        {
          id: "roles",
          category: "security",
          title: "Roles & SSO Control",
          summary: "Granular workspace permissions, audit logs, and SAML sign-on built for growing companies.",
          metric: "SOC-2 ready",
          highlights: ["4 default roles", "Audit timeline", "SAML / OIDC"],
        },
        {
          id: "webhooks",
          category: "automation",
          title: "Typed API & Webhooks",
          summary: "Trigger releases, sync billing events, or pipe product updates straight into your stack.",
          metric: "< 120ms p95",
          highlights: ["Signed payloads", "CLI scaffold", "Event replay"],
        },
        {
          id: "approvals",
          category: "planning",
          title: "Launch Checklists",
          summary: "Standardize QA, docs, and security sign-offs so every release ships cleanly on schedule.",
          metric: "Reusable",
          highlights: ["Owner sign-off", "Blockers view", "Slack digest"],
        },
      ],
      livePreviewLabel: "Interactive controls",
      automationsTitle: "Live Automation Rules",
      automationsEnabledLabel: "On",
      automationsPausedLabel: "Paused",
      rules: [
        {
          id: "r-1",
          trigger: "When PR merges to main",
          action: "Move issue to Ready for QA & notify #releases",
          runs: "148 runs",
          defaultEnabled: true,
        },
        {
          id: "r-2",
          trigger: "When security check passes",
          action: "Auto-approve launch checklist item",
          runs: "62 runs",
          defaultEnabled: true,
        },
        {
          id: "r-3",
          trigger: "Every Friday at 4:00 PM",
          action: "Send shipped changelog digest to stakeholders",
          runs: "19 runs",
          defaultEnabled: false,
        },
      ],
      analyticsTitle: "Release Throughput",
      periodLabels: { "7d": "7D", "30d": "30D", "90d": "90D" },
      periodSeries: {
        "7d": [
          { label: "Mon", value: 44 },
          { label: "Tue", value: 62 },
          { label: "Wed", value: 58 },
          { label: "Thu", value: 84 },
          { label: "Fri", value: 92 },
          { label: "Sat", value: 38 },
        ],
        "30d": [
          { label: "W1", value: 52 },
          { label: "W2", value: 68 },
          { label: "W3", value: 74 },
          { label: "W4", value: 88 },
          { label: "W5", value: 82 },
          { label: "W6", value: 96 },
        ],
        "90d": [
          { label: "M1", value: 48 },
          { label: "M2", value: 60 },
          { label: "M3", value: 72 },
          { label: "M4", value: 79 },
          { label: "M5", value: 89 },
          { label: "M6", value: 98 },
        ],
      },
      periodDeltas: { "7d": "+14% vs last week", "30d": "+28% vs last month", "90d": "+41% vs last quarter" },
      rolesTitle: "Permission Matrix",
      roles: [
        { role: "Owner", scope: "Full billing, SSO & deletion", access: "All" },
        { role: "Admin", scope: "Automations, members & API keys", access: "Manage" },
        { role: "Member", scope: "Tasks, roadmaps & launch docs", access: "Write" },
        { role: "Guest", scope: "Shared milestones & comments", access: "Read" },
      ],
      snippetTitle: "Webhook Snippet",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      roadmapTitle: "Active Quarter Roadmap",
      roadmapItems: [
        { id: "rm-1", title: "Usage-based billing engine", quarter: "Q4 · Oct", progress: 100 },
        { id: "rm-2", title: "Regional data residency", quarter: "Q4 · Nov", progress: 78 },
        { id: "rm-3", title: "Customer changelog portal", quarter: "Q4 · Dec", progress: 45 },
      ],
    },
    workflow: {
      eyebrow: "How it works",
      title: "From scattered updates to predictable launches in 4 steps.",
      subline: "Click through each stage below to test-drive how a team sets up Vektor Audio.",
      prevLabel: "Previous step",
      nextLabel: "Next step",
      steps: [
        {
          num: "01",
          title: "Connect tools",
          short: "Sync repos, chat & docs",
          desc: "Link the tools your team already uses so tasks, pull requests, and customer notes stay automatically synced.",
        },
        {
          num: "02",
          title: "Map workflow",
          short: "Pick a proven template",
          desc: "Start from clean product templates tailored to launches, bug triage, or customer onboarding.",
        },
        {
          num: "03",
          title: "Automate handoffs",
          short: "Simulate live rules",
          desc: "Set lightweight triggers that route approvals, update statuses, and post release updates automatically.",
        },
        {
          num: "04",
          title: "Ship & measure",
          short: "Track velocity in real time",
          desc: "Monitor cycle times and readiness live — then launch your workspace with zero migration stress.",
        },
      ],
      integrationsTitle: "Toggle your stack to preview sync",
      connectedCountLabel: (count) => `${count} connected`,
      integrations: [
        { id: "github", name: "GitHub", role: "PRs & releases", defaultOn: true },
        { id: "slack", name: "Slack", role: "Status digests", defaultOn: true },
        { id: "figma", name: "Figma", role: "Design specs", defaultOn: true },
        { id: "jira", name: "Jira", role: "Issue import", defaultOn: false },
        { id: "hubspot", name: "HubSpot", role: "Customer feedback", defaultOn: false },
        { id: "sentry", name: "Sentry", role: "Error triage", defaultOn: true },
      ],
      templatesTitle: "Choose a starter workflow template",
      templates: [
        {
          id: "launch",
          name: "Product Launch",
          desc: "Coordinated spec, build, QA, and go-to-market sign-off.",
          stages: ["Spec", "Build", "QA Gate", "Docs", "Shipped"],
          cycleTime: "Avg 4.2 days",
        },
        {
          id: "triage",
          name: "Bug Triage",
          desc: "Prioritize inbound alerts by severity and route to owners.",
          stages: ["Reported", "Repro", "Assigned", "Patched", "Verified"],
          cycleTime: "Avg 6.5 hrs",
        },
        {
          id: "onboarding",
          name: "Customer Onboarding",
          desc: "Structured setup checklist from signup to first value.",
          stages: ["Kickoff", "SSO", "Import", "Training", "Live"],
          cycleTime: "Avg 3.0 days",
        },
      ],
      stageCycleLabel: "Sample cycle",
      simTitle: "Test-run automation pipeline",
      simRunLabel: "Run simulation",
      simRunningLabel: "Running…",
      simResetLabel: "Reset",
      simNodes: [
        { id: "n-1", kind: "Trigger", title: "Release tag v2.4 pushed", detail: "Detected from GitHub main" },
        { id: "n-2", kind: "Check", title: "QA & security gates green", detail: "4 / 4 checklist items passed" },
        { id: "n-3", kind: "Action", title: "Changelog posted & team notified", detail: "Dispatched to Slack & portal" },
        { id: "n-4", kind: "Result", title: "Release marked Shipped", detail: "Velocity metrics updated live" },
      ],
      simDoneText: "Simulation completed in 340ms — zero manual handoffs needed.",
      launchTitle: "Ready to run this for your team?",
      launchDesc: "Every trial includes pre-built templates, live rule testing, and zero setup fees.",
      launchStats: [
        { label: "Setup time", value: "~2 min" },
        { label: "Templates included", value: "12+" },
        { label: "Trial length", value: "14 days" },
      ],
      launchCta: "Start your free trial",
    },
    pricing: {
      eyebrow: "Transparent pricing",
      title: "Plans built for every stage of product growth.",
      subline: "Switch billing or drag the team size slider to estimate your monthly spend.",
      monthly: "Monthly",
      annual: "Annual",
      saveBadge: "Save 20%",
      perSeatMonth: "/ seat · mo",
      freeForever: "Free forever",
      seatsLabel: "Team size",
      estTotalLabel: "Estimated total",
      estPerMonth: "/ month",
      plans: [
        {
          id: "starter",
          name: "Starter",
          tagline: "For early teams organizing their first launches.",
          monthlyPrice: 0,
          annualPrice: 0,
          featured: false,
          seatLabel: "Up to 5 seats included",
          cta: "Start free",
          features: [
            "Unlimited tasks & docs",
            "2 workflow templates",
            "Basic velocity overview",
            "Community support",
          ],
        },
        {
          id: "growth",
          name: "Growth",
          tagline: "For scaling software teams shipping weekly.",
          monthlyPrice: 24,
          annualPrice: 19,
          featured: true,
          badge: "Most popular",
          seatLabel: "Per active seat",
          cta: "Start 14-day trial",
          features: [
            "Everything in Starter",
            "Unlimited automations",
            "Unified roadmap & timelines",
            "GitHub, Slack & Figma sync",
            "Priority email support",
          ],
        },
        {
          id: "scale",
          name: "Scale",
          tagline: "For multi-team orgs needing governance & SLA.",
          monthlyPrice: 49,
          annualPrice: 39,
          featured: false,
          seatLabel: "Per active seat",
          cta: "Try Scale free",
          features: [
            "Everything in Growth",
            "SAML SSO & audit logs",
            "Regional data residency",
            "Custom API webhooks",
            "99.99% uptime SLA",
          ],
        },
      ],
      compareTitle: "Feature comparison",
      compareToggleShow: "Compare all features",
      compareToggleHide: "Hide comparison",
      featureCol: "Capability",
      compareRows: [
        { label: "Tasks, docs & checklists", values: [true, true, true] },
        { label: "Unified product roadmap", values: ["Basic", true, true] },
        { label: "Workflow automations", values: ["5 rules", "Unlimited", "Unlimited"] },
        { label: "Velocity analytics", values: ["7-day", "90-day", "Custom"] },
        { label: "GitHub, Slack & Figma sync", values: [false, true, true] },
        { label: "SAML SSO & audit logs", values: [false, false, true] },
        { label: "Uptime SLA guarantee", values: [false, "99.9%", "99.99%"] },
      ],
      faqTitle: "Quick pricing questions",
      faqs: [
        {
          id: "pf-1",
          q: "Do I need a credit card for the 14-day free trial?",
          a: "No. Start immediately with full access to Growth or Scale features and decide later.",
        },
        {
          id: "pf-2",
          q: "Can we switch between monthly and annual billing?",
          a: "Yes. Upgrade, downgrade, or change billing cadence anytime with prorated adjustments.",
        },
        {
          id: "pf-3",
          q: "What happens when the trial ends?",
          a: "Your workspace stays intact — choose a paid plan or continue on Starter with up to 5 seats.",
        },
      ],
    },
    trial: {
      eyebrow: "14-day free trial",
      title: "Launch your Vektor Audio workspace now.",
      subline: "Test-drive onboarding below. Select your plan, configure a workspace name, and preview your launch checklist.",
      selectedPlanLabel: "Selected plan",
      changePlanHint: "Switch plan anytime",
      includedTitle: "Included in your trial",
      includedItems: [
        "Full access to automations, roadmaps & analytics",
        "Pre-loaded sample product release data",
        "Unlimited collaborators during trial window",
        "No credit card or long-term contract",
      ],
      formTitle: "Create your trial workspace",
      nameLabel: "Full name",
      namePlaceholder: "Layla Al-Mansoor",
      emailLabel: "Work email",
      emailPlaceholder: "",
      workspaceLabel: "Workspace name",
      workspacePlaceholder: "Northstar Labs",
      urlPreviewLabel: "Workspace URL",
      teamSizeLabel: "Team size",
      teamSizes: ["1–5", "6–20", "21–50", "50+"],
      focusLabel: "Primary goal",
      focusOptions: ["Product launches", "Engineering ops", "Client onboarding"],
      submitLabel: "Launch 14-day free trial",
      sampleNote: "Interactive demo preview — no account is created or email sent.",
      validationMsg: "Please enter your name, a valid work email, and a workspace name.",
      readyBadge: "Workspace ready",
      readyTitle: "Your preview workspace is live.",
      readyDesc: "Complete the quick-start checklist below to see how Vektor Audio welcomes new teams.",
      trialEndsLabel: "Trial window",
      planSummaryLabel: "Plan",
      checklistTitle: "Quick-start checklist",
      checklist: [
        { id: "c-1", label: "Confirm workspace slug & branding" },
        { id: "c-2", label: "Connect GitHub or Slack notifications" },
        { id: "c-3", label: "Invite your first two teammates" },
        { id: "c-4", label: "Run a test launch automation" },
      ],
      resetLabel: "Create another preview",
      exploreFeaturesLabel: "Explore features",
    },
  },
  ar: {
    brand: "فيكتور أوديو",
    statusPill: "v2.4 مباشر",
    nav: [
      { id: "overview", label: "نظرة عامة" },
      { id: "features", label: "المزايا" },
      { id: "workflow", label: "كيف يعمل" },
      { id: "pricing", label: "الأسعار" },
      { id: "trial", label: "تجربة مجانية" },
    ],
    headerCta: "ابدأ تجربتك المجانية",
    hero: {
      eyebrow: "منصة إدارة المنتجات البرمجية",
      headline: "خطّط وأتمت وأطلق برمجياتك من مساحة عمل واحدة هادئة.",
      subline:
        "استبدل المستندات المتفرقة وقوائم المتابعة وسلاسل الموافقات بمنصة منتج موحّدة مصممة لفرق البرمجيات السريعة.",
      primaryCta: "ابدأ تجربة 14 يوماً مجاناً",
      secondaryCta: "شاهد كيف يعمل",
      trustItems: ["بدون بطاقة ائتمان", "إعداد خلال دقيقتين", "واجهة عربية وإنجليزية كاملة"],
    },
    workspace: {
      title: "مركز إطلاق الربع الرابع",
      envBadge: "تفاعلي",
      modules: [
        { id: "board", label: "المهام" },
        { id: "automations", label: "الأتمتة" },
        { id: "insights", label: "السرعة" },
      ],
      statusLabels: {
        todo: "قيد الانتظار",
        progress: "قيد التنفيذ",
        done: "تم الإطلاق",
      },
      cycleHint: "اضغط على أي مهمة لتغيير حالتها",
      progressLabel: "جاهزية الإطلاق",
      automationActive: "قاعدة نشطة",
      insightsHeading: "المزايا المطلقة أسبوعياً",
      insightsDelta: "+32% وتيرة",
      tasks: [
        { id: "t-1", title: "تجربة تهيئة ذاتية للمستخدم", tag: "النمو", owner: "ل‌م", defaultStatus: "done" },
        { id: "t-2", title: "مراقبة إعادة محاولة Webhooks", tag: "المنصة", owner: "م‌ك", defaultStatus: "done" },
        { id: "t-3", title: "مزامنة مقاعد الفوترة تلقائياً", tag: "الإيرادات", owner: "س‌ر", defaultStatus: "progress" },
        { id: "t-4", title: "تصدير سجل تدقيق SSO", tag: "الأمان", owner: "ط‌ح", defaultStatus: "todo" },
      ],
    },
    metrics: [
      { label: "تسريع دورة الإطلاق", value: "2.4×", note: "مؤشر توضيحي" },
      { label: "عمليات تسليم مؤتمتة", value: "94%", note: "دون متابعة يدوية" },
      { label: "استقرار المنصة", value: "99.99%", note: "اتفاقية متعددة المناطق" },
    ],
    teasers: [
      {
        id: "features",
        eyebrow: "01 · المزايا",
        title: "كل ما يحتاجه فريق المنتج دون أي تعقيد",
        desc: "استكشف خارطة الطريق، قواعد الأتمتة، رسوم التحليلات، صلاحيات الفرق، وواجهات API.",
        cta: "استعرض المزايا",
      },
      {
        id: "workflow",
        eyebrow: "02 · كيف يعمل",
        title: "من الفكرة إلى الإطلاق في أربع خطوات واضحة",
        desc: "اربط أدواتك، اختر قالباً جاهزاً، اختبر قاعدة أتمتة، وتابع سرعة الفريق لحظياً.",
        cta: "استكشف الخطوات",
      },
      {
        id: "pricing",
        eyebrow: "03 · الأسعار",
        title: "تسعير واضح لكل مستخدم ينمو مع فريقك",
        desc: "ابدأ مجاناً أو فعّل الأتمتة والحوكمة ضمن تجربة مجانية لمدة 14 يوماً.",
        cta: "عرض الباقات",
      },
    ],
    overviewBanner: {
      eyebrow: "تجربة مجانية 14 يوماً",
      title: "جهّز مساحة عمل فيكتور أوديو خلال ثوانٍ.",
      desc: "جرّب جميع مزايا خطة النمو ببيانات نموذجية. ادعُ فريقك في أي وقت وألغِ الاشتراك بنقرة واحدة.",
      cta: "ابدأ التجربة المجانية",
      secondaryCta: "مقارنة الباقات",
    },
    features: {
      eyebrow: "قدرات المنصة",
      title: "مصممة لتوحيد فرق المنتج والهندسة والعمليات.",
      subline: "صفِّ المزايا أدناه وتفاعل مباشرة مع معاينات حيّة لكل وحدة أساسية.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "planning", label: "التخطيط" },
        { id: "automation", label: "الأتمتة" },
        { id: "analytics", label: "التحليلات" },
        { id: "security", label: "الأمان" },
      ],
      items: [
        {
          id: "roadmap",
          category: "planning",
          title: "خارطة طريق موحّدة",
          summary: "اربط المواصفات والمعالم ومواعيد الإطلاق في خط زمني واضح للجميع.",
          metric: "مزامنة فورية",
          highlights: ["أرباع سنوية", "تنبيه التبعيات", "روابط مشاركة"],
        },
        {
          id: "rules",
          category: "automation",
          title: "أتمتة ذكية",
          summary: "حوّل تحديثات الحالة والمراجعات وملاحظات الإطلاق إلى قواعد موثوقة بسطر واحد.",
          metric: "+42 مشغلاً",
          highlights: ["بناء بدون كود", "إعادة محاولة", "تنبيهات فورية"],
        },
        {
          id: "insights",
          category: "analytics",
          title: "تحليلات السرعة الحية",
          summary: "اكتشف الاختناقات مبكراً مع مؤشرات زمن الدورة وتقارير الإنجاز الأسبوعية.",
          metric: "تقارير آلية",
          highlights: ["عرض 7 / 30 / 90 يوماً", "مقارنة الفرق", "تصدير CSV"],
        },
        {
          id: "roles",
          category: "security",
          title: "الصلاحيات والدخول الموحّد",
          summary: "صلاحيات دقيقة وسجلات تدقيق ودعم SAML للشركات النامية.",
          metric: "جاهز لـ SOC-2",
          highlights: ["4 أدوار افتراضية", "سجل تدقيق", "SAML / OIDC"],
        },
        {
          id: "webhooks",
          category: "automation",
          title: "واجهات API و Webhooks",
          summary: "أطلق التحديثات وزامن أحداث الفوترة مباشرة مع أنظمتك الداخلية.",
          metric: "أقل من 120ms",
          highlights: ["توقيع رقمي", "أداة CLI", "إعادة تشغيل الأحداث"],
        },
        {
          id: "approvals",
          category: "planning",
          title: "قوائم اعتماد الإطلاق",
          summary: "وحّد فحوصات الجودة والتوثيق والأمان لضمان إطلاق منظم في موعده.",
          metric: "قابلة لإعادة الاستخدام",
          highlights: ["اعتماد المسؤول", "رصد العوائق", "ملخص Slack"],
        },
      ],
      livePreviewLabel: "تحكم تفاعلي",
      automationsTitle: "قواعد الأتمتة الحية",
      automationsEnabledLabel: "مفعّل",
      automationsPausedLabel: "متوقف",
      rules: [
        {
          id: "r-1",
          trigger: "عند دمج طلب سحب إلى main",
          action: "نقل المهمة إلى جاهز للاختبار وإشعار #releases",
          runs: "148 تشغيلاً",
          defaultEnabled: true,
        },
        {
          id: "r-2",
          trigger: "عند نجاح الفحص الأمني",
          action: "اعتماد بند الأمان في قائمة الإطلاق تلقائياً",
          runs: "62 تشغيلاً",
          defaultEnabled: true,
        },
        {
          id: "r-3",
          trigger: "كل يوم جمعة الساعة 4:00 عصراً",
          action: "إرسال ملخص التحديثات المطلقة للإدارة",
          runs: "19 تشغيلاً",
          defaultEnabled: false,
        },
      ],
      analyticsTitle: "وتيرة الإطلاقات",
      periodLabels: { "7d": "7 أيام", "30d": "30 يوماً", "90d": "90 يوماً" },
      periodSeries: {
        "7d": [
          { label: "ن", value: 44 },
          { label: "ث", value: 62 },
          { label: "ر", value: 58 },
          { label: "خ", value: 84 },
          { label: "ج", value: 92 },
          { label: "س", value: 38 },
        ],
        "30d": [
          { label: "أ1", value: 52 },
          { label: "أ2", value: 68 },
          { label: "أ3", value: 74 },
          { label: "أ4", value: 88 },
          { label: "أ5", value: 82 },
          { label: "أ6", value: 96 },
        ],
        "90d": [
          { label: "ش1", value: 48 },
          { label: "ش2", value: 60 },
          { label: "ش3", value: 72 },
          { label: "ش4", value: 79 },
          { label: "ش5", value: 89 },
          { label: "ش6", value: 98 },
        ],
      },
      periodDeltas: { "7d": "+14% عن الأسبوع الماضي", "30d": "+28% عن الشهر الماضي", "90d": "+41% عن الربع الماضي" },
      rolesTitle: "مصفوفة الصلاحيات",
      roles: [
        { role: "المالك", scope: "الفوترة الكاملة وSSO والحذف", access: "الكل" },
        { role: "مدير", scope: "الأتمتة والأعضاء ومفاتيح API", access: "إدارة" },
        { role: "عضو", scope: "المهام والخارطة ومستندات الإطلاق", access: "تحرير" },
        { role: "ضيف", scope: "المعالم المشتركة والتعليقات", access: "عرض" },
      ],
      snippetTitle: "مثال Webhook",
      copyLabel: "نسخ",
      copiedLabel: "تم النسخ",
      roadmapTitle: "خارطة الربع الحالي",
      roadmapItems: [
        { id: "rm-1", title: "محرك الفوترة حسب الاستخدام", quarter: "ر4 · أكتوبر", progress: 100 },
        { id: "rm-2", title: "استضافة البيانات الإقليمية", quarter: "ر4 · نوفمبر", progress: 78 },
        { id: "rm-3", title: "بوابة تحديثات العملاء", quarter: "ر4 · ديسمبر", progress: 45 },
      ],
    },
    workflow: {
      eyebrow: "كيف يعمل",
      title: "من التحديثات المبعثرة إلى إطلاقات منضبطة في 4 خطوات.",
      subline: "تنقل بين الخطوات أدناه لتجربة طريقة إعداد فيكتور أوديو عملياً.",
      prevLabel: "الخطوة السابقة",
      nextLabel: "الخطوة التالية",
      steps: [
        {
          num: "01",
          title: "اربط أدواتك",
          short: "مزامنة الكود والمحادثات",
          desc: "اربط الأدوات التي يستخدمها فريقك لتبقى المهام وطلبات الدمج وملاحظات العملاء متزامنة تلقائياً.",
        },
        {
          num: "02",
          title: "صمّم المسار",
          short: "اختر قالباً مجرباً",
          desc: "ابدأ بقوالب منتج نظيفة مخصصة لإطلاق المزايا أو فرز الأعطال أو تهيئة العملاء.",
        },
        {
          num: "03",
          title: "أتمت التسليم",
          short: "اختبار القواعد مباشرة",
          desc: "اضبط مشغلات بسيطة توجّه الموافقات وتحدّث الحالات وتنشر ملاحظات الإطلاق تلقائياً.",
        },
        {
          num: "04",
          title: "أطلق وقِس الأثر",
          short: "متابعة السرعة لحظياً",
          desc: "راقب زمن الدورة والجاهزية مباشرة ثم انطلق بمساحة عملك دون عناء الترحيل.",
        },
      ],
      integrationsTitle: "فعّل أدواتك لمعاينة المزامنة",
      connectedCountLabel: (count) => `${count} متصلة`,
      integrations: [
        { id: "github", name: "GitHub", role: "طلبات الدمج والإطلاق", defaultOn: true },
        { id: "slack", name: "Slack", role: "ملخصات الحالة", defaultOn: true },
        { id: "figma", name: "Figma", role: "ملفات التصميم", defaultOn: true },
        { id: "jira", name: "Jira", role: "استيراد المهام", defaultOn: false },
        { id: "hubspot", name: "HubSpot", role: "ملاحظات العملاء", defaultOn: false },
        { id: "sentry", name: "Sentry", role: "فرز الأعطال", defaultOn: true },
      ],
      templatesTitle: "اختر قالب سير عمل للبداية",
      templates: [
        {
          id: "launch",
          name: "إطلاق منتج",
          desc: "تنسيق المواصفات والتطوير وفحص الجودة والإطلاق التجاري.",
          stages: ["مواصفات", "تطوير", "فحص", "توثيق", "إطلاق"],
          cycleTime: "متوسط 4.2 أيام",
        },
        {
          id: "triage",
          name: "فرز الأعطال",
          desc: "ترتيب البلاغات حسب الأولوية وتوجيهها مباشرة للمسؤول.",
          stages: ["بلاغ", "تحقق", "إسناد", "معالجة", "إغلاق"],
          cycleTime: "متوسط 6.5 ساعات",
        },
        {
          id: "onboarding",
          name: "تهيئة العملاء",
          desc: "قائمة خطوات منظمة من التسجيل حتى تفعيل الحساب.",
          stages: ["بداية", "SSO", "استيراد", "تدريب", "مباشر"],
          cycleTime: "متوسط 3.0 أيام",
        },
      ],
      stageCycleLabel: "دورة نموذجية",
      simTitle: "تشغيل محاكاة لمسار الأتمتة",
      simRunLabel: "تشغيل المحاكاة",
      simRunningLabel: "جارٍ التشغيل…",
      simResetLabel: "إعادة الضبط",
      simNodes: [
        { id: "n-1", kind: "مشغل", title: "دفع إصدار v2.4 جديد", detail: "تم الرصد من GitHub main" },
        { id: "n-2", kind: "فحص", title: "اجتياز فحوصات الجودة والأمان", detail: "4 / 4 بنود مكتملة" },
        { id: "n-3", kind: "إجراء", title: "نشر التحديثات وإشعار الفريق", detail: "إرسال عبر Slack والبوابة" },
        { id: "n-4", kind: "نتيجة", title: "وسم الإصدار كمُطلق", detail: "تحديث مؤشرات السرعة فورياً" },
      ],
      simDoneText: "اكتملت المحاكاة خلال 340 مللي ثانية دون أي تدخل يدوي.",
      launchTitle: "جاهز لتطبيق هذا المسار مع فريقك؟",
      launchDesc: "تتضمن كل تجربة قوالب جاهزة ومحاكاة قواعد حية دون أي رسوم إعداد.",
      launchStats: [
        { label: "مدة الإعداد", value: "دقيقتان" },
        { label: "القوالب المتاحة", value: "+12" },
        { label: "مدة التجربة", value: "14 يوماً" },
      ],
      launchCta: "ابدأ تجربتك المجانية",
    },
    pricing: {
      eyebrow: "تسعير واضح وشفاف",
      title: "باقات مصممة لكل مرحلة من مراحل نمو منتجك.",
      subline: "بدّل دورة الفوترة أو حرّك مؤشر عدد المستخدمين لحساب التكلفة التقديرية.",
      monthly: "شهري",
      annual: "سنوي",
      saveBadge: "وفر 20%",
      perSeatMonth: "/ مستخدم · شهر",
      freeForever: "مجانية للأبد",
      seatsLabel: "حجم الفريق",
      estTotalLabel: "الإجمالي التقديري",
      estPerMonth: "/ شهرياً",
      plans: [
        {
          id: "starter",
          name: "Starter",
          tagline: "للفرق الصغيرة في إطلاقاتها الأولى.",
          monthlyPrice: 0,
          annualPrice: 0,
          featured: false,
          seatLabel: "حتى 5 مستخدمين مجاناً",
          cta: "ابدأ مجاناً",
          features: [
            "مهام ومستندات غير محدودة",
            "قالبان لسير العمل",
            "نظرة عامة على السرعة",
            "دعم عبر المجتمع",
          ],
        },
        {
          id: "growth",
          name: "Growth",
          tagline: "لفرق البرمجيات التي تطلق أسبوعياً.",
          monthlyPrice: 24,
          annualPrice: 19,
          featured: true,
          badge: "الأكثر اختياراً",
          seatLabel: "لكل مستخدم نشط",
          cta: "تجربة 14 يوماً",
          features: [
            "جميع مزايا باقة Starter",
            "أتمتة غير محدودة",
            "خارطة طريق وجداول زمنية",
            "ربط GitHub وSlack وFigma",
            "دعم ذو أولوية عبر البريد",
          ],
        },
        {
          id: "scale",
          name: "Scale",
          tagline: "للمؤسسات ذات الفرق المتعددة والحوكمة.",
          monthlyPrice: 49,
          annualPrice: 39,
          featured: false,
          seatLabel: "لكل مستخدم نشط",
          cta: "جرّب Scale مجاناً",
          features: [
            "جميع مزايا باقة Growth",
            "دخول موحّد SAML وسجلات تدقيق",
            "توطين البيانات إقليمياً",
            "Webhooks وAPI مخصصة",
            "اتفاقية استقرار 99.99%",
          ],
        },
      ],
      compareTitle: "مقارنة المزايا",
      compareToggleShow: "مقارنة جميع المزايا",
      compareToggleHide: "إخفاء المقارنة",
      featureCol: "الميزة",
      compareRows: [
        { label: "المهام والمستندات وقوائم التحقق", values: [true, true, true] },
        { label: "خارطة طريق المنتج الموحّدة", values: ["أساسي", true, true] },
        { label: "قواعد الأتمتة", values: ["5 قواعد", "غير محدود", "غير محدود"] },
        { label: "تحليلات السرعة", values: ["7 أيام", "90 يوماً", "مخصص"] },
        { label: "ربط GitHub وSlack وFigma", values: [false, true, true] },
        { label: "الدخول الموحّد SAML وسجل التدقيق", values: [false, false, true] },
        { label: "ضمان الاستقرار SLA", values: [false, "99.9%", "99.99%"] },
      ],
      faqTitle: "أسئلة سريعة حول الأسعار",
      faqs: [
        {
          id: "pf-1",
          q: "هل أحتاج بطاقة ائتمان لبدء التجربة المجانية؟",
          a: "لا. يمكنك البدء فوراً بكامل مزايا Growth أو Scale واتخاذ قرارك لاحقاً.",
        },
        {
          id: "pf-2",
          q: "هل يمكن التبديل بين الفوترة الشهرية والسنوية؟",
          a: "نعم، يمكنك الترقية أو التعديل في أي وقت مع احتساب تناسبي تلقائي.",
        },
        {
          id: "pf-3",
          q: "ماذا يحدث بعد انتهاء الـ 14 يوماً؟",
          a: "تبقى مساحة عملك محفوظة، ويمكنك اختيار خطة مدفوعة أو المتابعة مجاناً ضمن باقة Starter.",
        },
      ],
    },
    trial: {
      eyebrow: "تجربة مجانية 14 يوماً",
      title: "أطلق مساحة عمل فيكتور أوديو الآن.",
      subline: "جرّب خطوات التهيئة أدناه: اختر باقتك واسم مساحة العمل واستعرض قائمة الانطلاقة السريعة.",
      selectedPlanLabel: "الباقة المختارة",
      changePlanHint: "يمكنك تغيير الباقة في أي وقت",
      includedTitle: "ما تتضمنه التجربة",
      includedItems: [
        "وصول كامل للأتمتة وخارطة الطريق والتحليلات",
        "بيانات إطلاق نموذجية جاهزة للاستكشاف",
        "عدد غير محدود من الأعضاء خلال فترة التجربة",
        "بدون بطاقة ائتمان أو التزام طويل",
      ],
      formTitle: "أنشئ مساحة عمل تجريبية",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "ليلى المنصور",
      emailLabel: "البريد الإلكتروني للعمل",
      emailPlaceholder: "",
      workspaceLabel: "اسم مساحة العمل",
      workspacePlaceholder: "مختبرات نجم الشمال",
      urlPreviewLabel: "رابط المساحة",
      teamSizeLabel: "حجم الفريق",
      teamSizes: ["1–5", "6–20", "21–50", "50+"],
      focusLabel: "الهدف الرئيسي",
      focusOptions: ["إطلاق المنتجات", "عمليات الهندسة", "تهيئة العملاء"],
      submitLabel: "ابدأ تجربة 14 يوماً مجاناً",
      sampleNote: "معاينة تجريبية تفاعلية — لا يتم إنشاء حساب أو إرسال بريد فعلي.",
      validationMsg: "يرجى إدخال الاسم، وبريد إلكتروني صحيح، واسم مساحة العمل.",
      readyBadge: "المساحة جاهزة",
      readyTitle: "مساحة العمل التجريبية أصبحت جاهزة.",
      readyDesc: "جرّب إكمال قائمة البداية السريعة أدناه لاستعراض رحلة الفرق الجديدة في فيكتور أوديو.",
      trialEndsLabel: "مدة التجربة",
      planSummaryLabel: "الباقة",
      checklistTitle: "قائمة البداية السريعة",
      checklist: [
        { id: "c-1", label: "تأكيد رابط مساحة العمل والهوية" },
        { id: "c-2", label: "ربط إشعارات GitHub أو Slack" },
        { id: "c-3", label: "دعوة أول زميلين في الفريق" },
        { id: "c-4", label: "تشغيل اختبار لأتمتة الإطلاق" },
      ],
      resetLabel: "إنشاء معاينة جديدة",
      exploreFeaturesLabel: "استكشف المزايا",
    },
  },
};

export const AXIS_WEBHOOK_SNIPPET = `POST https://api.axis.cloud/v2/releases
{
  "version": "2.4.0",
  "channel": "production",
  "notify": ["#releases", "portal"],
  "autoApproveChecklist": true
}`;
