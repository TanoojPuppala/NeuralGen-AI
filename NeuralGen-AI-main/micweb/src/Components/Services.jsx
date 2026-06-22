import { Brain, MessageSquare, LineChart } from "lucide-react";
import "./Services.css";

const ServiceCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="service-card">
      <div className="service-icon-container">
        <Icon size={32} className="service-icon" />
        <div className="pulsating-circle"></div>
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
      <div className="service-decoration">
        <div className="decoration-line"></div>
        <div className="decoration-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      icon: MessageSquare,
      title: "GPT Prompt Engineering",
      description: "Optimized AI generated content for business. Transform your communication with advanced language models tailored to your needs."
    },
    {
      icon: Brain,
      title: "Machine Learning Solutions",
      description: "Custom ML models for automation and analytics. Leverage data-driven insights to streamline operations and boost efficiency."
    },
    {
      icon: LineChart,
      title: "AI Consulting",
      description: "Expert guidance on AI strategy and implementation. Navigate the AI landscape with confidence and achieve measurable results."
    }
  ];

  return (
    <section className="services-section">
      <div className="services-background">
        <div className="bg-effect bg-blue"></div>
        <div className="bg-effect bg-purple"></div>
        <div className="bg-effect bg-cyan"></div>
      </div>
      
      <div className="services-content">
        <div className="services-header">
          <div className="tagline">
            <Brain size={16} className="icon-blue" />
            <span>Our Expertise</span>
          </div>
          <h2 className="section-title">
            Transformative <span className="gradient-text">AI Services</span>
          </h2>
          <p className="section-description">
            Unlock the full potential of AI with our specialized solutions
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
