import type {
  NavItem,
  Feature,
  PricingTier,
  Testimonial,
  Integration,
  BlogPost,
  TeamMember,
  ChangelogEntry,
  FAQItem,
  CompanyValue,
  Stat,
  IntegrationCategory,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Integrations", href: "/integrations" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Changelog", href: "/changelog" },
];

export const FEATURES: Feature[] = [
  {
    id: "workflow-builder",
    icon: "Workflow",
    title: "Visual Workflow Builder",
    description:
      "Design powerful automations with our intuitive drag-and-drop canvas. No code required — just connect nodes, configure triggers, and deploy in minutes.",
    bullets: [
      "Drag-and-drop node editor with 200+ action blocks",
      "Conditional logic, loops, and branching paths",
      "Live preview and test mode before publishing",
      "Version history and one-click rollback",
      "Export workflows as reusable templates",
    ],
  },
  {
    id: "integrations",
    icon: "Plug",
    title: "500+ Integrations",
    description:
      "Connect every tool your team already uses. From CRMs to communication platforms, Nexus talks to your entire tech stack out of the box.",
    bullets: [
      "Pre-built connectors for 500+ apps",
      "OAuth and API key authentication",
      "Webhook support for any custom endpoint",
      "Real-time sync and bidirectional data flow",
      "Custom integration builder for internal tools",
    ],
  },
  {
    id: "ai-triggers",
    icon: "Brain",
    title: "AI-Powered Triggers",
    description:
      "Let our AI learn your patterns and automatically suggest optimizations. Smart triggers fire at exactly the right moment, every time.",
    bullets: [
      "Natural language workflow creation",
      "Predictive trigger scheduling based on usage patterns",
      "Anomaly detection and automatic error recovery",
      "AI-generated workflow suggestions",
      "Sentiment analysis and content classification triggers",
    ],
  },
  {
    id: "analytics",
    icon: "BarChart3",
    title: "Real-Time Analytics",
    description:
      "Complete visibility into every automation. Track execution times, success rates, and business impact from a single dashboard.",
    bullets: [
      "Live execution logs and step-by-step debugging",
      "Custom dashboards with drag-and-drop widgets",
      "ROI tracking and time-saved calculations",
      "Alert thresholds and Slack/email notifications",
      "Export reports as PDF, CSV, or via API",
    ],
  },
  {
    id: "collaboration",
    icon: "Users",
    title: "Team Collaboration",
    description:
      "Build, review, and manage automations as a team. Role-based access, shared workspaces, and audit logs keep everyone aligned.",
    bullets: [
      "Role-based access control (Admin, Editor, Viewer)",
      "Shared workflow library with approval workflows",
      "In-workflow commenting and review system",
      "Team activity feed and audit log",
      "SSO support via SAML 2.0 and SCIM provisioning",
    ],
  },
  {
    id: "security",
    icon: "Shield",
    title: "Enterprise Security",
    description:
      "SOC2 Type II certified, end-to-end encrypted, and built for the strictest compliance requirements. Your data never leaves your control.",
    bullets: [
      "SOC2 Type II and ISO 27001 certified",
      "End-to-end encryption at rest and in transit",
      "Data residency options (US, EU, APAC)",
      "99.99% uptime SLA with guaranteed credits",
      "Penetration tested by third-party auditors quarterly",
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: { monthly: 29, annual: 23 },
    description: "Perfect for solo founders and small teams getting started with automation.",
    features: [
      "5 active workflows",
      "10,000 tasks per month",
      "50 integrations",
      "Email support (48h response)",
      "Basic analytics dashboard",
      "1 workspace",
      "Community access",
    ],
    cta: "Start Free Trial",
  },
  {
    id: "pro",
    name: "Pro",
    price: { monthly: 79, annual: 63 },
    description: "For growing teams that need unlimited automation power and priority support.",
    features: [
      "Unlimited active workflows",
      "500,000 tasks per month",
      "All 500+ integrations",
      "Priority support (4h response)",
      "Advanced analytics + custom dashboards",
      "5 team workspaces",
      "Version history (90 days)",
      "Custom webhook endpoints",
      "AI workflow suggestions",
    ],
    cta: "Start Free Trial",
    popular: true,
    badge: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: { monthly: "Custom", annual: "Custom" },
    description: "For large organizations that need unlimited scale, dedicated support, and custom compliance.",
    features: [
      "Unlimited everything",
      "Unlimited tasks",
      "Custom integrations built for you",
      "Dedicated success manager",
      "99.99% uptime SLA with credits",
      "Unlimited workspaces",
      "Version history (unlimited)",
      "SOC2 + HIPAA compliance docs",
      "Custom data residency",
      "SAML SSO + SCIM provisioning",
      "On-premise deployment option",
    ],
    cta: "Talk to Sales",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Head of Operations",
    company: "Meridian Labs",
    quote:
      "Nexus cut our manual data-entry workload by 94%. What used to take our team 3 hours every morning now happens automatically while we sleep. I genuinely can't imagine going back.",
    rating: 5,
    initials: "SC",
    avatar_color: "from-violet-500 to-cyan-500",
  },
  {
    id: "2",
    name: "Marcus Rivera",
    role: "CTO",
    company: "Stackflow Inc.",
    quote:
      "We evaluated every major automation platform before choosing Nexus. The visual builder is miles ahead of the competition, and the AI trigger system caught patterns in our data that we never would have spotted ourselves.",
    rating: 5,
    initials: "MR",
    avatar_color: "from-violet-500 to-pink-500",
  },
  {
    id: "3",
    name: "Priya Nair",
    role: "VP of Marketing",
    company: "GrowthBridge",
    quote:
      "Our entire lead nurture sequence runs on Nexus. It connects HubSpot, Slack, our internal CRM, and our billing system in one workflow. Setup took 20 minutes. ROI was immediate.",
    rating: 5,
    initials: "PN",
    avatar_color: "from-cyan-500 to-violet-500",
  },
];

export const TESTIMONIAL_TICKER: string[] = [
  '"Nexus automated our entire onboarding pipeline. New customers are fully set up in 2 minutes instead of 2 days." — Jordan K., Founder',
  '"The AI triggers are genuinely magical. It predicted we\'d need a reorder workflow 3 days before we even realized it." — Alex T., COO',
  '"500+ integrations is not marketing fluff. We connected 14 tools on day one. All of them." — Dana M., Engineering Lead',
  '"Switched from a competitor. Setup was 40 minutes vs. 3 days. Support answered in 12 minutes. No going back." — Chris P., Product Manager',
  '"Our finance team automated month-end close reporting. What took 2 days now takes 4 minutes." — Sam L., CFO',
  '"Nexus paid for itself in week one. The ROI calculator on their pricing page is actually conservative." — Riley J., Director of Ops',
  '"We run 47 active workflows. Zero failures in 8 months. The reliability is incredible." — Morgan B., DevOps Lead',
  '"The collaboration features are what sold us. Our whole team can see, edit, and comment on workflows together." — Taylor W., Team Lead',
];

export const INTEGRATIONS: Integration[] = [
  { id: "salesforce", name: "Salesforce", category: "CRM", icon: "Cloud", popular: true },
  { id: "hubspot", name: "HubSpot", category: "CRM", icon: "Megaphone", popular: true },
  { id: "pipedrive", name: "Pipedrive", category: "CRM", icon: "TrendingUp" },
  { id: "zoho", name: "Zoho CRM", category: "CRM", icon: "Database" },
  { id: "close", name: "Close CRM", category: "CRM", icon: "Target" },
  { id: "attio", name: "Attio", category: "CRM", icon: "Users" },
  { id: "mailchimp", name: "Mailchimp", category: "Marketing", icon: "Mail", popular: true },
  { id: "klaviyo", name: "Klaviyo", category: "Marketing", icon: "Send" },
  { id: "activecampaign", name: "ActiveCampaign", category: "Marketing", icon: "Zap" },
  { id: "convertkit", name: "ConvertKit", category: "Marketing", icon: "FileText" },
  { id: "intercom", name: "Intercom", category: "Marketing", icon: "MessageCircle" },
  { id: "brevo", name: "Brevo", category: "Marketing", icon: "Layers" },
  { id: "slack", name: "Slack", category: "Communication", icon: "Hash", popular: true },
  { id: "teams", name: "Microsoft Teams", category: "Communication", icon: "Video" },
  { id: "discord", name: "Discord", category: "Communication", icon: "MessageSquare" },
  { id: "telegram", name: "Telegram", category: "Communication", icon: "Send" },
  { id: "twilio", name: "Twilio", category: "Communication", icon: "Phone" },
  { id: "sendgrid", name: "SendGrid", category: "Communication", icon: "Mail" },
  { id: "stripe", name: "Stripe", category: "Finance", icon: "CreditCard", popular: true },
  { id: "quickbooks", name: "QuickBooks", category: "Finance", icon: "BookOpen" },
  { id: "xero", name: "Xero", category: "Finance", icon: "DollarSign" },
  { id: "wave", name: "Wave", category: "Finance", icon: "Activity" },
  { id: "chargebee", name: "Chargebee", category: "Finance", icon: "RefreshCw" },
  { id: "paddle", name: "Paddle", category: "Finance", icon: "Package" },
  { id: "gdrive", name: "Google Drive", category: "Storage", icon: "HardDrive", popular: true },
  { id: "dropbox", name: "Dropbox", category: "Storage", icon: "Archive" },
  { id: "onedrive", name: "OneDrive", category: "Storage", icon: "Cloud" },
  { id: "box", name: "Box", category: "Storage", icon: "Package2" },
  { id: "notion", name: "Notion", category: "Storage", icon: "FileText" },
  { id: "airtable", name: "Airtable", category: "Storage", icon: "Table" },
  { id: "github", name: "GitHub", category: "Dev Tools", icon: "GitBranch", popular: true },
  { id: "gitlab", name: "GitLab", category: "Dev Tools", icon: "GitMerge" },
  { id: "jira", name: "Jira", category: "Dev Tools", icon: "Kanban" },
  { id: "linear", name: "Linear", category: "Dev Tools", icon: "Layers" },
  { id: "vercel", name: "Vercel", category: "Dev Tools", icon: "Triangle" },
  { id: "datadog", name: "Datadog", category: "Dev Tools", icon: "BarChart2" },
  { id: "zendesk", name: "Zendesk", category: "Marketing", icon: "LifeBuoy" },
  { id: "freshdesk", name: "Freshdesk", category: "Marketing", icon: "Headphones" },
  { id: "asana", name: "Asana", category: "Dev Tools", icon: "CheckSquare" },
  { id: "monday", name: "Monday.com", category: "Dev Tools", icon: "Calendar" },
  { id: "webflow", name: "Webflow", category: "Dev Tools", icon: "Globe" },
  { id: "shopify", name: "Shopify", category: "Finance", icon: "ShoppingBag" },
  { id: "woocommerce", name: "WooCommerce", category: "Finance", icon: "ShoppingCart" },
  { id: "typeform", name: "Typeform", category: "Marketing", icon: "AlignLeft" },
  { id: "calendly", name: "Calendly", category: "Communication", icon: "CalendarCheck" },
  { id: "zoom", name: "Zoom", category: "Communication", icon: "Video" },
  { id: "loom", name: "Loom", category: "Communication", icon: "Play" },
  { id: "figma", name: "Figma", category: "Dev Tools", icon: "PenTool" },
];

export const INTEGRATION_CATEGORIES: IntegrationCategory[] = [
  { id: "all", label: "All" },
  { id: "CRM", label: "CRM" },
  { id: "Marketing", label: "Marketing" },
  { id: "Communication", label: "Communication" },
  { id: "Finance", label: "Finance" },
  { id: "Storage", label: "Storage" },
  { id: "Dev Tools", label: "Dev Tools" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "automated-90-percent-invoicing",
    title: "How We Automated 90% of Our Invoicing in One Afternoon",
    excerpt:
      "A step-by-step case study on how one finance team eliminated manual invoicing, reduced errors by 98%, and freed up 40 hours per month — in a single afternoon using Nexus.",
    category: "Case Studies",
    date: "June 10, 2026",
    readTime: "8 min read",
    author: {
      name: "Sarah Chen",
      initials: "SC",
      role: "Head of Operations",
    },
    content: `
# How We Automated 90% of Our Invoicing in One Afternoon

When I joined Meridian Labs as Head of Operations, our invoicing process was a masterclass in manual inefficiency. Every Monday morning, our three-person finance team would spend the first three hours of their day pulling customer data from our CRM, cross-referencing usage metrics from our product database, generating invoices in QuickBooks, and then manually emailing them out through Gmail.

It was repetitive, error-prone, and frankly demoralizing. We were a 47-person tech company running our billing like it was 2005.

## The Breaking Point

The month we onboarded 23 new enterprise customers, everything fell apart. Our finance team was drowning. Invoices went out late. Three were sent to the wrong contacts. One had a calculation error that nearly cost us a client relationship. We needed a solution — fast.

A colleague suggested we look at Nexus. I'd heard of it through our engineering team, who used it for some lightweight dev ops automations. I figured if engineers trusted it, it was probably solid. I decided to spend an afternoon seeing how far I could get.

## The Build: Three Hours, One Workflow

I want to be specific here because the timeline still surprises me. I had zero prior experience with Nexus when I sat down at 1:00 PM on a Thursday.

**Step 1: Connect the data sources (30 minutes)**

Nexus has native connectors for both Salesforce (our CRM) and QuickBooks. Authentication was OAuth — I clicked "Connect," logged into both accounts, and was done. No API keys, no documentation diving, no engineering involvement.

**Step 2: Build the trigger (15 minutes)**

I set the workflow to trigger at the end of each billing cycle. Nexus pulled the list of customers whose billing date matched today's date from Salesforce, along with their contract value, usage tier, and billing contact.

**Step 3: Add logic for usage-based components (45 minutes)**

This was the most complex part. We have some customers on flat-rate contracts and others on usage-based billing. I used Nexus's conditional branching to handle both cases. For usage-based customers, the workflow pulled their actual usage metrics from our internal database via a custom webhook I set up in about 10 minutes with help from our backend engineer.

**Step 4: Invoice generation and delivery (30 minutes)**

Nexus creates the invoice directly in QuickBooks via the API, then sends a personalized email via Gmail with the invoice PDF attached. I templated the email using Nexus's built-in variable system — first name, company name, billing period, total amount, and a link to their customer portal.

**Step 5: Testing and go-live (60 minutes)**

I ran the workflow in test mode against three real customer records. Everything looked correct. I adjusted two small formatting issues in the email template, ran it again, and went live at 4:00 PM.

## The Results

After 90 days of running the automated invoicing workflow, here's what changed:

**Time saved:** 40+ hours per month across the finance team. Monday mornings are now free for strategic work.

**Error rate:** Dropped from ~3% (we were tracking every error after the incident) to 0.2%. The remaining 0.2% are edge cases our workflow flags for human review rather than guessing.

**Invoice delivery speed:** Previously, invoices went out on Mondays. Now they go out at midnight on the exact billing date, every single time. Customers have noticed. One enterprise client specifically mentioned it in their quarterly business review as a sign of our operational maturity.

**Cash flow impact:** Faster invoicing means faster payment. Our average days-to-payment dropped from 31 days to 24 days — a meaningful improvement for a company our size.

## What We Did Next

Once we saw what was possible, we didn't stop at invoicing. Over the next six weeks, we automated:

- **Contract renewal reminders:** Nexus sends a personalized renewal summary to customer success managers 60, 30, and 7 days before contract expiration
- **Failed payment recovery:** Automated retry logic with escalating email sequences for failed charges
- **New customer onboarding:** The moment a contract is signed in Salesforce, Nexus triggers our entire onboarding sequence — provisioning access, scheduling kick-off calls, sending welcome materials

We now run 23 active workflows on Nexus. Our operations team of three does the work that used to require five people, with fewer errors and dramatically less stress.

## Practical Advice for Getting Started

If you're looking at your own manual processes right now, here's what I'd tell you:

**Start with the most painful process, not the most complex one.** Invoicing was painful and medium-complexity. That made it the perfect first project. A quick win builds momentum.

**Don't wait for engineering.** I built our invoicing workflow without writing a single line of code, and without taking an engineering hour. That was the point. If your automation projects require engineering involvement to even get started, look for a tool that doesn't.

**Test with real data in a staging environment.** Nexus's test mode let me run the workflow against real customer records without actually sending anything. This is essential. Sending a wrong invoice to a real customer would be worse than not automating at all.

**Document your workflows.** Nexus has a built-in notes feature for each workflow node. Use it. In three months, you'll forget why you made certain decisions, and your colleagues definitely won't know. Good documentation turns a personal project into a team asset.

The bottom line: we went from chaos to calm in one afternoon. The ROI calculation is almost embarrassingly simple — three hours of my time versus 40 hours per month, every month, forever. If you haven't automated your invoicing process yet, I genuinely can't think of a good reason to wait.
    `.trim(),
  },
  {
    id: "2",
    slug: "zapier-alternatives-2026",
    title: "The 10 Most Powerful Zapier Alternatives in 2026",
    excerpt:
      "Zapier built the category, but the automation landscape has exploded. Here's a definitive comparison of the top 10 alternatives — with honest takes on pricing, power, and who each one is actually for.",
    category: "Industry",
    date: "June 3, 2026",
    readTime: "12 min read",
    author: {
      name: "Marcus Rivera",
      initials: "MR",
      role: "CTO",
    },
  },
  {
    id: "3",
    slug: "ai-vs-traditional-automation",
    title: "AI Automation vs Traditional Automation: What's the Difference?",
    excerpt:
      "Traditional automation follows rules. AI automation learns, adapts, and improves. Here's a practical breakdown of when to use each — and why the future belongs to hybrid approaches.",
    category: "Product",
    date: "May 28, 2026",
    readTime: "7 min read",
    author: {
      name: "Priya Nair",
      initials: "PN",
      role: "VP of Marketing",
    },
  },
  {
    id: "4",
    slug: "first-workflow-5-minutes",
    title: "How to Build Your First Workflow in Under 5 Minutes",
    excerpt:
      "No fluff — just a direct, step-by-step tutorial for building your first Nexus workflow. We'll connect Slack to a form submission and trigger a custom notification. Start the timer.",
    category: "Tutorials",
    date: "May 20, 2026",
    readTime: "5 min read",
    author: {
      name: "Jordan Kim",
      initials: "JK",
      role: "Developer Advocate",
    },
  },
  {
    id: "5",
    slug: "roi-of-automation",
    title: "The ROI of Automation: A Data-Driven Analysis",
    excerpt:
      "We analyzed data from 2,400 Nexus customers to quantify the real return on automation investment. The numbers are more compelling than the case studies. Here's what we found.",
    category: "Industry",
    date: "May 14, 2026",
    readTime: "10 min read",
    author: {
      name: "Alex Thompson",
      initials: "AT",
      role: "Head of Research",
    },
  },
  {
    id: "6",
    slug: "enterprise-automation-at-scale",
    title: "Enterprise Automation: What Changes at Scale",
    excerpt:
      "Running 5 workflows is fundamentally different from running 500. Here's what enterprise automation teams know about governance, compliance, error handling, and organizational change management.",
    category: "Case Studies",
    date: "May 7, 2026",
    readTime: "9 min read",
    author: {
      name: "Dana Mitchell",
      initials: "DM",
      role: "Enterprise Solutions Lead",
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Elena Voss",
    role: "Co-Founder & CEO",
    bio: "Previously VP of Product at Notion. Built and scaled automation infrastructure at two YC-backed startups before founding Nexus.",
    initials: "EV",
    avatar_color: "from-violet-500 to-cyan-500",
  },
  {
    id: "2",
    name: "James Park",
    role: "Co-Founder & CTO",
    bio: "Ex-Google and Stripe engineer. Architected distributed systems serving 100M+ daily events. Obsessed with reliability and developer experience.",
    initials: "JP",
    avatar_color: "from-cyan-500 to-violet-500",
  },
  {
    id: "3",
    name: "Amara Okafor",
    role: "VP of Engineering",
    bio: "Led platform engineering at Figma during their 0-to-1 growth phase. Loves building tools that make other builders faster.",
    initials: "AO",
    avatar_color: "from-violet-500 to-pink-500",
  },
  {
    id: "4",
    name: "Tyler Reeves",
    role: "VP of Sales",
    bio: "Scaled revenue from $0 to $40M ARR at two previous SaaS companies. Believes automation should be accessible to every team, not just engineers.",
    initials: "TR",
    avatar_color: "from-pink-500 to-violet-500",
  },
  {
    id: "5",
    name: "Chloe Tanaka",
    role: "Head of Design",
    bio: "Former design lead at Linear and Vercel. Combines systems thinking with pixel-level craft to create interfaces that feel inevitable.",
    initials: "CT",
    avatar_color: "from-cyan-400 to-violet-500",
  },
  {
    id: "6",
    name: "Omar Hassan",
    role: "Head of Customer Success",
    bio: "Helped onboard and retain 500+ enterprise customers at Segment. Champions the idea that automation is a team sport, not a solo endeavor.",
    initials: "OH",
    avatar_color: "from-violet-400 to-cyan-400",
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    icon: "Zap",
    title: "Speed Over Perfection",
    description:
      "We ship fast, learn from real users, and iterate relentlessly. The best automation is the one that exists today, not the perfect one coming next quarter.",
  },
  {
    icon: "Users",
    title: "Humans First",
    description:
      "Automation should empower people, not replace them. We build tools that free humans to do the work only humans can do.",
  },
  {
    icon: "Shield",
    title: "Radical Transparency",
    description:
      "We publish our uptime, our pricing, and our roadmap publicly. No dark patterns, no hidden fees, no surprises — ever.",
  },
  {
    icon: "Globe",
    title: "Default to Open",
    description:
      "We believe the future of work is open, connected, and collaborative. We build integrations generously and share knowledge freely.",
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "v2.4",
    date: "June 2026",
    headline: "AI Trigger Engine — Next Generation",
    changes: [
      { type: "New", text: "Natural language workflow creation — describe your automation in plain English and let AI build it" },
      { type: "New", text: "Predictive scheduling: AI analyzes your workflow patterns and suggests optimal run times" },
      { type: "New", text: "Anomaly detection alerts when a workflow behaves outside its normal parameters" },
      { type: "Improved", text: "AI suggestion engine now considers your entire workflow library when making recommendations" },
      { type: "Improved", text: "Trigger evaluation speed improved by 3x through new edge runtime deployment" },
      { type: "Fixed", text: "AI triggers incorrectly firing during maintenance windows in EU region" },
    ],
  },
  {
    version: "v2.3",
    date: "May 2026",
    headline: "50 New Integrations + Enhanced Connector Framework",
    changes: [
      { type: "New", text: "50 new integrations added including Attio, Linear, Loom, Paddle, and Brevo" },
      { type: "New", text: "Custom connector builder: connect any REST API with our visual API mapping tool" },
      { type: "New", text: "GraphQL support for supported integrations including Shopify and GitHub" },
      { type: "Improved", text: "Salesforce connector now supports bulk operations up to 200K records" },
      { type: "Improved", text: "All OAuth connections now auto-refresh tokens without workflow interruption" },
      { type: "Fixed", text: "Stripe webhook events occasionally missing metadata fields in high-volume scenarios" },
      { type: "Fixed", text: "HubSpot connector duplicating contact records under specific race conditions" },
    ],
  },
  {
    version: "v2.2",
    date: "April 2026",
    headline: "Team Collaboration — Built for Scale",
    changes: [
      { type: "New", text: "Workflow approval system: require manager sign-off before publishing to production" },
      { type: "New", text: "In-workflow commenting on individual nodes for async team review" },
      { type: "New", text: "Team activity feed shows all workflow changes, deployments, and errors in real time" },
      { type: "New", text: "SCIM 2.0 provisioning support for automatic user management via your IdP" },
      { type: "Improved", text: "Role-based access control expanded with 12 granular permission settings" },
      { type: "Improved", text: "Shared workflow library now supports nested folders and tagging" },
      { type: "Fixed", text: "Workspace switcher losing context when navigating between linked workflows" },
    ],
  },
  {
    version: "v2.1",
    date: "March 2026",
    headline: "Analytics Dashboard — Complete Redesign",
    changes: [
      { type: "New", text: "Custom dashboard builder with drag-and-drop widget placement" },
      { type: "New", text: "ROI tracking: automatic time-saved and cost-saved calculations per workflow" },
      { type: "New", text: "Execution timeline view: visualize every step of a workflow run on a timeline" },
      { type: "Improved", text: "Data retention extended to 12 months on Pro plans, unlimited on Enterprise" },
      { type: "Improved", text: "Dashboard load time reduced by 70% through incremental rendering" },
      { type: "Fixed", text: "Count metrics occasionally double-counting retried task executions" },
    ],
  },
  {
    version: "v2.0",
    date: "February 2026",
    headline: "Platform Relaunch — The Next Chapter",
    changes: [
      { type: "New", text: "Completely rebuilt workflow editor with 5x performance improvement on complex workflows" },
      { type: "New", text: "New execution engine with sub-100ms median latency for trigger-to-action" },
      { type: "New", text: "Multi-step error handling with configurable retry logic and fallback paths" },
      { type: "New", text: "Workflow templates marketplace: 200+ pre-built automations ready to deploy" },
      { type: "Improved", text: "Data transformation layer now supports Python and JavaScript expressions" },
      { type: "Improved", text: "Complete API v3 rewrite with OpenAPI 3.1 spec and SDKs for 8 languages" },
      { type: "Fixed", text: "Numerous stability and performance improvements across the entire platform" },
    ],
  },
  {
    version: "v1.9",
    date: "January 2026",
    headline: "Performance & Reliability Improvements",
    changes: [
      { type: "Improved", text: "Global infrastructure expanded to 12 regions for reduced latency worldwide" },
      { type: "Improved", text: "Execution queue throughput increased 10x, supporting burst loads of 1M+ tasks/minute" },
      { type: "Improved", text: "99.99% uptime SLA now available on all Enterprise plans" },
      { type: "Fixed", text: "Workflow execution logs occasionally missing in high-throughput environments" },
      { type: "Fixed", text: "Scheduler drift issue causing workflows to run up to 30 seconds late during peak hours" },
      { type: "Fixed", text: "Memory leak in long-running loop workflows on the previous execution engine" },
    ],
  },
];

export const HOME_FAQ: FAQItem[] = [
  {
    question: "Do I need to know how to code to use Nexus?",
    answer:
      "Not at all. Nexus is designed for non-technical and technical users alike. Our visual workflow builder uses a drag-and-drop interface that lets you build powerful automations without writing a single line of code. That said, if you are technical, you can also use JavaScript or Python expressions and our full API for advanced use cases.",
  },
  {
    question: "How quickly can I get started?",
    answer:
      "Most teams build and deploy their first workflow within 20 minutes of signing up. We offer a free trial with no credit card required, a library of 200+ workflow templates, and a guided onboarding experience that walks you through connecting your first integration.",
  },
  {
    question: "What counts as a 'task'?",
    answer:
      "A task is any single action performed by a workflow — for example, sending an email, updating a CRM record, or creating a row in a spreadsheet. Each action in a multi-step workflow counts as one task. We're transparent about task counting and you can always see your usage in real time in your dashboard.",
  },
  {
    question: "Can I migrate from Zapier or Make?",
    answer:
      "Yes — and we make it easy. Our migration assistant can import your existing Zaps or Make scenarios and convert them to Nexus workflows automatically. Our team also provides white-glove migration support for Enterprise customers with complex workflow libraries.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Security is fundamental to everything we build. Nexus is SOC2 Type II certified, ISO 27001 compliant, and offers end-to-end encryption for all data in transit and at rest. We offer data residency options in the US, EU, and APAC. We also publish a real-time status page and quarterly third-party security audit summaries.",
  },
  {
    question: "What happens if I exceed my task limit?",
    answer:
      "We'll notify you proactively at 80% usage. If you exceed your limit, workflows continue to run — we won't cut off your automations mid-month. We'll simply reach out to discuss upgrading your plan. We believe in partnership, not gotcha billing.",
  },
  {
    question: "Can I try it before committing to a paid plan?",
    answer:
      "Yes. Every new account starts with a 14-day free trial of our Pro plan — no credit card required. You get access to all features, 50,000 tasks, and full support during the trial period. After 14 days, you can choose to continue with a paid plan or downgrade to our free tier.",
  },
  {
    question: "Do you offer discounts for nonprofits or startups?",
    answer:
      "Yes. We offer 50% off all plans for registered 501(c)(3) nonprofits, and a Startup Program for early-stage companies with special pricing and dedicated onboarding support. Contact us at hello@nexus-ai.com with your details.",
  },
];

export const PRICING_FAQ: FAQItem[] = [
  ...HOME_FAQ,
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. When you upgrade, you'll be charged the prorated difference for the remainder of the billing period. When you downgrade, your new plan takes effect at the start of your next billing cycle.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "After your 14-day Pro trial, you can continue on our free tier which includes 1 active workflow, 1,000 tasks per month, and access to 20 integrations. It's a great way to evaluate Nexus for lightweight use cases before committing to a paid plan.",
  },
];

export const COMPANY_STATS: Stat[] = [
  { value: "10K+", label: "Teams worldwide" },
  { value: "500M+", label: "Tasks automated" },
  { value: "50", label: "Countries served" },
  { value: "4.9/5", label: "Average rating" },
];

export const LOGO_BAR_COMPANIES = [
  "Meridian Labs",
  "Stackflow Inc.",
  "GrowthBridge",
  "Apex Digital",
  "NorthStar.io",
  "CloudPeak",
];

export const TRUSTED_INVESTORS = [
  { name: "Sequoia Capital", stage: "Series A Lead" },
  { name: "Andreessen Horowitz", stage: "Seed Investor" },
  { name: "Y Combinator", stage: "W24 Batch" },
  { name: "Accel Partners", stage: "Series A Participant" },
];
