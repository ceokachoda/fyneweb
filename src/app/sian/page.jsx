"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  Send, 
  ArrowLeft, 
  Trash2, 
  BookOpen, 
  Cpu, 
  MessageSquare,
  Award,
  Clock,
  CheckCircle2
} from "lucide-react";

export default function SianAiPage() {
  const [activeMode, setActiveMode] = useState("general"); // 'general' | 'mcs' | 'neet' | 'ssc'
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am SIAN, your AI Study Companion. Select a study mode on the left or type your query below to get started. How can I help you master your syllabus today?",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatBodyRef = useRef(null);

  // Auto Scroll
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;
    await handleSendDirect(inputText.trim());
  };

  const handleSendDirect = async (text) => {
    const userMsg = { sender: "user", text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await response.json();
      if (data.text) {
        setMessages((prev) => [...prev, { sender: "bot", text: data.text }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "I encountered an issue processing that. Please try again." },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "I'm having trouble connecting right now. Please check your network." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (promptText) => {
    if (isLoading) return;
    handleSendDirect(promptText);
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear this conversation?")) {
      setMessages([
        {
          sender: "bot",
          text: `Chat cleared. Mode: ${activeMode.toUpperCase()}. How can I help you study?`,
        },
      ]);
    }
  };

  // Focus Modes Quick Suggestions
  const suggestions = {
    general: [
      "Give me study tips for competitive exams",
      "How can I track my syllabus progress?",
      "What coaching courses are open in Shillong?"
    ],
    mcs: [
      "Explain Tenth Schedule of Indian Constitution",
      "Give overview of Meghalaya land tenure laws",
      "CSAT: Quick shortcut to solve ratio & mixtures"
    ],
    neet: [
      "NCERT Cell Biology: Metaphase vs Anaphase",
      "Wave Optics: Diffraction vs Interference",
      "NCERT Chemistry: SN1 vs SN2 mechanisms"
    ],
    ssc: [
      "Explain Digital Sum method with an example",
      "Coding-Decoding: Venn diagram grid tricks",
      "Spotting active/passive voice grammatical errors"
    ]
  };

  return (
    <div className="sian-page-wrapper">
      {/* Background Glows */}
      <div className="hero-glow-container">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>
      </div>

      <div className="sian-container">
        {/* LEFT SIDEBAR: Presets & Focus Modes */}
        <aside className="sian-sidebar">
          <div className="sidebar-header">
            <Link href="/" className="back-btn">
              <ArrowLeft size={16} /> Home
            </Link>
          </div>

          <div className="sidebar-section">
            <h4>Study Focus Modes</h4>
            <div className="mode-buttons-list">
              <button 
                className={`mode-btn ${activeMode === "general" ? "active" : ""}`}
                onClick={() => setActiveMode("general")}
              >
                <Cpu size={16} /> General Assistant
              </button>
              <button 
                className={`mode-btn ${activeMode === "mcs" ? "active" : ""}`}
                onClick={() => setActiveMode("mcs")}
              >
                <Award size={16} /> MCS Mode (Civil Services)
              </button>
              <button 
                className={`mode-btn ${activeMode === "neet" ? "active" : ""}`}
                onClick={() => setActiveMode("neet")}
              >
                <BookOpen size={16} /> NEET Mode (Medical)
              </button>
              <button 
                className={`mode-btn ${activeMode === "ssc" ? "active" : ""}`}
                onClick={() => setActiveMode("ssc")}
              >
                <Clock size={16} /> SSC Mode (Aptitude/Govt)
              </button>
            </div>
          </div>

          <div className="sidebar-section quick-start-section">
            <h4>Quick Focus Queries</h4>
            <p className="section-subtitle">Click a syllabus topic to prompt SIAN:</p>
            <div className="quick-queries-list">
              {suggestions[activeMode].map((suggestion, idx) => (
                <button
                  key={idx}
                  className="quick-query-item"
                  onClick={() => handleQuickPrompt(suggestion)}
                  disabled={isLoading}
                >
                  <MessageSquare size={14} className="query-icon" />
                  <span>{suggestion}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-footer">
            <button className="clear-btn" onClick={handleClearChat}>
              <Trash2 size={16} /> Clear Chat history
            </button>
          </div>
        </aside>

        {/* MAIN CHAT INTERFACE */}
        <main className="sian-chat-main">
          {/* Chat Header */}
          <header className="sian-chat-header">
            <div className="chat-avatar">S</div>
            <div className="chat-meta">
              <h3>SIAN AI Tutor</h3>
              <p className="status">
                <span className="live-dot-green"></span>
                Online &bull; Focus Mode: {activeMode.toUpperCase()}
              </p>
            </div>
            <div className="header-actions">
              <span className="badge badge-primary">24/7 Companion</span>
            </div>
          </header>

          {/* Conversation Logs */}
          <div className="sian-chat-body" ref={chatBodyRef}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`chat-message-bubble ${msg.sender === "bot" ? "bot" : "user"}`}
              >
                <div className="bubble-avatar">
                  {msg.sender === "bot" ? "S" : "U"}
                </div>
                <div className="bubble-content">
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="chat-message-bubble bot loading-bubble">
                <div className="bubble-avatar">S</div>
                <div className="bubble-content">
                  <div className="typing-indicator-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Chat Quick Start Suggesions (Mini Pill row above footer) */}
          <div className="chat-bottom-suggestions">
            {suggestions[activeMode].slice(0, 2).map((suggestion, idx) => (
              <button
                key={idx}
                className="suggestion-pill"
                onClick={() => handleQuickPrompt(suggestion)}
                disabled={isLoading}
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Chat Footer Form */}
          <footer className="sian-chat-footer">
            <form onSubmit={handleSendMessage} className="chat-input-wrapper">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Ask SIAN in ${activeMode.toUpperCase()} mode... (e.g. explain a syllabus topic)`}
                disabled={isLoading}
                className="chat-text-input"
              />
              <button 
                type="submit" 
                className="chat-submit-btn" 
                disabled={isLoading || !inputText.trim()}
              >
                <Send size={18} />
              </button>
            </form>
          </footer>
        </main>
      </div>
    </div>
  );
}
