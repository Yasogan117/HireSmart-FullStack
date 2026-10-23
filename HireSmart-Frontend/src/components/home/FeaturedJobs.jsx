import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, RotateCcw, AlertCircle } from 'lucide-react';
import JobCard from '../jobs/JobCard.jsx';
import './FeaturedJobs.css';

export default function FeaturedJobs({
  allJobs = [],
  searchCriteria = { keyword: '', location: '' },
  onResetSearch,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  // Categories for quick filtering
  const categories = ['All', 'Java', 'Frontend', 'Backend', 'React', 'Full Stack'];

  // Filter jobs based on active searchCriteria and selected category pill
  const filteredJobs = useMemo(() => {
    let result = [...allJobs];

    // Filter by hero search inputs if any
    if (searchCriteria.keyword) {
      const kw = searchCriteria.keyword.toLowerCase().trim();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(kw) ||
          job.company.toLowerCase().includes(kw) ||
          job.description.toLowerCase().includes(kw) ||
          job.skills.some((skill) => skill.toLowerCase().includes(kw))
      );
    }

    if (searchCriteria.location) {
      const loc = searchCriteria.location.toLowerCase().trim();
      result = result.filter(
        (job) =>
          job.location.toLowerCase().includes(loc) ||
          job.workplaceType.toLowerCase().includes(loc)
      );
    }

    // Filter by category tab
    if (selectedCategory !== 'All') {
      const cat = selectedCategory.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(cat) ||
          job.skills.some((s) => s.toLowerCase().includes(cat))
      );
    }

    return result;
  }, [allJobs, searchCriteria, selectedCategory]);

  const hasActiveFilter =
    Boolean(searchCriteria.keyword) ||
    Boolean(searchCriteria.location) ||
    selectedCategory !== 'All';

  const handleReset = () => {
    setSelectedCategory('All');
    if (onResetSearch) {
      onResetSearch();
    }
  };

  return (
    <section id="featured-jobs" className="featured-jobs-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            Featured Openings
          </div>
          <h2 className="section-title">Explore Verified Career Opportunities</h2>
          <p className="section-subtitle">
            Hand-curated positions from leading enterprise engineering teams and high-growth
            tech innovators.
          </p>
        </div>

        {/* Quick Filter Tabs */}
        <div className="jobs-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === 'All' ? 'All Roles (6)' : cat}
            </button>
          ))}
        </div>

        {/* Search status notification banner if filtered */}
        {hasActiveFilter && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--primary-50)',
              border: '1px solid var(--primary-200)',
              padding: '0.65rem 1rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1.75rem',
              fontSize: '0.875rem',
              color: 'var(--primary-800)',
            }}
          >
            <span>
              Showing <strong>{filteredJobs.length}</strong> matching positions
              {searchCriteria.keyword && ` for "${searchCriteria.keyword}"`}
              {searchCriteria.location && ` in "${searchCriteria.location}"`}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-outline btn-sm"
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--primary-300)',
                color: 'var(--primary-700)',
                gap: '0.35rem',
              }}
            >
              <RotateCcw size={13} />
              Reset Filters
            </button>
          </div>
        )}

        {/* Job Cards Grid */}
        {filteredJobs.length > 0 ? (
          <div className="jobs-grid">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="jobs-empty-state">
            <div className="empty-icon-wrap">
              <AlertCircle size={28} />
            </div>
            <h3 className="empty-title">No jobs match your criteria</h3>
            <p className="empty-text">
              Try adjusting your search terms, removing specific location filters, or reset to view
              all available opportunities.
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} />
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Action */}
        <div className="featured-jobs-bottom">
          <button
            type="button"
            className="btn btn-outline btn-lg"
            onClick={() => navigate('/jobs')}
          >
            Browse All Active Positions
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
