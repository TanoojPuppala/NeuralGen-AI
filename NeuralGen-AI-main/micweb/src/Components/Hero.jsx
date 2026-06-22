import { Brain, Zap, Server, CircleArrowRight } from "lucide-react";
import "./Hero.css";

const CTAButton = () => {
  return (
    <button 
      className="cta-button group"
    >
      Get Free Consultation
      <CircleArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
    </button>
  );
};

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-background">
        <div className="bg-effect bg-blue"></div>
        <div className="bg-effect bg-purple"></div>
        <div className="bg-effect bg-cyan"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text-section">
          <div className="tagline">
            <Zap size={16} className="icon-blue" />
            <span>Next-Generation AI Solutions</span>
          </div>
          
          <h1 className="hero-title">
            Transform Your Business With <br />
            <span className="gradient-text block mt-2">Intelligent AI</span>
          </h1>
          
          <p className="hero-description">
            Unlock the power of AI with our custom solutions that transform data into actionable insights, driving innovation and growth for your business.
          </p>
          
          <div className="hero-buttons">
            <CTAButton />
            <button className="secondary-button">
              Explore Solutions
            </button>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Brain size={20} className="feature-icon" />
              </div>
              <span>Advanced Models</span>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Server size={20} className="feature-icon" />
              </div>
              <span>Scalable Infrastructure</span>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Zap size={20} className="feature-icon" />
              </div>
              <span>Real-time Processing</span>
            </div>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="graphic-container">
            <div className="graphic-circle">
              <div className="pulsating-circle"></div>
              <Brain size={80} className="brain-icon" />
            </div>
            <div className="floating-elements">
              <div className="floating-card card-1">
                <div className="card-icon">
                  <Zap size={16} />
                </div>
                <div className="card-lines">
                  <div className="line short"></div>
                  <div className="line long"></div>
                </div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">
                  <Server size={16} />
                </div>
                <div className="card-lines">
                  <div className="line short"></div>
                  <div className="line long"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;