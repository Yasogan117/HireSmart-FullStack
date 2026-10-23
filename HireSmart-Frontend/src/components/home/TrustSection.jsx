import { Briefcase, Building2, Users, Info } from 'lucide-react';
import { platformDemoMetrics } from '../../data/jobs.js';
import './TrustSection.css';

export default function TrustSection() {
  return (
    <section className="trust-section" aria-label="HireSmart Platform Demonstration Statistics">
      <div className="container">
        <div className="trust-stats-grid">
          {/* Stat 1: Jobs Listed */}
          <div className="stat-card">
            <div className="stat-icon-wrapper stat-icon-blue">
              <Briefcase size={26} />
            </div>
            <div>
              <div className="stat-value">{platformDemoMetrics.jobsListed}</div>
              <div className="stat-label">{platformDemoMetrics.jobsLabel}</div>
            </div>
          </div>

          {/* Stat 2: Companies */}
          <div className="stat-card">
            <div className="stat-icon-wrapper stat-icon-indigo">
              <Building2 size={26} />
            </div>
            <div>
              <div className="stat-value">{platformDemoMetrics.companies}</div>
              <div className="stat-label">{platformDemoMetrics.companiesLabel}</div>
            </div>
          </div>

          {/* Stat 3: Job Seekers */}
          <div className="stat-card">
            <div className="stat-icon-wrapper stat-icon-emerald">
              <Users size={26} />
            </div>
            <div>
              <div className="stat-value">{platformDemoMetrics.jobSeekers}</div>
              <div className="stat-label">{platformDemoMetrics.seekersLabel}</div>
            </div>
          </div>
        </div>

        {/* Identifiable Demo Data Disclaimer */}
        <div className="trust-disclaimer-wrapper">
          <span className="trust-disclaimer-pill">
            <Info size={13} />
            {platformDemoMetrics.disclaimer}
          </span>
        </div>
      </div>
    </section>
  );
}
