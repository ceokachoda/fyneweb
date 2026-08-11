"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import "./hero-carousel.css";
import { 
  BookOpen, 
  Award, 
  Users, 
  CheckCircle2, 
  MessageSquare, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  ClipboardList, 
  Plus, 
  Minus, 
  ArrowUpRight,
  Search,
  CheckCircle,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function Home() {
  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const heroSlides = [
    {
      badge: "Beyond Academics",
      title: "Redefining Competitive Exam Preparation",
      desc: "Unlock your potential with premium coaching for MCS, SSC, and NEET. Get structured daily practice, expert syllabus coverage, and your personal AI study companion.",
      icon: <Sparkles size={16} />,
      image: "/banners/banner_general.png"
    },
    {
      badge: "Civil Services",
      title: "Master MCS Prelims & Mains",
      desc: "Comprehensive coaching covering Meghalaya-specific topics, General Studies, and structured Mains answer writing feedback.",
      icon: <Award size={16} />,
      image: "/banners/banner_mcs.png"
    },
    {
      badge: "Medical Entrance",
      title: "NEET Preparation Academy",
      desc: "Focus on high-yielding Biology, Physics, and Chemistry syllabus with custom doubt clearance and regular assessments.",
      icon: <CheckCircle2 size={16} />,
      image: "/banners/banner_neet.png"
    },
    {
      badge: "Government Exams",
      title: "SSC Coaching Program",
      desc: "Learn shortcuts and time-management skills for SSC CGL & CHSL with our intensive training batches.",
      icon: <Clock size={16} />,
      image: "/banners/banner_ssc.png"
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));

  // FAQ accordion state
  const [activeFaq, setActiveFaq] = useState(null);
  const [faqSearch, setFaqSearch] = useState("");

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // SIAN AI Chat state
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am SIAN, your AI Study Companion. I can answer admissions questions, explain syllabus topics, or help you solve prep questions for MCS, SSC, and NEET. What are we studying today?",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatBodyRef = useRef(null);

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

  const testimonials = [
    {
      initials: "AS",
      name: "Amanda Sangma",
      exam: "Meghalaya Civil Services",
      result: "Rank 12",
      tag: "MCS Topper",
      theme: "mcs",
      location: "Shillong, Meghalaya",
      text: "Fynestudy completely changed my preparation. The localized Meghalaya state syllabus modules gave me a distinct edge in General Studies. The structured tests and SIAN AI counselor kept me consistent daily!"
    },
    {
      initials: "DK",
      name: "Daniel Kharbuli",
      exam: "NEET Medical Entrance",
      result: "Score 685/720",
      tag: "NEET Elite",
      theme: "neet",
      location: "Shillong, Meghalaya",
      text: "The NCERT Biology drills and Physics doubt-clearing sessions at the Shillong center were top-notch. I did all my Saturday mock tests on their platform and monitored my speed improvements down to the second."
    },
    {
      initials: "RL",
      name: "Rishav Lyngdoh",
      exam: "SSC CGL Exam",
      result: "A.S.O Cleared",
      tag: "SSC Master",
      theme: "ssc",
      location: "Shillong, Meghalaya",
      text: "Speed is everything in SSC. Learning the quantitative shortcuts and digital sum methods saved me precious minutes in the exam hall. I highly recommend their structured intensive course batches."
    }
  ];

  // Scroll Reveal Observer
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((r) => observer.observe(r));
    return () => reveals.forEach((r) => observer.unobserve(r));
  }, []);

  const courses = [
    {
      id: "mcs",
      tag: "Civil Services",
      title: "MCS (Meghalaya Civil Services)",
      desc: "Comprehensive coaching for MCS Prelims and Mains. Complete coverage of General Studies, Meghalaya-specific topics, and CSAT.",
      duration: "12 Months Batch",
      features: ["Daily General Studies tests", "State history & geography modules", "Structured Mains answer writing feedback"],
      link: "/courses/mcs",
      status: "Admissions Open",
    },
    {
      id: "neet",
      tag: "Medical Entrance",
      title: "NEET Preparation Academy",
      desc: "Rigorous training for NEET aspirants. Focus on high-yielding Biology, Physics, and Chemistry syllabus with regular assessment.",
      duration: "1 Year & 2 Year Programs",
      features: ["Weekly NEET syllabus mock tests", "Custom doubts clearance sessions", "Detailed performance analytics & reports"],
      link: "/courses/neet",
      status: "New Batch Starting Soon",
    },
    {
      id: "ssc",
      tag: "Government Exams",
      title: "SSC Coaching Program",
      desc: "Structured training program for SSC CGL, CHSL, and other competitive state exams. Learn shortcuts and time-management skills.",
      duration: "6 Months Intensive",
      features: ["Quantitative aptitude shortcuts", "Reasoning & English core modules", "Previous years' question discussions"],
      link: "/courses/ssc",
      status: "Admissions Open",
    },
  ];

  const faqs = [
    {
      q: "When do the new batches for MCS 2026/2027 start?",
      a: "New batches for the Meghalaya Civil Services (MCS) exam start quarterly. Please check our course page or fill out the enrollment inquiry form to receive the exact commencement dates for the upcoming batch.",
    },
    {
      q: "Does the platform offer local/regional syllabus coverage for Meghalaya?",
      a: "Yes! Our MCS program includes dedicated, in-depth modules on Meghalaya's history, geography, governance, tribal culture, and state affairs, which form a crucial part of the state civil services syllabus.",
    },
    {
      q: "What is SIAN, and how does it help students?",
      a: "SIAN is Fynestudy's custom AI Study Companion. It is integrated into our student portal, allowing you to ask queries, get detailed step-by-step explanations, summarize lengthy chapters, and track which syllabus topics you have mastered.",
    },
    {
      q: "Can I enroll in online or hybrid modes?",
      a: "Our core platform provides digital resources, test series, and LMS tracking. We support structured hybrid models which link directly with our partner classrooms and online live lectures.",
    },
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(faqSearch.toLowerCase()) || 
    faq.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div className="home-page-container" style={{ position: "relative" }}>
      {/* Background Glows for Premium Aesthetics */}
      <div className="hero-glow-container">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>
        <div className="hero-glow-3"></div>
      </div>

      {/* 1. HERO SECTION & BENTO DASHBOARD */}
      <section className="hero-section">
        {/* Centered Hero Header - Replaced with Dynamic Carousel */}
        <div 
          className="hero-section-centered reveal-item delay-1" 
          style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="hero-carousel-container has-banners">
            {heroSlides.map((slide, idx) => (
              <div 
                key={idx} 
                className={`hero-slide ${idx === currentSlide ? 'active' : 'exit'}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="slide-overlay"></div>
                <div className="slide-content-wrapper">
                  <div className="slide-badge">
                    {slide.icon} {slide.badge}
                  </div>
                  <h1 className="slide-title">{slide.title}</h1>
                  <p className="slide-desc">{slide.desc}</p>
                </div>
              </div>
            ))}
            
            {/* Carousel Navigation */}
            <div className="carousel-nav">
              <button className="carousel-arrow" onClick={prevSlide} aria-label="Previous slide">
                <ChevronLeft size={18} />
              </button>
              
              <div className="carousel-dots">
                {heroSlides.map((_, idx) => (
                  <button 
                    key={idx}
                    className={`carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              
              <button className="carousel-arrow" onClick={nextSlide} aria-label="Next slide">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          
          <div className="hero-ctas-centered reveal-item delay-4" style={{ marginTop: '2.5rem' }}>
            <Link href="/courses" className="btn btn-primary">
              Explore Courses <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Get Free Counseling
            </Link>
          </div>
          
          {/* Trust stats centered pill bar */}
          <div className="hero-stats-centered reveal-item delay-5">
            <div className="stat-item-centered">
              <span className="stat-number-centered">94%</span>
              <span className="stat-label-centered">Success Rate</span>
            </div>
            <div className="stat-divider-centered"></div>
            <div className="stat-item-centered">
              <span className="stat-number-centered">500+</span>
              <span className="stat-label-centered">Aspirants Trained</span>
            </div>
            <div className="stat-divider-centered"></div>
            <div className="stat-item-centered">
              <span className="stat-number-centered">100k+</span>
              <span className="stat-label-centered">Practice Questions</span>
            </div>
          </div>
        </div>

        {/* Bento Grid Dashboard */}
        <div className="bento-dashboard reveal-item delay-4">
          
          {/* Left Column: SIAN AI Description & Value Proposition */}
          <div className="bento-card sian-explanation-card hover-glow">
            <div className="teaser-badge">
              <Sparkles size={14} /> Fynestudy Smart Core
            </div>
            <h2>Your Personal 24/7 <span className="highlight-text">AI Tutor & Study Companion</span></h2>
            <p className="teaser-subtitle">
              SIAN is custom-built to help competitive exam aspirants master their syllabi, practice questions, and clarify complex concepts instantly.
            </p>
            
            <div className="explanation-features">
              <div className="exp-feature-item">
                <div className="exp-icon-wrapper theme-cyan">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h4>Syllabus Deep Dives</h4>
                  <p>Get instant, simplified breakdowns of local Meghalaya GK, MCS polity, and complex NEET/SSC topics.</p>
                </div>
              </div>

              <div className="exp-feature-item">
                <div className="exp-icon-wrapper theme-indigo">
                  <Award size={18} />
                </div>
                <div>
                  <h4>High-Yield Math Shortcuts</h4>
                  <p>Master fast quantitative tricks, digital sum calculation shortcuts, and CSAT reasoning hacks.</p>
                </div>
              </div>

              <div className="exp-feature-item">
                <div className="exp-icon-wrapper theme-purple">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4>Interactive Practice & Drills</h4>
                  <p>Solve doubt-clearing follow-ups and review questions matching the latest NTA and regional exam standards.</p>
                </div>
              </div>
            </div>

            <div className="explanation-footer-link">
              <Link href="/sian" className="btn btn-secondary teaser-cta w-full">
                Launch Fullscreen Mode <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right Column: Live SIAN AI Chatbox */}
          <div className="bento-card sian-homepage-chat-card hover-glow">
            {/* SIAN Chat Widget */}
            <div className="sian-chat-mockup" style={{ animation: "none", width: "100%", maxWidth: "100%", height: "100%", borderRadius: 0, border: "none", boxShadow: "none", display: "flex", flexDirection: "column" }}>
              <div className="chat-header" style={{ position: "relative" }}>
                <div className="mock-window-controls">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="chat-header-center" style={{ display: "flex", alignItems: "center", gap: "0.85rem", width: "100%", justifyContent: "center" }}>
                  <div className="avatar-glow">S</div>
                  <div style={{ textAlign: "left" }}>
                    <h4 style={{ margin: 0 }}>SIAN &bull; AI Study Companion</h4>
                    <p className="status" style={{ margin: 0 }}>Online &bull; Ready to tutor</p>
                  </div>
                </div>
              </div>
              <div className="chat-body" ref={chatBodyRef} style={{ minHeight: "300px", flex: 1 }}>
                {messages.map((msg, index) => (
                  <div className={`chat-msg ${msg.sender === "bot" ? "bot" : "user"}`} key={index}>
                    <p>{msg.text}</p>
                  </div>
                ))}
                {isLoading && (
                  <div className="chat-msg bot typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                )}
              </div>

              {/* Chat Quick Start Prompts */}
              <div className="chat-prompts-container" style={{ padding: "0.75rem 1.25rem", background: "rgba(248, 250, 252, 0.8)", borderTop: "1px solid rgba(15, 23, 42, 0.05)", display: "flex", gap: "0.5rem" }}>
                <button 
                  type="button" 
                  className="chat-prompt-pill" 
                  disabled={isLoading}
                  onClick={() => handleQuickPrompt("Show MCS Meghalaya syllabus topics")}
                >
                  MCS Syllabus
                </button>
                <button 
                  type="button" 
                  className="chat-prompt-pill" 
                  disabled={isLoading}
                  onClick={() => handleQuickPrompt("Give me a quick SSC math shortcut trick")}
                >
                  SSC Math Trick
                </button>
                <button 
                  type="button" 
                  className="chat-prompt-pill" 
                  disabled={isLoading}
                  onClick={() => handleQuickPrompt("How does Fynestudy help NEET biology prep?")}
                >
                  NEET Biology
                </button>
              </div>

              <form onSubmit={handleSendMessage} className="chat-footer">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={isLoading ? "SIAN is typing..." : "Ask SIAN a study question..."}
                  disabled={isLoading}
                  className="chat-input-field"
                />
                <button type="submit" className="chat-send-btn" disabled={isLoading || !inputText.trim()}>
                  Send
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* 3. COURSES SECTION */}
      <section id="courses" className="courses-section reveal">
        <div className="container">
          <div className="section-header">
            <h2>Targeted Preparation Programs</h2>
            <p>Choose your pathway. Each course is carefully mapped to current syllabi and exam formats.</p>
          </div>
          
          <div className="grid-3">
            {courses.map((course) => (
              <div className={`course-card course-card-${course.id} hover-glow`} key={course.id}>
                <div className="course-card-image">
                  <div className="header-grid-overlay"></div>
                  <div className="header-orb"></div>
                  <div className="course-tag">{course.tag}</div>
                  <div className="course-badge-status">{course.status}</div>
                </div>
                <div className="course-card-content">
                  <h3>{course.title}</h3>
                  <p>{course.desc}</p>
                  
                  <div className="course-info-row">
                    <Clock size={16} /> <span>{course.duration}</span>
                  </div>

                  <ul className="course-features">
                    {course.features.map((feat, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="course-card-actions">
                    <Link href={`/courses/${course.id}`} className="btn btn-outline w-full text-center">
                      View Details
                    </Link>
                    <Link href={`/contact?course=${course.id}`} className="btn btn-primary w-full text-center">
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION: SUCCESS STORIES TESTIMONIALS GRID */}
      <section className="testimonials-section-v2 reveal">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-success" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>Success Stories</span>
            <h2>Proven Results in Shillong</h2>
            <p>Read experiences from students who trained at Fynestudy and achieved top honors.</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((test, idx) => (
              <div 
                key={idx} 
                className={`testimonial-card-v2 theme-${test.theme} hover-glow`}
              >
                <div className="card-badge-row">
                  <span className="exam-badge">{test.tag}</span>
                  <span className="verified-badge">
                    <CheckCircle size={12} /> Verified Student
                  </span>
                </div>
                
                <div className="achievement-box">
                  <div className="achievement-rank">{test.result}</div>
                  <div className="achievement-label">{test.exam}</div>
                </div>

                <p className="testimonial-quote">
                  {test.text}
                </p>

                <div className="testimonial-divider"></div>

                <div className="testimonial-user-profile">
                  <div className="avatar-wrapper">{test.initials}</div>
                  <div className="user-details">
                    <h4>{test.name}</h4>
                    <p>{test.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION: ADMISSION INQUIRY BAR */}
      <section className="cta-banner-section reveal">
        <div className="container cta-banner-container">
          <div className="cta-banner-content">
            <h2>Ready to Begin Your Preparation Journey?</h2>
            <p>Get in touch with our expert academic counselors today to determine the right batch and strategy for you.</p>
          </div>
          <div className="cta-banner-action">
            <Link href="/contact" className="btn btn-white btn-lg">
              Get Started Today <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQs SECTION */}
      <section className="faq-section reveal">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about our curriculum, state syllabus coverage, and academic help.</p>
          </div>

          {/* Dynamic FAQ Search Input */}
          <div className="faq-search-wrapper">
            <Search className="faq-search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search FAQs (e.g. 'MCS', 'online', 'syllabus')..."
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="faq-search-input"
            />
          </div>
          
          <div className="faq-list">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => {
                const actualIndex = faqs.findIndex(f => f.q === faq.q);
                const isSelected = activeFaq === actualIndex;
                return (
                  <div 
                    className={`faq-item ${isSelected ? "active" : ""}`} 
                    key={index}
                    onClick={() => toggleFaq(actualIndex)}
                  >
                    <div className="faq-question">
                      <h4>{faq.q}</h4>
                      <span className="faq-icon-toggle">
                        {isSelected ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </div>
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="faq-no-results">
                <h4>No FAQs match your search query</h4>
                <p>Try searching another keyword, or submit a custom query on our Contact page.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
