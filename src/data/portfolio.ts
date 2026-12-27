export interface WorkflowStage {
  id: string;
  label: string;
  role: string;
  tool: string;
  detail: string;
}

export interface AutomationWorkflow {
  id: "ecl" | "pqr" | "fraud" | "lc-partner" | "secured-loan";
  name: string;
  cadence: "Daily" | "Weekly" | "Monthly" | "Continuous";
  summary: string;
  stack: string[];
  stages: WorkflowStage[];
}

export interface BiodataItem {
  label: string;
  value: string;
}

export interface FeaturedSystem {
  id: string;
  title: string;
  organization: string;
  period: string;
  role: string;
  context: string;
  approach: string;
  outcome: string;
  stack: string[];
  disclosure?: string;
}

export interface CareerSubRole {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CareerEntry {
  id: string;
  organization: string;
  period: string;
  current?: boolean;
  role?: string;
  summary?: string;
  highlights?: string[];
  subRoles?: CareerSubRole[];
}

export type ArchiveCategory =
  | "All"
  | "BI Dashboards"
  | "Machine Learning & Web"
  | "UI/UX Design";

export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
  orientation?: "landscape" | "portrait";
}

export interface VisualProject {
  id: string;
  title: string;
  period: string;
  category: Exclude<ArchiveCategory, "All">;
  summary: string;
  highlights: string[];
  stack: string[];
  images: ProjectImage[];
  githubUrl?: string;
  docsUrl?: string;
}

export interface TextArchiveProject {
  id: string;
  title: string;
  period: string;
  category: string;
  organization?: string;
  summary: string;
  stack: string[];
  githubUrl?: string;
  docsUrl?: string;
}

export interface CapabilityGroup {
  discipline: string;
  howIApplyIt: string;
  tools: string[];
}

export const PORTFOLIO_PROFILE = {
  fullName: "Anak Agung Gede Bagus Krishna Maha Putra",
  shortName: "Anak Agung Gede Bagus Krishna Maha Putra",
  roleLine:
    "Data Analytics · Workflow & AI Automation · Credit Risk Systems",
  currentPositionLine: "Credit Risk Analytics - Superbank",
  interestsLine:
    "Data Analytics · Data Science · Data Engineering · AI & Workflow Automation",
  heroSummary:
    "Information Systems graduate from President University, currently working in Credit Risk Analytics at PT Superbank Indonesia. I design SQL triggers, n8n/Python automation workflows, BI dashboards, and full-stack web tools that replace repetitive manual work with reliable systems.",
  photoUrl: "/profile.jpg",
  education: {
    institution: "President University",
    degree: "Bachelor of Management Information Systems",
    period: "2023 – 2026",
  },
  institutions: [
    "PT Superbank Indonesia",
    "PT Toyota Motor Manufacturing Indonesia",
    "PT Kalbio Global Medika",
    "PT HM Sampoerna & ASSA",
  ],
  links: {
    email: "krishnamahaputra2018@gmail.com",
    phoneDisplay: "+62 815-4747-8010",
    whatsappUrl: "https://wa.me/6281547478010",
    linkedinUrl: "https://www.linkedin.com/in/agung-krishna/",
    githubUrl: "https://github.com/Krishna478010",
    driveUrl:
      "https://drive.google.com/drive/folders/1qfX-fVG3miQKmrshme_7P1GEDf7c6EZN?hl=ID",
    cvUrl:
      "https://drive.google.com/drive/folders/1qfX-fVG3miQKmrshme_7P1GEDf7c6EZN?hl=ID",
  },
} as const;

export const ABOUT_SECTION = {
  lead: "From field operations across five cities to digital banking risk automation — I like building systems that make messy daily work calm and dependable.",
  paragraphs: [
    "My name is Anak Agung Gede Bagus Krishna Maha Putra. I graduated in Management Information Systems from President University (2023–2026), and most of my work sits right where data analytics meets practical automation and software engineering.",
    "My path started close to real operations: training Distribution Assistants on Warehouse Management Systems across Denpasar, Singaraja, Mataram, Ruteng, and Ende for HM Sampoerna & ASSA, collaborating with PT Kalbio Global Medika on a real-time production dashboard, and building 3D Blender engine learning models alongside a Power BI training tracker at Toyota Motor Manufacturing Indonesia.",
    "At PT Superbank Indonesia, I first spent six months in the Data Protection Officer team mapping personal data flows and validating RoPA records across business units. I then moved into Credit Risk Analytics, where I now build and maintain daily, weekly, and monthly automation workflows using n8n, SQL, Python, and JavaScript — covering fraud checks, LC partner monitoring validation, ECL calculation, PQR reporting, and SQL-based triggers for the newly launched secured loan product.",
    "Outside banking, I work directly with clients as a freelance full-stack developer — most recently building an end-to-end business management system for Inko Ubud Wellness Spa using Next.js, PostgreSQL (Supabase), and Midtrans.",
  ],
  biodata: [
    {
      label: "Full Name",
      value: "Anak Agung Gede Bagus Krishna Maha Putra",
    },
    {
      label: "Education",
      value: "Bachelor of Management Information Systems, President University (2023 – 2026)",
    },
    {
      label: "Current Role",
      value: "Credit Risk Analytics Intern, PT Superbank Indonesia",
    },
    {
      label: "Career Interests",
      value: "Data Analyst, Data Science, Data Engineering, AI & Workflow Automation",
    },
    {
      label: "Primary Tools",
      value: "Python, SQL, n8n, JavaScript, Tableau, Power BI, Looker Studio, Next.js, PostgreSQL",
    },
    {
      label: "Status",
      value: "Open for full-time Data / Automation roles and selected freelance projects",
    },
  ] satisfies BiodataItem[],
};

export const AUTOMATION_WORKFLOWS: AutomationWorkflow[] = [
  {
    id: "ecl",
    name: "ECL Calculation",
    cadence: "Monthly",
    summary:
      "Automated extraction, validation, and staging pipeline preparing Expected Credit Loss (ECL) calculations on a reliable monthly schedule.",
    stack: ["n8n", "SQL", "Python", "JavaScript"],
    stages: [
      {
        id: "ecl-trigger",
        label: "Schedule Trigger",
        role: "Orchestration",
        tool: "n8n Cron",
        detail:
          "Initiates monthly cycle cutoff checks and confirms upstream data readiness before extraction begins.",
      },
      {
        id: "ecl-extract",
        label: "SQL Portfolio Extract",
        role: "Querying",
        tool: "SQL",
        detail:
          "Pulls anonymized portfolio slices and loan staging fields required for monthly ECL preparation.",
      },
      {
        id: "ecl-calc",
        label: "Validation & Transform",
        role: "Computation",
        tool: "Python / JS",
        detail:
          "Runs completeness checks, schema verification, and standardized calculation transformations.",
      },
      {
        id: "ecl-output",
        label: "Structured Risk Output",
        role: "Reporting",
        tool: "Automated Report",
        detail:
          "Produces review-ready outputs for the Credit Risk team and flags any validation exceptions.",
      },
    ],
  },
  {
    id: "pqr",
    name: "PQR Reporting",
    cadence: "Weekly",
    summary:
      "Recurring Portfolio Quality Review (PQR) workflow consolidating credit risk metrics and eliminating repetitive manual spreadsheet assembly.",
    stack: ["n8n", "SQL", "Python"],
    stages: [
      {
        id: "pqr-trigger",
        label: "Weekly Cutoff",
        role: "Schedule",
        tool: "n8n",
        detail:
          "Launches weekly and monthly portfolio review reporting runs automatically.",
      },
      {
        id: "pqr-sql",
        label: "Multi-Table SQL Pull",
        role: "Aggregation",
        tool: "SQL",
        detail:
          "Combines product performance and portfolio health metrics across reporting periods.",
      },
      {
        id: "pqr-format",
        label: "Report Assembly",
        role: "Formatting",
        tool: "Python",
        detail:
          "Applies consistent formatting rules and prepares clean summaries for stakeholder review.",
      },
      {
        id: "pqr-deliver",
        label: "Stakeholder Delivery",
        role: "Distribution",
        tool: "n8n Dispatch",
        detail:
          "Delivers verified PQR packages to internal channels with clear execution status logs.",
      },
    ],
  },
  {
    id: "fraud",
    name: "Fraud Detection Checks",
    cadence: "Daily",
    summary:
      "Daily automated screening and rule-validation workflow that flags unusual patterns early for risk operations follow-up.",
    stack: ["n8n", "SQL", "JavaScript"],
    stages: [
      {
        id: "fraud-trigger",
        label: "Daily Window",
        role: "Schedule",
        tool: "n8n Cron",
        detail:
          "Runs daily automated risk checks without waiting for manual analyst execution.",
      },
      {
        id: "fraud-sql",
        label: "Rule-Based SQL Scan",
        role: "Screening",
        tool: "SQL",
        detail:
          "Evaluates account and transaction activity against internal credit risk criteria.",
      },
      {
        id: "fraud-route",
        label: "Exception Routing",
        role: "Triage",
        tool: "JavaScript",
        detail:
          "Deduplicates flagged items and structures concise alert payloads for rapid inspection.",
      },
      {
        id: "fraud-alert",
        label: "Risk Team Alert",
        role: "Escalation",
        tool: "n8n Notification",
        detail:
          "Routes structured exception summaries directly to credit risk analysts.",
      },
    ],
  },
  {
    id: "lc-partner",
    name: "LC Partner Validation",
    cadence: "Daily",
    summary:
      "Automated partner monitoring workflow validating lending partner data submissions for reconciliation and operational consistency.",
    stack: ["n8n", "SQL", "Python", "JavaScript"],
    stages: [
      {
        id: "lc-ingest",
        label: "Partner Feed Check",
        role: "Ingestion",
        tool: "n8n",
        detail:
          "Monitors scheduled partner deliveries and verifies timely record arrival.",
      },
      {
        id: "lc-validate",
        label: "Cross-Check Queries",
        role: "Reconciliation",
        tool: "SQL",
        detail:
          "Compares partner records against internal system tables to surface mismatches early.",
      },
      {
        id: "lc-script",
        label: "Validation Rules",
        role: "Quality Gate",
        tool: "Python / JS",
        detail:
          "Checks mandatory fields, format rules, and monitoring thresholds automatically.",
      },
      {
        id: "lc-log",
        label: "Validation Summary",
        role: "Audit Trail",
        tool: "Structured Log",
        detail:
          "Logs pass and exception results for ongoing partner risk monitoring.",
      },
    ],
  },
  {
    id: "secured-loan",
    name: "Secured Loan Triggers",
    cadence: "Continuous",
    summary:
      "SQL-based credit risk triggers developed for the newly launched secured loan product to detect early risk signals.",
    stack: ["SQL", "n8n", "Credit Risk Analytics"],
    stages: [
      {
        id: "sl-monitor",
        label: "Product Data Watch",
        role: "Monitoring",
        tool: "SQL",
        detail:
          "Tracks early cohort behavior on the newly launched secured loan product.",
      },
      {
        id: "sl-trigger",
        label: "Trigger Evaluation",
        role: "Early Warning",
        tool: "SQL Rules",
        detail:
          "Tests portfolio indicators against credit risk trigger conditions.",
      },
      {
        id: "sl-review",
        label: "Risk Signal Summary",
        role: "Diagnostics",
        tool: "n8n / SQL",
        detail:
          "Compiles concise context around triggered signals for fast product risk assessment.",
      },
      {
        id: "sl-action",
        label: "Stakeholder Review",
        role: "Mitigation",
        tool: "Risk Brief",
        detail:
          "Supports timely follow-up and product process refinements with stakeholders.",
      },
    ],
  },
];

export const FEATURED_SYSTEMS: FeaturedSystem[] = [
  {
    id: "superbank-automation",
    title: "Credit Risk Workflow Automation & Early-Warning Triggers",
    organization: "PT Superbank Indonesia",
    period: "Sep 2026 – Present",
    role: "Credit Risk Analytics Intern",
    context:
      "Daily, weekly, and monthly credit risk operations — from partner validation and fraud checks to ECL calculation and PQR reporting — required dependable automation alongside early risk visibility for the newly launched secured loan product.",
    approach:
      "Built and maintained modular workflows using n8n, SQL, Python, and JavaScript covering fraud detection checks, LC partner monitoring validation, ECL calculation, and PQR reporting, paired with SQL-based credit risk triggers for secured loans.",
    outcome:
      "Reduced manual effort across recurring reporting cycles and surfaced earlier risk signals to support timely product risk assessments.",
    stack: ["n8n", "SQL", "Python", "JavaScript", "Credit Risk Analytics"],
    disclosure:
      "Architecture & pattern showcase only — workflows and stages shown here use anonymized synthetic descriptions. Proprietary banking thresholds, schemas, partner details, and customer records are excluded.",
  },
  {
    id: "inko-ubud-spa",
    title: "Full-Stack Business Management System",
    organization: "Inko Ubud Wellness Spa",
    period: "Jan 2026 – Present",
    role: "Freelance Full-Stack Developer",
    context:
      "The spa needed one integrated web system to handle bookings, staff scheduling, point-of-sale checkout, and inventory instead of managing separate manual records.",
    approach:
      "Designed the PostgreSQL database and backend with Supabase, built the web application in Next.js, React.js, and Tailwind CSS, and integrated Midtrans for online payments.",
    outcome:
      "Delivered a complete production system directly with the client, owning every step from requirement discussions and database design to frontend rollout.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "PostgreSQL", "Supabase", "Midtrans"],
  },
  {
    id: "toyota-tmmin",
    title: "Engine Production 3D Learning Platform & Training Dashboard",
    organization: "PT Toyota Motor Manufacturing Indonesia (TMMIN)",
    period: "Aug 2025 – Feb 2026",
    role: "Engine Production System Intern",
    context:
      "New manufacturing operators needed clearer visual references for engine assembly processes, while supervisors needed a structured view of operator training progress across batches.",
    approach:
      "Produced first-person engine manufacturing videos integrated into a web learning platform, modeled 3D engine components in Blender embedded directly into the web interface, and built a Power BI dashboard for batch tracking.",
    outcome:
      "Combined interactive 3D visual instruction for operators with batch-level Power BI tracking for supervisors.",
    stack: ["Blender 3D", "Power BI", "Web Learning UI", "Instructional Video"],
  },
];

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    id: "superbank",
    organization: "PT Superbank Indonesia",
    period: "Mar 2026 – Present",
    current: true,
    subRoles: [
      {
        title: "Credit Risk Analytics Intern",
        period: "Sep 2026 – Present",
        summary:
          "Building SQL-backed workflow automations and early-warning risk triggers across digital banking products.",
        highlights: [
          "Built and maintained daily, weekly, and monthly credit risk automation workflows using n8n, SQL, Python, and JavaScript.",
          "Automated recurring risk and reporting pipelines including fraud detection checks, LC partner monitoring validation, ECL calculation, and PQR reporting.",
          "Developed and monitored SQL-based credit risk triggers for the newly launched secured loan product to detect early risk signals.",
          "Analyzed banking product features, operational processes, and credit risk exposures to support product risk assessments and team decisions.",
        ],
      },
      {
        title: "Data Protection Officer Intern",
        period: "Mar 2026 – Aug 2026",
        summary:
          "Mapped internal personal data flows and validated privacy compliance documentation across business units.",
        highlights: [
          "Mapped data flow processes across business units to identify and verify personal data processed within internal systems.",
          "Reviewed business unit workflows to classify data categories and scope for data protection risk assessments.",
          "Validated Record of Processing Activities (RoPA) entries across stakeholders to keep privacy documentation accurate and current.",
        ],
      },
    ],
  },
  {
    id: "inko-ubud",
    organization: "Inko Ubud Wellness Spa",
    role: "Freelance Full-Stack Developer",
    period: "Jan 2026 – Present",
    current: true,
    summary:
      "Independent full-stack engagement building a unified hospitality operations platform directly for the client.",
    highlights: [
      "Built a full-stack business system covering booking, staff management, POS, and inventory using Next.js, React.js, and Tailwind CSS.",
      "Designed the PostgreSQL (Supabase) backend architecture and integrated Midtrans for online payments.",
      "Handled the full freelance lifecycle directly with the client from requirements and database design to delivery.",
    ],
  },
  {
    id: "tmmin",
    organization: "PT Toyota Motor Manufacturing Indonesia",
    role: "Engine Production System Intern (TMMIN)",
    period: "Aug 2025 – Feb 2026",
    summary:
      "Created digital 3D learning tools and supervisor BI tracking for engine manufacturing operator onboarding.",
    highlights: [
      "Produced first-person process videos explaining engine manufacturing steps, integrated into a web learning platform.",
      "Modeled 3D engine components in Blender and embedded them into the web interface for visual learning.",
      "Built a Power BI dashboard monitoring new operator training progress across batches.",
    ],
  },
  {
    id: "kalbio",
    organization: "PT Kalbio Global Medika",
    role: "Dashboard Engineering — Industry Collaboration",
    period: "Jun 2025 – Aug 2025",
    summary:
      "Collaborated with the operations team to build real-time production and distribution visibility.",
    highlights: [
      "Built a real-time operations dashboard monitoring production and distribution metrics with Kalbio's team.",
      "Designed time-range and operational-status filters aligned with company mentors for daily tracking.",
    ],
  },
  {
    id: "sampoerna-assa",
    organization: "PT HM Sampoerna & PT Adi Sarana Armada",
    role: "Operation System WMS Intern",
    period: "Dec 2024 – Feb 2025",
    summary:
      "On-site Warehouse Management System rollout, training, and technical troubleshooting across five cities.",
    highlights: [
      "Trained Distribution Assistants (DA) on using the Warehouse Management System (WMS) across Denpasar, Singaraja, Mataram, Ruteng, and Ende.",
      "Provided on-site troubleshooting and led regular training sessions to keep daily warehouse operations smooth and minimize errors.",
    ],
  },
  {
    id: "pufa",
    organization: "PUFA Computing Organization (BEM Faculty)",
    role: "Multimedia & Communication Division",
    period: "Dec 2023 – Sep 2024",
    summary:
      "Visual design and digital communication supporting student faculty events and branding.",
    highlights: [
      "Designed posters, banners, and social media visuals for faculty events and organization activities.",
      "Contributed to branding initiatives strengthening PUFA Computing's digital presence.",
    ],
  },
];

export const VISUAL_PROJECTS: VisualProject[] = [
  {
    id: "sales-revenue-looker",
    title: "Business Insights Dashboard: Sales & Revenue Analysis",
    period: "Jun – Jul 2025",
    category: "BI Dashboards",
    summary:
      "Interactive Google Looker Studio dashboard tracking revenue, profit, and cost across products, categories, countries, and customer segments.",
    highlights: [
      "Built dynamic filters for product category, sub-category, state/country, and customer gender.",
      "Paired global geo-map overview with product-level price list and cost distribution views.",
    ],
    stack: ["Looker Studio", "Data Analysis", "BI Reporting"],
    images: [
      {
        src: "/projects/sales-revenue-dashboard.png",
        alt: "Sales and Profit Performance Dashboard showing Revenue, Profit, Cost KPIs and world geo map",
        label: "Global Overview",
        orientation: "landscape",
      },
      {
        src: "/projects/sales-revenue-products.png",
        alt: "Product Price List Overview table and Unit Price Distribution donut chart",
        label: "Product Breakdown",
        orientation: "landscape",
      },
    ],
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "covid-mortality-tableau",
    title: "Global COVID-19 Mortality Analysis",
    period: "May – Jun 2025",
    category: "BI Dashboards",
    summary:
      "Tableau dashboard analyzing global COVID-19 mortality trends, WHO region shares, and weekly case growth from Kaggle datasets.",
    highlights: [
      "Cleaned and preprocessed Kaggle datasets in Excel for reliable regional and country metrics.",
      "Highlighted WHO region death contributions and top weekly case-growth countries.",
    ],
    stack: ["Tableau", "Excel", "Data Cleaning"],
    images: [
      {
        src: "/projects/covid-mortality-dashboard.png",
        alt: "Global COVID-19 Mortality Analysis dashboard in Tableau showing WHO region pie chart and top countries",
        label: "Dashboard View",
        orientation: "landscape",
      },
    ],
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "academic-analytics",
    title: "Academic Analytics Dashboard Using Django & PostgreSQL",
    period: "May 2025",
    category: "Machine Learning & Web",
    summary:
      "Full-stack academic analytics platform built with Django and PostgreSQL combining SQL extraction, student performance prediction, and clustering.",
    highlights: [
      "Engineered relational SQL queries across student, enrollment, attendance, and group feedback tables.",
      "Built a Decision Tree performance predictor and student clustering with Python (Pandas, Scikit-learn).",
    ],
    stack: ["Django", "PostgreSQL", "Python", "Pandas", "Scikit-learn"],
    images: [
      {
        src: "/projects/academic-analytics-django.png",
        alt: "Student Performance and Group Analysis Django dashboard homepage",
        label: "Overview",
        orientation: "landscape",
      },
      {
        src: "/projects/academic-analytics-predict.png",
        alt: "Predict Student Performance Decision Tree Classifier tool inside Django dashboard",
        label: "Prediction Tool",
        orientation: "landscape",
      },
    ],
    githubUrl: PORTFOLIO_PROFILE.links.githubUrl,
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "resound-music-ui",
    title: "UI/UX Design for Resound Music Application",
    period: "Jan 2025",
    category: "UI/UX Design",
    summary:
      "Dark-mode music streaming desktop interface designed in Figma with reusable component libraries and album/playlist discovery flows.",
    highlights: [
      "Created wireframes, interactive prototypes, and a consistent Figma component library.",
      "Refined layout hierarchy, spacing, and responsiveness through usability testing.",
    ],
    stack: ["Figma", "UI/UX Design", "Design Systems"],
    images: [
      {
        src: "/projects/resound-music-ui.png",
        alt: "Resound Music Application dark UI screen showing featured carousel, album grid, and bottom player",
        label: "Desktop UI",
        orientation: "landscape",
      },
    ],
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "skyfleet-ticketing-ui",
    title: "Airplane Ticketing Interface — Skyfleet",
    period: "Oct 2024",
    category: "UI/UX Design",
    summary:
      "Flight booking mobile app designed in Figma covering route search, airline/time filters, passenger class selection, and boarding-pass checkout.",
    highlights: [
      "Built grid-aligned mobile layouts, interactive prototypes, and reusable UI components.",
      "Iterated on booking and filter flows based on usability testing feedback.",
    ],
    stack: ["Figma", "UI/UX Design", "Mobile Flows"],
    images: [
      {
        src: "/projects/skyfleet-ticketing-ui.png",
        alt: "Skyfleet flight booking mobile app onboarding screen in Figma",
        label: "Mobile Screen",
        orientation: "portrait",
      },
    ],
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "wellboost-fitness-ui",
    title: "WellBoost Fitness Mobile App UI/UX",
    period: "Sep 2024",
    category: "UI/UX Design",
    summary:
      "Workout and progress-tracking mobile app designed in Figma across Dashboard, Programs, and Progress journeys.",
    highlights: [
      "Grounded three core user journeys in personas, difficulty filters, and workout streak indicators.",
      "Added weight and BMI progress visualization refined through usability feedback.",
    ],
    stack: ["Figma", "UI/UX Design", "Prototyping"],
    images: [
      {
        src: "/projects/wellboost-fitness-ui.png",
        alt: "WellBoost Fitness mobile app dark UI showing exercise selection cards",
        label: "Exercise Screen",
        orientation: "portrait",
      },
    ],
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
];

export const TEXT_ARCHIVE_PROJECTS: TextArchiveProject[] = [
  {
    id: "world-economy-tourism",
    title: "World Economy & Tourism Analysis Dashboard",
    period: "Jul 2025",
    category: "BI Dashboards",
    summary:
      "Two interactive Tableau dashboards comparing global GDP, cost of living, and regional international tourism trends with dynamic KPI cards.",
    stack: ["Tableau", "KPI Design", "Data Visualization"],
    githubUrl: PORTFOLIO_PROFILE.links.githubUrl,
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "kalbio-ops-dashboard",
    title: "Real-Time Production & Distribution Dashboard",
    period: "Jun – Aug 2025",
    category: "Operations BI",
    organization: "PT Kalbio Global Medika",
    summary:
      "Industry collaboration dashboard tracking live production and distribution status with time-range and operational-status filters.",
    stack: ["Dashboard Engineering", "Operational BI"],
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "mushroom-classification",
    title: "Binary Classification on Mushroom Dataset",
    period: "Apr 2025",
    category: "Machine Learning",
    summary:
      "Exploratory data analysis and classification benchmark comparing Logistic Regression vs. Decision Tree across accuracy, precision, recall, and F1 score.",
    stack: ["Python", "Scikit-learn", "EDA", "Classification"],
    githubUrl: PORTFOLIO_PROFILE.links.githubUrl,
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
  {
    id: "palmer-penguins-modeling",
    title: "Predictive Modeling on Palmer Penguins Dataset",
    period: "Apr 2025",
    category: "Machine Learning",
    summary:
      "Data wrangling, feature engineering, scatter/distribution exploration, and multi-algorithm benchmarking across accuracy and runtime in Python.",
    stack: ["Python", "Pandas", "Machine Learning", "Feature Engineering"],
    githubUrl: PORTFOLIO_PROFILE.links.githubUrl,
    docsUrl: PORTFOLIO_PROFILE.links.driveUrl,
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    discipline: "Data Analytics & Business Intelligence",
    howIApplyIt:
      "I clean raw operational datasets, write analytical SQL queries, and build decision-focused dashboards in Tableau, Power BI, and Looker Studio.",
    tools: [
      "Python (Pandas, Scikit-learn, Seaborn)",
      "SQL",
      "Tableau",
      "Power BI",
      "Looker Studio",
      "Predictive Modeling",
    ],
  },
  {
    discipline: "Workflow & Risk Automation",
    howIApplyIt:
      "I automate recurring daily, weekly, and monthly banking risk workflows — connecting SQL triggers, Python/JavaScript validation scripts, and n8n orchestration.",
    tools: [
      "n8n",
      "Workflow Automation",
      "SQL Credit Risk Triggers",
      "Python",
      "JavaScript",
      "ECL & PQR Reporting",
      "Fraud & Partner Validation",
    ],
  },
  {
    discipline: "Data Engineering & Full-Stack Web",
    howIApplyIt:
      "I design relational PostgreSQL databases and ship practical full-stack web applications with payment integrations from requirements to deployment.",
    tools: [
      "PostgreSQL",
      "Supabase",
      "Django",
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Midtrans",
      "Git / GitHub",
    ],
  },
  {
    discipline: "Risk, Data Governance & Visual Craft",
    howIApplyIt:
      "I map personal data flows and validate RoPA compliance across business units, and communicate technical systems visually with Blender 3D and Figma.",
    tools: [
      "Credit Risk Analytics",
      "Data Flow Mapping",
      "RoPA Validation",
      "Data Protection Compliance",
      "Blender 3D",
      "Figma UI/UX",
    ],
  },
];
