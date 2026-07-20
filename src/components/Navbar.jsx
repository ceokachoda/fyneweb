"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, BookOpen } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLiveBanner, setShowLiveBanner] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (showLiveBanner) {
      document.body.classList.add("has-live-banner");
    } else {
      document.body.classList.remove("has-live-banner");
    }
    return () => {
      document.body.classList.remove("has-live-banner");
    };
  }, [showLiveBanner]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Courses", path: "/courses" },
    { name: "Student App", path: "/app" },
    { name: "SIAN AI", path: "/sian" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Live broadcasting notification floating pill */}
      {showLiveBanner && (
        <div className="live-broadcast-pill">
          <span className="live-dot"></span>
          <span><strong>NEET Live:</strong> Saturday Biology Mock Review is broadcasting!</span>
          <a 
            href="https://fynestudy.live" 
            target="_blank" 
            rel="noopener noreferrer" 
            style={{ textDecoration: "underline", color: "#ffffff", marginLeft: "4px", fontWeight: "700" }}
          >
            Join
          </a>
          <button 
            onClick={() => setShowLiveBanner(false)}
            style={{ 
              background: "transparent", 
              border: "none", 
              color: "#ffffff", 
              cursor: "pointer", 
              marginLeft: "6px", 
              display: "flex", 
              alignItems: "center",
              padding: 0
            }}
            aria-label="Dismiss Alert"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""} ${!showLiveBanner ? "no-banner" : ""}`}>
        <div className="container navbar-container">
          <Link href="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
            <img src="/logo.png" alt="Fynestudy Logo" className="logo-img" />
          </Link>

          {/* Desktop Menu */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className={`nav-link ${isActive ? "active" : ""}`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link href="/contact" className="btn btn-primary nav-cta">
              Enroll Now
            </Link>
          </nav>

          {/* Mobile Toggle Button */}
          <button
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Mobile Menu Panel */}
          <div className={`mobile-nav-panel ${isOpen ? "open" : ""}`}>
            <ul className="mobile-nav-list">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className={`mobile-nav-link ${isActive ? "active" : ""}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}

              <li className="mobile-cta-li">
                <Link
                  href="/contact"
                  className="btn btn-primary w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Enroll Now
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
