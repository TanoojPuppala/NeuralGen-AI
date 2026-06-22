import { 
  Brain, 
  Target, 
  Users, 
  Award, 
  CheckCircle, 
  TrendingUp,
  Code,
  Globe
} from "lucide-react";
import "./About.css";

const About = () => {
  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "50+", label: "AI Experts" },
    { number: "25+", label: "Countries Served" }
  ];

  const values = [
    {
      icon: <Target />,
      title: "Innovation First",
      description: "Pushing the boundaries of AI technology with cutting-edge solutions"
    },
    {
      icon: <Users />,
      title: "Client-Centric",
      description: "Tailoring AI solutions to meet specific client needs and objectives"
    },
    {
      icon: <Award />,
      title: "Excellence",
      description: "Delivering outstanding results through expertise and dedication"
    }
  ];

  const expertise = [
    "Natural Language Processing",
    "Machine Learning Models",
    "Computer Vision",
    "Predictive Analytics",
    "Neural Networks",
    "Deep Learning",
    "Data Mining",
    "AI Integration"
  ];

  return (
    <div className="about-section">
      <div className="about-background">
        <div className="bg-effect bg-blue"></div>
        <div className="bg-effect bg-purple"></div>
        <div className="bg-effect bg-cyan"></div>
      </div>

      {/* Hero Section */}
      <div className="about-hero">
        <div className="tagline">
          <Brain size={16} className="icon-blue" />
          <span>Our Story</span>
        </div>
        <h1 className="about-title">
          Transforming Business Through
          <span className="gradient-text block mt-2">Artificial Intelligence</span>
        </h1>
        <p className="about-description">
          NeuralGen AI is at the forefront of artificial intelligence innovation, 
          helping businesses harness the power of AI to drive growth, efficiency, 
          and digital transformation.
        </p>
      </div>

      {/* Stats Section */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3 className="stat-number gradient-text">{stat.number}</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Mission Section */}
      <div className="mission-section">
        <div className="mission-content">
          <h2 className="section-title">
            Our Mission & <span className="gradient-text">Vision</span>
          </h2>
          <p className="mission-text">
            We strive to democratize artificial intelligence by making advanced AI 
            solutions accessible to businesses of all sizes. Our vision is to create 
            a future where AI enhances human capabilities and drives sustainable 
            innovation across industries.
          </p>
          <div className="mission-features">
            <div className="feature">
              <CheckCircle className="feature-icon" />
              <span>Innovative Solutions</span>
            </div>
            <div className="feature">
              <TrendingUp className="feature-icon" />
              <span>Scalable Technology</span>
            </div>
            <div className="feature">
              <Code className="feature-icon" />
              <span>Custom Development</span>
            </div>
            <div className="feature">
              <Globe className="feature-icon" />
              <span>Global Reach</span>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="values-section">
        <h2 className="section-title">Our Core <span className="gradient-text">Values</span></h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-icon-wrapper">
                {value.icon}
              </div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Expertise Section */}
      <div className="expertise-section">
        <h2 className="section-title">Technical <span className="gradient-text">Expertise</span></h2>
        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <div key={index} className="expertise-card">
              <Brain className="expertise-icon" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About; 