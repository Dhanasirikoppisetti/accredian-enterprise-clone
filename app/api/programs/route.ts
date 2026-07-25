import { NextResponse } from "next/server";

export interface ProgramItem {
  id: string;
  category: "genai" | "datascience" | "product" | "leadership";
  title: string;
  subtitle: string;
  duration: string;
  format: string;
  targetAudience: string;
  universityPartner?: string;
  skills: string[];
  keyHighlights: string[];
  gradient: string;
}

const programsData: ProgramItem[] = [
  {
    id: "genai-executive",
    category: "genai",
    title: "Executive Program in Generative AI & Large Language Models",
    subtitle: "Build, deploy, and scale production-ready GenAI architectures and custom RAG agents.",
    duration: "4 Months (Weekend Batches)",
    format: "Live Interactive + Hands-on Sandbox Labs",
    targetAudience: "Software Engineers, AI Architects, Engineering Managers",
    universityPartner: "IIT / Partner Executive Cert",
    skills: ["LLM Fine-Tuning", "RAG Systems", "LangChain & LlamaIndex", "AI Agentic Workflows", "Vector DBs"],
    keyHighlights: [
      "Enterprise LLM Architecture & Token Optimization",
      "Deploy custom AI Assistants with Privacy & SSO",
      "Capstone Project: Solve an internal company workflow challenge",
    ],
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    id: "genai-leaders",
    category: "genai",
    title: "AI Strategy & Transformation for Enterprise Leaders",
    subtitle: "Empower business leaders to identify high-ROI AI use cases and govern enterprise AI adoption.",
    duration: "2 Months",
    format: "Executive Masterclasses + Case Workshops",
    targetAudience: "CXOs, VPs, Directors & Product Heads",
    universityPartner: "Executive Education Board",
    skills: ["AI ROI Valuation", "Enterprise AI Governance", "Build vs Buy AI Strategy", "Ethics & Security"],
    keyHighlights: [
      "Frameworks for AI Opportunity Discovery",
      "Cost-benefit analysis of Open Source vs Proprietary Models",
      "Peer networking with Fortune 500 tech executives",
    ],
    gradient: "from-indigo-600 to-purple-600",
  },
  {
    id: "ds-advanced",
    category: "datascience",
    title: "Enterprise Data Science & Predictive Analytics",
    subtitle: "Transform raw organizational data into predictive insights with ML pipelines and MLOps.",
    duration: "6 Months",
    format: "Live Online + Corporate Mentorship",
    targetAudience: "Data Analysts, BI Engineers, Developers",
    universityPartner: "Premier Tech Institute",
    skills: ["Python", "Feature Engineering", "MLOps & MLflow", "Scikit-Learn", "Model Monitoring"],
    keyHighlights: [
      "Automated ML Pipelines for Production Systems",
      "Real-world datasets from Banking, Healthcare, and Retail",
      "Dedicated 1-on-1 industry mentor guidance",
    ],
    gradient: "from-cyan-600 to-blue-600",
  },
  {
    id: "ai-product",
    category: "product",
    title: "Executive Certificate in AI Product Management",
    subtitle: "Bridge the gap between AI tech stack capabilities and user-centric business solutions.",
    duration: "3 Months",
    format: "Weekend Workshops + Case Studies",
    targetAudience: "Product Managers, Tech Leads, Innovation Heads",
    universityPartner: "Executive Management Partner",
    skills: ["AI Product Lifecycle", "Prompt Engineering for PMs", "UX for AI", "Metrics & Retention"],
    keyHighlights: [
      "Designing AI-first user experiences & fallback flows",
      "Product requirement docs (PRD) tailored for ML/LLMs",
      "Live teardowns of industry leading AI SaaS products",
    ],
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    id: "tech-leadership",
    category: "leadership",
    title: "Executive Tech Leadership & Digital Transformation",
    subtitle: "Develop strategic agility to lead engineering teams through cloud, AI, and digital shifts.",
    duration: "5 Months",
    format: "Hybrid / Live Executive Cohort",
    targetAudience: "Senior Managers, CTOs, VPs of Product",
    universityPartner: "Top Management Institute",
    skills: ["Digital Strategy", "Agile at Scale", "Cloud Native Tech", "Tech Talent Upskilling"],
    keyHighlights: [
      "Leading cross-functional digital initiatives",
      "Building high-retention engineering cultures",
      "Exclusive C-level Fireside Discussions",
    ],
    gradient: "from-violet-600 to-purple-700",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  if (category && category !== "all") {
    const filtered = programsData.filter((p) => p.category === category);
    return NextResponse.json({ programs: filtered });
  }

  return NextResponse.json({ programs: programsData });
}
