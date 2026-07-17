import React from "react";
import Link from "next/link";
import { Award, Users, BookOpen, Compass, ShieldCheck, HeartHandshake } from "lucide-react";

export const metadata = {
  title: "About Us - Fynestudy | Beyond Academics",
  description: "Learn about Fynestudy's mission to make competitive exam coaching like MCS, SSC, and NEET accessible, structured, and modern in Meghalaya.",
};

export default function About() {
  return (
    <div className="about-page">
      {/* 1. Header Hero */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1>Our Mission: Elevating Aspirants in Northeast India</h1>
            <p>
              Fynestudy is built in Meghalaya to empower candidates with the guidance, structure, and state-of-the-art tools needed to clear elite civil and medical entrance examinations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Core Story / Mission */}
      <section className="about-story-section">
        <div className="container grid-2">
          <div className="story-text">
            <span className="badge badge-primary">Who We Are</span>
            <h2>Bridging the Academic Guidance Gap</h2>
            <p>
              For years, competitive exam coaching was centralized in a few tier-1 cities, forcing students from Meghalaya and Northeast India to either relocate at great expense or study without structured direction.
            </p>
            <p>
              Fynestudy was created to solve this. We combine rigorous pedagogical practices—modeled after the country’s leading prep academies—with localized syllabus modules (such as state history, geography, and governance for MCS).
            </p>
            <p>
              By offering daily structured tests, transparent progress mapping, and an advanced AI Study Companion (SIAN), we give every candidate the tools to compete on equal footing at a fraction of the cost.
            </p>
          </div>
          <div className="story-stats-card card">
            <h3>Our Educational Impact</h3>
            <div className="story-stat-grid">
              <div className="story-stat-item">
                <Users size={32} className="text-accent" />
                <div>
                  <h4>500+</h4>
                  <p>Students Mentored</p>
                </div>
              </div>
              <div className="story-stat-item">
                <Award size={32} className="text-accent" />
                <div>
                  <h4>94%</h4>
                  <p>Syllabus Coverage Accuracy</p>
                </div>
              </div>
              <div className="story-stat-item">
                <BookOpen size={32} className="text-accent" />
                <div>
                  <h4>3+ Core Exams</h4>
                  <p>MCS, SSC, NEET Packages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p>The principles that guide our coaches, software engineers, and curriculum designers daily.</p>
          </div>

          <div className="grid-3">
            <div className="card value-card">
              <div className="value-icon">
                <Compass size={28} />
              </div>
              <h3>Clarity & Direction</h3>
              <p>
                We believe in transparent progress tracking. We outline exact syllabus items so that students never waste precious time wondering what to prepare.
              </p>
            </div>

            <div className="card value-card">
              <div className="value-icon">
                <ShieldCheck size={28} />
              </div>
              <h3>Rigorous Authenticity</h3>
              <p>
                No placeholder questions or copied exams. Our teachers draft original study sheets, daily quizzes, and mock tests that accurately mirror current test patterns.
              </p>
            </div>

            <div className="card value-card">
              <div className="value-icon">
                <HeartHandshake size={28} />
              </div>
              <h3>Localized Support</h3>
              <p>
                Designed in Shillong, we understand the local academic environment, state boards, and regional exam requirements better than any nationwide template platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Redirection CTA */}
      <section className="cta-banner-section">
        <div className="container cta-banner-container">
          <div className="cta-banner-content">
            <h2>Secure Your Seat in the Next Cohort</h2>
            <p>Register online to speak with our counselors, obtain exam syllabus structures, or join a free demo lecture.</p>
          </div>
          <div className="cta-banner-action">
            <Link href="/contact" className="btn btn-white btn-lg">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
