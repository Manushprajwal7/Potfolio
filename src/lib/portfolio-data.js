export const profile = {
  name: "Manush Prajwal",
  role: "AI Engineering Intern at Vegapay",
  headline: "Production AI systems and distributed backends.",
  subheadline:
    "Engineering enterprise Agentic RAG at Vegapay, 40+ Linux kernel fs patches, and 7x hackathon winner.",
  email: "manushprajwal1@gmail.com",
  phone: "+91 9844775528",
  phoneHref: "tel:+919844775528",
  location: "Bengaluru, India",
  resumeUrl: "/MP_Resume.pdf",
  links: {
    github: "https://github.com/Manushprajwal7",
    linkedin: "https://www.linkedin.com/in/manush-prajwal-16a883294/",
    ieee: "https://ieeexplore.ieee.org/author/576786069332685",
    twitter: "https://twitter.com/_manushprajwal",
    instagram: "https://www.instagram.com/manushprajwal._",
  },
};

export const vegapayExperience = {
  role: "AI Engineering Intern",
  company: "Vegapay",
  period: "November 2026 - Present",
  domain: "Fintech, Enterprise Agentic AI & Banking Infrastructure",
  platform: "Engage AI",
  summary:
    "Engineered Engage AI, a production enterprise Agentic RAG platform for bank employees, combining AWS Bedrock, AWS AgentCore, and a self-hosted Amazon Ergo model inside a private AWS VPC.",
  metrics: [
    {
      value: "10,000+",
      label: "Monthly Queries",
      detail: "Conversational retrieval and banking workflow automation",
    },
    {
      value: "1.000",
      label: "Context Precision & Recall",
      detail: "Up from 0.625 precision with 35% higher retrieval accuracy and 40% fewer hallucinations",
    },
    {
      value: "< 1.2s",
      label: "P95 Query Latency",
      detail: "38% latency reduction, 1.10s P50 across 37 traced runs, and 35% lower LLM inference cost",
    },
    {
      value: "99.9%",
      label: "Injection Neutralization",
      detail: "Eval gates at Recall@K >= 0.92, Precision@K >= 0.88, Faithfulness >= 0.90",
    },
  ],
  highlights: [
    {
      title: "Autonomous Agent Workflows",
      metric: "94% tool accuracy",
      detail:
        "Built agentic pipelines with 94% autonomous tool-execution accuracy, cutting workflow completion time from 40 to 20 minutes.",
    },
    {
      title: "Private VPC Hybrid Architecture",
      metric: "AWS Bedrock + AgentCore",
      detail:
        "Integrated AWS Bedrock, AWS AgentCore, and self-hosted Amazon Ergo in a private AWS VPC with vector embeddings, hybrid retrieval, SQL querying, ClickHouse, and Metabase.",
    },
    {
      title: "Reliability & Observability",
      metric: "+45% reliability",
      detail:
        "Improved production reliability by 45% through continuous evaluation and tracing across 37 instrumented runs.",
    },
    {
      title: "InfoSec Automation & Delivery",
      metric: "500+ tickets / mo",
      detail:
        "Shipped an Information Security automation dashboard processing 500+ IT tickets monthly (saving 5 engineering hours weekly) with a 30-member Cloud & AI team at zero deployment rework.",
    },
  ],
};

export const flagshipProjects = [
  {
    id: "business-buddy",
    title: "Business Buddy",
    subtitle: "Multilingual, Multi-Agent, Voice-First Retail Business Agent",
    github: "https://github.com/Manushprajwal7",
    live: null,
    summary:
      "Multi-agent retail operator orchestrating 14 typed MCP tools across 6 external systems with cellular voice negotiation, multilingual Sarvam AI speech, Cashfree Payouts, and sandboxed execution.",
    metrics: [
      { value: "< 2.5s", label: "P99 at 500+ sessions" },
      { value: "99.9%", label: "Tool accuracy (1,000+ runs)" },
      { value: "22", label: "Languages via Sarvam AI" },
      { value: "92%", label: "Cellular call connect" },
    ],
    points: [
      "Connected 14 typed MCP tools across 6 external systems, sustaining P99 latency under 2.5s at 500+ concurrent agent sessions.",
      "Implemented Bolna agentic calling over the cellular network for autonomous supplier negotiation with 92% connection success and P95 voice latency under 1.5s.",
      "Enabled voice interaction in English, Hindi, Kannada, and 19 additional languages via Sarvam AI, paired with Cashfree Payouts and scheduled agents.",
      "Engineered a Prepare -> Approve -> Execute safety architecture with financial guardrails and a Daytona sandbox for isolated code execution.",
    ],
    stack: [
      "MCP",
      "Multi-Agent Systems",
      "Bolna Voice",
      "Sarvam AI",
      "Cashfree Payouts",
      "Daytona Sandbox",
    ],
  },
  {
    id: "atlas-bill",
    title: "Atlas Bill",
    subtitle: "Multi-Tenant Retail ERP Platform",
    github: "https://github.com/Manushprajwal7",
    live: null,
    summary:
      "Production cloud and native retail ERP serving 26 supermarkets across Karnataka and Tamil Nadu, sustaining high-concurrency PostgreSQL billing with row-level tenant isolation.",
    metrics: [
      { value: "INR 104K", label: "Revenue in 47 days" },
      { value: "INR 600K+", label: "Monthly transaction volume" },
      { value: "1,200+/m", label: "Req/min (<120ms P95 DB)" },
      { value: "99.95%", label: "Production uptime" },
    ],
    points: [
      "Onboarded 26 supermarkets and generated INR 104K in revenue within 47 days across billing, inventory synchronization, and audit workflows.",
      "Designed a multi-tenant PostgreSQL architecture sustaining 1,200+ requests/min with P95 query latency under 120ms and P99 under 250ms.",
      "Maintained 99.95% uptime over 3 months of live production operation, processing over INR 600K in monthly transaction value.",
      "Instrumented AWS CloudWatch observability achieving P95 API latency under 300ms, P99 under 600ms, and strict row-level data isolation.",
    ],
    stack: [
      "PostgreSQL",
      "Node.js",
      "Multi-Tenant RLS",
      "AWS CloudWatch",
      "Docker",
      "REST APIs",
    ],
  },
];

export const additionalProjects = [
  {
    title: "AWS CloudPilot",
    subtitle: "Agentic FinOps & Infrastructure Optimizer",
    description:
      "Analyzes AWS telemetry via CloudWatch and Prometheus to generate sandboxed Terraform right-sizing recommendations, identifying 30-40% estimated cloud cost savings with human approval gates.",
    image: "/aws-cloudpilot.png",
    github: "https://github.com/Manushprajwal7",
    live: null,
    metric: "30-40% cost reduction",
    stack: ["Terraform", "AWS SDK", "CloudWatch", "Prometheus", "Agentic AI"],
  },
  {
    title: "Student Hub",
    subtitle: "Microservice Campus Platform",
    description:
      "Domain-driven NestJS microservices architecture spanning jobs, issues, announcements, and resources using REST and Kafka event-driven pipelines for 1,300+ daily active users.",
    image: "/studenthub.png",
    github: "https://github.com/Manushprajwal7/student-hub-V2",
    live: "https://student-hub-mp.vercel.app/",
    metric: "1,300+ DAU",
    stack: ["NestJS", "Node.js", "PostgreSQL", "Kafka"],
  },
  {
    title: "Cement Mind AI",
    subtitle: "Industrial Telemetry & Quality Workbench",
    description:
      "AI operating workbench for raw material and logistics automation featuring real-time cement quality anomaly detection and automated kiln correction.",
    image: "/cementmind.png",
    github: "https://github.com/Manushprajwal7/cementmindAI",
    live: "https://cementmindai.vercel.app/",
    metric: "Google GenAI Top 4",
    stack: ["React", "Apache Kafka", "Machine Learning", "Telemetry"],
  },
  {
    title: "Secure Net",
    subtitle: "Real-Time Network Intrusion Detection",
    description:
      "Live packet inspection and automated threat blocking dashboard built on PyShark packet capture and ML anomaly scoring.",
    image: "/securenet.png",
    github: "https://github.com/Manushprajwal7/Secure-Net-?tab=readme-ov-file",
    live: null,
    metric: "Real-time IDS",
    stack: ["PyShark", "Machine Learning", "Threat Analytics", "Web Dashboard"],
  },
];

export const skillDomains = [
  {
    id: "ai-genai",
    name: "AI & GenAI Systems",
    summary: "Production enterprise RAG, multi-agent orchestration, and automated judge pipelines.",
    skills: [
      "Agentic AI",
      "RAG",
      "LangChain",
      "LangGraph",
      "AWS AgentCore",
      "AWS Bedrock",
      "LLM-as-a-Judge",
    ],
  },
  {
    id: "retrieval",
    name: "Retrieval & Evaluation",
    summary: "High-precision vector, lexical, and SQL retrieval measured with strict evaluation thresholds.",
    skills: [
      "Vector Search",
      "Embeddings",
      "Hybrid Retrieval",
      "Semantic Search",
      "SQL-based Retrieval",
    ],
  },
  {
    id: "backend",
    name: "Backend & APIs",
    summary: "High-throughput multi-tenant services, typed MCP tool servers, and microservice architecture.",
    skills: [
      "Python",
      "Node.js",
      "NestJS",
      "FastAPI",
      "RESTful APIs",
      "Distributed Systems",
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    summary: "Private VPC deployments, infrastructure as code, CI/CD pipelines, and observability.",
    skills: [
      "AWS",
      "Azure",
      "GCP",
      "VPC",
      "Docker",
      "Terraform",
      "CI/CD",
      "CloudWatch",
    ],
  },
  {
    id: "databases",
    name: "Databases & Analytics",
    summary: "OLTP relational isolation, columnar analytical storage, and vector indexing.",
    skills: [
      "PostgreSQL",
      "ClickHouse",
      "ChromaDB",
      "Supabase",
      "MongoDB",
      "Metabase",
      "SQL",
    ],
  },
  {
    id: "languages",
    name: "Programming Languages",
    summary: "Systems programming in C/C++, AI backends in Python, and full-stack TypeScript.",
    skills: ["Python", "C", "C++", "TypeScript", "JavaScript"],
  },
];

export const resumeHighlights = [
  {
    id: "hackathons",
    title: "7X Hackathon Winner",
    badge: "National & Inter-Collegiate",
    summary:
      "First place victories at TrueFoundry (INR 1,00,000), Emberground (Overall Winner), Databricks, Google Cloud, BNMIT, RNSIT, and Oxford.",
  },
  {
    id: "linux-kernel",
    title: "40+ Linux Kernel Contributions",
    badge: "fs subsystem",
    summary:
      "Contributed 40+ patches to the Linux kernel file systems (fs) subsystem, improving core operating system components.",
  },
  {
    id: "publications",
    title: "11X Research Publications",
    badge: "9 IEEE + 2 Journal",
    summary:
      "Published across AI and ML diagnostics (diabetes, cancer, cardiovascular, arthritis), blockchain, distributed systems, secure computing, and Verilog HDL.",
  },
  {
    id: "genai-india",
    title: "3rd Runner-Up, Google GenAI",
    badge: "278K+ developers",
    summary:
      "Selected among top 4 out of 4,457 prototypes and 278K+ developers across India at Google Cloud Gen AI Exchange.",
  },
];

export const educationList = [
  {
    institution: "The Oxford College of Engineering",
    degree: "B.E. in Computer Science and Engineering",
    period: "Sept 2023 - May 2027",
    score: "CGPA: 8.3/10",
    location: "Bengaluru, India",
  },
  {
    institution: "Alva's PU College, Moodubidri",
    degree: "Pre-University Course in PCMC",
    period: "2021 - 2023",
    score: "91.6%",
    location: "Moodubidri, India",
  },
];

export const achievementGallery = [
  {
    image: "/achivements/tf1.jpeg",
    title: "1st Place, TrueFoundry Hackathon 2026",
    organization: "TrueFoundry, OpenAI & AWS",
    description:
      "Secured 1st place and the INR 1,00,000 grand prize at the TrueFoundry Build Agents That Act Hackathon 2026.",
    tag: "INR 1,00,000 prize",
    category: "Hackathon",
    date: "2026",
    fit: "contain",
  },
  {
    image: "/achivements/tf2.jpeg",
    title: "Winning Stage, TrueFoundry Hackathon 2026",
    organization: "TrueFoundry, OpenAI & AWS",
    description:
      "On stage with the TrueFoundry leadership and fellow winners after taking 1st place in Build Agents That Act.",
    tag: "1st place",
    category: "Hackathon",
    date: "2026",
  },
  {
    image: "/achivements/emberground1.jpeg",
    title: "Overall Winner, Emberground Hackathon",
    organization: "Emberground & Startup School by iQue",
    description:
      "Awarded Overall Winner at the Emberground Hackathon, selected as the top project among all competing teams.",
    tag: "overall winner",
    category: "Hackathon",
    date: "2026",
  },
  {
    image: "/achivements/emberground2.jpeg",
    title: "Winning Team, Emberground Hackathon",
    organization: "Emberground & Startup School by iQue",
    description:
      "Celebrating the overall victory with team members after taking top honors at Emberground.",
    tag: "winner",
    category: "Hackathon",
    date: "2026",
  },
  {
    image: "/achivements/databricks-1.jpeg",
    title: "Winner, Databricks Hackathon",
    organization: "Databricks",
    description:
      "Secured 1st place at the Databricks Hackathon for our data and AI platform engineering solution.",
    tag: "1st place",
    category: "Hackathon",
    date: "2026",
    fit: "contain",
  },
  {
    image: "/achivements/databricks-2.jpeg",
    title: "Stage Moment, Databricks Hackathon",
    organization: "Databricks",
    description:
      "Celebrating on stage after being announced as the winning team of the Databricks Hackathon.",
    tag: "winner",
    category: "Hackathon",
    date: "2026",
    fit: "contain",
  },
  {
    image: "/achivements/achievement-4.jpg",
    title: "On Stage, Gen AI Exchange Hackathon",
    organization: "Google Cloud & Hack2skill",
    description:
      "Receiving the INR 50,000 prize on stage at the Google Cloud Gen AI Exchange Hackathon among 278K+ developers and 4,457 prototypes.",
    tag: "INR 50,000 prize",
    category: "Hackathon",
    date: "2025",
  },
  {
    image: "/achivements/achievement-3.jpg",
    title: "Trophy & Cheque, Gen AI Exchange Hackathon",
    organization: "Google Cloud & Hack2skill",
    description:
      "Holding the prize cheque and trophy as 3rd Runner-Up at the national Google Cloud Gen AI Exchange Hackathon.",
    tag: "trophy",
    category: "Hackathon",
    date: "2025",
    objectPosition: "50% 15%",
  },
  {
    image: "/achivements/achievement-2.jpg",
    title: "1st Place, HackSetu at TATVA'26",
    organization: "BNM Institute of Technology",
    description:
      "Secured First Place in HackSetu (Theme 2) at TATVA'26 inter-collegiate techno-cultural fest.",
    tag: "1st place",
    category: "Hackathon",
    date: "2026",
  },
  {
    image: "/achivements/achievement-5.jpg",
    title: "2nd Place, Innovatrium at LUMINUS 2026",
    organization: "RNS Institute of Technology",
    description:
      "Awarded 2nd Place in Innovatrium at LUMINUS 2026, a national-level intercollegiate tech fest.",
    tag: "2nd place",
    category: "Tech Fest",
    date: "2026",
  },
  {
    image: "/achivements/achievement-1.png",
    title: "3rd Runner-Up Certificate, Gen AI Exchange",
    organization: "Google Cloud & Hack2skill",
    description:
      "Recognized as 3rd Runner-Up for Optimizing Cement Operations with Generative AI on Google Cloud.",
    tag: "top 4",
    category: "Hackathon",
    date: "2025",
  },
  {
    image: "/achivements/oxford-certificate.jpeg",
    title: "Oxford Blockchain Hackathon Certificate",
    organization: "University of Oxford",
    description:
      "Awarded University of Oxford certificate after winning a Blockchain Hackathon among 232 participating students.",
    tag: "certificate",
    category: "Certification",
    date: "2026",
  },
  {
    image: "/achivements/internship_certificate.jpeg",
    title: "Research Intern, ML & Photonic Biosensors",
    organization: "IEEE Photonics Society, Bengaluru",
    description:
      "Achieved 90.03% diabetes-detection accuracy and reduced biosensor signal noise by 40%, presenting findings at INDIACom 2024 and IEEE ICCCNP 2025.",
    tag: "internship",
    category: "Certification",
    date: "Oct 2023 - Jan 2024",
  },
];
