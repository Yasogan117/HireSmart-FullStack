import { useNavigate } from 'react-router-dom';
import { MapPin, Briefcase, Clock, ArrowRight, Laptop, GraduationCap } from 'lucide-react';
import './JobCard.css';

export default function JobCard({ job }) {
  const navigate = useNavigate();

  if (!job) return null;

  const handleApplyClick = (e) => {
    e.stopPropagation();
    navigate(`/jobs/${job.id}`);
  };

  const handleCardClick = () => {
    navigate(`/jobs/${job.id}`);
  };

  const companyName = job.company || 'Tech Company';
  const companyInitial = job.companyInitial || companyName.charAt(0).toUpperCase();

  // Normalize type
  const rawType = (job.type || job.jobType || job.employmentType || 'JOB').toUpperCase();
  let typeBadge = 'Job';
  let typeBadgeColor = { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' };

  if (rawType.includes('RESEARCH')) {
    typeBadge = 'Research Internship';
    typeBadgeColor = { bg: '#faf5ff', color: '#7e22ce', border: '#e9d5ff' };
  } else if (rawType.includes('INTERN')) {
    typeBadge = 'Internship';
    typeBadgeColor = { bg: '#f0fdf4', color: '#15803d', border: '#bbf7d0' };
  }

  // Work Mode detection
  let workMode = job.workMode;
  if (!workMode) {
    const locLower = (job.location || '').toLowerCase();
    const descLower = (job.description || '').toLowerCase();
    if (locLower.includes('remote') || descLower.includes('remote')) {
      workMode = 'Remote';
    } else if (locLower.includes('hybrid') || descLower.includes('hybrid')) {
      workMode = 'Hybrid';
    } else {
      workMode = 'Onsite';
    }
  }

  // Batch Badge detection
  let batchBadge = null;
  if (Array.isArray(job.eligibleBatches) && job.eligibleBatches.length > 0) {
    batchBadge = job.eligibleBatches.join('/') + ' Batch';
  } else if (job.experience) {
    const exp = job.experience;
    if (exp.includes('2025') && exp.includes('2026')) {
      batchBadge = '2025/2026 Batch';
    } else if (exp.includes('2025')) {
      batchBadge = '2025 Batch';
    } else if (exp.includes('2026')) {
      batchBadge = '2026 Batch';
    } else if (exp.includes('2027')) {
      batchBadge = '2027 Batch';
    } else if (exp.toLowerCase().includes('fresh')) {
      batchBadge = 'Freshers';
    } else if (exp.toLowerCase().includes('research')) {
      batchBadge = 'Research';
    } else {
      batchBadge = exp;
    }
  } else {
    // fallback check in title/desc
    const text = ((job.title || '') + ' ' + (job.description || '')).toLowerCase();
    if (text.includes('2027')) batchBadge = '2027 Batch';
    else if (text.includes('2026')) batchBadge = '2026 Batch';
    else if (text.includes('2025')) batchBadge = '2025 Batch';
  }

  // Salary or Stipend display
  let salaryDisplay = job.salaryOrStipend;
  if (!salaryDisplay) {
    const isIntern = typeBadge.includes('Intern');
    if (job.minSalary != null && job.maxSalary != null) {
      if (job.minSalary === job.maxSalary) {
        salaryDisplay = `₹${Number(job.minSalary).toLocaleString('en-IN')}${isIntern ? '/mo' : '/yr'}`;
      } else {
        salaryDisplay = `₹${Number(job.minSalary).toLocaleString('en-IN')} – ₹${Number(job.maxSalary).toLocaleString('en-IN')}${isIntern ? '/mo' : '/yr'}`;
      }
    } else if (job.salaryRange) {
      salaryDisplay = job.salaryRange;
    } else {
      salaryDisplay = 'Competitive Package';
    }
  }

  // Skills chips
  let skillsList = [];
  if (Array.isArray(job.skills) && job.skills.length > 0) {
    skillsList = job.skills;
  } else {
    // Extract intelligent skill chips from title and description
    const text = (job.title + ' ' + (job.description || '')).toLowerCase();
    const candidateSkills = [
      'Java', 'React', 'Spring Boot', 'Python', 'Node.js', 'PostgreSQL',
      'TypeScript', 'Docker', 'AWS', 'Kubernetes', 'Kotlin', 'Swift',
      'AI/ML', 'NLP', 'Computer Vision', 'Kafka', 'C++', 'GraphQL'
    ];
    skillsList = candidateSkills.filter((s) => text.includes(s.toLowerCase()));
    if (skillsList.length === 0) {
      skillsList = ['Java', 'REST APIs', 'SQL'];
    }
  }

  // Posted date display
  const postedDateDisplay = job.postedDate
    ? job.postedDate
    : job.createdAt
    ? new Date(job.createdAt).toLocaleDateString()
    : 'Recently';

  return (
    <div
      className="job-card"
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
      role="article"
      aria-label={`${job.title} at ${companyName}`}
    >
      <div>
        {/* Top Header with Badges */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {/* Type Badge */}
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '0.2rem 0.55rem',
                borderRadius: '9999px',
                backgroundColor: typeBadgeColor.bg,
                color: typeBadgeColor.color,
                border: `1px solid ${typeBadgeColor.border}`,
              }}
            >
              {typeBadge}
            </span>

            {/* Batch Badge */}
            {batchBadge && (
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.2rem 0.55rem',
                  borderRadius: '9999px',
                  backgroundColor: '#fffbeb',
                  color: '#b45309',
                  border: '1px solid #fde68a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                }}
              >
                <GraduationCap size={11} />
                {batchBadge}
              </span>
            )}
          </div>

          {/* Work Mode Badge */}
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              padding: '0.2rem 0.5rem',
              borderRadius: '0.375rem',
              backgroundColor: '#f1f5f9',
              color: '#475569',
              border: '1px solid #e2e8f0',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            <Laptop size={11} />
            {workMode}
          </span>
        </div>

        {/* Company + Title */}
        <div className="job-card-header" style={{ marginBottom: '0.75rem' }}>
          <div
            className="company-avatar"
            style={{ backgroundColor: job.companyLogoColor || '#2563EB' }}
          >
            {companyInitial}
          </div>
          <div className="job-meta-top">
            <p className="company-name">{companyName}</p>
            <h3 className="job-title">{job.title}</h3>
          </div>
        </div>

        {/* Attributes Row */}
        <div className="job-attributes">
          <span className="job-attribute-item">
            <MapPin size={14} />
            {job.location || 'Remote'}
          </span>
          <span className="job-attribute-item">
            <Clock size={14} />
            {postedDateDisplay}
          </span>
        </div>

        {/* Skills Chips */}
        {skillsList.length > 0 && (
          <div className="job-skills">
            {skillsList.slice(0, 4).map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
            {skillsList.length > 4 && (
              <span className="skill-tag" style={{ color: 'var(--text-light, #94a3b8)' }}>
                +{skillsList.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer with Salary & Apply Button */}
      <div className="job-card-footer">
        <div className="job-salary-block">
          <span className="salary-label">
            {typeBadge.includes('Intern') ? 'Stipend (INR ₹)' : 'Salary (INR ₹)'}
          </span>
          <span className="salary-amount">{salaryDisplay}</span>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-apply"
          onClick={handleApplyClick}
        >
          Apply Now
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
