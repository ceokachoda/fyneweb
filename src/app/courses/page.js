"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Users, 
  FileText, 
  Award,
  Sparkles
} from "lucide-react";

export default function CourseCatalog() {
  const [filter, setFilter] = useState("all");

  const courses = [
    {
      id: "mcs",
      tag: "Civil Services",
      category: "civil",
      title: "Meghalaya Civil Services (MCS) Prep",
      desc: "Comprehensive coaching specifically designed for the Meghalaya Public Service Commission (MPSC) guidelines. Includes thorough local state affairs coverage and mains essay feedback.",
      duration: "12 Months Batch",
      timing: "10:00 AM - 01:30 PM",
      batchSize: "30 Students max",
      features: [
        "In-depth Meghalaya history, geography & budgets",
        "Structured weekly Mains answer writing drills",
        "Comprehensive CSAT numerical & verbal shortcuts",
        "Topper strategy workshops & mock interviews"
      ],
      status: "Admissions Open",
      badgeColor: "badge-primary"
    },
    {
      id: "neet",
      tag: "Medical Entrance",
      category: "medical",
      title: "NEET Preparation Academy",
      desc: "Rigorous concept training and assessments for medical aspirants. Strictly NCERT-centric Physics, Chemistry, and Biology lectures delivered by entrance specialists.",
      duration: "1 & 2 Year Batches",
      timing: "02:00 PM - 06:00 PM",
      batchSize: "35 Students max",
      features: [
        "Weekly Saturday NCERT mock test series",
        "Faculties available for daily doubt resolution",
        "Comprehensive mock performance analytics",
        "High-yielding study sheet booklets & formulas"
      ],
      status: "Admissions Open",
      badgeColor: "badge-success"
    },
    {
      id: "ssc",
      tag: "Government Exams",
      category: "government",
      title: "SSC Coaching Program",
      desc: "Result-oriented batch to build speed and accuracy for SSC CGL, CHSL, and other state/central government exams. Learn shortcuts and time-saving formulas.",
      duration: "6 Months Intensive",
      timing: "08:30 AM - 11:30 AM",
      batchSize: "40 Students max",
      features: [
        "Specialized quantitative aptitude shortcut modules",
        "Reasoning tricks, analogies & folding matrices",
        "Core grammar & verbal reading modules",
        "Previous years' questions (PYQ) mock sessions"
      ],
      status: "New Batch Starting Soon",
      badgeColor: "badge-primary"
    }
  ];

  const filteredCourses = filter === "all" 
    ? courses 
    : courses.filter(c => c.category === filter);

  return (
    <div className="catalog-page">
      {/* 1. Header Hero */}
      <section className="catalog-header">
        <div className="container">
          <span className="about-badge">
            <Sparkles size={14} /> Explore Our Batches
          </span>
          <h1>Targeted Academic Programs</h1>
          <p>
            Choose your exam preparation pathway. Every program combines premium study materials, expert local faculties, and active AI-assisted tools.
          </p>
        </div>
      </section>

      {/* 2. Catalog Content & Filters */}
      <section className="catalog-content-section" style={{ background: "var(--bg-light)", padding: "4rem 0 6rem 0" }}>
        <div className="container">
          {/* Filters Menu */}
          <div className="catalog-filters">
            <button 
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Programs
            </button>
            <button 
              className={`filter-btn ${filter === "civil" ? "active" : ""}`}
              onClick={() => setFilter("civil")}
            >
              Civil Services
            </button>
            <button 
              className={`filter-btn ${filter === "medical" ? "active" : ""}`}
              onClick={() => setFilter("medical")}
            >
              Medical Prep
            </button>
            <button 
              className={`filter-btn ${filter === "government" ? "active" : ""}`}
              onClick={() => setFilter("government")}
            >
              Government Jobs
            </button>
          </div>

          {/* Courses Listing Grid */}
          {filteredCourses.length === 1 ? (
            <div className="course-showcase-banner">
              <div className="showcase-info-col">
                <div className="showcase-header">
                  <span className={`course-badge course-badge-${filteredCourses[0].id}`}>{filteredCourses[0].tag}</span>
                  <span className="text-accent showcase-status">{filteredCourses[0].status}</span>
                </div>
                
                <h2 className="showcase-title">{filteredCourses[0].title}</h2>
                <p className="showcase-desc">{filteredCourses[0].desc}</p>
                
                <div className="showcase-features-container">
                  <h4 className="features-title">What you&apos;ll learn &amp; get:</h4>
                  <ul className="showcase-features-list">
                    {filteredCourses[0].features.map((feat, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="showcase-action-col">
                <div className="showcase-specs-card">
                  <div className="spec-item">
                    <Clock size={16} />
                    <div>
                      <span className="label">Duration</span>
                      <span className="value">{filteredCourses[0].duration}</span>
                    </div>
                  </div>
                  <div className="spec-item">
                    <Users size={16} />
                    <div>
                      <span className="label">Class Size</span>
                      <span className="value">{filteredCourses[0].batchSize}</span>
                    </div>
                  </div>
                  <div className="spec-item">
                    <Calendar size={16} />
                    <div>
                      <span className="label">Batch Timing</span>
                      <span className="value">{filteredCourses[0].timing}</span>
                    </div>
                  </div>
                </div>

                <div className="showcase-callout">
                  <Sparkles size={16} className="text-accent" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <p>Includes complete digital access to <strong>SIAN AI Study Companion</strong> and customized mock analysis.</p>
                </div>
                
                <div className="showcase-actions">
                  <Link href={`/courses/${filteredCourses[0].id}`} className="btn btn-outline">
                    View Syllabus
                  </Link>
                  <Link href={`/contact?course=${filteredCourses[0].id}`} className="btn btn-primary">
                    Enroll in Batch
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid-3 course-catalog-grid">
              {filteredCourses.map((course) => (
                <div 
                  key={course.id} 
                  className={`course-card course-card-${course.id} hover-glow`} 
                  style={{ display: "flex", flexDirection: "column", height: "100%" }}
                >
                  <div style={{ marginBottom: "1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                      <span className="course-badge">{course.tag}</span>
                      <span className="text-accent" style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.02em" }}>{course.status}</span>
                    </div>
                    <h3>{course.title}</h3>
                    <p style={{ fontSize: "0.95rem", color: "var(--text-medium)", minHeight: "80px", marginBottom: "1.5rem" }}>
                      {course.desc}
                    </p>

                    <ul className="course-features" style={{ margin: "1rem 0", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                      {course.features.map((feat, idx) => (
                        <li key={idx} style={{ display: "flex", gap: "0.8rem", fontSize: "0.9rem", color: "var(--text-secondary)", alignItems: "flex-start" }}>
                          <CheckCircle2 size={16} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginTop: "auto" }}>
                    {/* Detailed specs */}
                    <div className="course-card-footer-stats">
                      <div>
                        <Clock size={14} />
                        <span>{course.duration}</span>
                      </div>
                      <div>
                        <Users size={14} />
                        <span>{course.batchSize}</span>
                      </div>
                    </div>

                    <div className="course-card-actions" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginTop: "1.5rem" }}>
                      <Link href={`/courses/${course.id}`} className="btn btn-outline" style={{ padding: "0.65rem 0.5rem", fontSize: "0.9rem", width: "100%", textAlign: "center" }}>
                        Syllabus
                      </Link>
                      <Link href={`/contact?course=${course.id}`} className="btn btn-primary" style={{ padding: "0.65rem 0.5rem", fontSize: "0.9rem", width: "100%", textAlign: "center" }}>
                        Enroll
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Catalog Bottom Help banner */}
          <div className="card-glass hover-glow" style={{ padding: "3rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-color)", display: "grid", gridTemplateColumns: "1.2fr 0.85fr", gap: "2.5rem", alignItems: "center", marginTop: "4rem" }}>
            <div>
              <h3 style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>Unsure which syllabus fits your background?</h3>
              <p style={{ margin: 0, color: "var(--text-medium)" }}>
                Get custom academic guidance from our coaching mentors. We will review your college stream, career timeline, and current prep level to design a free personalized preparation plan.
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <Link href="/contact" className="btn btn-primary" style={{ gap: "0.5rem" }}>
                Request Callback <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
