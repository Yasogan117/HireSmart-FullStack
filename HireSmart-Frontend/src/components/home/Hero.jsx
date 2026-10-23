import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import heroImg from '../../assets/hero-illustration.jpg';
import './Hero.css';

export default function Hero({ onSearch }) {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('keyword', keyword.trim());
    if (location.trim()) params.set('location', location.trim());
    navigate(`/jobs?${params.toString()}`);
  };

  const handleQuickTagClick = (tag) => {
    setKeyword(tag);
    navigate(`/jobs?keyword=${encodeURIComponent(tag)}`);
  };

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Copy & Search */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-pulse"></span>
              Next-Gen Talent Discovery
            </div>

            <h1 className="hero-title">
              Find the Job That Matches Your{' '}
              <span className="hero-title-highlight">Ambition</span>
            </h1>

            <p className="hero-description">
              Discover opportunities, showcase your skills, and take the next step in your career
              with intelligent job recommendations.
            </p>

            {/* Interactive Search Bar */}
            <form className="hero-search-box" onSubmit={handleSearchSubmit}>
              <div className="search-field-group">
                <Search size={18} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Job title, skill, or keyword (e.g. Java, React)..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  aria-label="Job title or skill search"
                />
              </div>

              <div className="search-divider"></div>

              <div className="search-field-group">
                <MapPin size={18} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Location or 'Remote'..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  aria-label="Job location"
                />
              </div>

              <button type="submit" className="btn btn-primary search-submit-btn">
                Search Jobs
              </button>
            </form>

            {/* Quick search tags */}
            <div className="hero-quick-tags">
              <span>Popular Skills:</span>
              {['Java', 'React', 'Spring Boot', 'Full Stack', 'Remote'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="quick-tag-btn"
                  onClick={() => handleQuickTagClick(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Graphic & Micro-Badges */}
          <div className="hero-visual-wrapper">
            <div className="hero-visual-backdrop"></div>
            <img
              src={heroImg}
              alt="HireSmart career progression and job matching interface illustration"
              className="hero-illustration"
            />

            {/* Floating Info Badges */}
            <div className="floating-badge floating-badge-top">
              <div className="floating-badge-icon badge-ai">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="floating-badge-title">98% Skill Match</div>
                <div className="floating-badge-sub">Intelligent Recommendation</div>
              </div>
            </div>

            <div className="floating-badge floating-badge-bottom">
              <div className="floating-badge-icon badge-check">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <div className="floating-badge-title">Direct Recruiter Access</div>
                <div className="floating-badge-sub">Fast-track Interview Review</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
