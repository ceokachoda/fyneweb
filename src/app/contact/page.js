import React from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import EnrollmentForm from "@/components/EnrollmentForm";

export const metadata = {
  title: "Enroll & Contact - Fynestudy | Beyond Academics",
  description: "Secure your seat for MCS, SSC, or NEET prep programs. Speak to our academic counselors or visit our office in Shillong.",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      {/* 1. Header Banner */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1>Connect With Academic Advisors</h1>
            <p>
              Submit an enrollment inquiry or request a callback to determine the optimal study roadmap for your career goals.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="contact-main-section">
        <div className="container contact-main-grid">
          {/* Contact Information Card */}
          <div className="contact-info-panel">
            <span className="badge badge-primary">Admissions Open</span>
            <h2>Office Information & Support</h2>
            <p className="contact-panel-desc">
              Have questions about batch timings, fee structures, or syllabus coverage? Reach out using the contact details below, or drop by our learning center in Shillong.
            </p>

            <div className="contact-card-list">
              <div className="contact-detail-card card">
                <MapPin size={24} className="text-accent" />
                <div>
                  <h4>Learning Center Address</h4>
                  <p>Police Bazaar, Shillong, Meghalaya, India</p>
                </div>
              </div>

              <div className="contact-detail-card card">
                <Phone size={24} className="text-accent" />
                <div>
                  <h4>Phone Numbers</h4>
                  <p>+91 70054 xxxxx (Admissions Hotline)</p>
                  <p>+91 36422 xxxxx (Office Helpline)</p>
                </div>
              </div>

              <div className="contact-detail-card card">
                <Mail size={24} className="text-accent" />
                <div>
                  <h4>Support Email</h4>
                  <p>admissions@fynestudy.com</p>
                  <p>info@fynestudy.com</p>
                </div>
              </div>

              <div className="contact-detail-card card">
                <Clock size={24} className="text-accent" />
                <div>
                  <h4>Working Hours</h4>
                  <p>Monday - Saturday | 09:00 AM - 06:00 PM</p>
                  <p>Closed on Sundays & National Holidays</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enrollment Form */}
          <div className="contact-form-panel">
            <EnrollmentForm />
          </div>
        </div>
      </section>

      {/* 3. Interactive Location & Maps Section */}
      <section className="contact-map-section" style={{ background: "var(--bg-light)", padding: "4rem 0 6rem 0", borderTop: "1px solid var(--border-color)" }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: "3rem" }}>
            <span className="badge badge-primary" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>Find Us</span>
            <h2>Our Shillong Learning Center</h2>
            <p>Visit us to attend demo lectures, consult academic counselors, or check out our smart classrooms.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2.5rem" }} className="grid-2">
            {/* Map Column */}
            <div className="card hover-glow" style={{ padding: "0.5rem", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-color)", overflow: "hidden", display: "flex", height: "420px" }}>
              <iframe
                title="Fynestudy Learning Center Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14376.126588960682!2d91.87985392683935!3d25.57063462615967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37507e8fef4e876b%3A0xc48c6a51d8b746ab!2sShillong%2C%20Meghalaya!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "calc(var(--radius-lg) - 0.5rem)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Travel Guide Column */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div className="card hover-glow" style={{ padding: "2rem", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <h3 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", color: "var(--text-primary)" }}>Landmark & Access Guide</h3>
                
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1.25rem", margin: 0, padding: 0 }}>
                  <li style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ background: "var(--primary-light)", padding: "0.5rem", borderRadius: "var(--radius-sm)", display: "flex", flexShrink: 0 }}>
                      <MapPin size={20} className="text-accent" />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.25rem" }}>Where to Find Us</h4>
                      <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-medium)" }}>Opposite State Assembly Building, Police Bazaar, Shillong, Meghalaya.</p>
                    </div>
                  </li>

                  <li style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ background: "var(--primary-light)", padding: "0.5rem", borderRadius: "var(--radius-sm)", display: "flex", flexShrink: 0 }}>
                      <Clock size={20} className="text-accent" />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.25rem" }}>Transit Options</h4>
                      <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-medium)" }}>Located a 3-minute walking distance from local taxi stands. Readily accessible via all public transport.</p>
                    </div>
                  </li>

                  <li style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ background: "var(--primary-light)", padding: "0.5rem", borderRadius: "var(--radius-sm)", display: "flex", flexShrink: 0 }}>
                      <ShieldCheck size={20} className="text-accent" />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "0.25rem" }}>Parking Availability</h4>
                      <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--text-medium)" }}>Designated two-wheeler spaces in front of the building. Paid four-wheeler public parking is located nearby.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
