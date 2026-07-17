"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Smartphone, 
  Laptop, 
  Tv, 
  Lock, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Download, 
  BookOpen, 
  Calendar,
  Layers,
  ChevronRight,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

export default function StudentAppPage() {
  const [activeTab, setActiveTab] = useState("desktop"); // 'desktop' | 'mobile'

  const features = [
    {
      icon: <Tv className="text-primary" size={24} />,
      title: "Dedicated Livestreaming",
      desc: "Lag-free online class broadcasting built directly inside the platform. High-definition streams with real-time student Q&A."
    },
    {
      icon: <Layers className="text-primary" size={24} />,
      title: "Recorded Lecture Vault",
      desc: "Missed a session? Every livestream is automatically recorded, processed, and added to your personal library within 24 hours."
    },
    {
      icon: <BookOpen className="text-primary" size={24} />,
      title: "Daily Practice & Quizzes",
      desc: "Solve DPPs, chapter tests, and mock series directly in the app. Instant grading and detailed answer explanation keys."
    },
    {
      icon: <Calendar className="text-primary" size={24} />,
      title: "Smart Attendance Tracker",
      desc: "No manual registers. Simply scan your personalized student QR code at the center to log attendance and sync with the portal."
    }
  ];

  return (
    <main className="student-app-page">
      {/* 1. HERO SECTION */}
      <section className="app-hero">
        <div className="container grid-2-col">
          <div className="hero-content">
            <span className="badge badge-accent">
              <Sparkles size={14} /> FyneStudy LMS Ecosystem
            </span>
            <h1>
              Your Classroom, <br />
              <span className="text-accent">Anytime, Anywhere.</span>
            </h1>
            <p className="hero-subtitle">
              Access live streams, recorded lectures, quizzes, and performance analytics. 
              The ultimate digital companion built exclusively for FyneStudy competitive exam aspirants.
            </p>

            {/* Enrolled students warning */}
            <div className="enrolled-warning">
              <div className="warning-icon">
                <Lock size={20} className="text-accent" />
              </div>
              <div className="warning-text">
                <strong>Enrolled Students Only</strong>
                <p>Login credentials are provided by the center upon course registration.</p>
              </div>
            </div>

            <div className="app-cta-group">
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
                <Laptop size={18} /> Web Portal (fynestudy.live)
              </a>
            </div>
          </div>

          {/* Interactive Screen Preview */}
          <div className="hero-preview-container">
            <div className="preview-tabs">
              <button 
                className={`tab-btn ${activeTab === "desktop" ? "active" : ""}`}
                onClick={() => setActiveTab("desktop")}
              >
                <Laptop size={16} /> Desktop Portal
              </button>
              <button 
                className={`tab-btn ${activeTab === "mobile" ? "active" : ""}`}
                onClick={() => setActiveTab("mobile")}
              >
                <Smartphone size={16} /> Mobile App
              </button>
            </div>

            <div className="preview-window-frame">
              <div className="window-header">
                <div className="window-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="window-address">
                  {activeTab === "desktop" ? "https://fynestudy.live/dashboard" : "FyneStudy Android App v2.0"}
                </div>
              </div>
              
              <div className="window-body">
                {activeTab === "desktop" ? (
                  <div className="desktop-screenshot-group">
                    <img 
                      src="/app-desktop-home.png" 
                      alt="FyneStudy Web Portal Home" 
                      className="screenshot-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="screenshot-placeholder" style={{ display: 'none' }}>
                      <Laptop size={48} className="text-muted" />
                      <p>Desktop Portal Screen Preview (fynestudy.live)</p>
                      <small className="text-muted">Place "app-desktop-home.png" in your public/ folder</small>
                    </div>
                  </div>
                ) : (
                  <div className="mobile-screenshot-group">
                    <img 
                      src="/app-mobile-home.png" 
                      alt="FyneStudy Mobile App Home" 
                      className="screenshot-img mobile-screen"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="screenshot-placeholder" style={{ display: 'none' }}>
                      <Smartphone size={48} className="text-muted" />
                      <p>Mobile App Screen Preview</p>
                      <small className="text-muted">Place "app-mobile-home.png" in your public/ folder</small>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ADVANTAGE SECTION (Allen / PW comparison) */}
      <section className="app-advantage">
        <div className="container">
          <div className="advantage-card">
            <div className="advantage-badge">
              <ShieldCheck size={18} /> Northeast India's Digital Pioneer
            </div>
            <h2>
              The First Coaching Institute in the <span className="text-accent">Northeast</span> to Have a Dedicated Custom App
            </h2>
            <p>
              Unlike big national edtech giants (such as PhysicsWallah or Allen) that rely on generic, 
              mass-produced course designs, FyneStudy is the first local institute to introduce a fully functional, 
              custom-developed digital learning portal. We merge state-of-the-art classroom facilities in Shillong 
              with premium localized technology.
            </p>

            <div className="grid-3-col mt-4">
              <div className="adv-item">
                <div className="adv-icon"><Tv size={20} className="text-accent" /></div>
                <h4>Hyper-Localized Focus</h4>
                <p>Syllabus modules and livestream schedules are custom-mapped to state timelines (such as the MCS Prelims/Mains cycles).</p>
              </div>
              <div className="adv-item">
                <div className="adv-icon"><TrendingUp size={20} className="text-accent" /></div>
                <h4>Zero-Lag Native Code</h4>
                <p>Built with optimized frameworks to ensure streams function flawlessly even under modest 3G/4G connectivity in remote areas.</p>
              </div>
              <div className="adv-item">
                <div className="adv-icon"><ShieldCheck size={20} className="text-accent" /></div>
                <h4>Enrolled Exclusivity</h4>
                <p>Restricted strictly to registered classroom students to maintain high-quality batches and personalized mentor tracking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SCREENSHOT SHOWCASE GRID */}
      <section className="app-screens-showcase">
        <div className="container">
          <div className="section-header text-center">
            <h2>LMS Platform Showcase</h2>
            <p>Take a closer look at the interfaces designed to make online learning interactive and seamless.</p>
          </div>

          <div className="screens-grid">
            {/* Screen 1: Desktop Classes */}
            <div className="screen-card desktop-card">
              <div className="screen-meta">
                <span className="tag">Web Dashboard</span>
                <h4>Classes & Recorded Vault</h4>
              </div>
              <div className="screen-img-container">
                <img 
                  src="/app-desktop-classes.png" 
                  alt="Desktop Classes Workspace"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="screenshot-placeholder" style={{ display: 'none' }}>
                  <Laptop size={32} className="text-muted" />
                  <p>My Classes Screen (Desktop)</p>
                </div>
              </div>
            </div>

            {/* Screen 2: Mobile Classes */}
            <div className="screen-card mobile-card">
              <div className="screen-meta">
                <span className="tag">Mobile App</span>
                <h4>Live & Upcoming Lectures</h4>
              </div>
              <div className="screen-img-container">
                <img 
                  src="/app-mobile-classes.png" 
                  alt="Mobile Classes Workspace"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="screenshot-placeholder" style={{ display: 'none' }}>
                  <Smartphone size={32} className="text-muted" />
                  <p>Classes List (Mobile)</p>
                </div>
              </div>
            </div>

            {/* Screen 3: Mobile Attendance */}
            <div className="screen-card mobile-card">
              <div className="screen-meta">
                <span className="tag">Mobile App</span>
                <h4>QR Attendance Check-in</h4>
              </div>
              <div className="screen-img-container">
                <img 
                  src="/app-mobile-attendance.png" 
                  alt="Mobile Attendance QR Check-in"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="screenshot-placeholder" style={{ display: 'none' }}>
                  <Smartphone size={32} className="text-muted" />
                  <p>QR Scanning Check-in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DETAILS FEATURES */}
      <section className="app-features-grid">
        <div className="container">
          <div className="section-header text-center">
            <h2>Ecosystem Features</h2>
            <p>Every tool necessary to track, prepare, and excel in competitive exams is built right into the platform.</p>
          </div>

          <div className="grid-2-col">
            {features.map((feature, idx) => (
              <div key={idx} className="app-feature-card">
                <div className="feat-icon-wrapper">
                  {feature.icon}
                </div>
                <div className="feat-info">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="app-cta-footer">
        <div className="container text-center">
          <h2>Ready to Unlock Your Portal?</h2>
          <p>
            Enroll in our MCS, SSC, or NEET preparation courses in Shillong to get your active login ID and password.
          </p>
          <div className="cta-buttons">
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
      </section>
    </main>
  );
}
