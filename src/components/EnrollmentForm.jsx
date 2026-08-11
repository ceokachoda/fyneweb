"use client";

import React, { useState } from "react";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function EnrollmentForm({ defaultCourse = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: defaultCourse,
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,12}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      tempErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formData.course) tempErrors.course = "Please select a course";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setReferenceId(`FYNE-${Math.floor(100000 + Math.random() * 900000)}`);
        setSubmitSuccess(true);
      } else {
        setErrors((prev) => ({ 
          ...prev, 
          submit: data.error || "Failed to submit inquiry. Please try again." 
        }));
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrors((prev) => ({ 
        ...prev, 
        submit: "A network error occurred. Please check your connection." 
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="form-success-card">
        <CheckCircle className="success-icon" size={64} />
        <h2>Registration Received!</h2>
        <p className="success-text">
          Thank you for choosing Fynestudy, <strong>{formData.name}</strong>. An academic counselor will contact you shortly at <strong>{formData.phone}</strong> or send details to <strong>{formData.email}</strong>.
        </p>
        <div className="registration-summary">
          <h4>Registration Summary:</h4>
          <ul>
            <li><strong>Selected Course:</strong> {formData.course.toUpperCase()}</li>
            <li><strong>Date:</strong> {new Date().toLocaleDateString()}</li>
            <li><strong>Reference ID:</strong> {referenceId}</li>
          </ul>
        </div>
        <button
          onClick={() => {
            setSubmitSuccess(false);
            setFormData({ name: "", email: "", phone: "", course: defaultCourse, message: "" });
          }}
          className="btn btn-outline"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="enrollment-form-card" noValidate>
      <div className="form-header">
        <h3>Admission Inquiry Form</h3>
        <p>Fill out the form below to secure your seat or request a free counseling callback.</p>
      </div>

      {/* Name Input */}
      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-control ${errors.name ? "error" : ""}`}
          placeholder="e.g. John Doe"
        />
        {errors.name && (
          <span className="error-message">
            <AlertCircle size={14} /> {errors.name}
          </span>
        )}
      </div>

      <div className="grid-2-form">
        {/* Email Input */}
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-control ${errors.email ? "error" : ""}`}
            placeholder="e.g. john@example.com"
          />
          {errors.email && (
            <span className="error-message">
              <AlertCircle size={14} /> {errors.email}
            </span>
          )}
        </div>

        {/* Phone Input */}
        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`form-control ${errors.phone ? "error" : ""}`}
            placeholder="e.g. 70054xxxxx"
          />
          {errors.phone && (
            <span className="error-message">
              <AlertCircle size={14} /> {errors.phone}
            </span>
          )}
        </div>
      </div>

      {/* Course Selection */}
      <div className="form-group">
        <label htmlFor="course">Course of Interest *</label>
        <select
          id="course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          className={`form-control ${errors.course ? "error" : ""}`}
        >
          <option value="">-- Select Course --</option>
          <option value="mcs">MCS (Meghalaya Civil Services) Prep</option>
          <option value="ssc">SSC Coaching (Staff Selection Commission)</option>
          <option value="neet">NEET Preparation (Medical Entrance)</option>
        </select>
        {errors.course && (
          <span className="error-message">
            <AlertCircle size={14} /> {errors.course}
          </span>
        )}
      </div>

      {/* Message/Comments */}
      <div className="form-group">
        <label htmlFor="message">Message / Queries (Optional)</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          className="form-control"
          placeholder="Ask us about batches, study materials, or schedules..."
        ></textarea>
      </div>
      {errors.submit && (
        <div style={{ color: "#ef4444", fontSize: "0.85rem", marginBottom: "1rem", display: "flex", gap: "0.25rem", alignItems: "center" }}>
          <AlertCircle size={14} className="flex-shrink-0" />
          <span>{errors.submit}</span>
        </div>
      )}

      <button type="submit" className="btn btn-primary w-full form-submit-btn" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="spinner-icon" size={20} />
            Processing Inquiry...
          </>
        ) : (
          "Submit Enrollment Inquiry"
        )}
      </button>
    </form>
  );
}
