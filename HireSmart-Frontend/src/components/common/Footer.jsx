import { Link } from 'react-router-dom';
import { Briefcase, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <Briefcase size={20} />
              </div>
              <span>
                Hire<span style={{ color: '#60a5fa' }}>Smart</span>
              </span>
            </Link>
            <p className="footer-desc">
              AI-driven talent ecosystem bridging ambitious job seekers and forward-thinking recruiters
              with modern career matching intelligence.
            </p>
            <div className="demo-chip">
              React + Spring Boot Architecture
            </div>
          </div>


          <div className="footer-col">
            <h4>For Candidates</h4>
            <ul className="footer-links">
              <li>
                <Link to="/jobs">Find Jobs</Link>
              </li>
              <li>
                <Link to="/my-applications">My Applications</Link>
              </li>
              <li>
                <Link to="/candidate/dashboard">Candidate Dashboard</Link>
              </li>
              <li>
                <Link to="/profile">My Profile</Link>
              </li>
            </ul>
          </div>


          <div className="footer-col">
            <h4>For Recruiters</h4>
            <ul className="footer-links">
              <li>
                <Link to="/post-job">Post a Job</Link>
              </li>
              <li>
                <Link to="/recruiter/dashboard">Recruiter Dashboard</Link>
              </li>
              <li>
                <Link to="/jobs">Talent Pool</Link>
              </li>
              <li>
                <Link to="/register">Create Company Account</Link>
              </li>
            </ul>
          </div>


          <div className="footer-col">
            <h4>Platform</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/login">Sign In</Link>
              </li>
              <li>
                <Link to="/register">Create Account</Link>
              </li>
              <li>
                <a href="#why-hiresmart">Why HireSmart</a>
              </li>
            </ul>
          </div>
        </div>


        <div className="footer-bottom">
          <p>© {currentYear} HireSmart Inc. Designed for seamless Spring Boot REST API integration.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#security">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
