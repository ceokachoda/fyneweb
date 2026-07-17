import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Brand Info */}
        <div className="footer-brand">
          <img src="/logo.png" alt="Fynestudy Logo" className="footer-logo" />
          <p className="footer-desc">
            Empowering aspirants across Meghalaya and Northeast India to crack competitive exams like MCS, SSC, and NEET with structured coaching and expert guidance.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact & Support</Link></li>
            <li><Link href="/contact">Enrollment Form</Link></li>
          </ul>
        </div>

        {/* Courses Links */}
        <div className="footer-links">
          <h3>Courses</h3>
          <ul>
            <li><Link href="/courses/mcs">MCS Coaching</Link></li>
            <li><Link href="/courses/ssc">SSC Coaching</Link></li>
            <li><Link href="/courses/neet">NEET Preparation</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <ul className="contact-list">
            <li>
              <MapPin size={18} className="text-accent" />
              <span>Shillong, Meghalaya, India</span>
            </li>
            <li>
              <Phone size={18} className="text-accent" />
              <span>+91 70054 xxxxx</span>
            </li>
            <li>
              <Mail size={18} className="text-accent" />
              <span>info@fynestudy.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p>&copy; {new Date().getFullYear()} Fynestudy. All Rights Reserved.</p>
          <p>Built in Meghalaya &bull; Ready for India</p>
        </div>
      </div>
    </footer>
  );
}
