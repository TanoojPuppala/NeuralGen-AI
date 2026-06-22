import { Send, MessageSquare } from "lucide-react";
import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState({
    loading: false,
    error: null,
    success: false
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });

    try {
      const response = await fetch('http://localhost:5000/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setStatus({
        loading: false,
        error: null,
        success: true
      });

      // Clear form
      setFormData({
        name: "",
        email: "",
        message: ""
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, success: false }));
      }, 5000);

    } catch (error) {
      setStatus({
        loading: false,
        error: error.message,
        success: false
      });
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-background">
        <div className="bg-effect bg-blue"></div>
        <div className="bg-effect bg-purple"></div>
        <div className="bg-effect bg-cyan"></div>
      </div>

      <div className="contact-content">
        <div className="contact-header">
          <div className="tagline">
            <MessageSquare size={16} className="icon-blue" />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Let's Discuss Your <span className="gradient-text">AI Solution</span>
          </h2>
          <p className="section-description">
            Share your challenges with us and discover how AI can transform your business
          </p>
        </div>

        <div className="contact-container">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project or question"
                required
                className="form-input message-input"
                rows="5"
              />
            </div>

            <button 
              type="submit" 
              className={`submit-button ${status.loading ? 'loading' : ''}`}
              disabled={status.loading}
            >
              {status.loading ? (
                <span className="loading-spinner"></span>
              ) : (
                <>Send Message</>
              )}
            </button>

            {status.error && (
              <div className="error-message">
                {status.error}
              </div>
            )}

            {status.success && (
              <div className="success-message">
                Message sent successfully!
              </div>
            )}
          </form>

          <div className="contact-info">
            <div className="info-card">
              <h3>Why Choose Us</h3>
              <ul>
                <li>Expert AI Solutions</li>
                <li>Custom Implementation</li>
                <li>24/7 Support</li>
                <li>Proven Track Record</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
