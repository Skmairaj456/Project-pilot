export const PROJECTS = [
  {
    id: 'erp-system',
    name: 'ERP System',
    industry: 'Manufacturing',
    color: '#3b82f6',
    orbit: { radius: 2.2, angle: 0, speed: 0.12 },
    shape: 'box',
    challenge: 'Fragmented spreadsheets, disconnected inventory, and zero real-time visibility across production.',
    solution: 'Unified ERP platform covering orders, inventory, production tracking, and executive reporting.',
    impact: '5 legacy tools replaced with one scalable system processing 20,000+ records.',
    caseStudy: {
      problem: {
        title: 'Operational chaos at scale',
        description: 'Production teams relied on five disconnected tools. Data silos caused delays, stockouts, and reporting that was always a week behind.',
      },
      research: {
        title: 'Mapping the factory floor',
        description: 'We shadowed operations, mapped data flows, and identified the critical path from order intake to shipment.',
        points: ['12 stakeholder interviews', 'End-to-end process mapping', 'Inventory bottleneck analysis'],
      },
      architecture: {
        title: 'Modular enterprise architecture',
        description: 'Event-driven microservices with a unified data layer and role-based dashboards for every department.',
        layers: ['React dashboard layer', 'FastAPI service mesh', 'PostgreSQL + Redis cache', 'AWS container orchestration'],
      },
      development: {
        title: 'Phased delivery',
        milestones: [
          { phase: 'Phase 01', label: 'Core inventory & orders', weeks: '2 weeks' },
          { phase: 'Phase 02', label: 'Production tracking', weeks: '2 weeks' },
          { phase: 'Phase 03', label: 'Analytics & automation', weeks: '1 week' },
        ],
      },
      results: {
        metrics: [
          { value: 4, suffix: 'X', prefix: '', label: 'Faster Operations' },
          { value: 20000, suffix: '+', prefix: '', label: 'Records Processed' },
          { value: 5, suffix: '', prefix: '', label: 'Tools Replaced' },
          { value: 99, suffix: '%', prefix: '', label: 'Uptime SLA' },
        ],
      },
    },
  },
  {
    id: 'manna-ai',
    name: 'Manna AI',
    industry: 'AI / Health Tech',
    color: '#8b5cf6',
    orbit: { radius: 2.6, angle: 0.9, speed: 0.1 },
    shape: 'sphere',
    challenge: 'Manual data analysis slowing critical decisions across distributed teams.',
    solution: 'Predictive intelligence platform with natural language queries and automated insight generation.',
    impact: '+50% qualified leads through AI-driven qualification and routing.',
    caseStudy: {
      problem: {
        title: 'Intelligence trapped in spreadsheets',
        description: 'Teams spent hours compiling reports manually. Insights arrived too late to influence decisions.',
      },
      research: {
        title: 'Understanding decision workflows',
        description: 'We analyzed how teams consume data and built models around their actual decision triggers.',
        points: ['User journey mapping', 'Data pipeline audit', 'Model accuracy benchmarking'],
      },
      architecture: {
        title: 'AI-native data platform',
        description: 'TensorFlow inference layer with real-time streaming and a conversational interface.',
        layers: ['React + Next.js frontend', 'Python ML pipeline', 'TensorFlow serving', 'PostgreSQL vector store'],
      },
      development: {
        title: 'Iterative model training',
        milestones: [
          { phase: 'Phase 01', label: 'Data ingestion pipeline', weeks: '2 weeks' },
          { phase: 'Phase 02', label: 'Predictive models', weeks: '3 weeks' },
          { phase: 'Phase 03', label: 'NL query interface', weeks: '2 weeks' },
        ],
      },
      results: {
        metrics: [
          { value: 50, suffix: '%', prefix: '+', label: 'Qualified Leads' },
          { value: 42, suffix: '%', prefix: '+', label: 'Conversion Lift' },
          { value: 3, suffix: 'X', prefix: '', label: 'Faster Insights' },
          { value: 94, suffix: '%', prefix: '', label: 'Model Accuracy' },
        ],
      },
    },
  },
  {
    id: 'gpu-conservation',
    name: 'GPU Conservation',
    industry: 'Climate Tech',
    color: '#06b6d4',
    orbit: { radius: 2.4, angle: 1.8, speed: 0.11 },
    shape: 'octahedron',
    challenge: 'Massive GPU compute waste in ML training pipelines with no visibility into utilization.',
    solution: 'Real-time GPU monitoring and intelligent workload scheduling to maximize hardware efficiency.',
    impact: '40% reduction in compute costs while maintaining model training throughput.',
    caseStudy: {
      problem: {
        title: 'Silent compute waste',
        description: 'GPU clusters ran at 35% average utilization. Budgets ballooned while training queues grew longer.',
      },
      research: {
        title: 'Profiling the cluster',
        description: 'Deep analysis of workload patterns, idle periods, and scheduling bottlenecks across the fleet.',
        points: ['GPU utilization profiling', 'Workload pattern analysis', 'Cost-per-training-run audit'],
      },
      architecture: {
        title: 'Intelligent scheduling layer',
        description: 'Container-native orchestration with dynamic GPU allocation and predictive scaling.',
        layers: ['Docker + Kubernetes', 'Python scheduler', 'Prometheus monitoring', 'Azure GPU instances'],
      },
      development: {
        title: 'Optimization sprint',
        milestones: [
          { phase: 'Phase 01', label: 'Monitoring dashboard', weeks: '1 week' },
          { phase: 'Phase 02', label: 'Smart scheduler', weeks: '2 weeks' },
          { phase: 'Phase 03', label: 'Auto-scaling rules', weeks: '1 week' },
        ],
      },
      results: {
        metrics: [
          { value: 40, suffix: '%', prefix: '', label: 'Cost Reduction' },
          { value: 85, suffix: '%', prefix: '', label: 'GPU Utilization' },
          { value: 2, suffix: 'X', prefix: '', label: 'Queue Throughput' },
          { value: 0, suffix: '', prefix: '', label: 'Downtime Incidents' },
        ],
      },
    },
  },
  {
    id: 'zarlss',
    name: 'Zarlss',
    industry: 'Enterprise SaaS',
    color: '#f59e0b',
    orbit: { radius: 2.8, angle: 2.7, speed: 0.09 },
    shape: 'torus',
    challenge: 'Legacy platform unable to scale with enterprise client demands and real-time collaboration needs.',
    solution: 'Cloud-native SaaS rebuild with real-time sync, role-based access, and enterprise-grade security.',
    impact: '+42% conversion after redesigning onboarding and core product flows.',
    caseStudy: {
      problem: {
        title: 'Platform hitting its ceiling',
        description: 'Monolithic architecture caused slow releases. Enterprise clients demanded real-time features the stack could not deliver.',
      },
      research: {
        title: 'Enterprise requirements audit',
        description: 'Competitive analysis and client interviews revealed the feature gaps blocking expansion.',
        points: ['Enterprise client interviews', 'Competitive benchmarking', 'Security compliance review'],
      },
      architecture: {
        title: 'Scalable SaaS foundation',
        description: 'Micro-frontend architecture with WebSocket real-time layer and multi-tenant data isolation.',
        layers: ['Next.js app router', 'FastAPI backend', 'WebSocket sync layer', 'AWS multi-tenant DB'],
      },
      development: {
        title: 'Platform rebuild',
        milestones: [
          { phase: 'Phase 01', label: 'Core platform migration', weeks: '3 weeks' },
          { phase: 'Phase 02', label: 'Real-time collaboration', weeks: '2 weeks' },
          { phase: 'Phase 03', label: 'Enterprise SSO & audit', weeks: '2 weeks' },
        ],
      },
      results: {
        metrics: [
          { value: 42, suffix: '%', prefix: '+', label: 'Conversion' },
          { value: 28, suffix: '%', prefix: '', label: 'Lower Bounce' },
          { value: 10, suffix: 'X', prefix: '', label: 'Concurrent Users' },
          { value: 99, suffix: '.9%', prefix: '', label: 'Availability' },
        ],
      },
    },
  },
  {
    id: 'ruby-auto-parts',
    name: 'Ruby Auto Parts',
    industry: 'Automotive / E-commerce',
    color: '#ef4444',
    orbit: { radius: 2.3, angle: 3.6, speed: 0.13 },
    shape: 'box',
    challenge: 'Outdated catalog, poor mobile experience, and manual order processing killing conversion.',
    solution: 'Modern e-commerce platform with intelligent search, one-tap checkout, and inventory automation.',
    impact: '+35% mobile conversion with automated order recovery and fulfillment workflows.',
    caseStudy: {
      problem: {
        title: 'Digital showroom stuck in 2015',
        description: 'Mobile bounce rate exceeded 70%. Customers could not find parts. Orders required phone calls.',
      },
      research: {
        title: 'Customer journey analysis',
        description: 'Heatmaps and session recordings revealed friction points from search to checkout.',
        points: ['Mobile UX audit', 'Search behavior analysis', 'Checkout funnel mapping'],
      },
      architecture: {
        title: 'Commerce engine',
        description: 'Headless commerce with Elasticsearch-powered catalog and automated fulfillment hooks.',
        layers: ['React storefront', 'FastAPI commerce API', 'Elasticsearch catalog', 'PostgreSQL orders'],
      },
      development: {
        title: 'Commerce transformation',
        milestones: [
          { phase: 'Phase 01', label: 'Catalog & search rebuild', weeks: '2 weeks' },
          { phase: 'Phase 02', label: 'Mobile-first checkout', weeks: '1 week' },
          { phase: 'Phase 03', label: 'Automation & recovery', weeks: '1 week' },
        ],
      },
      results: {
        metrics: [
          { value: 35, suffix: '%', prefix: '+', label: 'Mobile Conversion' },
          { value: 60, suffix: '%', prefix: '', label: 'Search Accuracy' },
          { value: 3, suffix: 'X', prefix: '', label: 'Order Volume' },
          { value: 45, suffix: '%', prefix: '', label: 'Cart Recovery' },
        ],
      },
    },
  },
  {
    id: 'enterprise-saas',
    name: 'Enterprise SaaS',
    industry: 'B2B Collaboration',
    color: '#10b981',
    orbit: { radius: 2.7, angle: 4.5, speed: 0.1 },
    shape: 'sphere',
    challenge: 'Distributed teams losing context across tools with no single source of truth for projects.',
    solution: 'Unified collaboration platform with real-time sync, AI summaries, and deep integrations.',
    impact: 'Teams report 4X faster project delivery with unified workflows.',
    caseStudy: {
      problem: {
        title: 'Tool sprawl killing velocity',
        description: 'Teams juggled Slack, Notion, Jira, and email. Context was lost. Deadlines slipped.',
      },
      research: {
        title: 'Workflow ethnography',
        description: 'We embedded with three teams to understand how work actually flows across tools.',
        points: ['Team workflow shadowing', 'Integration opportunity map', 'Pain point prioritization'],
      },
      architecture: {
        title: 'Unified collaboration stack',
        description: 'Real-time document sync with plugin architecture for third-party tool integration.',
        layers: ['React + WebSocket client', 'Node.js sync server', 'PostgreSQL + Redis', 'Docker on AWS'],
      },
      development: {
        title: 'Platform evolution',
        milestones: [
          { phase: 'Phase 01', label: 'Core workspace', weeks: '2 weeks' },
          { phase: 'Phase 02', label: 'Real-time collaboration', weeks: '2 weeks' },
          { phase: 'Phase 03', label: 'AI summaries & integrations', weeks: '2 weeks' },
        ],
      },
      results: {
        metrics: [
          { value: 4, suffix: 'X', prefix: '', label: 'Faster Delivery' },
          { value: 50, suffix: '%', prefix: '+', label: 'Team Productivity' },
          { value: 8, suffix: '', prefix: '', label: 'Tools Consolidated' },
          { value: 95, suffix: '%', prefix: '', label: 'User Adoption' },
        ],
      },
    },
  },
  {
    id: 'automation-systems',
    name: 'Automation Systems',
    industry: 'Operations / AI',
    color: '#a855f7',
    orbit: { radius: 2.5, angle: 5.4, speed: 0.11 },
    shape: 'octahedron',
    challenge: 'Manual workflows consuming 60% of team capacity on repetitive operational tasks.',
    solution: 'End-to-end automation platform with AI agents, workflow orchestration, and CRM integration.',
    impact: '80% of repetitive tasks automated with intelligent exception handling.',
    caseStudy: {
      problem: {
        title: 'Humans doing robot work',
        description: 'Skilled team members spent most of their day on data entry, follow-ups, and status updates.',
      },
      research: {
        title: 'Automation opportunity mapping',
        description: 'Process mining revealed the highest-ROI automation targets across sales and operations.',
        points: ['Process mining analysis', 'ROI prioritization matrix', 'Integration feasibility study'],
      },
      architecture: {
        title: 'Agent orchestration platform',
        description: 'Event-driven workflow engine with AI decision nodes and human-in-the-loop escalation.',
        layers: ['Python workflow engine', 'FastAPI agent API', 'CRM webhooks', 'Azure Functions triggers'],
      },
      development: {
        title: 'Automation rollout',
        milestones: [
          { phase: 'Phase 01', label: 'Workflow engine core', weeks: '2 weeks' },
          { phase: 'Phase 02', label: 'AI agent integration', weeks: '2 weeks' },
          { phase: 'Phase 03', label: 'CRM & monitoring', weeks: '1 week' },
        ],
      },
      results: {
        metrics: [
          { value: 80, suffix: '%', prefix: '', label: 'Tasks Automated' },
          { value: 50, suffix: '%', prefix: '+', label: 'Qualified Leads' },
          { value: 10, suffix: 'hrs', prefix: '', label: 'Saved Per Week' },
          { value: 0, suffix: '', prefix: '', label: 'Manual Errors' },
        ],
      },
    },
  },
]

export const TECHNOLOGIES = [
  { name: 'React', color: '#61dafb' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'FastAPI', color: '#009688' },
  { name: 'Python', color: '#3776ab' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'AWS', color: '#ff9900' },
  { name: 'Azure', color: '#0078d4' },
  { name: 'PostgreSQL', color: '#336791' },
  { name: 'TensorFlow', color: '#ff6f00' },
  { name: 'PyTorch', color: '#ee4c2c' },
]

export const GLOBAL_LOCATIONS = [
  { id: 'india', name: 'India', lat: 20.5937, lng: 78.9629, project: 'ERP System', industry: 'Manufacturing', outcome: '4X faster operations' },
  { id: 'dubai', name: 'Dubai', lat: 25.2048, lng: 55.2708, project: 'Zarlss', industry: 'Enterprise SaaS', outcome: '+42% conversion' },
  { id: 'austria', name: 'Austria', lat: 47.5162, lng: 14.5501, project: 'GPU Conservation', industry: 'Climate Tech', outcome: '40% cost reduction' },
  { id: 'usa', name: 'USA', lat: 37.0902, lng: -95.7129, project: 'Manna AI', industry: 'AI / Health', outcome: '+50% qualified leads' },
]

export const AI_LAB_ITEMS = [
  { id: 'manna', title: 'Manna AI', description: 'Predictive intelligence with natural language queries and automated insight generation.', metric: '94% model accuracy' },
  { id: 'automation', title: 'Automation Systems', description: 'Agent orchestration platform automating 80% of repetitive operational workflows.', metric: '10hrs saved weekly' },
  { id: 'predictive', title: 'Predictive Intelligence', description: 'Real-time forecasting models powering decision engines across enterprise clients.', metric: '3X faster insights' },
  { id: 'integrations', title: 'AI Integrations', description: 'Seamless AI layer connecting CRM, analytics, and operations into one intelligent system.', metric: '50+ integrations' },
]

export const FOUNDER_JOURNEY = [
  { stage: 'Student', description: 'Building first websites and learning to ship real products.' },
  { stage: 'Developer', description: 'Full-stack engineering for startups and growing businesses.' },
  { stage: 'AI Engineer', description: 'Machine learning pipelines, automation, and intelligent systems.' },
  { stage: 'Agency Founder', description: 'Project Pilot — delivering premium software for global clients.' },
  { stage: 'Building Software Products', description: 'Enterprise platforms, AI products, and systems that scale.' },
]
