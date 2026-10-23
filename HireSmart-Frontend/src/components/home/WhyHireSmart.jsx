import { Cpu, CheckCircle2, LayoutDashboard, Check } from 'lucide-react';
import './WhyHireSmart.css';

export default function WhyHireSmart() {
  const features = [
    {
      id: 'skill-discovery',
      icon: <Cpu size={28} />,
      iconClass: 'feature-icon-blue',
      title: 'Skill-Based Job Discovery',
      description:
        'Move beyond keyword searches. Intelligent matching models evaluate technical stacks, project proficiencies, and career trajectory to recommend jobs where you excel.',
      bullets: [
        'Multi-technology stack compatibility',
        'Transparent skill match percentages',
        'Personalized role recommendations',
      ],
    },
    {
      id: 'app-tracking',
      icon: <CheckCircle2 size={28} />,
      iconClass: 'feature-icon-indigo',
      title: 'Easy Application Tracking',
      description:
        'Gain total transparency over your career moves. Monitor submission statuses, recruiter reviews, and upcoming interviews through a unified real-time timeline.',
      bullets: [
        'Live application lifecycle status',
        'Direct recruiter message alerts',
        'Archived submission history',
      ],
    },
    {
      id: 'dual-dashboards',
      icon: <LayoutDashboard size={28} />,
      iconClass: 'feature-icon-emerald',
      title: 'Candidate & Recruiter Dashboards',
      description:
        'Purpose-built control centers designed specifically for each role. Candidates manage applications seamlessly, while recruiters shortlist talent effortlessly.',
      bullets: [
        'Dedicated candidate workflow hub',
        'High-velocity recruiter ATS interface',
        'Ready for Spring Boot RBAC integration',
      ],
    },
  ];

  return (
    <section id="why-hiresmart" className="why-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Platform Advantages</div>
          <h2 className="section-title">Built for Modern Career Engineering</h2>
          <p className="section-subtitle">
            HireSmart removes friction from hiring by combining smart skill indexing with intuitive
            dashboards for job seekers and hiring teams.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className={`feature-icon-wrapper ${feature.iconClass}`}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>

              <ul className="feature-list">
                {feature.bullets.map((bullet, idx) => (
                  <li key={idx} className="feature-list-item">
                    <Check size={16} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
