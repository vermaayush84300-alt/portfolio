import {
  Code2,
  Brain,
  Database,
  Server,
  Layout,
  Wrench,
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
  positioning: "AI/ML DEVELOPER | FULL-STACK DEVELOPER",
  headline: "Building Intelligent Systems That Solve Real-World Problems.",
  intro:
    "I develop intelligent applications using Artificial Intelligence, Machine Learning, Python and modern web technologies, transforming technical ideas into practical software solutions.",
  availability: "Open to AI/ML & Full-Stack Internships",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "vermaayush84300@gmail.com",
  phone: "+91 9956625995",
  github: "https://github.com/vermaayush84300-alt",
  linkedin: "https://www.linkedin.com/in/ayush-kumar-15a04a401/",
  degreeShort: "B.Tech CSE (AI & ML) · ABES Engineering College",
  cgpa: "9.2 / 10.0",
  ygpa: "9.31 (46/46 Credits)",
  heroSpecializations: [
    "Python",
    "FastAPI",
    "React.js / Next.js",
    "PyTorch & Scikit-learn",
    "Google Earth Engine",
    "C++ (DSA)",
  ],
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "// 01 · ABOUT",
  title: "Engineering applied AI and full-stack software from the ground up.",
  paragraphs: [
    "I am a Computer Science and Engineering undergraduate at ABES Engineering College (AKTU, Ghaziabad) with a 9.2/10 CGPA (1st Year YGPA: 9.31 across 46/46 credits). My academic grounding spans Data Structures and Algorithms in C++, Object-Oriented Programming, Database Management Systems, Linear Algebra, Probability & Statistics, and Machine Learning Foundations.",
    "My core interest lies in Artificial Intelligence and Machine Learning—specifically building applied ML pipelines, multi-agent AI workflows, and satellite-based geospatial analysis systems that address tangible domain challenges.",
    "On the software engineering side, I pair Python and FastAPI backends with React.js and Next.js interfaces, prioritizing clean system architecture, reliable RESTful APIs, and responsive, accessible user experiences.",
  ],
  profileCard: {
    code: "PROFILE.TELEMETRY",
    heading: "Technical Focus & Trajectory",
    items: [
      {
        label: "Technical Interests",
        value:
          "Applied Machine Learning, Multi-Agent AI Systems, Satellite Geospatial Analytics, and Full-Stack Web Architecture.",
      },
      {
        label: "Current Learning Focus",
        value:
          "PyTorch & Scikit-learn model workflows, FastAPI backend orchestration, Next.js dashboards, and C++ DSA problem solving on CodeChef & LeetCode.",
      },
      {
        label: "Professional Goals",
        value:
          "Contributing as an AI/ML or Full-Stack Engineering intern to build scalable, data-driven intelligent software products.",
      },
    ],
  },
};

export const SKILL_CATEGORIES = [
  {
    number: "01",
    id: "languages",
    title: "Programming Languages",
    icon: Code2,
    items: ["Python", "C++ (DSA, OOP)", "C", "JavaScript", "SQL"],
  },
  {
    number: "02",
    id: "ai-ml",
    title: "Artificial Intelligence and Machine Learning",
    icon: Brain,
    items: [
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "Google Earth Engine",
      "Sentinel-2 Imagery",
      "Multi-Agent AI Workflows",
      "Prompt Engineering",
    ],
  },
  {
    number: "03",
    id: "data-science",
    title: "Data Science",
    icon: Database,
    items: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Geospatial Data Processing",
      "Power BI",
      "Probability & Statistics",
    ],
  },
  {
    number: "04",
    id: "backend",
    title: "Backend Development",
    icon: Server,
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    number: "05",
    id: "frontend",
    title: "Frontend Development",
    icon: Layout,
    items: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI",
    ],
  },
  {
    number: "06",
    id: "tools",
    title: "Tools and Technologies",
    icon: Wrench,
    items: [
      "Git",
      "GitHub",
      "Google Cloud Platform (GCP)",
      "VS Code",
      "Postman",
      "Jupyter Notebook",
      "Google Colab",
      "Vite",
    ],
  },
];

export const PROJECTS = [
  {
    id: "startuppilot-ai",
    index: "PROJECT 01",
    category: "Multi-Agent AI Platform",
    name: "StartupPilot AI",
    subtitle: "AI-Powered Startup Planning Platform",
    status: "Active Development",
    summary:
      "An AI-powered platform that transforms raw startup ideas into structured business plans through coordinated, specialized AI agents.",
    highlights: [
      "Designing multi-agent workflows for market research, competitor analysis, financial planning, and business risk assessment.",
      "Building an interactive Next.js dashboard to generate startup insights, financial projections, investor pitch decks, and execution roadmaps.",
      "Orchestrating Python and FastAPI backend services to route structured prompts and agent outputs reliably.",
    ],
    modules: [
      {
        title: "Market & Competitor Agent",
        detail: "Synthesizes target market framing, positioning, and competitive landscape analysis.",
      },
      {
        title: "Financial & Risk Agent",
        detail: "Produces structured financial projection outlines and early-stage risk assessments.",
      },
      {
        title: "Pitch & Roadmap Generator",
        detail: "Compiles insights into investor-ready pitch deck structures and execution timelines.",
      },
    ],
    stack: ["Python", "FastAPI", "Next.js", "Multi-Agent AI", "RESTful APIs"],
    live: "https://backend-ashen-one-tavu743kdx.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/venturepilotAi",
    previewType: "startuppilot",
  },
  {
    id: "agrisentinel",
    index: "PROJECT 02",
    category: "AI & Geospatial System",
    name: "AgriSentinel",
    subtitle: "AI-Powered Smart Agriculture Monitoring System",
    status: "Satellite Pipeline Built",
    summary:
      "A satellite-based agricultural monitoring platform leveraging Sentinel-2 imagery and Google Earth Engine for data-driven crop health analysis.",
    highlights: [
      "Integrated geospatial data processing workflows and interactive maps to visualize satellite-derived agricultural insights.",
      "Includes a dedicated Drought and Vegetation Stress Detection module inside AgriSentinel for monitoring crop stress signals.",
      "Built RESTful APIs using Python and FastAPI to process and serve satellite data to interactive React.js dashboards.",
    ],
    modules: [
      {
        title: "Drought & Vegetation Stress Detection Module",
        detail:
          "Core analytical module within AgriSentinel evaluating satellite vegetation and moisture stress indicators across monitored farmland.",
      },
      {
        title: "Sentinel-2 & Google Earth Engine Pipeline",
        detail:
          "Ingests and processes multispectral satellite imagery through geospatial workflows.",
      },
      {
        title: "FastAPI & React.js Monitoring Dashboard",
        detail:
          "Serves processed geospatial layers over RESTful APIs to an interactive map and dashboard interface.",
      },
    ],
    stack: [
      "React.js",
      "Python",
      "FastAPI",
      "Sentinel-2",
      "Google Earth Engine",
    ],
    live: "https://agri-sentinel-peach.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/AgriSentinel",
    previewType: "agrisentinel",
  },
];

export const RESEARCH_AREAS = [
  {
    code: "RES.01",
    title: "Satellite Vegetation & Drought Stress Analysis",
    context: "Module within AgriSentinel",
    summary:
      "Applying Sentinel-2 multispectral imagery and Google Earth Engine geospatial processing workflows to detect crop health anomalies, drought indicators, and vegetation stress patterns.",
    tags: ["Sentinel-2", "Google Earth Engine", "Python", "Geospatial ML"],
  },
  {
    code: "RES.02",
    title: "Multi-Agent Task Decomposition & Orchestration",
    context: "Architecture of StartupPilot AI",
    summary:
      "Structuring specialized AI agent workflows across sequential and parallel reasoning stages—market research, competitor synthesis, financial planning, and risk analysis—backed by FastAPI.",
    tags: ["Multi-Agent AI", "Prompt Engineering", "FastAPI", "Next.js"],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Competitive Programming (C++)",
    metric: "100+ Problems · 50 Days Badge",
    detail:
      "Active on CodeChef and LeetCode, solving algorithmic problems in C++ and competing regularly in contests to sharpen Data Structures & Algorithms.",
  },
  {
    title: "Hackathons & Technical Quizzes",
    metric: "National & College Level",
    detail:
      "Participated in national and college-level hackathons and AI quizzes, collaborating in engineering teams on real-world problem statements.",
  },
  {
    title: "Open Source & GitHub Practice",
    metric: "Continuous Engineering Log",
    detail:
      "Maintain public GitHub repositories spanning full-stack web builds, AI/ML experiments, and C++ DSA implementations.",
  },
];

export const CERTIFICATES = [
  {
    title: "AWS Academy Graduate — Machine Learning Foundations",
    issuer: "AWS Academy",
    year: "Nov 2026",
    badge: "20 Hours · Credly Badge",
    description:
      "Completed 20 hours of AWS Academy Machine Learning Foundations training covering core machine learning workflows, model evaluation, and cloud ML concepts.",
    image: `${import.meta.env.BASE_URL}certificates/aws-ml-foundations.png`,
    verifyUrl: "https://www.credly.com/go/TvOj5ue5",
  },
  {
    title: "AI Essentials & Prompting Essentials",
    issuer: "Coursera · Google Career Certificates",
    year: "2026",
    badge: "Verified Certificate",
    description:
      "Foundations of generative AI, large language models, structured prompt engineering methodologies, and applying AI to software workflows.",
    image: COURSERA1_CERT_IMG,
    image2: COURSERA2_CERT_IMG,
  },
  {
    title: "Microsoft Power BI Data Analyst PL-300",
    issuer: "TAI Infotech · ABES Engineering College",
    year: "Sep 2026",
    badge: "Verified Certificate",
    description:
      "Completed Microsoft Power BI Data Analyst PL-300 training covering data modeling, visual analytics dashboards, and business intelligence reporting (ID: TAI/2026/1078).",
    image: `${import.meta.env.BASE_URL}certificates/powerbi-pl300.jpg`,
  },
  {
    title: "Programming Using C++",
    issuer: "Infosys Springboard",
    year: "Nov 2026",
    badge: "Verified Certificate",
    description:
      "Structured C++ programming, object-oriented principles, memory handling, and algorithmic problem solving.",
    image: `${import.meta.env.BASE_URL}certificates/infosys-cpp.png`,
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    title: "TCS iON Career Edge — Young Professional",
    issuer: "TCS iON · Tata Consultancy Services",
    year: "Sep 2026",
    badge: "Verified Certificate",
    description:
      "Covers IT foundational skills, overview of Artificial Intelligence, communication, presentation, and career readiness (Cert ID: 240640-29844900-1016).",
    image: `${import.meta.env.BASE_URL}certificates/tcs-ion-career-edge.png`,
  },
  {
    title: "Introduction to AI & Cybersecurity",
    issuer: "TCS iON · AI for All Initiative",
    year: "2026",
    badge: "Verified Certificate",
    description:
      "Core AI awareness, cybersecurity best practices, secure coding principles, data protection, and enterprise AI safety standards.",
    image: TCS_CERT_IMG,
  },
  {
    title: "React.js — Basics to Advance & Antigravity",
    issuer: "Physics Wallah (PW Skills)",
    year: "2026",
    badge: "Verified Certificate",
    description:
      "Component architecture, hooks, state management, routing, API consumption, and modern React application development.",
    image: PW_CERT_IMG,
  },
  {
    title: "QuizOff 2026 — AI Quiz Certification",
    issuer: "Unstop · CampusCrew",
    year: "2026",
    badge: "National Level",
    description:
      "Demonstrated strong command of artificial intelligence concepts, algorithmic problem solving, and technical fundamentals.",
    image: UNSTOP_CERT_IMG,
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering (AI & ML)",
    school: "ABES Engineering College, AKTU · Ghaziabad, Uttar Pradesh",
    period: "2025 – 2029 (Expected)",
    status: "CGPA: 9.2 / 10.0 · 1st Year YGPA: 9.31 (46/46 Credits)",
    detail:
      "Relevant Coursework: Data Structures & Algorithms in C++, Object-Oriented Programming, Database Management Systems, Linear Algebra, Probability & Statistics, Machine Learning Foundations, Discrete Mathematics.",
  },
  {
    degree: "Higher Secondary Education (PCM)",
    school: "Bal Guide Inter College · Gosaiganj, Lucknow, Uttar Pradesh",
    period: "2023 – 2025",
    status: "Completed",
    detail:
      "Foundation in Physics, Chemistry, Mathematics, and Computer Science with emphasis on analytical problem-solving.",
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
