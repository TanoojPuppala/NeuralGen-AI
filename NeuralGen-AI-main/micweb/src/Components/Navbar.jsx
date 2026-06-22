import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Brain } from "lucide-react";
import "./Navbar.css";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title : "Home", href : "/"},
    {
      title: "Services",
      submenu: [
        { title: "GPT Engineering", href: "/services/gpt" },
        { title: "ML Solutions", href: "/services/ml" },
        { title: "AI Consulting", href: "/services/consulting" },
      ],
    },
    { title: "About", href: "/about" },
    { title: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo Section */}
        <a href="/" className="logo-container">
          <Brain className="logo-icon" size={28} />
          <span className="logo-text">
            Neural<span className="gradient-text">Gen</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {navLinks.map((link, index) => (
            <div key={index} className="nav-item">
              {link.submenu ? (
                <div className="dropdown">
                  <button className="dropdown-trigger">
                    {link.title}
                    <ChevronDown size={16} />
                  </button>
                  <div className="dropdown-menu">
                    {link.submenu.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="dropdown-item"
                      >
                        {subItem.title}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a href={link.href} className="nav-link">
                  {link.title}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="nav-buttons">
          <button className="nav-cta">
            Get Started
          </button>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
          {navLinks.map((link, index) => (
            <div key={index} className="mobile-nav-item">
              {link.submenu ? (
                <>
                  <div className="mobile-dropdown-trigger">
                    {link.title}
                    <ChevronDown size={16} />
                  </div>
                  <div className="mobile-dropdown-menu">
                    {link.submenu.map((subItem, subIndex) => (
                      <a
                        key={subIndex}
                        href={subItem.href}
                        className="mobile-dropdown-item"
                      >
                        {subItem.title}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a href={link.href} className="mobile-nav-link">
                  {link.title}
                </a>
              )}
            </div>
          ))}
          <button className="mobile-cta">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
