import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Send, X } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATES, EDUCATION, PROFILE, PROJECTS, RESUME_URL, SKILL_CATEGORIES } from "../data/portfolioData";

const QUICK_PROMPTS = [
  "Show me your projects",
  "What are your AI/ML skills?",
  "Tell me about your education",
  "How can I contact you?",
];

function projectReply(project) {
  const links = [{ label: "Live Demo", href: project.live }];
  if (project.github) links.push({ label: "GitHub Repository", href: project.github });
  links.push({ label: "View Projects", href: "#projects" });
  return { text: project.name + "\n\n" + project.summary, links, scrollTo: "projects" };
}

function buildBotReply(rawText) {
  const text = rawText.toLowerCase().trim();
  const project = PROJECTS.find(
    (item) =>
      text.includes(item.id.replace("-ai", "")) ||
      (item.id === "opencrewbot" && /\b(crew|workforce|chatbot)\b/.test(text))
  );
  if (project) return projectReply(project);
  if (/\b(project|projects|work|built|portfolio)\b/.test(text)) {
    return {
      text: PROJECTS.map((item) => item.name).join("\n\n"),
      links: [{ label: "View Projects", href: "#projects" }],
      scrollTo: "projects",
    };
  }
  if (/\b(resume|cv|download|pdf)\b/.test(text)) {
    return { text: "Download Ayush Kumar's resume below.", links: [{ label: "Resume PDF", href: RESUME_URL }] };
  }
  if (/\b(education|college|abes|cgpa|ygpa|degree)\b/.test(text)) {
    return {
      text: EDUCATION.map((entry) => entry.degree + "\n" + entry.school + "\n" + entry.status).join("\n\n"),
      links: [{ label: "Education", href: "#education" }],
      scrollTo: "education",
    };
  }
  if (/\b(achievement|achievements|cert|certificate|hackathon|leetcode|codechef|campus)\b/.test(text)) {
    return {
      text: ACHIEVEMENTS.map((item) => item.title + " — " + item.detail).join("\n\n") +
        "\n\nCertifications: " + CERTIFICATES.map((item) => item.title).join(", "),
      links: [{ label: "Achievements", href: "#achievements" }],
      scrollTo: "achievements",
    };
  }
  if (/\b(skill|skills|tech|stack|ai|ml|python|fastapi|react|next)\b/.test(text)) {
    return {
      text: SKILL_CATEGORIES.map(
        (item) => item.title + ": " + item.items.map((entry) => entry.name).join(", ")
      ).join("\n\n"),
      links: [{ label: "Technical Skills", href: "#skills" }],
      scrollTo: "skills",
    };
  }
  if (/\b(contact|email|phone|linkedin|github|hire|intern|internship|reach)\b/.test(text)) {
    return {
      text: "Availability: " + PROFILE.availability + "\nEmail: " + PROFILE.email +
        "\nPhone: " + PROFILE.phone + "\nLocation: " + PROFILE.location,
      links: [
        { label: "Send Email", href: "mailto:" + PROFILE.email },
        { label: "LinkedIn", href: PROFILE.linkedin },
        { label: "GitHub", href: PROFILE.github },
      ],
      scrollTo: "contact",
    };
  }
  return {
    text: "I'm Ayush AI. Ask me about projects, skills, education, achievements, or contact details.",
    links: [{ label: "Explore Projects", href: "#projects" }, { label: "Technical Skills", href: "#skills" }],
  };
}

/**
 * Portfolio assistant using the same content as the page sections.
 */
export default function ChatBot({ open, onOpenChange, onNavigate }) {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm Ayush AI. Ask me about OpenCrewBot 2.0, StartupPilot AI, AgriSentinel, skills, academics, or how to connect.",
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
        <Bot size={18} style={{ color: "var(--accent-plum)" }} />
        <span>{open ? "Close Assistant" : "Ask Ayush AI"}</span>
      </button>

      {open && (
        <div className="chatbot-panel" role="dialog" aria-label="Ayush AI portfolio assistant">
          <div className="chatbot-panel__header">
            <div className="chatbot-panel__title">
              <Bot size={20} style={{ color: "var(--accent-plum)" }} />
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
