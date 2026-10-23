import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  Plus,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Loader2,
  Send,
  Building,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import recruiterService from '../services/recruiterService.js';

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Post Job Form State
  const [showPostForm, setShowPostForm] = useState(false);
  const [submittingJob, setSubmittingJob] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: user?.fullName ? `${user.fullName}'s Team` : 'HireSmart Partner',
    location: 'Bengaluru (Hybrid)',
    jobType: 'Full-time',
    minSalary: 500000,
    maxSalary: 1000000,
    experience: '1-3 years',
    description: '',
  });

  // Applicants per job state
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  const [updatingAppId, setUpdatingAppId] = useState(null);

  // Fetch recruiter jobs
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const data = await recruiterService.getMyJobs();
      setJobs(Array.isArray(data) ? data : []);
      if (Array.isArray(data) && data.length > 0 && !selectedJobId) {
        handleViewApplicants(data[0].id);
      }
    } catch (err) {
      console.error('Failed to load recruiter jobs:', err);
      toast.error('Failed to load your posted jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Fetch applicants for a job
  const handleViewApplicants = async (jobId) => {
    setSelectedJobId(jobId);
    setLoadingApplicants(true);
    try {
      const data = await recruiterService.getApplicants(jobId);
      setApplicants(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load applicants:', err);
      toast.error('Could not load applicants for this job.');
    } finally {
      setLoadingApplicants(false);
    }
  };

  // Update applicant status
  const handleStatusChange = async (applicationId, newStatus) => {
    setUpdatingAppId(applicationId);
    try {
      await recruiterService.updateApplicationStatus(applicationId, newStatus);
      setApplicants((prev) =>
        prev.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app))
      );
      toast.success(`Application updated to ${newStatus}`);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to update status';
      toast.error(msg);
    } finally {
      setUpdatingAppId(null);
    }
  };

  // Submit Post Job Form
  const handlePostJobSubmit = async (e) => {
    e.preventDefault();
    if (!newJob.title.trim() || !newJob.company.trim() || !newJob.description.trim()) {
      toast.error('Please fill in title, company, and description.');
      return;
    }

    setSubmittingJob(true);
    try {
      const created = await recruiterService.postJob(newJob);
      toast.success('Job posted successfully!');
      setJobs([created, ...jobs]);
      setShowPostForm(false);
      setNewJob({
        title: '',
        company: user?.fullName ? `${user.fullName}'s Team` : 'HireSmart Partner',
        location: 'Bengaluru (Hybrid)',
        jobType: 'Full-time',
        minSalary: 500000,
        maxSalary: 1000000,
        experience: '1-3 years',
        description: '',
      });
      handleViewApplicants(created.id);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to publish job.';
      toast.error(msg);
    } finally {
      setSubmittingJob(false);
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return { bg: '#ecfdf5', color: '#059669', border: '#a7f3d0' };
      case 'SHORTLISTED':
        return { bg: '#eff6ff', color: '#2563eb', border: '#bfdbfe' };
      case 'REVIEWING':
        return { bg: '#fffbeb', color: '#d97706', border: '#fde68a' };
      case 'REJECTED':
        return { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' };
      default:
        return { bg: '#f1f5f9', color: '#475569', border: '#cbd5e1' };
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '80vh', padding: '3.5rem 0 5rem' }}>
      <div className="container">
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Recruiter Dashboard</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Manage your company postings, monitor applicants, and conduct status reviews.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowPostForm(!showPostForm)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Plus size={16} />
            {showPostForm ? 'Close Form' : 'Post New Job'}
          </button>
        </div>

        {/* Post Job Form (Collapsible) */}
        {showPostForm && (
          <div
            style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-md)',
              marginBottom: '2.5rem',
            }}
          >
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Create a New Job Opening
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              Fill in the position specifications below to attract verified talent.
            </p>

            <form onSubmit={handlePostJobSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Job Title *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Senior Java / Spring Boot Engineer"
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Company Name *
                  </label>
                  <input
                    type="text"
                    value={newJob.company}
                    onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Location
                  </label>
                  <input
                    type="text"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Employment Type
                  </label>
                  <select
                    value={newJob.jobType}
                    onChange={(e) => setNewJob({ ...newJob, jobType: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                    <option value="Part-time">Part-time</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Experience Requirement
                  </label>
                  <select
                    value={newJob.experience}
                    onChange={(e) => setNewJob({ ...newJob, experience: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', backgroundColor: '#fff' }}
                  >
                    <option value="Fresher">Fresher</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Min Salary (INR ₹ per year)
                  </label>
                  <input
                    type="number"
                    value={newJob.minSalary}
                    onChange={(e) => setNewJob({ ...newJob, minSalary: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Max Salary (INR ₹ per year)
                  </label>
                  <input
                    type="number"
                    value={newJob.maxSalary}
                    onChange={(e) => setNewJob({ ...newJob, maxSalary: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Job Description *
                </label>
                <textarea
                  rows="4"
                  placeholder="Outline expectations, responsibilities, and qualifications..."
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  required
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', fontFamily: 'inherit' }}
                ></textarea>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" disabled={submittingJob}>
                  {submittingJob ? (
                    <>
                      <Loader2 size={15} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Publish Job
                    </>
                  )}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setShowPostForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 2-Column Section: My Jobs (Left) + Applicants for Selected Job (Right) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: '2rem', alignItems: 'flex-start' }}>
          {/* Column 1: List of My Jobs */}
          <div
            style={{
              background: '#fff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '1.75rem',
            }}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              My Posted Jobs ({jobs.length})
            </h3>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)' }}>
                <Loader2 size={24} className="spin" style={{ margin: '0 auto 0.5rem auto', animation: 'spin 1s linear infinite' }} />
                Loading your posted positions...
              </div>
            ) : jobs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)' }}>
                You have not posted any positions yet. Click "Post New Job" above to create one.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {jobs.map((job) => {
                  const isSelected = selectedJobId === job.id;
                  return (
                    <div
                      key={job.id}
                      onClick={() => handleViewApplicants(job.id)}
                      style={{
                        padding: '1.15rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid',
                        borderColor: isSelected ? 'var(--primary-600)' : 'var(--border-color)',
                        backgroundColor: isSelected ? '#eff6ff' : 'var(--bg-secondary)',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {job.title}
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                            {job.company} • {job.location}
                          </p>
                        </div>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            padding: '0.2rem 0.55rem',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: '#ffffff',
                            color: 'var(--primary-700)',
                            border: '1px solid var(--border-color)',
                          }}
                        >
                          {job.jobType || 'Full-time'}
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <span>
                          ₹{Number(job.minSalary).toLocaleString('en-IN')} – ₹{Number(job.maxSalary).toLocaleString('en-IN')}
                        </span>
                        <span style={{ fontWeight: 600, color: isSelected ? 'var(--primary-600)' : 'var(--text-light)' }}>
                          {isSelected ? 'Viewing Applicants →' : 'Click to View Applicants'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Column 2: Applicants per Job */}
          <div
            style={{
              background: '#fff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '1.75rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                Applicants for Selected Job ({applicants.length})
              </h3>
            </div>

            {loadingApplicants ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                <Loader2 size={24} className="spin" style={{ margin: '0 auto 0.5rem auto', animation: 'spin 1s linear infinite' }} />
                Loading applicant records...
              </div>
            ) : applicants.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                <Users size={32} style={{ margin: '0 auto 0.75rem auto', color: 'var(--text-light)' }} />
                <p>No candidate applications submitted for this opening yet.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {applicants.map((app) => {
                  const candidate = app.candidateProfile?.user || {};
                  const profile = app.candidateProfile || {};
                  const badgeStyle = getStatusBadgeStyle(app.status);
                  const isUpdating = updatingAppId === app.id;

                  return (
                    <div
                      key={app.id}
                      style={{
                        padding: '1.25rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: '#ffffff',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                        <div>
                          <h4 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                            {candidate.fullName || 'Candidate'}
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                            {candidate.email} • {profile.phone || 'No phone'}
                          </p>
                          <p style={{ fontSize: '0.85rem', color: 'var(--primary-700)', fontWeight: 600, marginTop: '0.25rem' }}>
                            {profile.headline || 'Software Engineer'} ({profile.location || 'Location unspecified'})
                          </p>
                        </div>

                        <span
                          style={{
                            backgroundColor: badgeStyle.bg,
                            color: badgeStyle.color,
                            border: `1px solid ${badgeStyle.border}`,
                            padding: '0.25rem 0.65rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                          }}
                        >
                          {app.status}
                        </span>
                      </div>

                      {app.coverLetter && (
                        <div style={{ margin: '0.75rem 0', padding: '0.65rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          <strong>Note:</strong> "{app.coverLetter}"
                        </div>
                      )}

                      {/* Status Buttons */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)', marginRight: '0.25rem' }}>
                          Update Status:
                        </span>
                        {['REVIEWING', 'SHORTLISTED', 'ACCEPTED', 'REJECTED'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            disabled={isUpdating || app.status === st}
                            onClick={() => handleStatusChange(app.id, st)}
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              padding: '0.3rem 0.65rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid',
                              borderColor: app.status === st ? 'var(--primary-600)' : 'var(--border-color)',
                              backgroundColor: app.status === st ? 'var(--primary-50)' : '#ffffff',
                              color: app.status === st ? 'var(--primary-700)' : 'var(--text-secondary)',
                              cursor: isUpdating ? 'not-allowed' : 'pointer',
                              transition: 'var(--transition-fast)',
                            }}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
