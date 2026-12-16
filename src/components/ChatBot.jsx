import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Send, X } from "lucide-react";
import { PROFILE, RESUME_URL } from "../data/portfolioData";

const QUICK_PROMPTS = [
  "Show me your projects",
  "What are your AI/ML skills?",
  "Tell me about your education",
  "How can I contact you?",
];

function buildBotReply(rawText) {
  const text = rawText.toLowerCase().trim();

  if (text.includes("startuppilot") || text.includes("startup")) {
    return {
      text: "StartupPilot AI — AI-Powered Startup Planning Platform\n\nTransforms startup ideas into structured business plans using specialized multi-agent workflows (market research, competitor analysis, financial planning, and business risk assessment) with a Python/FastAPI backend and Next.js dashboard.",
      links: [
        { label: "Live Demo", href: "https://backend-ashen-one-tavu743kdx.vercel.app/" },
        { label: "GitHub Repo", href: "https://github.com/vermaayush84300-alt/venturepilotAi" },
        { label: "Inspect in Projects", href: "#projects" },
      ],
      scrollTo: "projects",
    };
  }

  if (
    text.includes("agrisentinel") ||
    text.includes("agri") ||
    text.includes("drought") ||
    text.includes("sentinel")
  ) {
    return {
      text: "AgriSentinel — AI-Powered Smart Agriculture Monitoring System\n\nSatellite-based crop health platform built with Sentinel-2 imagery, Google Earth Engine, Python, FastAPI, and React.js. Includes an integrated Drought and Vegetation Stress Detection module for monitoring agricultural stress signals.",
      links: [
        { label: "Live Demo", href: "https://agri-sentinel-peach.vercel.app/" },
        { label: "GitHub Repo", href: "https://github.com/vermaayush84300-alt/AgriSentinel" },
        { label: "Inspect in Projects", href: "#projects" },
      ],
      scrollTo: "projects",
    };
  }

  if (/\b(project|projects|work|built|portfolio)\b/.test(text)) {
    return {
      text: "Ayush's two flagship platforms:\n\n1. StartupPilot AI — Multi-agent startup planning platform (Python, FastAPI, Next.js).\n2. AgriSentinel — Smart agriculture monitoring system using Sentinel-2 & Google Earth Engine (with an integrated Drought & Vegetation Stress Detection module), Python, FastAPI, and React.js.",
      links: [
        { label: "StartupPilot Live", href: "https://backend-ashen-one-tavu743kdx.vercel.app/" },
        { label: "AgriSentinel Live", href: "https://agri-sentinel-peach.vercel.app/" },
        { label: "View Projects", href: "#projects" },
      ],
      scrollTo: "projects",
    };
  }

  if (/\b(skill|skills|tech|stack|ai|ml|python|fastapi|react|next)\b/.test(text)) {
    return {
      text: "Technical Stack:\n\n• Languages: Python, C++ (DSA, OOP), C, JavaScript, SQL\n• AI/ML & Data: PyTorch, Scikit-learn, OpenCV, Google Earth Engine, Sentinel-2, NumPy, Pandas, Matplotlib, Power BI\n• Backend: FastAPI, Node.js, Express.js, RESTful APIs, MongoDB, MySQL\n• Frontend: React.js, Next.js, HTML5, CSS3, Tailwind CSS\n• Tools: Git, GitHub, GCP, VS Code, Postman, Jupyter, Colab",
      scrollTo: "skills",
    };
  }

  if (/\b(education|college|abes|cgpa|ygpa|btech|degree)\b/.test(text)) {
    return {
      text: "Education:\n\n• B.Tech in Computer Science & Engineering (AI & ML) — ABES Engineering College, AKTU, Ghaziabad (2025–2029 Expected)\n• CGPA: 9.2 / 10.0 (1st Year YGPA: 9.31, 46/46 Credits)\n• Coursework: DSA in C++, OOP, DBMS, Linear Algebra, Probability & Statistics, Machine Learning Foundations, Discrete Mathematics.",
      scrollTo: "education",
    };
  }

  if (/\b(research|cert|certificate|achievement|leetcode|codechef|aws|infosys|power\s?bi)\b/.test(text)) {
    return {
      text: "Research & Credentials:\n\n• Applied AI/ML focus in Satellite Drought/Vegetation Stress Analysis (within AgriSentinel) and Multi-Agent Orchestration (StartupPilot AI).\n• Competitive Programming: 100+ C++ DSA problems solved across CodeChef & LeetCode (50 Days Badge).\n• Verified Certificates: AWS Academy ML Foundations, Google AI & Prompt Essentials (Coursera), Microsoft Power BI Data Analyst PL-300, Infosys Springboard C++, TCS iON Career Edge & AI/Cybersecurity, PW Skills React & Antigravity, Campuscrew QuizOff.",
      scrollTo: "research",
    };
  }

  if (/\b(resume|cv|download|pdf)\b/.test(text)) {
    return {
      text: "You can download Ayush Kumar's resume directly below.",
      links: [{ label: "Download Resume PDF", href: RESUME_URL }],
    };
  }

  if (/\b(contact|email|phone|linkedin|github|hire|intern|internship|reach)\b/.test(text)) {
    return {
      text: `Contact & Availability:\n\n• Status: ${PROFILE.availability}\n• Email: ${PROFILE.email}\n• Phone: ${PROFILE.phone}\n• Location: ${PROFILE.location}`,
      links: [
        { label: "Send Email", href: `mailto:${PROFILE.email}` },
        { label: "LinkedIn", href: PROFILE.linkedin },
        { label: "GitHub", href: PROFILE.github },
      ],
      scrollTo: "contact",
    };
  }

  return {
    text: "I'm Ayush AI, assistant for Ayush Kumar (AI/ML & Full-Stack Developer, B.Tech CSE at ABES Engineering College, 9.2 CGPA).\n\nAsk me about StartupPilot AI, AgriSentinel, technical skills, education, certifications, or how to get in touch.",
    links: [
      { label: "Explore Projects", href: "#projects" },
      { label: "Technical Skills", href: "#skills" },
    ],
  };
}

/**
 * Preserved portfolio assistant chatbot updated to Midnight Graphite — Champagne Gold
 * and Ayush's current AI/ML & Full-Stack resume.
 */
export default function ChatBot({ open, onOpenChange, onNavigate }) {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Ayush AI. Ask me about StartupPilot AI, AgriSentinel, AI/ML skills, academics, or how to connect.",
    },
  ]);
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const reply = buildBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "bot", ...reply },
    ]);
    setInput("");
    if (reply.scrollTo && onNavigate) {
      onNavigate(reply.scrollTo);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <button
        type="button"
        className="chatbot-fab"
        onClick={() => onOpenChange(!open)}
        aria-label={open ? "Close Ayush AI" : "Open Ayush AI"}
      >
        <Bot size={18} style={{ color: "var(--accent-gold)" }} />
        <span>{open ? "Close Assistant" : "Ask Ayush AI"}</span>
      </button>

      {open && (
        <div className="chatbot-panel" role="dialog" aria-label="Ayush AI portfolio assistant">
          <div className="chatbot-panel__header">
            <div className="chatbot-panel__title">
              <Bot size={20} style={{ color: "var(--accent-gold)" }} />
              <div>
                <strong>Ayush AI</strong>
                <span className="chatbot-panel__status">
                  <span className="status-dot" aria-hidden="true" />
                  Portfolio Assistant
                </span>
              </div>
            </div>
            <button
              type="button"
              className="chatbot-panel__close"
              onClick={() => onOpenChange(false)}
              aria-label="Close chat"
            >
              <X size={16} />
            </button>
          </div>

          <div className="chatbot-panel__body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-msg chatbot-msg--${m.role}`}>
                <p>{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <div className="chatbot-msg__links">
                    {m.links.map((l) => {
                      const isAnchor = l.href.startsWith("#");
                      return (
                        <a
                          key={l.label}
                          href={l.href}
                          target={isAnchor ? undefined : "_blank"}
                          rel={isAnchor ? undefined : "noopener noreferrer"}
                          onClick={(e) => {
                            if (isAnchor && onNavigate) {
                              e.preventDefault();
                              onNavigate(l.href.slice(1));
                            }
                          }}
                        >
                          {l.label} <ArrowUpRight size={12} />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {messages.length < 3 && (
            <div className="chatbot-panel__prompts">
              {QUICK_PROMPTS.map((prompt) => (
                <button key={prompt} type="button" onClick={() => sendMessage(prompt)}>
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form className="chatbot-panel__input" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, contact..."
              aria-label="Message Ayush AI"
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim()}>
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
