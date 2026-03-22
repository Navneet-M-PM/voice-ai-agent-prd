export const PRD_META = {
  title: "Voice AI Agent for Retail Banking Call Center",
  version: "1.0.0",
  date: "March 2026",
  status: "Draft for Review",
  author: "Product Management",
  classification: "Internal – Confidential",
};

export const SECTIONS = [
  { id: "executive-summary", label: "Executive Summary", icon: "FileText" },
  { id: "problem-statement", label: "Problem Statement", icon: "AlertTriangle" },
  { id: "product-vision", label: "Product Vision & Goals", icon: "Target" },
  { id: "scope", label: "Scope & Use Cases", icon: "Layers" },
  { id: "user-personas", label: "User Personas", icon: "Users" },
  { id: "functional-requirements", label: "Functional Requirements", icon: "CheckSquare" },
  { id: "non-functional", label: "Non-Functional Requirements", icon: "Settings" },
  { id: "system-architecture", label: "System Architecture", icon: "Cpu" },
  { id: "dark-factory", label: "Software Dark Factory Model", icon: "Zap" },
  { id: "ai-design", label: "AI-Assisted Development", icon: "Bot" },
  { id: "data-privacy", label: "Data, Privacy & Compliance", icon: "Shield" },
  { id: "kpis", label: "KPIs & Success Metrics", icon: "BarChart2" },
  { id: "risks", label: "Risks & Mitigations", icon: "AlertOctagon" },
  { id: "roadmap", label: "Roadmap & Milestones", icon: "Calendar" },
  { id: "appendix", label: "Appendix & Glossary", icon: "BookOpen" },
];

export const EXECUTIVE_SUMMARY = {
  overview: `This Product Requirements Document (PRD) specifies the design of a Voice AI Agent for a Retail Banking Call Center. The agent is capable of autonomously resolving basic customer service queries through natural voice interaction — without human intervention — while seamlessly escalating complex issues to live agents.

The solution is architected within a Software Dark Factory model: a fully automated, AI-orchestrated software delivery pipeline where code is generated, tested, deployed, and monitored with minimal human touch-points. AI-assisted development tools (LLM-based code generation, automated testing, CI/CD pipelines) are central to how this product is built, iterated, and maintained.`,

  keyCapabilities: [
    "24/7 autonomous handling of high-volume, low-complexity banking queries",
    "Real-time voice understanding with sub-300ms latency for natural conversation flow",
    "Secure customer identity verification via voice biometrics + knowledge factors",
    "Intelligent escalation to live agents with full context handoff",
    "Multi-language support (English, Spanish, Mandarin — Phase 1)",
    "Full regulatory compliance: PCI-DSS, GDPR, CCPA, FFIEC, SOX",
    "Built and iterated via AI-assisted development in a Software Dark Factory pipeline",
  ],

  targetOutcomes: [
    { metric: "Call Resolution Rate", target: "≥ 70% fully autonomous" },
    { metric: "Average Handle Time (Auto)", target: "< 3 minutes" },
    { metric: "Customer Satisfaction (CSAT)", target: "≥ 4.2 / 5.0" },
    { metric: "Cost per Resolved Call", target: "60% reduction vs. human agent" },
    { metric: "Agent Development Velocity", target: "3× faster via AI-assisted dev" },
  ],
};

export const PROBLEM_STATEMENT = {
  context: `Retail banking call centers are under mounting pressure from three directions simultaneously: rising customer expectations for instant, 24/7 service; spiraling operational costs from large agent headcounts; and an ever-increasing volume of routine, repetitive queries that consume agent time and drive burnout.`,

  painPoints: [
    {
      title: "High Call Volume of Routine Queries",
      description: "60–70% of inbound calls are low-complexity queries: balance inquiries, recent transactions, card activation, branch hours, rate information. These do not require human judgment but consume identical resources as complex issues.",
      severity: "Critical",
    },
    {
      title: "Unsustainable Cost Structure",
      description: "Average cost per human-handled call: $6–12. At 500,000+ calls/month for a mid-size bank, routine queries alone cost $18M–$50M annually with no proportional value creation.",
      severity: "Critical",
    },
    {
      title: "24/7 Coverage Gaps",
      description: "Customers demand round-the-clock service. Off-hours calls result in abandoned calls, customer churn, and reputational damage. Staffing 24/7 shifts is prohibitively expensive.",
      severity: "High",
    },
    {
      title: "Agent Burnout & Attrition",
      description: "Repetitive query handling drives agent dissatisfaction. Average attrition in banking call centers is 30–45% annually, creating perpetual training costs and inconsistent service quality.",
      severity: "High",
    },
    {
      title: "Slow Software Delivery Cycles",
      description: "Traditional software development for call center IVR/VUI systems takes 6–18 months per major release. Market demands and regulatory changes require faster iteration — something that traditional development cannot support.",
      severity: "High",
    },
    {
      title: "Poor Existing IVR Experience",
      description: "Legacy IVR systems are menu-driven, frustrating, and poorly understood by customers. NPS for IVR interactions consistently trails human agent interactions by 30+ points.",
      severity: "Medium",
    },
  ],

  opportunityStatement: `A conversational Voice AI Agent, deployed autonomously at scale and continuously improved via AI-assisted development in a dark factory model, can resolve the majority of routine banking queries at a fraction of the cost — while improving customer experience and freeing human agents to focus on high-value, complex interactions.`,
};

export const PRODUCT_VISION = {
  vision: `"Be the most helpful, most trusted first responder in retail banking — available instantly, at any hour, in any language — resolving customer needs autonomously and safely, while continuously improving itself through AI-driven development."`,

  strategicGoals: [
    {
      goal: "Autonomous Resolution at Scale",
      description: "Handle ≥70% of inbound voice interactions end-to-end without human intervention by Month 12 post-launch.",
    },
    {
      goal: "Superior Customer Experience",
      description: "Deliver conversational, empathetic, and efficient interactions that score higher than legacy IVR on CSAT and match human agent NPS within 18 months.",
    },
    {
      goal: "Operational Cost Reduction",
      description: "Achieve 60% reduction in cost-per-resolved call for automated query types within the first year of full deployment.",
    },
    {
      goal: "Continuous AI-Driven Improvement",
      description: "Use the Software Dark Factory model to ship weekly improvements to the agent's dialogue models, intent coverage, and backend integrations — without manual release ceremonies.",
    },
    {
      goal: "Regulatory Trust & Compliance",
      description: "Maintain zero compliance violations across PCI-DSS, GDPR, CCPA, FFIEC, and SOX through automated compliance testing in the CI/CD pipeline.",
    },
  ],

  outOfScope: [
    "Mortgage origination or complex loan underwriting",
    "Investment advisory or portfolio management conversations",
    "Disputes resolution requiring legal review",
    "Business banking (corporate accounts, treasury management)",
    "Video-based KYC or biometric face recognition",
  ],
};

export const USE_CASES = [
  {
    id: "UC-001",
    name: "Balance & Account Inquiry",
    priority: "P0",
    description: "Customer asks for current account balance, available credit, or savings balance.",
    trigger: "\"What's my checking account balance?\" / \"How much can I spend on my credit card?\"",
    resolution: "Autonomous",
    sla: "< 30 seconds",
    frequency: "Very High",
  },
  {
    id: "UC-002",
    name: "Recent Transaction History",
    priority: "P0",
    description: "Customer requests last N transactions or asks about a specific charge.",
    trigger: "\"Can you tell me my last 5 transactions?\" / \"Was there a charge from Amazon yesterday?\"",
    resolution: "Autonomous",
    sla: "< 45 seconds",
    frequency: "Very High",
  },
  {
    id: "UC-003",
    name: "Card Activation",
    priority: "P0",
    description: "Customer activates a newly received debit or credit card.",
    trigger: "\"I received my new card and want to activate it.\"",
    resolution: "Autonomous",
    sla: "< 2 minutes",
    frequency: "High",
  },
  {
    id: "UC-004",
    name: "Card Block / Freeze",
    priority: "P0",
    description: "Customer requests to block or temporarily freeze a card due to loss or suspected fraud.",
    trigger: "\"I think my card was stolen, please block it.\"",
    resolution: "Autonomous with SMS confirmation",
    sla: "< 60 seconds",
    frequency: "Medium",
  },
  {
    id: "UC-005",
    name: "PIN Reset Request",
    priority: "P1",
    description: "Customer requests a PIN reset for debit card.",
    trigger: "\"I forgot my PIN, I need to reset it.\"",
    resolution: "Autonomous (OTP to registered mobile)",
    sla: "< 3 minutes",
    frequency: "Medium",
  },
  {
    id: "UC-006",
    name: "Fund Transfer (Internal)",
    priority: "P1",
    description: "Transfer between customer's own accounts within the same bank.",
    trigger: "\"Move $500 from my savings to my checking account.\"",
    resolution: "Autonomous with confirmation",
    sla: "< 2 minutes",
    frequency: "Medium",
  },
  {
    id: "UC-007",
    name: "Bill Payment Status",
    priority: "P1",
    description: "Customer asks status of a scheduled bill payment or due date.",
    trigger: "\"Did my electricity bill payment go through?\"",
    resolution: "Autonomous",
    sla: "< 30 seconds",
    frequency: "Medium",
  },
  {
    id: "UC-008",
    name: "Branch & ATM Locator",
    priority: "P1",
    description: "Customer asks for nearest branch or ATM location and hours.",
    trigger: "\"Where's the nearest branch open on Saturday?\"",
    resolution: "Autonomous (location-based)",
    sla: "< 30 seconds",
    frequency: "High",
  },
  {
    id: "UC-009",
    name: "Interest Rate Inquiry",
    priority: "P1",
    description: "Customer inquires about current loan, mortgage, or savings rates.",
    trigger: "\"What's the current rate on your savings account?\"",
    resolution: "Autonomous",
    sla: "< 30 seconds",
    frequency: "Medium",
  },
  {
    id: "UC-010",
    name: "Dispute & Fraud Reporting",
    priority: "P2",
    description: "Customer reports an unauthorized transaction or fraud.",
    trigger: "\"There's a charge I don't recognize on my account.\"",
    resolution: "Triage autonomous, escalate to human agent",
    sla: "< 5 minutes (triage), escalation < 3 min queue",
    frequency: "Low",
  },
];

export const USER_PERSONAS = [
  {
    name: "Maria, the Busy Professional",
    age: "38",
    role: "Marketing Director",
    goal: "Quick balance check and transaction confirmation during lunch break. No time to wait on hold.",
    frustration: "IVR menu trees that require 6 steps to get a simple balance.",
    techComfort: "High",
    callFrequency: "3–4x/month",
    keyNeeds: ["Sub-60 second resolution", "No menu navigation", "Confirmation via SMS"],
  },
  {
    name: "Robert, the Retiree",
    age: "67",
    role: "Retired Teacher",
    goal: "Understand a charge on his statement and confirm his CD interest rate.",
    frustration: "AI that doesn't understand his slower speech or accent.",
    techComfort: "Low",
    callFrequency: "2x/month",
    keyNeeds: ["Patient, clear responses", "Easy escalation to human", "Confirmation in plain language"],
  },
  {
    name: "Priya, the International Customer",
    age: "29",
    role: "Software Engineer (H-1B)",
    goal: "Transfer money between accounts and confirm international wire status.",
    frustration: "English-only IVR that misunderstands her accent.",
    techComfort: "Very High",
    callFrequency: "5–6x/month",
    keyNeeds: ["Multi-language support", "Fast authentication", "Precise financial data"],
  },
  {
    name: "James, the Branch Manager (Internal)",
    age: "44",
    role: "Call Center Supervisor",
    goal: "Monitor agent performance, review escalation patterns, identify gaps in autonomous coverage.",
    frustration: "No real-time visibility into what the AI is handling vs. failing.",
    techComfort: "Medium",
    callFrequency: "Daily user of supervisor dashboard",
    keyNeeds: ["Real-time dashboards", "Escalation reason codes", "Conversation replay"],
  },
];

export const FUNCTIONAL_REQUIREMENTS = [
  {
    category: "Voice Interface & NLU",
    items: [
      { id: "FR-V01", req: "Support continuous speech input — no DTMF/keypress required for primary flows", priority: "P0" },
      { id: "FR-V02", req: "Automatic Speech Recognition (ASR) with < 5% Word Error Rate (WER) in standard conditions", priority: "P0" },
      { id: "FR-V03", req: "Natural Language Understanding (NLU) engine capable of identifying 50+ banking intents", priority: "P0" },
      { id: "FR-V04", req: "Support interruption — customer can speak over the agent mid-utterance (barge-in)", priority: "P0" },
      { id: "FR-V05", req: "Multi-language ASR & NLU: English, Spanish, Mandarin (Phase 1)", priority: "P1" },
      { id: "FR-V06", req: "Noise-cancellation & accent normalization for ASR pipeline", priority: "P1" },
      { id: "FR-V07", req: "Sentiment analysis in real-time to detect customer distress and trigger escalation", priority: "P1" },
    ],
  },
  {
    category: "Authentication & Security",
    items: [
      { id: "FR-A01", req: "Voice biometric enrollment and passive authentication (1:N match)", priority: "P0" },
      { id: "FR-A02", req: "Knowledge-Based Authentication (KBA): last 4 digits, DOB, zip code as fallback", priority: "P0" },
      { id: "FR-A03", req: "OTP via registered mobile or email for sensitive transactions (card block, PIN reset, transfers)", priority: "P0" },
      { id: "FR-A04", req: "All PII masked in logs; no sensitive data stored in conversation transcripts", priority: "P0" },
      { id: "FR-A05", req: "Step-up authentication for transactions above configurable thresholds", priority: "P1" },
      { id: "FR-A06", req: "Liveness detection to prevent voice spoofing (anti-deepfake)", priority: "P1" },
    ],
  },
  {
    category: "Dialogue Management",
    items: [
      { id: "FR-D01", req: "Context-aware multi-turn conversation — remember prior utterances in session", priority: "P0" },
      { id: "FR-D02", req: "Graceful handling of out-of-scope requests with clear explanation and handoff option", priority: "P0" },
      { id: "FR-D03", req: "Configurable max autonomous turns before escalation offer (default: 5)", priority: "P0" },
      { id: "FR-D04", req: "Proactive clarification requests when intent confidence < threshold (configurable)", priority: "P1" },
      { id: "FR-D05", req: "Dynamic TTS voice with configurable persona (speed, pitch, gender)", priority: "P1" },
      { id: "FR-D06", req: "Support for customer-initiated escalation at any point: \"speak to an agent\"", priority: "P0" },
    ],
  },
  {
    category: "Banking Operations Integration",
    items: [
      { id: "FR-B01", req: "Real-time read access to account balances, transaction history, card status via Core Banking API", priority: "P0" },
      { id: "FR-B02", req: "Write operations: internal transfers, card block/activate, PIN reset trigger", priority: "P0" },
      { id: "FR-B03", req: "Integration with CRM for customer profile, history, and case creation", priority: "P1" },
      { id: "FR-B04", req: "Integration with Fraud Management System for real-time fraud flagging", priority: "P1" },
      { id: "FR-B05", req: "Branch/ATM locator via geolocation API", priority: "P1" },
      { id: "FR-B06", req: "All integration calls must complete within 800ms (p95)", priority: "P0" },
    ],
  },
  {
    category: "Escalation & Handoff",
    items: [
      { id: "FR-E01", req: "Intelligent escalation with full session summary passed to human agent in real-time", priority: "P0" },
      { id: "FR-E02", req: "Skill-based routing — route escalations to agents with appropriate specialization", priority: "P1" },
      { id: "FR-E03", req: "Queue wait time announcement and callback scheduling option", priority: "P1" },
      { id: "FR-E04", req: "Warm transfer: agent receives context before customer is connected", priority: "P0" },
    ],
  },
];

export const NON_FUNCTIONAL_REQUIREMENTS = [
  {
    category: "Performance",
    items: [
      { id: "NFR-P01", req: "End-to-end response latency: < 300ms (p95) for conversational turns", target: "< 300ms p95" },
      { id: "NFR-P02", req: "System availability: 99.95% uptime (< 4.4 hours downtime/year)", target: "99.95% SLA" },
      { id: "NFR-P03", req: "Concurrent sessions: support 10,000+ simultaneous voice sessions", target: "10K+ sessions" },
      { id: "NFR-P04", req: "Horizontal auto-scaling with < 30 second scale-out time during traffic spikes", target: "< 30s scale-out" },
    ],
  },
  {
    category: "Security",
    items: [
      { id: "NFR-S01", req: "All data encrypted in transit (TLS 1.3) and at rest (AES-256)", target: "Mandatory" },
      { id: "NFR-S02", req: "PCI-DSS Level 1 compliance for cardholder data handling", target: "Level 1" },
      { id: "NFR-S03", req: "Zero-trust network architecture for all microservice communication", target: "Zero-trust" },
      { id: "NFR-S04", req: "SIEM integration for real-time threat detection and alerting", target: "< 60s alert SLA" },
    ],
  },
  {
    category: "Compliance",
    items: [
      { id: "NFR-C01", req: "GDPR/CCPA: Customer consent management, right to deletion, data portability", target: "Full compliance" },
      { id: "NFR-C02", req: "FFIEC AI/ML guidance adherence — explainable decisions with audit trails", target: "Mandatory" },
      { id: "NFR-C03", req: "SOX: Immutable audit logs for all financial transactions initiated via AI agent", target: "7-year retention" },
      { id: "NFR-C04", req: "Regulatory reporting: automated generation of compliance reports", target: "Monthly" },
    ],
  },
  {
    category: "Reliability & Observability",
    items: [
      { id: "NFR-R01", req: "Graceful degradation: fall back to DTMF/human agent if AI pipeline fails", target: "< 5s failover" },
      { id: "NFR-R02", req: "Full distributed tracing across all microservices (OpenTelemetry)", target: "100% coverage" },
      { id: "NFR-R03", req: "Real-time business metrics dashboard (CSAT, AHT, resolution rate, escalation rate)", target: "< 60s latency" },
    ],
  },
];

export const SYSTEM_ARCHITECTURE = {
  layers: [
    {
      name: "Telephony & Voice Gateway",
      color: "blue",
      components: ["SIP/WebRTC Gateway", "PSTN Integration", "Media Server (Asterisk/FreeSWITCH)", "Call Recording (encrypted)"],
      description: "Handles raw telephony connectivity, call routing, and media stream management. Converts voice streams to/from PCM audio.",
    },
    {
      name: "AI Voice Pipeline",
      color: "purple",
      components: ["ASR Engine (STT)", "NLU / Intent Classifier", "Dialogue Manager (State Machine + LLM)", "TTS Engine (Neural voice)"],
      description: "The core AI layer. Real-time speech-to-text, intent detection, context management, response generation, and text-to-speech synthesis.",
    },
    {
      name: "Authentication & Security",
      color: "red",
      components: ["Voice Biometric Engine", "KBA Service", "OTP / MFA Orchestrator", "Anti-Spoofing / Liveness Detector"],
      description: "Multi-factor authentication layer ensuring secure customer identity verification before sensitive operations.",
    },
    {
      name: "Banking Integration Layer",
      color: "green",
      components: ["Core Banking API Gateway", "CRM Connector", "Fraud Management API", "Card Management System", "Locator Service"],
      description: "Abstraction layer for all banking system integrations. Manages API contracts, rate limiting, circuit breakers, and caching.",
    },
    {
      name: "Orchestration & Routing",
      color: "orange",
      components: ["Session Manager", "Escalation Engine", "Agent Queue Manager", "Skill-Based Router"],
      description: "Manages call sessions, determines escalation triggers, routes to appropriate human agents with full context.",
    },
    {
      name: "Observability & Analytics",
      color: "cyan",
      components: ["Distributed Tracing (OpenTelemetry)", "SIEM / Security Analytics", "Business Intelligence Dashboard", "Model Performance Monitor"],
      description: "Comprehensive monitoring of system health, security, business KPIs, and AI model performance.",
    },
  ],
  integrations: [
    { name: "Core Banking System", type: "REST/gRPC API", latency: "< 300ms", criticality: "Critical" },
    { name: "CRM Platform", type: "REST API (Salesforce/similar)", latency: "< 500ms", criticality: "High" },
    { name: "Fraud Management System", type: "REST API", latency: "< 200ms", criticality: "Critical" },
    { name: "Card Management System", type: "REST/ISO 8583", latency: "< 400ms", criticality: "Critical" },
    { name: "Agent Desktop (CCaaS)", type: "WebSocket/REST", latency: "< 100ms", criticality: "High" },
    { name: "Geolocation / Mapping API", type: "REST API", latency: "< 500ms", criticality: "Low" },
    { name: "OTP Gateway (SMS/Email)", type: "REST API", latency: "< 2000ms", criticality: "High" },
  ],
};

export const DARK_FACTORY = {
  concept: `The Software Dark Factory model refers to a highly automated software development and delivery pipeline where code is generated, reviewed, tested, and deployed with minimal human intervention. Like a "lights-out" manufacturing plant that operates autonomously in the dark, a Software Dark Factory runs continuous integration, delivery, and deployment workflows 24/7 — driven by AI tools and automated gates rather than manual ceremonies.`,

  principles: [
    {
      title: "AI-First Code Generation",
      description: "LLM-based tools (GitHub Copilot, Cursor, Replit Agent, custom fine-tuned models) generate >60% of production code from specifications, reducing developer time on boilerplate and accelerating feature delivery 3–5×.",
      icon: "Bot",
    },
    {
      title: "Specification-as-Code",
      description: "All requirements, API contracts (OpenAPI), data schemas, and acceptance criteria are machine-readable. AI agents read specs and generate implementations, tests, and documentation automatically.",
      icon: "FileCode",
    },
    {
      title: "Automated Quality Gates",
      description: "100% automated test suites (unit, integration, e2e, load, security) run on every commit. AI-generated tests cover edge cases the human developer may miss. No manual QA gates.",
      icon: "ShieldCheck",
    },
    {
      title: "Continuous Deployment Pipeline",
      description: "Zero-touch deployment via GitOps. Canary releases, feature flags, and automated rollback on regression signals. Deployment frequency: multiple times per day, not per quarter.",
      icon: "GitBranch",
    },
    {
      title: "Self-Healing Infrastructure",
      description: "AI-powered SRE bots monitor production, detect anomalies, auto-scale resources, and trigger automated remediation runbooks. Humans are alerted only for novel incidents.",
      icon: "RefreshCw",
    },
    {
      title: "Continuous Model Training",
      description: "Call transcripts, resolution outcomes, and CSAT signals feed back into NLU/ASR model training pipelines automatically. The AI agent improves its understanding weekly without manual ML retraining cycles.",
      icon: "TrendingUp",
    },
  ],

  pipeline: [
    { stage: "Specification", tool: "PRD → Machine-readable YAML/OpenAPI", automation: "AI converts PRD sections to API contracts", human: "PM reviews & approves spec" },
    { stage: "Code Generation", tool: "LLM Code Agents (Copilot/Replit/Custom)", automation: "Generate service stubs, handlers, tests from spec", human: "Engineer reviews diffs only" },
    { stage: "Testing", tool: "AI Test Generation + Playwright + k6", automation: "Generate & run unit, integration, e2e, load tests", human: "Review failed test reports" },
    { stage: "Security Scan", tool: "SAST/DAST + AI Vulnerability Analysis", automation: "Scan every commit; AI triages false positives", human: "Approve critical findings" },
    { stage: "Deployment", tool: "ArgoCD / GitOps + Canary", automation: "Deploy to staging → canary → production automatically", human: "Override rollback only" },
    { stage: "Monitoring", tool: "AI SRE Bot + OpenTelemetry", automation: "Detect regressions, auto-rollback, alert on novel failures", human: "Investigate novel alerts" },
    { stage: "Model Improvement", tool: "MLOps Pipeline (Kubeflow/similar)", automation: "Retrain NLU/ASR on new data weekly, A/B test new models", human: "Approve model promotion" },
  ],
};

export const AI_ASSISTED_DEV = {
  overview: `AI-assisted development transforms how the Voice AI Agent is built and evolved. Rather than traditional sprint-based development with large teams, a small core team wields AI tools to produce output equivalent to a team 5–10× its size — while maintaining quality through automated gates.`,

  tools: [
    {
      category: "Code Generation",
      tools: ["GitHub Copilot Enterprise", "Replit Agent", "Custom fine-tuned LLM on banking codebase", "Cursor IDE AI"],
      impact: "60–75% of production code generated; engineers focus on architecture and review",
    },
    {
      category: "Test Generation",
      tools: ["AI unit test generation from function signatures", "Playwright AI test recorder", "Property-based testing LLM", "Mutation testing automation"],
      impact: "90%+ code coverage achieved in hours vs. weeks; edge cases automatically identified",
    },
    {
      category: "Documentation",
      tools: ["Auto-generated API docs from OpenAPI spec", "LLM-generated runbooks from infrastructure code", "Automated changelog from commits"],
      impact: "Documentation always current; zero documentation debt",
    },
    {
      category: "Code Review",
      tools: ["AI PR review bots (security, performance, style)", "Automated architecture compliance checks", "Dependency vulnerability scanning"],
      impact: "PR review cycle: hours not days; humans focus on design decisions only",
    },
    {
      category: "Incident Response",
      tools: ["AI root-cause analysis from logs", "Automated runbook execution", "Predictive alerting before user impact"],
      impact: "MTTR reduced by 60%; most incidents resolved before customer impact",
    },
  ],

  teamStructure: [
    { role: "AI Product Engineer", count: 2, responsibility: "Architects system; defines specs that AI agents implement; reviews AI-generated code" },
    { role: "ML/NLU Specialist", count: 1, responsibility: "Oversees model selection, training pipeline, intent taxonomy, and model governance" },
    { role: "DevSecOps Engineer", count: 1, responsibility: "Maintains dark factory pipeline; manages deployment, security gates, and infrastructure-as-code" },
    { role: "Banking Domain SME", count: 1, responsibility: "Validates business logic, compliance requirements, and integration contracts" },
    { role: "Product Manager", count: 1, responsibility: "Translates business requirements to machine-readable specifications; prioritizes backlog" },
  ],
};

export const DATA_PRIVACY = {
  dataTypes: [
    { type: "Voice Biometric Print", classification: "Biometric / Highly Sensitive", storage: "Encrypted vault, separated from PII", retention: "Duration of customer relationship + 7 years" },
    { type: "Call Audio Recording", classification: "Sensitive / PCI in scope", storage: "Encrypted object storage, masked for PCI", retention: "90 days (regulatory minimum); 7 years for disputed calls" },
    { type: "Conversation Transcript", classification: "Sensitive", storage: "Masked (PAN, CVV, account numbers replaced with tokens)", retention: "90 days (operational); 7 years audit" },
    { type: "Account / Transaction Data", classification: "Confidential / PCI", storage: "Never persisted in AI layer; real-time API only", retention: "Not stored in AI layer" },
    { type: "Customer Preferences & History", classification: "Personal", storage: "Encrypted CRM; customer-controlled", retention: "Per customer consent & regulatory requirement" },
    { type: "Model Training Data", classification: "Anonymized / Aggregated", storage: "Anonymized before use in training; federated where possible", retention: "2 years" },
  ],

  complianceFramework: [
    { framework: "PCI-DSS Level 1", scope: "All cardholder data flows — card activation, block, PIN reset, balance queries", controls: "Tokenization, network segmentation, access logging, quarterly pen-tests" },
    { framework: "GDPR / CCPA", scope: "All EU/CA customer data handling", controls: "Consent management, right-to-deletion API, data portability, DPA with sub-processors" },
    { framework: "FFIEC AI/ML Guidance", scope: "All AI-driven decisions affecting customers", controls: "Model explainability, bias testing, human override capability, model governance board" },
    { framework: "SOX", scope: "Financial transaction audit trails", controls: "Immutable audit logs, separation of duties, quarterly internal audit" },
    { framework: "TCPA", scope: "Automated voice calling regulations", controls: "Consent validation before every call, do-not-call registry integration" },
  ],
};

export const KPIS = [
  {
    category: "Resolution & Efficiency",
    metrics: [
      { name: "Autonomous Resolution Rate", target: "≥ 70%", baseline: "0% (new system)", measurement: "Calls fully resolved by AI / Total calls handled by AI" },
      { name: "Average Handle Time (Autonomous)", target: "< 3 minutes", baseline: "N/A", measurement: "Time from call start to resolution confirmation" },
      { name: "First Call Resolution Rate", target: "≥ 85%", baseline: "68% (human benchmark)", measurement: "Issues resolved without callback / Total calls" },
      { name: "Escalation Rate", target: "< 30%", baseline: "100% (current all-human)", measurement: "Calls escalated to human / Total AI-handled calls" },
    ],
  },
  {
    category: "Customer Experience",
    metrics: [
      { name: "Customer Satisfaction Score (CSAT)", target: "≥ 4.2 / 5.0", baseline: "3.8 (current IVR)", measurement: "Post-call IVR survey (1–5 scale)" },
      { name: "Net Promoter Score (AI Channel)", target: "≥ +35", baseline: "+12 (current IVR)", measurement: "Standard NPS survey methodology" },
      { name: "Customer Effort Score (CES)", target: "≤ 2.5 / 5.0", baseline: "3.9 (current IVR)", measurement: "How easy was it to resolve your issue? (1–5)" },
      { name: "Abandonment Rate", target: "< 5%", baseline: "18% (current IVR)", measurement: "Calls abandoned before resolution / Total calls" },
    ],
  },
  {
    category: "Operational & Financial",
    metrics: [
      { name: "Cost Per Resolved Call", target: "< $1.50", baseline: "$8.40 (human avg)", measurement: "Total AI operating cost / Resolved calls" },
      { name: "Annual Cost Avoidance", target: "$15M+ (Year 1)", baseline: "$0", measurement: "Cost of equivalent human-handled calls – AI operating cost" },
      { name: "System Availability", target: "99.95%", baseline: "N/A (new)", measurement: "Uptime monitoring (Pingdom/Datadog)" },
      { name: "Response Latency p95", target: "< 300ms", baseline: "N/A", measurement: "End-to-end turn latency from speech end to AI response start" },
    ],
  },
  {
    category: "AI Model Performance",
    metrics: [
      { name: "Intent Recognition Accuracy", target: "≥ 95%", baseline: "N/A (new)", measurement: "Correctly classified intents / Total utterances (holdout test set)" },
      { name: "ASR Word Error Rate (WER)", target: "< 5%", baseline: "N/A", measurement: "Standard ASR WER benchmark on banking corpus" },
      { name: "Voice Biometric False Acceptance Rate", target: "< 0.01%", baseline: "N/A", measurement: "Unauthorized authentications / Total authentication attempts" },
      { name: "Model Deployment Frequency", target: "Weekly", baseline: "Quarterly (current IVR)", measurement: "Production model deployments per month" },
    ],
  },
];

export const RISKS = [
  {
    id: "R-001",
    risk: "Voice Biometric Spoofing / Deepfake Attacks",
    probability: "Medium",
    impact: "Critical",
    rating: "High",
    mitigation: "Anti-spoofing liveness detection (certified to ISO/IEC 30107-3); transaction limits on voice-only auth; real-time fraud scoring overlay; periodic red team testing",
  },
  {
    id: "R-002",
    risk: "ASR/NLU Accuracy Below Threshold for Dialects/Accents",
    probability: "High",
    impact: "High",
    rating: "High",
    mitigation: "Diverse training data corpus including dialect varieties; WER monitoring by demographic segment; graceful fallback to KBA if confidence is low; continuous model retraining",
  },
  {
    id: "R-003",
    risk: "Core Banking API Latency / Downtime",
    probability: "Medium",
    impact: "Critical",
    rating: "High",
    mitigation: "Circuit breaker pattern; read-through cache for non-sensitive data (balance with staleness disclosure); automated fallback to human agent; SLA with banking API team",
  },
  {
    id: "R-004",
    risk: "Regulatory Non-Compliance (FFIEC AI Guidance)",
    probability: "Low",
    impact: "Critical",
    rating: "Medium",
    mitigation: "FFIEC compliance embedded in definition of done; quarterly compliance audits; model governance board with independent reviewer; explainability logging for all AI decisions",
  },
  {
    id: "R-005",
    risk: "Customer Rejection of AI Channel",
    probability: "Medium",
    impact: "High",
    rating: "Medium",
    mitigation: "Transparent AI disclosure (\"You're speaking with our AI assistant\"); easy 0-key human escalation; A/B test agent persona; monitor CSAT closely in first 90 days",
  },
  {
    id: "R-006",
    risk: "Dark Factory Pipeline Produces Defective Code at Scale",
    probability: "Low",
    impact: "High",
    rating: "Medium",
    mitigation: "Multi-layer automated testing gates; canary deployment with automatic rollback; AI-generated code requires passing security scan + test coverage threshold before merge",
  },
  {
    id: "R-007",
    risk: "AI Model Bias Toward Specific Customer Segments",
    probability: "Medium",
    impact: "High",
    rating: "Medium",
    mitigation: "Bias testing mandatory in model evaluation pipeline; resolution rate monitored by demographic segment; disparate impact analysis quarterly; independent fairness audit",
  },
];

export const ROADMAP = [
  {
    phase: "Phase 0",
    name: "Foundation & Infrastructure",
    duration: "Months 1–3",
    status: "Planning",
    milestones: [
      "Dark Factory CI/CD pipeline deployed and tested with sample service",
      "AI development toolchain selected and licensed (Copilot, LLM services)",
      "Core Banking API integration contract defined and sandbox access provisioned",
      "ASR/NLU vendor selected and baseline accuracy validated on banking corpus",
      "Security architecture review and PCI scoping completed",
      "Voice biometric vendor selected; POC tested on 1,000 voice samples",
    ],
  },
  {
    phase: "Phase 1",
    name: "MVP — Core Query Resolution",
    duration: "Months 4–8",
    status: "Planned",
    milestones: [
      "UC-001 through UC-004 fully implemented and passing automated test suite",
      "Voice biometric authentication live with KBA fallback",
      "Escalation engine with warm transfer live",
      "Supervisor dashboard v1 (real-time CSAT, resolution rate, escalation reasons)",
      "Soft launch to 5% of inbound traffic (canary)",
      "CSAT ≥ 4.0 and resolution rate ≥ 50% in canary — gate to expand",
    ],
  },
  {
    phase: "Phase 2",
    name: "Scale & Extended Coverage",
    duration: "Months 9–14",
    status: "Planned",
    milestones: [
      "UC-005 through UC-009 live (PIN reset, transfers, bill status, locator, rates)",
      "Spanish and Mandarin language support live",
      "Continuous NLU retraining pipeline operational (weekly model updates)",
      "Traffic scaled to 70% of inbound (with human team freed for complex queries)",
      "CSAT ≥ 4.2 and resolution rate ≥ 65% — gate to Phase 3",
      "Dark factory: deployment frequency reaches weekly cadence",
    ],
  },
  {
    phase: "Phase 3",
    name: "Intelligence & Optimization",
    duration: "Months 15–20",
    status: "Future",
    milestones: [
      "UC-010 fraud triage live with ML-powered fraud confidence scoring",
      "Predictive intent detection (anticipate why customer is calling from account signals)",
      "Proactive outbound AI alerts (fraud suspected, payment due, card expiry)",
      "Resolution rate target: ≥ 75%",
      "Cost per resolved call: < $1.50",
      "Multi-modal: DTMF + Voice + in-app chat unified session context",
    ],
  },
];

export const GLOSSARY = [
  { term: "ASR", definition: "Automatic Speech Recognition — converts spoken audio to text" },
  { term: "NLU", definition: "Natural Language Understanding — identifies intent and entities from text" },
  { term: "TTS", definition: "Text-to-Speech — converts text responses to synthetic voice output" },
  { term: "WER", definition: "Word Error Rate — standard metric for ASR accuracy (lower = better)" },
  { term: "CSAT", definition: "Customer Satisfaction Score — typically a 1–5 post-interaction survey" },
  { term: "AHT", definition: "Average Handle Time — total time spent on a customer interaction" },
  { term: "KBA", definition: "Knowledge-Based Authentication — verifying identity via shared secrets" },
  { term: "IVR", definition: "Interactive Voice Response — legacy touch-tone menu phone system" },
  { term: "VUI", definition: "Voice User Interface — the design of conversational voice experiences" },
  { term: "CCaaS", definition: "Contact Center as a Service — cloud-hosted contact center platform" },
  { term: "FFIEC", definition: "Federal Financial Institutions Examination Council — US banking regulator issuing AI guidance" },
  { term: "PCI-DSS", definition: "Payment Card Industry Data Security Standard — global card data security compliance framework" },
  { term: "Dark Factory", definition: "Fully automated software delivery pipeline requiring minimal human intervention, analogous to lights-out manufacturing" },
  { term: "Canary Release", definition: "Gradual traffic rollout to new software version to detect issues before full deployment" },
  { term: "GitOps", definition: "Infrastructure and deployment managed via Git repository as single source of truth" },
  { term: "MTTR", definition: "Mean Time To Resolution — average time to resolve an incident" },
  { term: "SRE", definition: "Site Reliability Engineering — discipline applying software engineering to infrastructure operations" },
  { term: "p95 Latency", definition: "95th percentile latency — 95% of requests complete faster than this threshold" },
];
