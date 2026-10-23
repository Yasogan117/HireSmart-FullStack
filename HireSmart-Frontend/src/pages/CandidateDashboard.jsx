import { Link } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Clock, Bookmark, ArrowRight, IndianRupee } from 'lucide-react';
import { formatSalaryRange } from '../utils/currency.js';

export default function CandidateDashboard() {
  const recentAppliedJobs = [
    {
      id: 1,
      title: 'Java Developer',
      company: 'Apex Enterprise Solutions',
      salary: '₹3,00,000–₹8,00,000 per year',
      status: 'Under Review',
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'PixelCraft Studio',
      salary: '₹3,00,000–₹7,00,000 per year',
      status: 'Interview Scheduled',
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '80vh', padding: '3.5rem 0' }}>
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Candidate Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back, Alex Morgan. Here is your job search summary.</p>
        </div>

        {/* 4 Metrics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>APPLICATIONS SUBMITTED</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-600)', marginTop: '0.25rem' }}>4</div>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>INTERVIEWS SCHEDULED</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#059669', marginTop: '0.25rem' }}>1</div>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>SAVED OPENINGS</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ea580c', marginTop: '0.25rem' }}>6</div>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>TARGET CTC (INR ₹)</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#2563eb', marginTop: '0.5rem' }}>
              ₹6,50,000–₹12,00,000 per year
            </div>
          </div>
        </div>

        <div style={{ background: '#fff', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Recent Applications & CTC Offered</h3>
            <Link to="/my-applications" style={{ color: 'var(--primary-600)', fontWeight: 600, fontSize: '0.9rem' }}>
              View All Applications
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {recentAppliedJobs.map((job) => (
              <div
                key={job.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{job.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{job.company}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{job.salary}</div>
                  <span style={{ fontSize: '0.75rem', color: '#059669', fontWeight: 600 }}>{job.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <Link to="/jobs" className="btn btn-primary btn-sm">
              Explore More Jobs
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
