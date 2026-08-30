import React, { useState } from 'react';

const WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("idle"); // idle, submitting, success, error
  const [statusMsg, setStatusMsg] = useState("");

  const contactLinks = [
    { label: "Email", value: "abhilashreddygorita@gmail.com", icon: "📧", href: "mailto:abhilashreddygorita@gmail.com" },
    { label: "Call", value: "+91 70133 47470", icon: "📱", href: "tel:+917013347470" },
    { label: "WhatsApp", value: "+91 70133 47470", icon: "💬", href: "https://wa.me/917013347470" },
    { label: "GitHub", value: "abhilashreddy0706", icon: "⬡", href: "https://github.com/abhilashreddy0706" },
    { label: "LinkedIn", value: "Abhilash Reddy", icon: "🔗", href: "https://www.linkedin.com/in/gorita-abhilash-reddy-4aa239360/" },
    { label: "LeetCode", value: "Abhilashreddy06", icon: "🧩", href: "https://leetcode.com/u/Abhilashreddy06/" }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus("error");
      setStatusMsg("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    // If access key is placeholder, trigger mailto client prefilled
    if (WEB3FORMS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY" || !WEB3FORMS_KEY) {
      setFormStatus("submitting");
      setTimeout(() => {
        const mailtoUrl = `mailto:abhilashreddygorita@gmail.com?subject=${encodeURIComponent(formData.subject || "Contact Form Submission")}&body=${encodeURIComponent("Name: " + formData.name + "\nEmail: " + formData.email + "\n\n" + formData.message)}`;
        window.location.href = mailtoUrl;
        setFormStatus("success");
        setStatusMsg("Message pre-filled in your mail client!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 600);
      return;
    }

    setFormStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Form Submission",
          message: formData.message
        })
      });
      const result = await response.json();
      if (response.status === 200) {
        setFormStatus("success");
        setStatusMsg("Thank you! Your message has been sent successfully.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("error");
        setStatusMsg(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setFormStatus("error");
      setStatusMsg("Network error. Opening mail client as fallback!");
      setTimeout(() => {
        const mailtoUrl = `mailto:abhilashreddygorita@gmail.com?subject=${encodeURIComponent(formData.subject || "Contact Form Submission")}&body=${encodeURIComponent("Name: " + formData.name + "\nEmail: " + formData.email + "\n\n" + formData.message)}`;
        window.location.href = mailtoUrl;
      }, 1000);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="sec-header" style={{ textAlign: 'center' }}>
          <span className="sec-comment">// Let's work together</span>
          <h2 className="sec-title" style={{ justifyContent: 'center' }}>Get In Touch</h2>
        </div>

        <div className="contact-layout reveal-item">
          <div className="contact-info-column">
            <p className="contact-desc">
              I am currently open to internships and junior developer opportunities. If you have an interesting project or want to chat, feel free to reach out directly through the form, or use any of the channels!
            </p>

            <div className="contact-grid">
              {contactLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target={link.label !== 'Email' && link.label !== 'Call' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="contact-card"
                >
                  <div className="contact-card-icon">{link.icon}</div>
                  <span className="contact-card-label">{link.label}</span>
                  <span className="contact-card-value">{link.value}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-container">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="How can I help you?"
                  className="form-control"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  placeholder="Your Message..."
                  className="form-control"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
                disabled={formStatus === "submitting"}
              >
                {formStatus === "submitting" ? "Sending..." : "Send Message"}
              </button>

              {formStatus === "success" && (
                <div className="form-status form-status-success">
                  <span>✓</span> {statusMsg}
                </div>
              )}

              {formStatus === "error" && (
                <div className="form-status form-status-error">
                  <span>⚠</span> {statusMsg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
