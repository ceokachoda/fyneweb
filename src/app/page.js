"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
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
  CheckCircle
} from "lucide-react";

export default function Home() {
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

  // Syllabus Tracker state
  const [activeTrackerTab, setActiveTrackerTab] = useState("mcs");
  const [checkedTopics, setCheckedTopics] = useState([]);

  const trackerData = {
    mcs: [
      { id: "mcs-1", title: "Meghalaya Geography & Land Tenure", desc: "Understand regional topography, forest patterns, and MPSC-specific land laws." },
      { id: "mcs-2", title: "CSAT Quantitative Aptitude", desc: "Learn quick mental calculations, ratios, and time-management shortcuts." },
      { id: "mcs-3", title: "Indian Constitution & Polity", desc: "Master Articles, local governance, and district council administration." },
      { id: "mcs-4", title: "Mains Answer Writing & Evaluation", desc: "Practice weekly essay topics and obtain feedback within 48 hours." },
    ],
    neet: [
      { id: "neet-1", title: "NCERT Cell Biology & Genetics", desc: "Core botany and zoology theories, cell cycles, and DNA replication rules." },
      { id: "neet-2", title: "Mechanics & Wave Optics", desc: "Solve kinematics equations, light diffraction, and interference patterns." },
      { id: "neet-3", title: "Organic Reaction Mechanisms", desc: "Understand electrophilic additions, nucleophilic substitutions, and hydrocarbons." },
      { id: "neet-4", title: "Botany Plant Physiology", desc: "Master photosynthesis cycles, respiration, hormones, and mineral nutrition." },
    ],
    ssc: [
      { id: "ssc-1", title: "Simplification & Digital Sum", desc: "Shortcuts to calculate large arithmetic sums within 10 seconds." },
      { id: "ssc-2", title: "Coding-Decoding & Venn Diagrams", desc: "Logical mapping, blood relations, and non-verbal reasoning patterns." },
      { id: "ssc-3", title: "English Error Detection", desc: "Spot grammatical mistakes, modifiers, and idiomatic errors easily." },
      { id: "ssc-4", title: "General Science & Static GK", desc: "Quick revision points covering general history, geography, and physics." },
    ]
  };

  const toggleTopic = (topicId) => {
    if (checkedTopics.includes(topicId)) {
      setCheckedTopics(checkedTopics.filter(id => id !== topicId));
    } else {
      setCheckedTopics([...checkedTopics, topicId]);
    }
  };

  const resetTracker = () => {
    const currentTopicIds = trackerData[activeTrackerTab].map(t => t.id);
    setCheckedTopics(checkedTopics.filter(id => !currentTopicIds.includes(id)));
  };

  const currentTabTopics = trackerData[activeTrackerTab];
  const currentCompletedCount = currentTabTopics.filter(t => checkedTopics.includes(t.id)).length;
  const progressPercentage = Math.round((currentCompletedCount / currentTabTopics.length) * 100);
  const isTrackerComplete = currentCompletedCount === currentTabTopics.length;

  // --- DAILY QUIZ STATE & DATA ---
  const [activeQuizTab, setActiveQuizTab] = useState("neet");
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState({}); // { exam: index }
  const [quizScore, setQuizScore] = useState(0);
  const [submittedQuizzes, setSubmittedQuizzes] = useState([]); // Array of exams submitted

  const quizData = {
    neet: {
      tag: "Medical Entrance (Biology)",
      question: "Which of the following stages of mitosis is characterized by the alignment of chromosomes at the equatorial plate of the dividing cell?",
      options: [
        { text: "Prophase", isCorrect: false },
        { text: "Metaphase", isCorrect: true },
        { text: "Anaphase", isCorrect: false },
        { text: "Telophase", isCorrect: false }
      ],
      explanation: "During Metaphase, the spindle fibers attach to the kinetochores of chromosomes, and chromosomes are aligned along the metaphase plate (equatorial plate) at the center of the cell. This is a classic [Easy] difficulty question direct from NCERT Biology."
    },
    mcs: {
      tag: "Civil Services (Meghalaya GK)",
      question: "Under the Sixth Schedule of the Constitution of India, which body governs local administrative and customary affairs in the Khasi Hills region of Meghalaya?",
      options: [
        { text: "Meghalaya Legislative Assembly", isCorrect: false },
        { text: "Khasi Hills Autonomous District Council (KHADC)", isCorrect: true },
        { text: "Shillong Municipal Board", isCorrect: false },
        { text: "State Border Commission", isCorrect: false }
      ],
      explanation: "The Khasi Hills Autonomous District Council (KHADC) is a constitutional body established under the Sixth Schedule of the Constitution to administer and protect tribal lands, customs, and laws in the Khasi Hills districts. This constitutes a high-yield topic in MPSC/MCS state-specific governance modules."
    },
    ssc: {
      tag: "Government Exams (Aptitude)",
      question: "A merchant buys a book for ₹80 and marks it up by 25%. He then sells it at a discount of 10%. What is his overall gain percentage?",
      options: [
        { text: "15%", isCorrect: false },
        { text: "12.5%", isCorrect: true },
        { text: "10%", isCorrect: false },
        { text: "18%", isCorrect: false }
      ],
      explanation: "Cost Price = ₹80. Marked Price = 80 * 1.25 = ₹100. Selling Price after 10% discount = 100 * 0.90 = ₹90. Gain = ₹90 - ₹80 = ₹10. Gain % = (10 / 80) * 100 = 12.5%. Shortcut Trick: Use successive percentage change formula: (+25) + (-10) + (25 * -10)/100 = 15 - 2.5 = 12.5%."
    }
  };

  const handleSelectQuizAnswer = (exam, optionIndex) => {
    if (submittedQuizzes.includes(exam)) return;
    setSelectedQuizAnswers({
      ...selectedQuizAnswers,
      [exam]: optionIndex
    });
  };

  const handleSubmitQuiz = (exam) => {
    const selectedIdx = selectedQuizAnswers[exam];
    if (submittedQuizzes.includes(exam) || selectedIdx === undefined) return;
    
    const isCorrect = quizData[exam].options[selectedIdx].isCorrect;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
    setSubmittedQuizzes([...submittedQuizzes, exam]);
  };

  // Testimonials Carousel state
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      initials: "AS",
      name: "Amanda Sangma",
      exam: "Cleared MCS Exam (Rank 12)",
      text: "Fynestudy completely changed my preparation. The localized Meghalaya state syllabus modules gave me a distinct edge in General Studies. The structured tests and SIAN AI counselor kept me consistent daily!"
    },
    {
      initials: "DK",
      name: "Daniel Kharbuli",
      exam: "NEET Score 685/720",
      text: "The NCERT Biology drills and Physics doubt-clearing sessions at the Shillong center were top-notch. I did all my Saturday mock tests on their platform and monitored my speed improvements down to the second."
    },
    {
      initials: "RL",
      name: "Rishav Lyngdoh",
      exam: "Cleared SSC CGL (A.S.O)",
      text: "Speed is everything in SSC. Learning the quantitative shortcuts and digital sum methods saved me precious minutes in the exam hall. I highly recommend their structured intensive course batches."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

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
      </div>

      {/* 1. HERO SECTION */}
      <section className="hero-section" style={{ position: "relative", zIndex: 1 }}>
        <div className="container hero-grid">
          <div className="hero-content reveal active">
            <span className="hero-badge" style={{ animation: "pulse-ring 3s infinite" }}>
              <Sparkles size={16} /> Beyond Academics
            </span>
            <h1>Redefining Competitive Exam Preparation</h1>
            <p>
              Unlock your potential with premium coaching for <strong>MCS</strong>, <strong>SSC</strong>, and <strong>NEET</strong>. Get structured daily practice, expert syllabus coverage, and your personal AI study companion.
            </p>
            <div className="hero-ctas">
              <Link href="/courses" className="btn btn-primary">
                Explore Courses <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Get Free Counseling
              </Link>
            </div>
            
            {/* Trust stats */}
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">94%</span>
                <span className="stat-label">Success Rate</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Aspirants Trained</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">100k+</span>
                <span className="stat-label">Practice Questions</span>
              </div>
            </div>
          </div>
          
          {/* Hero graphic mockup (Chat Widget with Glow Status and Entry Animations) */}
          <div className="hero-graphic reveal active">
            <div className="sian-chat-mockup hover-glow" style={{ border: "1px solid rgba(37,99,235,0.15)" }}>
              <div className="chat-header">
                <div className="avatar-glow">S</div>
                <div>
                  <h4>SIAN &bull; AI Companion</h4>
                  <p className="status">Online &bull; Ready to tutor</p>
                </div>
              </div>
              <div className="chat-body" ref={chatBodyRef}>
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
              <div className="chat-prompts-container">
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

      {/* 2. WHY CHOOSE FYNESTUDY PILLARS */}
      <section className="features-section reveal">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Pedagogy</h2>
            <p>We build our curriculum around three pillars designed to bring out peak student performance.</p>
          </div>
          
          <div className="grid-3">
            <div className="card feature-card hover-glow">
              <div className="feature-icon-wrapper">
                <ClipboardList size={28} />
              </div>
              <h3>Structured Daily Practice</h3>
              <p>
                Consistency beats cramming. Our students engage in daily assessment quizzes that reinforce lecture topics, helping you retain information and gauge weaknesses.
              </p>
            </div>
            
            <div className="card feature-card hover-glow">
              <div className="feature-icon-wrapper">
                <BookOpen size={28} />
              </div>
              <h3>Syllabus Transparency</h3>
              <p>
                No guesswork. We break down the complex MCS, NEET, and SSC guidelines into trackable, bite-sized tasks so you always know what to study next.
              </p>
            </div>
            
            <div className="card feature-card hover-glow">
              <div className="feature-icon-wrapper">
                <Sparkles size={28} />
              </div>
              <h3>SIAN AI Assistant</h3>
              <p>
                An interactive AI companion trained on competitive syllabi. Get instant answers to complex equations, history timelines, or polity sections, 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: INTERACTIVE SYLLABUS PROGRESS TRACKER WIDGET */}
      <section className="tracker-section reveal">
        <div className="container tracker-grid">
          <div>
            <span className="badge badge-primary">Interactive Demo</span>
            <h2>Syllabus Transparency In Action</h2>
            <p style={{ color: "var(--text-medium)", marginBottom: "1.5rem" }}>
              Don't study blindly. Our LMS breaks down the massive civil services, medical, and banking syllabi into small, checkbox goals. Toggle the subjects below to experience our curriculum tracker.
            </p>

            <div className="tracker-tabs">
              <button 
                className={`tracker-tab-btn ${activeTrackerTab === "mcs" ? "active" : ""}`}
                onClick={() => { setActiveTrackerTab("mcs"); }}
              >
                MCS Prep
              </button>
              <button 
                className={`tracker-tab-btn ${activeTrackerTab === "neet" ? "active" : ""}`}
                onClick={() => { setActiveTrackerTab("neet"); }}
              >
                NEET Prep
              </button>
              <button 
                className={`tracker-tab-btn ${activeTrackerTab === "ssc" ? "active" : ""}`}
                onClick={() => { setActiveTrackerTab("ssc"); }}
              >
                SSC Coaching
              </button>
            </div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <button onClick={resetTracker} className="btn btn-outline" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
                Reset Current Tracker
              </button>
              <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                Checked: <strong>{currentCompletedCount} of {currentTabTopics.length}</strong> topics
              </span>
            </div>
          </div>

          <div className="card tracker-widget-card hover-glow" style={{ minHeight: "360px", display: "flex", flexDirection: "column" }}>
            {isTrackerComplete && (
              <div className="tracker-completion-overlay">
                <div className="celebration-icon-wrapper">
                  <CheckCircle size={48} />
                </div>
                <h3>100% Mastered!</h3>
                <p>This is how Fynestudy helps you track, review, and complete your exam syllabus methodically.</p>
                <button onClick={resetTracker} className="btn btn-primary" style={{ padding: "0.6rem 1.25rem", fontSize: "0.9rem" }}>
                  Try Again
                </button>
              </div>
            )}

            <div className="tracker-progress-wrapper">
              <div className="tracker-progress-header">
                <span>{activeTrackerTab.toUpperCase()} Progress</span>
                <span className="text-accent">{progressPercentage}%</span>
              </div>
              <div className="tracker-progress-bar-bg">
                <div 
                  className="tracker-progress-bar-fill" 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="tracker-checklist">
              {currentTabTopics.map((topic) => {
                const isChecked = checkedTopics.includes(topic.id);
                return (
                  <div 
                    key={topic.id} 
                    className={`tracker-checklist-item ${isChecked ? "checked" : ""}`}
                    onClick={() => toggleTopic(topic.id)}
                  >
                    <div className="tracker-checkbox">
                      {isChecked && <CheckCircle size={14} style={{ strokeWidth: 3 }} />}
                    </div>
                    <div className="tracker-item-text">
                      <h4>{topic.title}</h4>
                      <p>{topic.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: DAILY PRACTICE MINI-QUIZ WIDGET */}
      <section className="quiz-section reveal">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-primary">Active Learning</span>
            <h2>Test Your Knowledge</h2>
            <p>Consistency is key to clearing competitive exams. Try our daily micro-quiz challenge below.</p>
          </div>

          <div className="card quiz-container-card hover-glow">
            {/* Quiz Navigation Tabs */}
            <div className="quiz-tabs">
              <button 
                className={`quiz-tab-btn ${activeQuizTab === "neet" ? "active" : ""}`}
                onClick={() => setActiveQuizTab("neet")}
              >
                NEET Challenge
              </button>
              <button 
                className={`quiz-tab-btn ${activeQuizTab === "mcs" ? "active" : ""}`}
                onClick={() => setActiveQuizTab("mcs")}
              >
                MCS Challenge
              </button>
              <button 
                className={`quiz-tab-btn ${activeQuizTab === "ssc" ? "active" : ""}`}
                onClick={() => setActiveQuizTab("ssc")}
              >
                SSC Challenge
              </button>
            </div>

            {/* Quiz Question Box */}
            <div className="quiz-question-box">
              <span className="quiz-tag">{quizData[activeQuizTab].tag}</span>
              <h3>{quizData[activeQuizTab].question}</h3>
            </div>

            {/* Quiz Options List */}
            <div className="quiz-options-list">
              {quizData[activeQuizTab].options.map((option, optIdx) => {
                const isSelected = selectedQuizAnswers[activeQuizTab] === optIdx;
                const isSubmitted = submittedQuizzes.includes(activeQuizTab);
                
                let evalClass = "";
                if (isSubmitted) {
                  if (option.isCorrect) {
                    evalClass = "correct-eval";
                  } else if (isSelected) {
                    evalClass = "incorrect-eval";
                  }
                } else if (isSelected) {
                  evalClass = "selected";
                }

                const letter = String.fromCharCode(65 + optIdx); // A, B, C, D

                return (
                  <button
                    key={optIdx}
                    className={`quiz-option-button ${evalClass}`}
                    onClick={() => handleSelectQuizAnswer(activeQuizTab, optIdx)}
                    disabled={isSubmitted}
                  >
                    <span>
                      <span className="quiz-option-letter">{letter}.</span> {option.text}
                    </span>
                    {isSubmitted && option.isCorrect && (
                      <span className="text-accent" style={{ fontWeight: "700", color: "#22c55e" }}>✓ Correct</span>
                    )}
                    {isSubmitted && isSelected && !option.isCorrect && (
                      <span className="text-accent" style={{ fontWeight: "700", color: "#ef4444" }}>✗ Incorrect</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation box shown after submission */}
            {submittedQuizzes.includes(activeQuizTab) && (
              <div className={`quiz-feedback-box ${quizData[activeQuizTab].options[selectedQuizAnswers[activeQuizTab]].isCorrect ? "correct" : "incorrect"}`}>
                <h4>
                  {quizData[activeQuizTab].options[selectedQuizAnswers[activeQuizTab]].isCorrect ? "✓ Well Done! Correct Answer" : "✗ Incorrect Option Selected"}
                </h4>
                <p>{quizData[activeQuizTab].explanation}</p>
              </div>
            )}

            {/* Quiz Footer Actions */}
            <div className="quiz-footer">
              <div className="quiz-stats">
                Score: <span className="text-accent" style={{ fontSize: "1.1rem" }}>{quizScore}</span> / {submittedQuizzes.length} completed
              </div>
              <div>
                {!submittedQuizzes.includes(activeQuizTab) ? (
                  <button 
                    className="btn btn-primary"
                    disabled={selectedQuizAnswers[activeQuizTab] === undefined}
                    onClick={() => handleSubmitQuiz(activeQuizTab)}
                  >
                    Submit Answer
                  </button>
                ) : (
                  <span style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: "600" }}>
                    ✓ Question Completed
                  </span>
                )}
              </div>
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
              <div className="course-card hover-glow" key={course.id}>
                <div className="course-card-image">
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
                        <CheckCircle2 size={16} className="text-accent" />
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

      {/* NEW SECTION: SUCCESS STORIES TESTIMONIALS CAROUSEL */}
      <section className="testimonials-section reveal">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-success" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}>Success Stories</span>
            <h2>Proven Results in Shillong</h2>
            <p>Read experiences from students who trained at Fynestudy and achieved top honors.</p>
          </div>

          <div className="testimonial-carousel-container">
            <div 
              className="testimonial-track" 
              style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
            >
              {testimonials.map((test, idx) => (
                <div 
                  key={idx} 
                  className={`testimonial-slide ${activeTestimonial === idx ? "active" : ""}`}
                >
                  <div className="testimonial-card-inner">
                    <div className="testimonial-quote-icon">“</div>
                    <p className="testimonial-text">{test.text}</p>
                    <div className="testimonial-author-info">
                      <div className="author-avatar-initial">{test.initials}</div>
                      <h4>{test.name}</h4>
                      <p>{test.exam}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="carousel-dots">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`carousel-dot ${activeTestimonial === idx ? "active" : ""}`}
                  aria-label={`Go to testimonial slide ${idx + 1}`}
                ></button>
              ))}
            </div>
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
