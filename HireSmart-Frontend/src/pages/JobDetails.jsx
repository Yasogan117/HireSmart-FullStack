import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  MapPin,
  Briefcase,
  Clock,
  CheckCircle,
  Bookmark,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import jobService from '../services/jobService.js';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [error, setError] = useState(null);

  // Fetch job details by ID from backend
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    jobService
      .getJobById(id)
      .then((data) => {
        if (isMounted) {
          setJob(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load job details:', err);
        if (isMounted) {
          setError('Job listing not found or failed to load.');
          setLoading(false);
        }
      });

    // Check if candidate has already applied
    if (isAuthenticated && user?.role === 'CANDIDATE') {
      jobService
        .getMyApplications()
        .then((apps) => {
          if (isMounted && Array.isArray(apps)) {
            const hasApplied = apps.some((a) => String(a.job?.id) === String(id));
            if (hasApplied) setApplied(true);
          }
        })
        .catch(() => {});
    }

    return () => {
      isMounted = false;
    };
  }, [id, isAuthenticated, user]);

  const handleApplyClick = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please log in to apply for this position.');
      navigate('/login', { state: { from: location } });
      return;
    }

    if (user?.role !== 'CANDIDATE') {
      toast.error('Only registered candidates can apply for jobs.');
      return;
    }

    setApplying(true);
    try {
      await jobService.applyToJob(id, { coverLetter });
      setApplied(true);
      toast.success('Your application has been submitted successfully!');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to submit application.';
      toast.error(msg);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <Loader2 size={32} className="spin" style={{ margin: '0 auto 1rem auto', animation: 'spin 1s linear infinite', color: 'var(--primary-600)' }} />
        <p style={{ color: 'var(--text-muted)' }}>Loading job specifications...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <h2>Job listing not found</h2>
        <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>
          {error || 'The requested position may have closed or the ID does not exist.'}
        </p>
        <Link to="/jobs" className="btn btn-primary">
          Browse All Openings
        </Link>
      </div>
    );
  }

  const companyName = job.company || 'Tech Company';
  const companyInitial = job.companyInitial || companyName.charAt(0).toUpperCase();
  const employmentType = job.employmentType || job.jobType || 'Full-time';

  const salaryDisplay =
    job.salaryRange ||
    (job.minSalary != null && job.maxSalary != null
      ? `₹${Number(job.minSalary).toLocaleString('en-IN')} – ₹${Number(job.maxSalary).toLocaleString('en-IN')} per year`
      : 'Competitive Salary');

  const skillsList = Array.isArray(job.skills) && job.skills.length > 0
    ? job.skills
    : ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL'];

  const isCandidate = !isAuthenticated || user?.role === 'CANDIDATE';

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '3rem 0 5rem' }}>
      <div className="container">
        {/* Back Link */}
        <Link
          to="/jobs"
          className="btn btn-outline btn-sm"
          style={{ marginBottom: '1.5rem', backgroundColor: '#ffffff' }}
        >
          <ArrowLeft size={16} />
          Back to Jobs
        </Link>

        {/* Job Header Card */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            padding: '2.5rem',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: job.companyLogoColor || '#2563eb',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                }}
              >
                {companyInitial}
              </div>
              <div>
                <span
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--primary-600)',
                  }}
                >
                  {companyName}
                </span>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {job.title}
                </h1>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem',
                    marginTop: '0.5rem',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={15} />
                    {job.location || 'Remote'}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Briefcase size={15} />
                    {employmentType}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={15} />
                    Posted {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setSaved(!saved)}
                style={{
                  backgroundColor: '#ffffff',
                  color: saved ? 'var(--primary-600)' : 'var(--text-secondary)',
                }}
              >
                <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Save Job'}
              </button>

              {applied ? (
                <span
                  style={{
                    backgroundColor: '#ecfdf5',
                    color: '#059669',
                    border: '1px solid #a7f3d0',
                    padding: '0.55rem 1.15rem',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <CheckCircle size={16} />
                  Applied
                </span>
              ) : isCandidate ? (
                <a href="#apply-box" className="btn btn-primary">
                  Apply for Position
                </a>
              ) : (
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  Recruiter View
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 2-Column Details Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '2rem',
          }}
        >
          {/* Main Description Column */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '2.5rem',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Role Overview</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '2rem', whiteSpace: 'pre-line' }}>
              {job.description}
            </p>

            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Key Competencies & Stacks</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
              {skillsList.map((skill, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: 'var(--primary-50)',
                    color: 'var(--primary-700)',
                    border: '1px solid var(--primary-200)',
                    padding: '0.4rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Apply Container */}
            <div
              id="apply-box"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '2rem',
                marginTop: '2rem',
              }}
            >
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                Job Application
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                Submit your credentials directly to {companyName}.
              </p>

              {applied ? (
                <div
                  style={{
                    backgroundColor: '#ecfdf5',
                    color: '#065f46',
                    border: '1px solid #a7f3d0',
                    padding: '1rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <CheckCircle size={22} color="#059669" />
                  <div>
                    <strong>Application Submitted!</strong>
                    <p style={{ margin: 0, fontSize: '0.85rem' }}>
                      Your candidate profile and application have been sent to the recruiter.
                    </p>
                  </div>
                </div>
              ) : !isAuthenticated ? (
                <div style={{ padding: '1.5rem', background: '#fff', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    You need to be logged in as a candidate to apply for this job.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate('/login', { state: { from: location } })}
                  >
                    Log In to Apply
                  </button>
                </div>
              ) : user?.role === 'RECRUITER' ? (
                <div style={{ padding: '1rem', background: '#fff', borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)' }}>
                  You are currently logged in as a Recruiter. Switch to a Candidate account to submit job applications.
                </div>
              ) : (
                <form onSubmit={handleApplyClick} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Applicant Name
                    </label>
                    <input
                      type="text"
                      value={user?.fullName || ''}
                      disabled
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        backgroundColor: '#f1f5f9',
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Cover Letter or Note to Recruiter (Optional)
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Highlight your relevant experience or project links..."
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      disabled={applying}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        fontFamily: 'inherit',
                      }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={applying}
                    style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    {applying ? (
                      <>
                        <Loader2 size={15} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                        Submitting Application...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Submit Application
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Highlights Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-color)',
                padding: '1.75rem',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <h4 style={{ fontSize: '1rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                Job Highlights
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Compensation (INR ₹)
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary-700)' }}>
                    {salaryDisplay}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Experience Requirement
                  </span>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {job.experience || 'Fresher'}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Location & Mode
                  </span>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {job.location || 'Remote'}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Employment Type
                  </span>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {employmentType}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
