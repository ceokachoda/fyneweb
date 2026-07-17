import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Calendar, CheckCircle2, FileText, Sparkles, BookOpen } from "lucide-react";
import EnrollmentForm from "@/components/EnrollmentForm";

const courseData = {
  mcs: {
    title: "Meghalaya Civil Services (MCS) Prep",
    subtitle: "Navigate the state civil services exam with structured preparation, state-focused syllabus modules, and mains writing drills.",
    badge: "Civil Services",
    summary: "Fynestudy's MCS preparation coaching is specifically designed to meet the strict guidelines of the Meghalaya Public Service Commission (MPSC). The program covers the entire spectrum of Prelims, Mains, and Personality test modules, with special focus on Northeast Indian affairs.",
    duration: "12 Months (Full Time)",
    timing: "Monday - Friday | 10:00 AM - 01:30 PM",
    syllabus: [
      { unit: "General Studies I (Prelims)", topics: ["History of India & Indian National Movement", "Physical, Social, Economic Geography of India", "Indian Polity & Constitution", "Environmental Ecology & Climate Change"] },
      { unit: "General Studies II (CSAT)", topics: ["Logical Reasoning & Analytical Ability", "Quantitative Aptitude & Basic Numeracy", "Decision Making & Problem Solving", "English Comprehension & Interpersonal Skills"] },
      { unit: "Meghalaya Special Focus Modules", topics: ["History, Heritage & Tribal Customary Laws of Meghalaya", "Geography, Land Tenure & Forest Policies", "State Administrative Structures & Budgets", "Current Affairs & Socio-Economic Policies"] },
      { unit: "Mains Answer Writing Evaluator", topics: ["Structured essay writing sessions", "Weekly practice papers with individual evaluations", "Topper strategy workshops and mock interviews"] }
    ],
    faq: [
      { q: "Is the CSAT paper covered in this batch?", a: "Yes, our CSAT module is taught by numerical aptitude specialists and includes intensive sessions on reasoning and quantitative shortcuts." },
      { q: "How are Mains evaluations conducted?", a: "Answer scripts are scanned and evaluated by experienced civil service mentors with detailed constructive feedback within 48 hours." }
    ]
  },
  ssc: {
    title: "SSC Coaching Program",
    subtitle: "Master the speed, quantitative tricks, and reasoning logic needed to clear SSC CGL & CHSL exams.",
    badge: "Government Exams",
    summary: "Our Staff Selection Commission (SSC) coaching is focused on high-speed problem-solving. We emphasize arithmetic shortcuts, spatial logic reasoning, grammatical error detection, and extensive mock drill series.",
    duration: "6 Months Intensive",
    timing: "Monday - Saturday | 08:30 AM - 11:30 AM",
    syllabus: [
      { unit: "Quantitative Aptitude", topics: ["Number Systems & Simplification", "Arithmetic (Percentage, Profit & Loss, SI & CI)", "Advanced Math (Algebra, Geometry, Mensuration)", "Trigonometry & Data Interpretation"] },
      { unit: "General Intelligence & Reasoning", topics: ["Coding-Decoding & Blood Relations", "Syllogism & Venn Diagrams", "Non-Verbal Reasoning & Folding Matrices", "Analogy & Direction Sense"] },
      { unit: "English Language", topics: ["Grammar Rules & Common Errors", "Vocabulary (Synonyms, Antonyms, Idioms)", "Reading Comprehension & Cloze Test", "Sentence Improvement & Conversions"] },
      { unit: "General Awareness", topics: ["General Science (Physics, Chemistry, Biology)", "Indian History, Polity & Geography", "Basic Economic Issues & Current Affairs", "Static GK & Computer Literacy"] }
    ],
    faq: [
      { q: "Are printed study materials provided?", a: "Yes, students receive complete subject-wise booklets, daily worksheets, and access to our digital portal with 50+ mock tests." },
      { q: "What is the batch size?", a: "To ensure individualized attention, we limit each classroom batch to a maximum of 40 students." }
    ]
  },
  neet: {
    title: "NEET Preparation Academy",
    subtitle: "Crack the medical entrance exam with NCERT-focused classes, doubt resolution, and exhaustive weekly mock tests.",
    badge: "Medical Entrance",
    summary: "Fynestudy's NEET program provides high-yielding concept discussions, NCERT-centric revisions, and rigorous mock test series. Under the guidance of medical coaching experts, students learn time-saving strategies and clear their foundational concepts.",
    duration: "1 Year & 2 Year Programs",
    timing: "Monday - Saturday | 02:00 PM - 06:00 PM",
    syllabus: [
      { unit: "Physics Module", topics: ["Mechanics & Properties of Matter", "Thermodynamics & Kinetic Theory", "Electromagnetism & Wave Optics", "Modern Physics & Electronic Devices"] },
      { unit: "Chemistry Module", topics: ["Physical Chemistry (Equilibrium, Kinetics, Electrochemistry)", "Inorganic Chemistry (Periodic Trends, Chemical Bonding)", "Organic Chemistry (Reaction Mechanisms, Hydrocarbons)", "Biomolecules & Green Chemistry"] },
      { unit: "Biology - Botany", topics: ["Diversity of Life & Cell Structure", "Plant Physiology & Photosynthesis", "Plant Reproduction & Genetics", "Ecology & Environmental Issues"] },
      { unit: "Biology - Zoology", topics: ["Animal Tissues & Human Physiology", "Genetics & Human Evolution", "Human Reproduction & Health", "Biotechnology & Applied Biology"] }
    ],
    faq: [
      { q: "How often are tests conducted?", a: "We run weekly topic-wise tests every Saturday, followed by monthly full-length NEET mock tests matching the latest NTA pattern." },
      { q: "Can I get individual doubts cleared?", a: "Yes, daily doubt-clearing sessions are scheduled after classes where faculties are personally available to resolve student queries." }
    ]
  }
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const course = courseData[id];
  if (!course) return { title: "Course Not Found - Fynestudy" };
  return {
    title: `${course.title} - Fynestudy`,
    description: course.subtitle,
  };
}

export default async function CourseDetailPage({ params }) {
  const { id } = await params;
  const course = courseData[id];

  if (!course) {
    notFound();
  }

  return (
    <div className="course-detail-page">
      {/* 1. Header Banner */}
      <section className="course-detail-hero">
        <div className="container">
          <div className="course-hero-content">
            <span className="badge badge-white">{course.badge}</span>
            <h1>{course.title}</h1>
            <p className="course-subtitle">{course.subtitle}</p>
            <div className="course-meta-strip">
              <div className="meta-item">
                <Clock size={18} />
                <span><strong>Duration:</strong> {course.duration}</span>
              </div>
              <div className="meta-item">
                <Calendar size={18} />
                <span><strong>Timing:</strong> {course.timing}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Description & Syllabus */}
      <section className="course-info-section">
        <div className="container course-info-grid">
          <div className="info-main-content">
            <h2>Course Overview</h2>
            <p className="course-summary-text">{course.summary}</p>

            <h2 className="syllabus-heading">Course Curriculum & Syllabus</h2>
            <div className="syllabus-grid">
              {course.syllabus.map((section, idx) => (
                <div className="syllabus-box" key={idx}>
                  <h3>{section.unit}</h3>
                  <ul>
                    {section.topics.map((topic, tIdx) => (
                      <li key={tIdx}>
                        <CheckCircle2 size={16} className="text-accent" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Course FAQs */}
            <h2 className="syllabus-heading mt-4">Course FAQ</h2>
            <div className="course-faq-list">
              {course.faq.map((item, fIdx) => (
                <div className="course-faq-item card" key={fIdx}>
                  <h4>{item.q}</h4>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Form */}
          <div className="info-sidebar">
            <div className="sticky-sidebar">
              <EnrollmentForm defaultCourse={id} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
