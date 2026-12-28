import {
  Code2,
  Brain,
  Database,
  Layout,
  Wrench,
  BookOpen,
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
  positioning: "AI/ML & SOFTWARE DEVELOPMENT",
  headline: { lead: "Building", accent: "Intelligent Systems", end: "That Solve Real-World Problems." },
  intro:
    "B.Tech Computer Science student (9.2/10 CGPA) who has built 3 full-stack and AI-driven projects using Python, FastAPI, React.js and Next.js, seeking an AI/ML or Software Development internship.",
  availability: "Seeking AI/ML or Software Development Internships",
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
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "// 01 · ABOUT",
  title: "Building applications with AI, geospatial data and web technologies.",
  paragraphs: [
    "I am a second-year Computer Science and Engineering undergraduate at ABES Engineering College (AKTU, Ghaziabad), with a 9.2/10 CGPA and a first-year YGPA of 9.31 across 46/46 credits. My coursework includes DSA in C++, OOP, DBMS, linear algebra, probability and statistics, machine learning foundations, and discrete mathematics.",
    "My projects include AgriSentinel for satellite crop monitoring, StartupPilot AI for business planning and OpenCrewBot 2.0 for multi-agent task orchestration.",
    "I use Python, FastAPI, React.js and Next.js to build applications. I have solved 100+ C++ DSA problems on LeetCode and CodeChef and earned the CodeChef 50 Days Badge. I am seeking an AI/ML or Software Development internship.",
  ],
  profileCard: {
    code: "PROFILE.TELEMETRY",
    heading: "Technical Focus & Trajectory",
    items: [
      {
        label: "Technical Interests",
        value:
          "Applied machine learning, multi-agent systems, geospatial analysis, and full-stack web development.",
      },
      {
        label: "Project Technologies",
        value:
          "Machine learning with PyTorch and Scikit-learn, FastAPI services, React.js and Next.js dashboards, and C++ DSA practice.",
      },
      {
        label: "Professional Goals",
        value:
          "Contributing as an AI/ML or Software Development intern building practical applications.",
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
    items: ["Python", "C++", "C", "JavaScript", "SQL"],
  },
  {
    number: "02",
    id: "web",
    title: "Web Development",
    icon: Layout,
    items: [
      "React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "FastAPI",
      "REST APIs", "HTML5", "CSS3", "Tailwind CSS", "Three.js",
    ],
  },
  {
    number: "03",
    id: "databases-cloud",
    title: "Databases & Cloud",
    icon: Database,
    items: ["MongoDB", "MySQL", "SQLite", "Google Cloud Platform (GCP)"],
  },
  {
    number: "04",
    id: "ai-geospatial",
    title: "AI & Geospatial",
    icon: Brain,
    items: [
      "Google Earth Engine", "Leaflet.js (GIS)", "Sentinel-2", "NumPy", "Pandas",
      "Scikit-learn", "PyTorch", "OpenCV", "Matplotlib",
    ],
  },
  {
    number: "05",
    id: "tools",
    title: "Tools & Technologies",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Postman", "Jupyter Notebook", "Google Colab", "Power BI"],
  },
  {
    number: "06",
    id: "fundamentals",
    title: "Core Fundamentals",
    icon: BookOpen,
    items: ["DSA", "Two Pointers", "Sliding Window", "Graphs", "Trees", "Dynamic Programming", "OOP", "DBMS", "Machine Learning"],
  },
];

export const PROJECTS = [
  {
    id: "agrisentinel",
    index: "PROJECT 01",
    category: "AI & Geospatial System",
    name: "AgriSentinel",
    subtitle: "AI-Powered Agricultural Monitoring System",
    status: "Geospatial Monitoring",
    summary:
      "A satellite-driven crop monitoring platform that uses Sentinel-2 imagery and Google Earth Engine to assess crop health.",
    highlights: [
      "Implemented geospatial data processing workflows and interactive maps for satellite-derived agricultural insights.",
      "Built Python and FastAPI REST APIs to process and serve satellite data to the React.js frontend.",
      "Designed React.js dashboards that present geospatial results for data-driven farming decisions.",
    ],
    modules: [
      {
        tag: "SENTINEL-2",
        title: "Satellite imagery",
        detail: "Processes Sentinel-2 imagery with Google Earth Engine to assess crop health.",
      },
      {
        tag: "GEE",
        title: "Geospatial analysis",
        detail: "Prepares geospatial data and crop health insights for interactive maps.",
      },
      {
        tag: "FASTAPI + REACT",
        title: "Crop dashboard",
        detail: "Serves processed satellite data to a React.js dashboard and interactive map.",
      },
    ],
    stack: ["React.js", "Python", "FastAPI", "Sentinel-2", "Google Earth Engine"],
    live: "https://agri-sentinel-peach.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/AgriSentinel",
  },
  {
    id: "startuppilot-ai",
    index: "PROJECT 02",
    category: "Multi-Agent AI Platform",
    name: "StartupPilot AI",
    subtitle: "Multi-Agent Startup Planning Assistant",
    status: "Multi-Agent System",
    summary:
      "A FastAPI-powered multi-agent system that transforms startup ideas into structured business plans using 4 specialized AI agents.",
    highlights: [
      "Defined agent workflows across 4 planning domains: market research, competitor analysis, financial planning, and risk assessment.",
      "Built a Python and FastAPI backend orchestrating specialized multi-agent workflows.",
      "Delivered a Next.js dashboard that generates 3 key outputs: financial projections, investor pitch decks, and execution roadmaps.",
    ],
    modules: [
      {
        tag: "AGENTS 01–02",
        title: "Market & competitors",
        detail: "Researches the target market and analyzes the competitive landscape.",
      },
      {
        tag: "AGENTS 03–04",
        title: "Finance & risk",
        detail: "Develops financial projections and evaluates early-stage business risks.",
      },
      {
        tag: "NEXT.JS",
        title: "Planning outputs",
        detail: "Presents financial projections, investor pitch decks, and execution roadmaps.",
      },
    ],
    stack: ["Python", "FastAPI", "Next.js"],
    live: "https://backend-ashen-one-tavu743kdx.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/venturepilotAi",
  },
  {
    id: "opencrewbot",
    index: "PROJECT 03",
    category: "Multi-Agent AI Platform",
    name: "OpenCrewBot 2.0",
    subtitle: "Multi-Agent AI Workforce Platform",
    status: "Multi-Agent Orchestration",
    summary:
      "A full-stack AI workforce platform with eight specialized agents, task orchestration and human approval workflows.",
    highlights: [
      "Developed a Next.js and TypeScript frontend with a Python and FastAPI backend integrating eight specialized AI agents.",
      "Implemented OpenRouter integration, DAG based task dependencies and human approval workflows.",
      "Connected the frontend to REST APIs to display agent responses, track execution and manage conversation history.",
    ],
    modules: [
      {
        tag: "AI AGENTS",
        title: "Agent workforce",
        detail: "Coordinates eight specialized agents through OpenRouter.",
      },
      {
        tag: "ORCHESTRATION",
        title: "Task dependencies",
        detail: "Manages task dependencies and human approval workflows.",
      },
      {
        tag: "NEXT.JS + FASTAPI",
        title: "Conversation dashboard",
        detail: "Displays agent responses, task execution and conversation history.",
      },
    ],
    stack: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "Tailwind CSS", "SQLite", "OpenRouter", "REST APIs", "Vercel", "Render"],
    live: "https://chatbot-project-jet.vercel.app/",
    github: "https://github.com/vermaayush84300-alt/chatbot_project",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Competitive Programming",
    metric: "100+ DSA Problems · CodeChef 50 Days",
    detail: "Solved 100+ C++ DSA problems on LeetCode and CodeChef and earned the CodeChef 50 Days Badge.",
  },
  {
    title: "Hackathon Projects",
    metric: "2 Hackathons · 4-Member Teams",
    detail: "Developed a quantum computing disease analyzer and a policy analyzer with problem prediction in 4-member teams at 2 hackathons.",
  },
  {
    title: "Campus Ambassador",
    metric: "Campuscrew",
    detail: "Promoted Campuscrew programs to fellow students on campus as a selected Campus Ambassador.",
  },
  {
    title: "Public GitHub Repositories",
    metric: "3 Projects · DSA Practice",
    detail: "Maintain public GitHub repositories for 3 projects and C++ DSA practice, pushing updates with every new build.",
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
    detail: "Coursework: Data Structures and Algorithms in C++, OOP, Database Management Systems, Linear Algebra, Probability and Statistics, Machine Learning Foundations, and Discrete Mathematics.",
  },
  {
    degree: "Secondary Education (Class X), UP Board",
    school: "Bal Guide Inter College · Lucknow, India",
    period: "2023",
    status: "92.00%",
    detail: "",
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
