"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Smartphone, 
  Laptop, 
  Tv, 
  Lock, 
  ArrowRight, 
  Sparkles, 
  Download, 
  BookOpen, 
  Calendar,
  Layers,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  Search,
  CheckCircle,
  Play,
  Volume2,
  Maximize2,
  CheckCircle2,
  XCircle,
  Info,
  Clock,
  User,
  Activity,
  Award
} from "lucide-react";

export default function StudentAppPage() {
  // Hero section Mockup Selector (Desktop Web vs Mobile Android)
  const [activeTab, setActiveTab] = useState("desktop"); 

  // Feature Showcase Section Active Feature selector
  const [activeFeature, setActiveFeature] = useState("live");

  // Performance Analytics Mockup Tab selector
  const [activeAnalyticsTab, setActiveAnalyticsTab] = useState("mastery");

  // QR Attendance digital ID code scanned simulation
  const [qrRevealed, setQrRevealed] = useState(false);

  // Vault Simulation Lectures List
  const allLectures = [
    { id: 1, title: "Constitution of India: Preamble & Key Features", subject: "Polity", type: "MCS Prelims Prep", time: "1h 45m" },
    { id: 2, title: "Kinematics: 2D Projectile Motion & Vectors", subject: "Physics", type: "NEET Entrance Prep", time: "2h 10m" },
    { id: 3, title: "Meghalaya Budget 2026: Economic Survey", subject: "State GK", type: "MCS Special Lecture", time: "1h 25m" },
    { id: 4, title: "Organic Chemistry: Sn1 vs Sn2 mechanisms", subject: "Chemistry", type: "NEET Concepts", time: "1h 55m" },
    { id: 5, title: "Quantitative Aptitude: Speed & Distance tricks", subject: "Maths", type: "SSC Aptitude", time: "1h 15m" },
    { id: 6, title: "English Grammar: Subject-Verb Agreement", subject: "Verbal", type: "SSC English Core", time: "55m" }
  ];
  const [searchVault, setSearchVault] = useState("");

  const filteredLectures = allLectures.filter(lec => 
    lec.title.toLowerCase().includes(searchVault.toLowerCase()) ||
    lec.subject.toLowerCase().includes(searchVault.toLowerCase())
  );

  // SIAN AI Chat Simulator state
  const [chatHistory, setChatHistory] = useState([
    { 
      sender: "bot", 
      text: "Hello! I am SIAN, your 24/7 AI study assistant. Ask me a complex topic or click one of the quick doubts below to see how I help students learn!" 
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const qaPresetAnswers = {
    respiration: {
      user: "Explain cellular respiration in mitochondria.",
      bot: `Mitochondria is the power house of the cell. Cellular respiration occurs in three main stages:

1. **Glycolysis**: Occurs in the cytoplasm (Splitting glucose into pyruvate).
2. **Krebs Cycle**: Occurs in the mitochondrial matrix (Generates electron carriers NADH & FADH2).
3. **Electron Transport Chain (ETC)**: Occurs in the inner membrane (cristae), generating ~32-34 ATP molecules using Oxygen as the final electron acceptor.

Need practice questions on Glycolysis?`
    },
    plan: {
      user: "Draft a 3-month study plan for MCS Prelims.",
      bot: `Here is a high-yield 3-month strategy for MPSC MCS Prelims:

* **Month 1: Core Subjects**: Focus on Indian Polity, Modern History, and Geography. Take weekly topic-tests.
* **Month 2: Meghalaya State Affairs**: Memorize local geography, state budgets, tribal history, and current events. Start CSAT practice daily.
* **Month 3: Revision & Full Mock Series**: Solve 2 full-length mocks per week, analyze weak chapters, and revise local GK bulletins.`
    },
    dev: {
      user: "Solve standard deviation formula and explain it.",
      bot: `Standard Deviation (σ) measures the dispersion/spread of data relative to its mean. Formula:

σ = √[ Σ(xi - μ)² / N ]

Where:
* **xi** = Each individual value in the data set
* **μ** = Mean of the data set
* **N** = Total number of data points

*Steps to calculate:*
1. Find the mean (μ).
2. Subtract mean from each point, square it.
3. Average those squared differences.
4. Take the square root.`
    }
  };

  const handleAskSianSim = (key) => {
    if (isTyping) return;
    const selected = qaPresetAnswers[key];
    if (!selected) return;

    // Add user message
    setChatHistory(prev => [...prev, { sender: "user", text: selected.user }]);
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      setChatHistory(prev => [...prev, { sender: "bot", text: selected.bot }]);
      setIsTyping(false);
    }, 1200);
  };

  const resetChatSim = () => {
    setChatHistory([
      { 
        sender: "bot", 
        text: "Hello! I am SIAN, your 24/7 AI study assistant. Ask me a complex topic or click one of the quick doubts below to see how I help students learn!" 
      }
    ]);
    setIsTyping(false);
  };

  return (
    <main className="student-app-page">
      {/* 1. HERO SECTION WITH PREMIUM GRID */}
      <section className="app-hero-premium">
        <div className="container hero-grid">
          <div className="hero-premium-content">
            <span className="badge badge-premium-glow">
              <Sparkles size={14} className="text-primary" /> FyneStudy LMS Ecosystem v3.0
            </span>
            <h1>
              Your Classroom, <br />
              <span className="text-accent-gradient">Anytime, Anywhere.</span>
            </h1>
            <p className="subtitle">
              Access live streams, recorded lecture archives, daily practice problems, and instant AI doubt-resolution. Northeast India&apos;s most advanced digital learning companion, built exclusively for competitive exam aspirants.
            </p>

            {/* Enrolled Students Warning Card */}
            <div className="enrolled-warning-glass">
              <div className="warning-icon-wrapper">
                <Lock size={18} />
              </div>
              <div className="warning-text-content">
                <strong>Enrolled Students Exclusivity</strong>
                <p>Access credentials are provided by the Shillong Center upon course registration.</p>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="cta-flex-group">
              <a 
                href="https://play.google.com/store/apps/details?id=com.fynestudy.app" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                <Download size={18} /> Download Play Store App
              </a>
              <a 
                href="https://fynestudy.live" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline"
              >
                <Laptop size={18} /> Launch Web Portal (fynestudy.live)
              </a>
            </div>
          </div>

          {/* Interactive Screen Preview */}
          <div className="hero-mockup-wrapper">
            <div className="mockup-header-tabs">
              <button 
                className={`mockup-tab-btn ${activeTab === "desktop" ? "active" : ""}`}
                onClick={() => setActiveTab("desktop")}
              >
                <Laptop size={16} /> Desktop Web Portal
              </button>
              <button 
                className={`mockup-tab-btn ${activeTab === "mobile" ? "active" : ""}`}
                onClick={() => setActiveTab("mobile")}
              >
                <Smartphone size={16} /> Mobile Android App
              </button>
            </div>

            {/* Web Portal Mockup */}
            {activeTab === "desktop" && (
              <div className="laptop-frame">
                <div className="laptop-topbar">
                  <div className="laptop-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="laptop-address">
                    https://fynestudy.live/dashboard
                  </div>
                  <div style={{ width: 30 }}></div>
                </div>

                <div className="laptop-screen-content" style={{ display: "block", height: "320px", background: "#f8fafc" }}>
                  <img 
                    src="/app-desktop-home.png" 
                    alt="FyneStudy Desktop Portal Dashboard" 
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} 
                  />
                </div>
              </div>
            )}

            {/* Mobile App Mockup */}
            {activeTab === "mobile" && (
              <div className="phone-frame">
                <div className="phone-notch"></div>
                <div className="phone-screen" style={{ height: "464px" }}>
                  <img 
                    src="/app-mobile-home.png" 
                    alt="FyneStudy Mobile App Dashboard" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
              </div>
            )}
            
            {/* Keyboard base decoration for desktop */}
            {activeTab === "desktop" && <div className="laptop-keyboard-base"></div>}
          </div>
        </div>
      </section>

      {/* 2. ADVANTAGE SECTION (Allen / PW comparison) */}
      <section className="premium-advantage-section">
        <div className="container">
          <div className="premium-advantage-card">
            <span className="advantage-badge-glow">
              <ShieldCheck size={16} /> NE India&apos;s Digital Learning Pioneer
            </span>
            <h2>
              The First Classroom-App Ecosystem in the <span className="text-accent-gradient">Northeast</span>
            </h2>
            <p className="lead">
              Unlike generic national edtech packages (like PW or Allen) designed for mass operations, FyneStudy is custom-engineered in Shillong. We merge cutting-edge physical classrooms with optimized native technology, built specifically for the local connectivity realities of the Northeast.
            </p>

            <div className="adv-grid-3">
              <div className="adv-premium-item">
                <div className="adv-premium-icon"><Tv size={20} /></div>
                <h4>Zero-Lag Native Code</h4>
                <p>Designed using modern adaptive frameworks. Streams work smoothly on modest 3G/4G connectivity even in remote districts.</p>
              </div>

              <div className="adv-premium-item">
                <div className="adv-premium-icon"><Layers size={20} /></div>
                <h4>State Syllabus Customization</h4>
                <p>Course schedules and archives are tailored to state timeline realities (e.g. MPSC Prelims dates) rather than national generic ones.</p>
              </div>

              <div className="adv-premium-item">
                <div className="adv-premium-icon"><ShieldCheck size={20} /></div>
                <h4>Hybrid Classroom Sync</h4>
                <p>Bridges the offline physical classes with digital resources instantly via Student QR attendance and synchronized batch tracking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PLATFORM SHOWCASE GRID (REAL IMAGES IN PREMIUM CASINGS) */}
      <section className="app-screens-showcase" style={{ background: "rgba(255, 255, 255, 0.45)", padding: "7rem 0", borderBottom: "1px solid var(--border-light)" }}>
        <div className="container">
          <div className="section-header text-center">
            <h2>LMS Platform Showcase</h2>
            <p>Take a closer look at the actual interfaces designed to make online learning interactive and seamless.</p>
          </div>

          <div className="screens-grid">
            
            {/* Screen 1: Desktop Classes */}
            <div className="screen-card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="screen-meta" style={{ textAlign: "left" }}>
                <span className="badge badge-premium-glow" style={{ marginBottom: "0.5rem" }}>Web Dashboard</span>
                <h4 style={{ fontSize: "1.2rem", fontWeight: "800", fontFamily: "var(--font-heading)" }}>Classes & Recorded Vault</h4>
              </div>
              
              <div className="laptop-frame" style={{ maxWidth: "100%" }}>
                <div className="laptop-topbar" style={{ padding: "0.4rem 0.75rem" }}>
                  <div className="laptop-dots"><span style={{width: 6, height: 6}}></span><span style={{width: 6, height: 6}}></span><span style={{width: 6, height: 6}}></span></div>
                  <div className="laptop-address" style={{ fontSize: "0.65rem", padding: "1px 1rem", width: "60%" }}>https://fynestudy.live/dashboard/classes</div>
                  <div></div>
                </div>
                <div className="laptop-screen-content" style={{ display: "block", height: "220px", background: "#f8fafc" }}>
                  <img 
                    src="/app-desktop-classes.png" 
                    alt="Desktop Classes Workspace"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                  />
                </div>
                <div className="laptop-keyboard-base" style={{ height: "8px" }}></div>
              </div>
            </div>

            {/* Screen 2: Mobile Classes */}
            <div className="screen-card" style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
              <div className="screen-meta" style={{ textAlign: "center", width: "100%" }}>
                <span className="badge badge-premium-glow" style={{ marginBottom: "0.5rem" }}>Mobile App</span>
                <h4 style={{ fontSize: "1.2rem", fontWeight: "800", fontFamily: "var(--font-heading)" }}>Live & Upcoming Lectures</h4>
              </div>

              <div className="phone-frame" style={{ width: "200px", height: "380px", borderRadius: "24px", borderWidth: "6px" }}>
                <div className="phone-notch" style={{ width: "80px", height: "12px", borderRadius: "0 0 8px 8px" }}></div>
                <div className="phone-screen" style={{ height: "100%" }}>
                  <img 
                    src="/app-mobile-classes.png" 
                    alt="Mobile Classes Workspace"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>

            {/* Screen 3: Mobile Attendance */}
            <div className="screen-card" style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
              <div className="screen-meta" style={{ textAlign: "center", width: "100%" }}>
                <span className="badge badge-premium-glow" style={{ marginBottom: "0.5rem" }}>Mobile App</span>
                <h4 style={{ fontSize: "1.2rem", fontWeight: "800", fontFamily: "var(--font-heading)" }}>QR Attendance Check-in</h4>
              </div>

              <div className="phone-frame" style={{ width: "200px", height: "380px", borderRadius: "24px", borderWidth: "6px" }}>
                <div className="phone-notch" style={{ width: "80px", height: "12px", borderRadius: "0 0 8px 8px" }}></div>
                <div className="phone-screen" style={{ height: "100%" }}>
                  <img 
                    src="/app-mobile-attendance.png" 
                    alt="Mobile Attendance QR Check-in"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE FEATURES & SIMULATORS PLAYGROUND */}
      <section className="features-interactive-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Ecosystem Features Playground</h2>
            <p>Every tool necessary to track, prepare, and excel in competitive exams is built right in. Click below to experience them.</p>
          </div>

          <div className="features-interactive-grid">
            {/* Feature buttons selection list */}
            <div className="features-selector-list">
              <button 
                className={`feat-select-btn ${activeFeature === "live" ? "active" : ""}`}
                onClick={() => setActiveFeature("live")}
              >
                <div className="feat-select-icon"><Tv size={18} /></div>
                <div className="feat-select-info">
                  <h4>FyneStudy Live</h4>
                  <p>In-house livestreaming classrooms with zero buffering and active student chat.</p>
                </div>
              </button>

              <button 
                className={`feat-select-btn ${activeFeature === "vault" ? "active" : ""}`}
                onClick={() => setActiveFeature("vault")}
              >
                <div className="feat-select-icon"><Layers size={18} /></div>
                <div className="feat-select-info">
                  <h4>Recorded Lecture Vault</h4>
                  <p>Searchable library containing recordings of every past livestream class.</p>
                </div>
              </button>

              <button 
                className={`feat-select-btn ${activeFeature === "sian" ? "active" : ""}`}
                onClick={() => setActiveFeature("sian")}
              >
                <div className="feat-select-icon"><MessageSquare size={18} /></div>
                <div className="feat-select-info">
                  <h4>SIAN AI Doubt Solver</h4>
                  <p>24/7 AI tutor integrated inside the app for instant lecture clarification.</p>
                </div>
              </button>

              <button 
                className={`feat-select-btn ${activeFeature === "analytics" ? "active" : ""}`}
                onClick={() => setActiveFeature("analytics")}
              >
                <div className="feat-select-icon"><TrendingUp size={18} /></div>
                <div className="feat-select-info">
                  <h4>Performance & Analytics</h4>
                  <p>Track test averages, chapter mastery percentiles, and daily streaks.</p>
                </div>
              </button>

              <button 
                className={`feat-select-btn ${activeFeature === "attendance" ? "active" : ""}`}
                onClick={() => setActiveFeature("attendance")}
              >
                <div className="feat-select-icon"><Calendar size={18} /></div>
                <div className="feat-select-info">
                  <h4>Smart Attendance Sync</h4>
                  <p>Physical QR scans at center sync progress instantly to your digital portal.</p>
                </div>
              </button>
            </div>

            {/* Interactive Feature Workspace Output display */}
            <div className="showcase-workspace-card">
              
              {/* Feature 1: Live Streaming details */}
              {activeFeature === "live" && (
                <div>
                  <div className="showcase-workspace-header">
                    <span className="showcase-badge-title">
                      <Tv size={16} /> FyneStudy Live Workspace
                    </span>
                    <span className="badge badge-success">Online</span>
                  </div>
                  <div className="grid-2" style={{ gap: "2rem" }}>
                    <div style={{ textAlign: "left" }}>
                      <h3 style={{ marginBottom: "1rem" }}>Interactive Classroom Streaming</h3>
                      <p style={{ color: "var(--text-medium)", fontSize: "0.95rem" }}>
                        Our dedicated online broadcasting platform runs directly within the portal. We stream in HD with low latency so that you can follow live board lectures, slide displays, and calculations without dropping packets.
                      </p>
                      <ul style={{ paddingLeft: "1.25rem", color: "var(--text-medium)", fontSize: "0.9rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <li>Real-time chatroom for student questions</li>
                        <li>Adaptive bitrate streaming adjusting to remote connection drops</li>
                        <li>Direct in-stream hand-raising capability for speaking</li>
                        <li>Dedicated offline backup nodes</li>
                      </ul>
                    </div>
                    {/* Minimal graphic mockup of live chat feedback */}
                    <div style={{ background: "#ffffff", padding: "1.25rem", borderRadius: "14px", border: "1px solid rgba(15,23,42,0.06)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                      <div className="status-badge-live" style={{ alignSelf: "center", marginBottom: "1.5rem" }}>
                        <span></span> STREAMS ARE HIGHLY OPTIMIZED
                      </div>
                      <p style={{ fontSize: "0.85rem", fontStyle: "italic", color: "var(--text-muted)", margin: 0 }}>
                        &quot;During monsoon outages in rural Meghalaya, the adaptive stream switched to 240p audio-focus mode smoothly, allowing me to not miss my MCS economy class.&quot;
                      </p>
                      <strong style={{ fontSize: "0.8rem", display: "block", marginTop: "1rem", color: "var(--text-primary)" }}>- Albert W., MCS Aspirant</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Feature 2: Searchable Archives Vault */}
              {activeFeature === "vault" && (
                <div className="vault-simulation-container">
                  <div className="showcase-workspace-header" style={{ marginBottom: "1rem" }}>
                    <span className="showcase-badge-title">
                      <Layers size={16} /> Recorded Lectures Vault Archives
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{filteredLectures.length} files found</span>
                  </div>

                  <p style={{ color: "var(--text-medium)", fontSize: "0.9rem", textAlign: "left", margin: "0 0 1rem 0" }}>
                    Every live lecture is cataloged within 24 hours. Search by subject name or syllabus topics to find the exact classroom recording you need to revise.
                  </p>

                  {/* Search box simulation */}
                  <div className="vault-sim-searchbar">
                    <Search size={16} />
                    <input 
                      type="text" 
                      placeholder="Search lecture archive (e.g. Polity, Budget, NEET)..."
                      value={searchVault}
                      onChange={(e) => setSearchVault(e.target.value)}
                    />
                  </div>

                  {/* Rendered lectures result */}
                  <div className="vault-sim-grid">
                    {filteredLectures.length > 0 ? (
                      filteredLectures.map(lec => (
                        <div key={lec.id} className="vault-sim-item">
                          <div className="vault-thumbnail-mock">
                            <Play size={16} />
                          </div>
                          <div className="vault-item-meta">
                            <h5>{lec.title}</h5>
                            <p>{lec.subject} • {lec.type} • {lec.time}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{ gridColumn: "1/-1", padding: "2rem", textAlign: "center", color: "var(--text-muted)" }}>
                        No matching recorded lectures found. Try search query &quot;Polity&quot; or &quot;NEET&quot;.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Feature 3: SIAN AI Doubt Solver Simulator */}
              {activeFeature === "sian" && (
                <div>
                  <div className="showcase-workspace-header" style={{ marginBottom: "1rem" }}>
                    <span className="showcase-badge-title">
                      <MessageSquare size={16} /> SIAN AI Doubt Simulator
                    </span>
                    <button onClick={resetChatSim} style={{ background: "transparent", border: "none", color: "var(--primary)", fontSize: "0.75rem", fontWeight: "700", cursor: "pointer" }}>
                      Reset Chat
                    </button>
                  </div>

                  <div className="sian-simulator-container">
                    <div className="sian-sim-header">
                      <div className="sian-sim-avatar-group">
                        <div className="sian-avatar-glow">S</div>
                        <div className="sian-sim-status">
                          <h5>SIAN Companion</h5>
                          <p>● Active doubt solver</p>
                        </div>
                      </div>
                      <Sparkles size={14} className="text-accent" />
                    </div>

                    <div className="sian-sim-body">
                      {chatHistory.map((chat, idx) => (
                        <div key={idx} className={`sim-msg ${chat.sender}`}>
                          {chat.text.split("\n").map((para, i) => (
                            <p key={i} style={{ margin: "0 0 0.5rem 0", fontSize: "0.8rem", whiteSpace: "pre-wrap" }}>{para}</p>
                          ))}
                        </div>
                      ))}

                      {isTyping && (
                        <div className="sim-msg-typing">
                          <span className="typing-dot"></span>
                          <span className="typing-dot"></span>
                          <span className="typing-dot"></span>
                        </div>
                      )}
                    </div>

                    <div className="sian-sim-options">
                      <p className="label">Click to ask SIAN a question:</p>
                      <div className="sim-quick-chips">
                        <button className="sim-chip-btn" onClick={() => handleAskSianSim("respiration")}>
                          Cellular Respiration
                        </button>
                        <button className="sim-chip-btn" onClick={() => handleAskSianSim("plan")}>
                          MCS 3-Month Plan
                        </button>
                        <button className="sim-chip-btn" onClick={() => handleAskSianSim("dev")}>
                          Standard Deviation
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Feature 4: Performance Analytics Mockup */}
              {activeFeature === "analytics" && (
                <div className="analytics-mock-box">
                  <div className="showcase-workspace-header" style={{ marginBottom: "1rem" }}>
                    <span className="showcase-badge-title">
                      <TrendingUp size={16} /> Performance & Progress Analytics
                    </span>
                    <div className="analytics-tabs">
                      <button 
                        className={`analytics-tab-btn ${activeAnalyticsTab === "mastery" ? "active" : ""}`}
                        onClick={() => setActiveAnalyticsTab("mastery")}
                      >
                        Chapter Mastery
                      </button>
                      <button 
                        className={`analytics-tab-btn ${activeAnalyticsTab === "tests" ? "active" : ""}`}
                        onClick={() => setActiveAnalyticsTab("tests")}
                      >
                        Percentile Progress
                      </button>
                      <button 
                        className={`analytics-tab-btn ${activeAnalyticsTab === "streak" ? "active" : ""}`}
                        onClick={() => setActiveAnalyticsTab("streak")}
                      >
                        Activity Streak
                      </button>
                    </div>
                  </div>

                  <div className="analytics-content-view">
                    
                    {/* Tab 1: Chapter Mastery circles */}
                    {activeAnalyticsTab === "mastery" && (
                      <div className="progress-rings-row">
                        <div className="progress-ring-item">
                          <div className="progress-ring-circle">
                            <svg width="76" height="76">
                              <circle cx="38" cy="38" r="32" fill="transparent" stroke="#f1f5f9" strokeWidth="6" />
                              <circle cx="38" cy="38" r="32" fill="transparent" stroke="var(--primary)" strokeWidth="6" 
                                      strokeDasharray="201" strokeDashoffset="30" strokeLinecap="round" />
                            </svg>
                            <span className="progress-ring-text">85%</span>
                          </div>
                          <span style={{ fontSize: "0.8rem", fontWeight: "700" }}>Indian Polity</span>
                        </div>

                        <div className="progress-ring-item">
                          <div className="progress-ring-circle">
                            <svg width="76" height="76">
                              <circle cx="38" cy="38" r="32" fill="transparent" stroke="#f1f5f9" strokeWidth="6" />
                              <circle cx="38" cy="38" r="32" fill="transparent" stroke="var(--accent)" strokeWidth="6" 
                                      strokeDasharray="201" strokeDashoffset="56" strokeLinecap="round" />
                            </svg>
                            <span className="progress-ring-text">72%</span>
                          </div>
                          <span style={{ fontSize: "0.8rem", fontWeight: "700" }}>Entrance Physics</span>
                        </div>

                        <div className="progress-ring-item">
                          <div className="progress-ring-circle">
                            <svg width="76" height="76">
                              <circle cx="38" cy="38" r="32" fill="transparent" stroke="#f1f5f9" strokeWidth="6" />
                              <circle cx="38" cy="38" r="32" fill="transparent" stroke="#10b981" strokeWidth="6" 
                                      strokeDasharray="201" strokeDashoffset="20" strokeLinecap="round" />
                            </svg>
                            <span className="progress-ring-text">90%</span>
                          </div>
                          <span style={{ fontSize: "0.8rem", fontWeight: "700" }}>SSC Aptitude</span>
                        </div>
                      </div>
                    )}

                    {/* Tab 2: SVG Chart */}
                    {activeAnalyticsTab === "tests" && (
                      <div style={{ position: "relative", width: "100%", height: "120px" }}>
                        <svg viewBox="0 0 400 120" style={{ width: "100%", height: "100%" }}>
                          {/* Grid Lines */}
                          <line x1="10" y1="20" x2="390" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="10" y1="60" x2="390" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="10" y1="100" x2="390" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                          
                          {/* You line chart */}
                          <path d="M 20 80 Q 100 65 180 50 T 340 25" fill="none" stroke="var(--primary)" strokeWidth="3" />
                          <circle cx="340" cy="25" r="4" fill="var(--primary)" />
                          
                          {/* Class Average line */}
                          <line x1="20" y1="65" x2="380" y2="65" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4,4" />
                          
                          <text x="25" y="75" fill="var(--primary)" fontSize="8" fontWeight="700">You (92 percentile)</text>
                          <text x="25" y="60" fill="var(--text-muted)" fontSize="8">Class Avg (65 percentile)</text>
                        </svg>
                      </div>
                    )}

                    {/* Tab 3: Grid Streak */}
                    {activeAnalyticsTab === "streak" && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                        <strong style={{ fontSize: "1.1rem", color: "var(--accent-emerald)" }}>18 Days Consecutive Streak!</strong>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 1fr)", gap: "4px" }}>
                          {[...Array(28)].map((_, i) => {
                            const colors = ["#e2e8f0", "#86efac", "#22c55e", "#15803d"];
                            // Generate dummy activity weight
                            const colorIndex = i === 12 || i === 18 ? 0 : ((i * 7 + 3) % 3) + 1;
                            return (
                              <div key={i} style={{ width: "12px", height: "12px", background: colors[colorIndex], borderRadius: "2px" }}></div>
                            );
                          })}
                        </div>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Daily mock queries, DPPs, and QR check-ins registered</span>
                      </div>
                    )}

                    <div className="analytics-view-caption">
                      Interactive statistics help track strengths and identify chapters requiring Revision batch reassignment.
                    </div>
                  </div>
                </div>
              )}

              {/* Feature 5: Smart Attendance Sync Pass */}
              {activeFeature === "attendance" && (
                <div>
                  <div className="showcase-workspace-header">
                    <span className="showcase-badge-title">
                      <Calendar size={16} /> QR Center Check-in & Sync
                    </span>
                    <span className="badge badge-primary">Active Card</span>
                  </div>

                  <div className="grid-2" style={{ gap: "2rem", alignItems: "center" }}>
                    <div style={{ textAlign: "left" }}>
                      <h3 style={{ marginBottom: "1rem" }}>Digital Pass Integration</h3>
                      <p style={{ color: "var(--text-medium)", fontSize: "0.95rem" }}>
                        Say goodbye to manual registers. Every enrolled student receives a cryptographically signed Digital ID Card directly inside their app. 
                      </p>
                      <p style={{ color: "var(--text-medium)", fontSize: "0.95rem" }}>
                        Simply scan your QR card at the Shillong center front desk scanner to instantly mark attendance, sync offline classroom handouts, and alert your faculty mentors.
                      </p>
                    </div>

                    <div className="idcard-mock-container">
                      <div className="digital-id-card">
                        <div className="laser-scanner-bar"></div>
                        <div className="id-card-photo">
                          <User size={32} />
                        </div>
                        <div className="id-card-details">
                          <div>
                            <div className="id-card-title">STUDENT PASS</div>
                            <div className="id-card-name">Karan R.</div>
                            <div className="id-card-batch">MCS Mains - Batch Alpha</div>
                          </div>
                          <div className="id-card-footer">
                            <span>ID: FS-2026-3024</span>
                            <span style={{ color: "#10b981", fontWeight: "700" }}>SCAN TO CHECK-IN</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPARISON MATRIX */}
      <section className="comparison-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Built Specifically for Shillong Aspirants</h2>
            <p>How the FyneStudy Custom LMS ecosystem compares to generic, mass-produced national alternatives.</p>
          </div>

          <div className="table-responsive-wrapper">
            <table className="comparison-table-premium">
              <thead>
                <tr>
                  <th>Capability / Feature</th>
                  <th className="col-highlight" style={{ color: "var(--primary)" }}>FyneStudy Custom LMS</th>
                  <th>Generic National Giants (Allen / PW)</th>
                  <th>Local Shillong Centers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="comp-feature-lead">Northeast Region Optimization</span>
                    <span className="comp-feature-desc">Adaptive bitrate streaming designed for monsoons / low 3G networks.</span>
                  </td>
                  <td className="col-highlight success comp-status-cell">
                    <CheckCircle2 size={16} /> Fully Optimized
                  </td>
                  <td className="comp-status-cell neutral">
                    <Info size={16} /> High-bandwidth only (buffers)
                  </td>
                  <td className="comp-status-cell neutral">
                    <XCircle size={16} /> No online system
                  </td>
                </tr>

                <tr>
                  <td>
                    <span className="comp-feature-lead">State Civil Syllabus Integration</span>
                    <span className="comp-feature-desc">Meghalaya local state affairs, budgets, and Mains answer feedback.</span>
                  </td>
                  <td className="col-highlight success comp-status-cell">
                    <CheckCircle2 size={16} /> Fully Integrated
                  </td>
                  <td className="comp-status-cell neutral">
                    <XCircle size={16} /> National focus only
                  </td>
                  <td className="comp-status-cell neutral">
                    <CheckCircle2 size={16} /> Local lectures only
                  </td>
                </tr>

                <tr>
                  <td>
                    <span className="comp-feature-lead">Physical-Digital Sync (Hybrid)</span>
                    <span className="comp-feature-desc">QR codes for classroom attendance and synchronized digital dashboards.</span>
                  </td>
                  <td className="col-highlight success comp-status-cell">
                    <CheckCircle2 size={16} /> Real-time Sync
                  </td>
                  <td className="comp-status-cell neutral">
                    <XCircle size={16} /> Pure online (no physical sync)
                  </td>
                  <td className="comp-status-cell neutral">
                    <Info size={16} /> Paper registers only
                  </td>
                </tr>

                <tr>
                  <td>
                    <span className="comp-feature-lead">24/7 AI Local Tutor (SIAN)</span>
                    <span className="comp-feature-desc">AI companion trained on local schedules, NCERT syllabus, and doubts.</span>
                  </td>
                  <td className="col-highlight success comp-status-cell">
                    <CheckCircle2 size={16} /> Active Companion
                  </td>
                  <td className="comp-status-cell neutral">
                    <Info size={16} /> Standard chatbot support
                  </td>
                  <td className="comp-status-cell neutral">
                    <XCircle size={16} /> No support tools
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA FOOTER CARD */}
      <section className="premium-cta-footer">
        <div className="container">
          <div className="premium-cta-card">
            <h2>Ready to Unlock Your Portal?</h2>
            <p>
              Enroll in our Meghalaya Civil Services (MCS), NEET Academy, or SSC government exam batches in Shillong. Receive your active login credentials instantly upon registration.
            </p>
            <div className="premium-cta-buttons">
              <Link href="/contact" className="btn btn-primary">
                Enroll in a Batch Today <ArrowRight size={18} />
              </Link>
              <a 
                href="https://play.google.com/store/apps/details?id=com.fynestudy.app" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline"
              >
                Get App on Play Store
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
