import {
  Code2,
  Brain,
  Layers,
  Cpu,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  PW_CERT_IMG,
  COURSERA1_CERT_IMG,
  COURSERA2_CERT_IMG,
  UNSTOP_CERT_IMG,
  TCS_CERT_IMG,
} from "./certificatesAssets";

export const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`;
export const RESUME_FILENAME = "Ayush_Kumar_Resume.pdf";

export const PROFILE = {
  name: "Ayush Kumar",
  monogram: "AK",
  positioning: "AI/ML & FULL-STACK DEVELOPMENT",
  headline: {
    lead: "Building",
    accent: "Intelligent Systems",
    end: "That Solve Real-World Problems.",
  },
  intro:
    "B.Tech Computer Science student (9.2/10 CGPA) who has built 3 full-stack and AI-driven projects using Python, FastAPI, React.js and Next.js, seeking an AI/ML or Full-Stack Development internship.",
  availability: "Seeking AI/ML or Full-Stack Development Internships",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "vermaayush84300@gmail.com",
  phone: "+91 9956625995",
  github: "https://github.com/vermaayush84300-alt",
  linkedin: "https://www.linkedin.com/in/ayush-kumar-15a04a401/",
  degreeShort: "B.Tech CSE · ABES Engineering College",
  cgpa: "9.2 / 10.0",
  ygpa: "9.31 (46/46 Credits)",
  heroSpecializations: [
    "Python",
    "FastAPI",
    "React.js / Next.js",
    "TypeScript",
    "PyTorch & Scikit-learn",
    "Google Earth Engine",
    "C++ (DSA)",
  ],
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/* Strictly 4 sections matching the reference Technical Arsenal layout */
export const SKILL_CATEGORIES = [
  {
    id: "languages",
    title: "Core Languages",
    accent: "cyan",
    icon: Code2,
    items: [
      { name: "Python", detail: "AI & FastAPI" },
      { name: "C++ (DSA, OOP)", detail: "100+ Solved" },
      { name: "JavaScript / TS", detail: "React & Next.js" },
      { name: "SQL / C", detail: "DBMS & Core" },
    ],
  },
  {
    id: "ai-geospatial",
    title: "AI & Geospatial",
    accent: "violet",
    icon: Brain,
    items: [
      { name: "PyTorch & Scikit-learn", detail: "ML Models" },
      { name: "Google Earth Engine", detail: "Satellite Data" },
      { name: "Sentinel-2 / Leaflet.js", detail: "GIS & Crop Health" },
      { name: "OpenCV / NumPy / Pandas", detail: "Vision & Data" },
    ],
  },
  {
    id: "web",
    title: "Full-Stack Web",
    accent: "emerald",
    icon: Layers,
    items: [
      { name: "React.js & Next.js", detail: "Frontend UI" },
      { name: "FastAPI", detail: "REST APIs" },
      { name: "Node.js & Express.js", detail: "Backend" },
      { name: "Tailwind CSS / Three.js", detail: "Responsive & 3D" },
    ],
  },
  {
    id: "systems-tools",
    title: "Data, Cloud & Tools",
    accent: "amber",
    icon: Cpu,
    items: [
      { name: "MongoDB / MySQL / SQLite", detail: "Databases" },
      { name: "Google Cloud (GCP)", detail: "Cloud Platform" },
      { name: "Git / GitHub / Postman", detail: "Workflow & APIs" },
      { name: "Power BI / Jupyter / Colab", detail: "Analytics & ML" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "agrisentinel",
    category: "AI & Geospatial System",
    categoryAccent: "emerald",
    status: "Sentinel-2 & GEE Pipeline",
    name: "AgriSentinel: AI-Powered Agricultural Monitoring System",
    summary:
      "Satellite-driven crop monitoring pipeline leveraging Sentinel-2 imagery and Google Earth Engine to assess crop health, backed by Python and FastAPI REST APIs serving geospatial insights to an interactive React.js dashboard.",
    pipeline: "Sentinel-2 Imagery + GEE -> FastAPI REST APIs -> React.js GIS Dashboard",
    stack: ["React.js", "Python", "FastAPI", "Sentinel-2", "Google Earth Engine"],
    live: "https://agri-sentinel-peach.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/AgriSentinel",
    previewImage: `${import.meta.env.BASE_URL}projects/agrisentinel-preview.jpg`,
  },
  {
    id: "startuppilot-ai",
    category: "Multi-Agent AI Platform",
    categoryAccent: "cyan",
    status: "4 Specialized AI Agents",
    name: "StartupPilot AI: Multi-Agent Startup Planning Assistant",
    summary:
      "FastAPI-powered multi-agent system that transforms startup ideas into structured business plans across 4 planning domains—market research, competitor analysis, financial planning, and risk assessment—through an interactive Next.js dashboard.",
    pipeline: "4 Planning Agents (Market | Competitor | Finance | Risk) -> Pitch & Roadmap UI",
    stack: ["Python", "FastAPI", "Next.js", "Multi-Agent AI", "REST APIs"],
    live: "https://backend-ashen-one-tavu743kdx.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/venturepilotAi",
    previewImage: `${import.meta.env.BASE_URL}projects/startuppilot-preview.jpg`,
  },
  {
    id: "opencrewbot",
    category: "Multi-Agent Orchestration",
    categoryAccent: "violet",
    status: "8 Agents · DAG Workflows",
    name: "OpenCrewBot 2.0: Multi-Agent AI Workforce Platform",
    summary:
      "Full-stack AI workforce platform built with Next.js, TypeScript, Python, and FastAPI, integrating 8 specialized AI agents via OpenRouter API with DAG-based dependency management, human approval workflows, and conversation history tracking.",
    pipeline: "OpenRouter (8 Agents) -> DAG Task Dependencies + Human Approval -> SQLite / REST",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "SQLite",
      "OpenRouter",
    ],
    live: "https://chatbot-project-jet.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/chatbot_project",
    previewImage: `${import.meta.env.BASE_URL}projects/opencrewbot-preview.jpg`,
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Competitive Programming",
    metric: "100+ DSA Problems · CodeChef 50 Days",
    detail:
      "Solved 100+ C++ DSA problems on LeetCode and CodeChef and earned the CodeChef 50 Days Badge.",
  },
  {
    title: "Hackathon Projects",
    metric: "2 Hackathons · 4-Member Teams",
    detail:
      "Developed a quantum computing disease analyzer and a policy analyzer with problem prediction in 4-member teams at 2 hackathons.",
  },
  {
    title: "Campus Ambassador",
    metric: "Campuscrew",
    detail:
      "Promoted Campuscrew programs to fellow students on campus as a selected Campus Ambassador.",
  },
  {
    title: "Public GitHub Repositories",
    metric: "3 Projects · DSA Practice",
    detail:
      "Maintain public GitHub repositories for 3 projects and C++ DSA practice, pushing updates with every new build.",
  },
];

export const CERTIFICATES = [
  {
    title: "AI Essentials & Prompt Essentials",
    issuer: "Coursera",
    badge: "Certificate",
    description: "Completed AI Essentials and Prompt Essentials.",
    image: COURSERA1_CERT_IMG,
    image2: COURSERA2_CERT_IMG,
  },
  {
    title: "Introduction to AI and Cybersecurity",
    issuer: "TCS iON",
    badge: "Certificate",
    description: "Completed the Introduction to AI and Cybersecurity course.",
    image: TCS_CERT_IMG,
  },
  {
    title: "React Basic to Advance & How to Use Antigravity",
    issuer: "PW Skills",
    badge: "Certificate",
    description: "Completed React Basic to Advance and How to Use Antigravity.",
    image: PW_CERT_IMG,
  },
  {
    title: "Programming in C++",
    issuer: "Infosys Springboard",
    badge: "Certificate",
    description: "Completed Programming in C++.",
    image: `${import.meta.env.BASE_URL}certificates/infosys-cpp.png`,
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    title: "Power BI Training",
    issuer: "Microsoft · TAI Infotech",
    badge: "Training",
    description: "Completed Microsoft Power BI Data Analyst PL-300 training.",
    image: `${import.meta.env.BASE_URL}certificates/powerbi-pl300.jpg`,
  },
  {
    title: "Quiz Certification",
    issuer: "Campuscrew",
    badge: "Certificate",
    description: "Completed the Campuscrew quiz certification.",
    image: UNSTOP_CERT_IMG,
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "ABES Engineering College, AKTU · Ghaziabad, India",
    period: "2025 – 2029 (Expected)",
    status: "CGPA: 9.2 / 10 · 1st Year YGPA: 9.31 (46/46 Credits)",
    detail:
      "Coursework: Data Structures & Algorithms in C++, OOP, Database Management Systems, Linear Algebra, Probability & Statistics, Machine Learning Foundations, Discrete Mathematics.",
  },
];

export const SOCIALS = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/vermaayush84300-alt",
    handle: "github.com/vermaayush84300-alt",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ayush-kumar-15a04a401/",
    handle: "linkedin.com/in/ayush-kumar-15a04a401",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:vermaayush84300@gmail.com",
    handle: "vermaayush84300@gmail.com",
  },
];
