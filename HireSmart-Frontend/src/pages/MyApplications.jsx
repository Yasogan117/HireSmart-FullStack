import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle2, FileText, Loader2, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';
import jobService from '../services/jobService.js';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    jobService
      .getMyApplications()
      .then((data) => {
        if (isMounted) {
          setApplications(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load applications:', err);
        if (isMounted) {
          toast.error('Unable to fetch your applications.');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const getStatusBadge = (status) => {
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
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '80vh', padding: '3.5rem 0' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>My Applications</h1>
          <p style={{ color: 'var(--text-muted)' }}>Track the real-time status of your active job applications.</p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
            <Loader2 size={32} className="spin" style={{ margin: '0 auto 1rem auto', animation: 'spin 1s linear infinite', color: 'var(--primary-600)' }} />
            Loading your application history...
          </div>
        ) : applications.length === 0 ? (
          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', padding: '3rem 1.5rem', textAlign: 'center', border: '1px solid var(--border-color)' }}>
            <Briefcase size={36} style={{ margin: '0 auto 1rem auto', color: 'var(--text-light)' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>No applications submitted yet</h3>
            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0 1.5rem' }}>
              Explore available job openings and submit your first application.
            </p>
            <Link to="/jobs" className="btn btn-primary">
              Browse Open Positions
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {applications.map((app) => {
              const job = app.job || {};
              const badge = getStatusBadge(app.status);
              const appliedDate = app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'Recently';

              return (
                <div
                  key={app.id}
                  style={{
                    backgroundColor: '#fff',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{job.title || 'Software Engineering Position'}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                      {job.company || 'HireSmart Enterprise'} • Applied {appliedDate}
                    </p>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-700)', marginTop: '0.35rem' }}>
                      Offered Package: ₹{Number(job.minSalary || 0).toLocaleString('en-IN')} – ₹{Number(job.maxSalary || 0).toLocaleString('en-IN')}
                    </div>
                  </div>

                  <span
                    style={{
                      backgroundColor: badge.bg,
                      color: badge.color,
                      border: `1px solid ${badge.border}`,
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      padding: '0.35rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      letterSpacing: '0.03em',
                    }}
                  >
                    {app.status || 'PENDING'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
