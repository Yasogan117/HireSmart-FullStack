import { useState, useEffect } from 'react';
import Hero from '../components/home/Hero.jsx';
import TrustSection from '../components/home/TrustSection.jsx';
import FeaturedJobs from '../components/home/FeaturedJobs.jsx';
import WhyHireSmart from '../components/home/WhyHireSmart.jsx';
import CallToAction from '../components/home/CallToAction.jsx';
import { jobService } from '../services/jobService.js';

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCriteria, setSearchCriteria] = useState({ keyword: '', location: '' });

  useEffect(() => {
    // Fetch initial featured jobs through the service layer abstraction
    let isMounted = true;
    jobService
      .getFeaturedJobs()
      .then((data) => {
        if (isMounted) {
          setJobs(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load featured jobs:', err);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = ({ keyword, location }) => {
    setSearchCriteria({ keyword, location });
  };

  const handleResetSearch = () => {
    setSearchCriteria({ keyword: '', location: '' });
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <Hero onSearch={handleSearch} />

      {/* 2. Platform Demonstration Statistics */}
      <TrustSection />

      {/* 3. Featured 6 Jobs Cards with interactive filters */}
      <FeaturedJobs
        allJobs={jobs}
        searchCriteria={searchCriteria}
        onResetSearch={handleResetSearch}
      />

      {/* 4. Why HireSmart Key Benefits */}
      <WhyHireSmart />

      {/* 5. Call To Action Banner */}
      <CallToAction />
    </div>
  );
}
