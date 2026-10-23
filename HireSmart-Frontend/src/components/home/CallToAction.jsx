import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';
import './CallToAction.css';

export default function CallToAction() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-glow"></div>

          <div className="cta-tag">
            <Sparkles size={14} />
            Career Accelerators
          </div>

          <h2 className="cta-title">Your Next Opportunity Starts Here</h2>

          <p className="cta-desc">
            Whether you are advancing your engineering career or seeking top-tier technical talent,
            HireSmart connects you with the right match in minutes.
          </p>

          <div className="cta-actions">
            <Link to="/register" className="btn cta-btn-primary">
              Get Started
              <ArrowRight size={18} />
            </Link>
            <Link to="/jobs" className="btn cta-btn-secondary">
              <Compass size={18} />
              Browse Open Positions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
