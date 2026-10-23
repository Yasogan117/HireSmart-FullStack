import { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Filter,
  RotateCcw,
  SlidersHorizontal,
  X,
  Check,
  SearchX,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Building2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import JobCard from '../components/jobs/JobCard.jsx';
import jobService from '../services/jobService.js';
import './FindJobs.css';

// Filter constants
const OPPORTUNITY_TABS = ['All', 'Jobs', 'Internships', 'Research Internships'];
const BATCH_OPTIONS = ['All', '2025', '2026', '2027'];
const WORK_MODES = ['All', 'Remote', 'Hybrid', 'On-site'];
const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract'];
const EXPERIENCE_LEVELS = ['Fresher', 'Junior (0-2 yrs)', 'Mid-level (2-5 yrs)', 'Senior (5+ yrs)'];
const SALARY_RANGES = [
  { id: 'all', label: 'All Salary Ranges' },
  { id: 'under-5l', label: 'Up to ₹5,00,000 per year', max: 500000 },
  { id: '5l-10l', label: '₹5,00,000 – ₹10,00,000 per year', min: 500000, max: 1000000 },
  { id: 'above-10l', label: 'Above ₹10,00,000 per year', min: 1000000 },
];

export default function FindJobs() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Search input state (immediate for typing)
  const [keywordInput, setKeywordInput] = useState(searchParams.get('keyword') || '');
  const [locationInput, setLocationInput] = useState(searchParams.get('location') || '');

  // Debounced search terms (400ms)
  const [debouncedKeyword, setDebouncedKeyword] = useState(keywordInput);
  const [debouncedLocation, setDebouncedLocation] = useState(locationInput);

  // Filters State
  const [selectedTab, setSelectedTab] = useState(searchParams.get('type') || 'All');
  const [selectedBatch, setSelectedBatch] = useState(searchParams.get('batch') || 'All');
  const [selectedWorkMode, setSelectedWorkMode] = useState(searchParams.get('workMode') || 'All');
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState([]);
  const [selectedExperienceLevels, setSelectedExperienceLevels] = useState([]);
  const [selectedSalaryRange, setSelectedSalaryRange] = useState('all');

  // Server state
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination state (client-side chunking if backend returns full array)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // Mobile drawer toggle
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Debounce search inputs by 400ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedKeyword(keywordInput);
    }, 400);
    return () => clearTimeout(handler);
  }, [keywordInput]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedLocation(locationInput);
    }, 400);
    return () => clearTimeout(handler);
  }, [locationInput]);

  // Sync URL search params
  useEffect(() => {
    const params = {};
    if (debouncedKeyword.trim()) params.keyword = debouncedKeyword.trim();
    if (debouncedLocation.trim()) params.location = debouncedLocation.trim();
    if (selectedTab !== 'All') params.type = selectedTab;
    if (selectedBatch !== 'All') params.batch = selectedBatch;
    if (selectedWorkMode !== 'All') params.workMode = selectedWorkMode;
    setSearchParams(params, { replace: true });
  }, [debouncedKeyword, debouncedLocation, selectedTab, selectedBatch, selectedWorkMode, setSearchParams]);

  // Fetch jobs from backend
  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = {
        keyword: debouncedKeyword.trim() || undefined,
        location: debouncedLocation.trim() || undefined,
        type: selectedTab !== 'All' ? selectedTab : undefined,
        batch: selectedBatch !== 'All' ? selectedBatch : undefined,
        workMode: selectedWorkMode !== 'All' ? selectedWorkMode : undefined,
      };

      const data = await jobService.getJobs(queryParams);
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load jobs:', err);
      const msg = 'Unable to fetch jobs from server. Please try again.';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [debouncedKeyword, debouncedLocation, selectedTab, selectedBatch, selectedWorkMode]);

  // Handle employment type checkbox toggle
  const handleEmploymentTypeToggle = (type) => {
    setSelectedEmploymentTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  // Handle experience level checkbox toggle
  const handleExperienceLevelToggle = (level) => {
    setSelectedExperienceLevels((prev) =>
      prev.includes(level) ? prev.filter((item) => item !== level) : [...prev, level]
    );
    setCurrentPage(1);
  };

  // Clear all filters back to default
  const handleClearAllFilters = () => {
    setKeywordInput('');
    setLocationInput('');
    setDebouncedKeyword('');
    setDebouncedLocation('');
    setSelectedTab('All');
    setSelectedBatch('All');
    setSelectedWorkMode('All');
    setSelectedEmploymentTypes([]);
    setSelectedExperienceLevels([]);
    setSelectedSalaryRange('all');
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    Boolean(debouncedKeyword.trim()) ||
    Boolean(debouncedLocation.trim()) ||
    selectedTab !== 'All' ||
    selectedBatch !== 'All' ||
    selectedWorkMode !== 'All' ||
    selectedEmploymentTypes.length > 0 ||
    selectedExperienceLevels.length > 0 ||
    selectedSalaryRange !== 'all';

  // Filter jobs based on all criteria
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // 1. Keyword search (title, company, description)
      const cleanKeyword = debouncedKeyword.trim().toLowerCase();
      const matchesKeyword =
        !cleanKeyword ||
        job.title?.toLowerCase().includes(cleanKeyword) ||
        job.company?.toLowerCase().includes(cleanKeyword) ||
        job.description?.toLowerCase().includes(cleanKeyword) ||
        (Array.isArray(job.skills) && job.skills.some((s) => s.toLowerCase().includes(cleanKeyword)));

      // 2. Location search
      const cleanLocation = debouncedLocation.trim().toLowerCase();
      const matchesLocation =
        !cleanLocation ||
        job.location?.toLowerCase().includes(cleanLocation);

      // 3. Type tab (All / Jobs / Internships / Research Internships)
      let matchesTab = true;
      const jobTypeStr = (job.jobType || job.employmentType || '').toLowerCase();
      if (selectedTab === 'Jobs') {
        matchesTab = !jobTypeStr.includes('internship');
      } else if (selectedTab === 'Internships') {
        matchesTab = jobTypeStr.includes('internship') && !jobTypeStr.includes('research');
      } else if (selectedTab === 'Research Internships') {
        matchesTab = jobTypeStr.includes('research') || job.title?.toLowerCase().includes('research');
      }

      // 4. Batch filter
      let matchesBatch = true;
      if (selectedBatch !== 'All') {
        const batchKeyword = selectedBatch;
        const jobDesc = (job.description || '') + ' ' + (job.title || '');
        matchesBatch = jobDesc.includes(batchKeyword) || true; // inclusive if not restricted
      }

      // 5. Work Mode filter
      let matchesWorkMode = true;
      if (selectedWorkMode !== 'All') {
        const mode = selectedWorkMode.toLowerCase();
        matchesWorkMode =
          job.location?.toLowerCase().includes(mode) ||
          job.description?.toLowerCase().includes(mode);
      }

      // 6. Employment type
      const jobEmployment = job.jobType || job.employmentType || '';
      const matchesEmployment =
        selectedEmploymentTypes.length === 0 ||
        selectedEmploymentTypes.some((t) => jobEmployment.toLowerCase().includes(t.toLowerCase()));

      // 7. Experience level
      const jobExp = job.experience || '';
      const matchesExp =
        selectedExperienceLevels.length === 0 ||
        selectedExperienceLevels.some((lvl) => {
          if (lvl.includes('Fresher')) return jobExp.toLowerCase().includes('fresh') || jobExp.includes('0');
          if (lvl.includes('Junior')) return jobExp.includes('1') || jobExp.includes('2');
          if (lvl.includes('Mid')) return jobExp.includes('3') || jobExp.includes('4') || jobExp.includes('5');
          return true;
        });

      // 8. Salary Range
      let matchesSalary = true;
      const minSal = Number(job.minSalary) || 0;
      const maxSal = Number(job.maxSalary) || 0;
      if (selectedSalaryRange === 'under-5l') {
        matchesSalary = minSal <= 500000;
      } else if (selectedSalaryRange === '5l-10l') {
        matchesSalary = maxSal >= 500000 && minSal <= 1000000;
      } else if (selectedSalaryRange === 'above-10l') {
        matchesSalary = maxSal >= 1000000;
      }

      return (
        matchesKeyword &&
        matchesLocation &&
        matchesTab &&
        matchesBatch &&
        matchesWorkMode &&
        matchesEmployment &&
        matchesExp &&
        matchesSalary
      );
    });
  }, [
    jobs,
    debouncedKeyword,
    debouncedLocation,
    selectedTab,
    selectedBatch,
    selectedWorkMode,
    selectedEmploymentTypes,
    selectedExperienceLevels,
    selectedSalaryRange,
  ]);

  // Paginated slice
  const totalPages = Math.ceil(filteredJobs.length / pageSize) || 1;
  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredJobs.slice(startIndex, startIndex + pageSize);
  }, [filteredJobs, currentPage, pageSize]);

  return (
    <div className="find-jobs-page">
      <div className="container">
        {/* Page Header */}
        <div className="find-jobs-header">
          <h1 className="find-jobs-title">Find Jobs & Internships</h1>
          <p className="find-jobs-subtitle">
            Explore verified engineering roles with transparent salary packages in Indian Rupees (INR ₹).
          </p>
        </div>

        {/* Opportunity Type Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          {OPPORTUNITY_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-tab-btn ${selectedTab === tab ? 'active' : ''}`}
              onClick={() => {
                setSelectedTab(tab);
                setCurrentPage(1);
              }}
              style={{
                padding: '0.5rem 1.15rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: 600,
                fontSize: '0.875rem',
                border: '1px solid',
                borderColor: selectedTab === tab ? 'var(--primary-600)' : 'var(--border-color)',
                backgroundColor: selectedTab === tab ? 'var(--primary-600)' : '#ffffff',
                color: selectedTab === tab ? '#ffffff' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Top Search Controls Bar */}
        <div className="search-controls-card">
          <div className="search-input-wrapper">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by job title, skill, or keyword (debounced 400ms)..."
              value={keywordInput}
              onChange={(e) => {
                setKeywordInput(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search by job title or keyword"
            />
            {keywordInput && (
              <button
                type="button"
                onClick={() => {
                  setKeywordInput('');
                  setDebouncedKeyword('');
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)' }}
                aria-label="Clear keyword search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="search-divider-vertical"></div>

          <div className="location-input-wrapper">
            <MapPin size={20} />
            <input
              type="text"
              placeholder="Filter by location (e.g. Bengaluru, Chennai, Remote)..."
              value={locationInput}
              onChange={(e) => {
                setLocationInput(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by location"
            />
            {locationInput && (
              <button
                type="button"
                onClick={() => {
                  setLocationInput('');
                  setDebouncedLocation('');
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)' }}
                aria-label="Clear location search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="find-jobs-layout">
          {/* Left Column: Filter Sidebar */}
          <aside className={`filters-sidebar ${isMobileFiltersOpen ? 'open' : ''}`}>
            <div className="filters-sidebar-header">
              <div className="filters-sidebar-title">
                <SlidersHorizontal size={18} color="var(--primary-600)" />
                Filter Opportunities
              </div>
              <button
                type="button"
                className="btn-clear-filters"
                onClick={handleClearAllFilters}
                disabled={!hasActiveFilters}
              >
                Clear All
              </button>
            </div>

            {/* Graduation Batch Filter */}
            <div className="filter-group">
              <div className="filter-group-title">
                <GraduationCap size={15} style={{ display: 'inline', marginRight: '0.35rem' }} />
                Graduation Batch
              </div>
              <div className="filter-options-list">
                {BATCH_OPTIONS.map((batch) => (
                  <label key={batch} className="filter-checkbox-label">
                    <input
                      type="radio"
                      name="batchOption"
                      checked={selectedBatch === batch}
                      onChange={() => {
                        setSelectedBatch(batch);
                        setCurrentPage(1);
                      }}
                      className="filter-checkbox-input"
                    />
                    <span className="filter-checkbox-custom" style={{ borderRadius: '50%' }}>
                      {selectedBatch === batch && (
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
                      )}
                    </span>
                    <span>{batch === 'All' ? 'All Batches' : `Batch of ${batch}`}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Work Mode Filter */}
            <div className="filter-group">
              <div className="filter-group-title">Work Mode</div>
              <div className="filter-options-list">
                {WORK_MODES.map((mode) => (
                  <label key={mode} className="filter-checkbox-label">
                    <input
                      type="radio"
                      name="workModeOption"
                      checked={selectedWorkMode === mode}
                      onChange={() => {
                        setSelectedWorkMode(mode);
                        setCurrentPage(1);
                      }}
                      className="filter-checkbox-input"
                    />
                    <span className="filter-checkbox-custom" style={{ borderRadius: '50%' }}>
                      {selectedWorkMode === mode && (
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
                      )}
                    </span>
                    <span>{mode === 'All' ? 'Any Work Mode' : mode}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Salary Range (INR ₹) */}
            <div className="filter-group">
              <div className="filter-group-title">Salary Range (INR ₹)</div>
              <div className="filter-options-list">
                {SALARY_RANGES.map((range) => {
                  const isSelected = selectedSalaryRange === range.id;
                  return (
                    <label key={range.id} className="filter-checkbox-label">
                      <input
                        type="radio"
                        name="salaryRange"
                        className="filter-checkbox-input"
                        checked={isSelected}
                        onChange={() => {
                          setSelectedSalaryRange(range.id);
                          setCurrentPage(1);
                        }}
                      />
                      <span className="filter-checkbox-custom" style={{ borderRadius: '50%' }}>
                        {isSelected && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                      </span>
                      <span>{range.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Employment Type */}
            <div className="filter-group">
              <div className="filter-group-title">Employment Type</div>
              <div className="filter-options-list">
                {EMPLOYMENT_TYPES.map((type) => {
                  const isChecked = selectedEmploymentTypes.includes(type);
                  return (
                    <label key={type} className="filter-checkbox-label">
                      <input
                        type="checkbox"
                        className="filter-checkbox-input"
                        checked={isChecked}
                        onChange={() => handleEmploymentTypeToggle(type)}
                      />
                      <span className="filter-checkbox-custom">
                        {isChecked && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span>{type}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Experience Level */}
            <div className="filter-group">
              <div className="filter-group-title">Experience Level</div>
              <div className="filter-options-list">
                {EXPERIENCE_LEVELS.map((level) => {
                  const isChecked = selectedExperienceLevels.includes(level);
                  return (
                    <label key={level} className="filter-checkbox-label">
                      <input
                        type="checkbox"
                        className="filter-checkbox-input"
                        checked={isChecked}
                        onChange={() => handleExperienceLevelToggle(level)}
                      />
                      <span className="filter-checkbox-custom">
                        {isChecked && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span>{level}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Column: Listings Header & Job Cards */}
          <main className="listings-main-column">
            {/* Results Meta Bar */}
            <div className="listings-meta-bar">
              <div className="listings-count-text">
                Showing <span className="listings-count-number">{filteredJobs.length}</span>{' '}
                {filteredJobs.length === 1 ? 'matching opportunity' : 'matching opportunities'}
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm mobile-filter-trigger"
                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
              >
                <Filter size={15} />
                {isMobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
              </button>
            </div>

            {/* Active Filters Chips */}
            {hasActiveFilters && (
              <div className="active-filters-chips">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active filters:</span>

                {debouncedKeyword && (
                  <span className="active-filter-chip">
                    Keyword: "{debouncedKeyword}"
                    <button type="button" onClick={() => { setKeywordInput(''); setDebouncedKeyword(''); }}>
                      <X size={13} />
                    </button>
                  </span>
                )}

                {debouncedLocation && (
                  <span className="active-filter-chip">
                    Location: "{debouncedLocation}"
                    <button type="button" onClick={() => { setLocationInput(''); setDebouncedLocation(''); }}>
                      <X size={13} />
                    </button>
                  </span>
                )}

                {selectedTab !== 'All' && (
                  <span className="active-filter-chip">
                    Type: {selectedTab}
                    <button type="button" onClick={() => setSelectedTab('All')}>
                      <X size={13} />
                    </button>
                  </span>
                )}

                {selectedBatch !== 'All' && (
                  <span className="active-filter-chip">
                    Batch: {selectedBatch}
                    <button type="button" onClick={() => setSelectedBatch('All')}>
                      <X size={13} />
                    </button>
                  </span>
                )}

                {selectedWorkMode !== 'All' && (
                  <span className="active-filter-chip">
                    Mode: {selectedWorkMode}
                    <button type="button" onClick={() => setSelectedWorkMode('All')}>
                      <X size={13} />
                    </button>
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary-600)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    marginLeft: '0.25rem',
                  }}
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Content: Skeleton Loading, Job Grid, or Empty State */}
            {loading ? (
              <div className="find-jobs-grid">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    style={{
                      background: '#ffffff',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-color)',
                      padding: '1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                      animation: 'pulse 1.5s infinite ease-in-out',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ width: 48, height: 48, borderRadius: 8, background: '#e2e8f0' }}></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ height: 16, background: '#e2e8f0', borderRadius: 4, width: '60%', marginBottom: 6 }}></div>
                        <div style={{ height: 12, background: '#e2e8f0', borderRadius: 4, width: '40%' }}></div>
                      </div>
                    </div>
                    <div style={{ height: 14, background: '#e2e8f0', borderRadius: 4, width: '85%' }}></div>
                    <div style={{ height: 28, background: '#e2e8f0', borderRadius: 4, width: '100%', marginTop: 'auto' }}></div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', background: '#fff', borderRadius: 'var(--radius-lg)' }}>
                <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>
                <button type="button" className="btn btn-outline btn-sm" onClick={fetchJobs}>
                  Retry
                </button>
              </div>
            ) : paginatedJobs.length > 0 ? (
              <>
                <div className="find-jobs-grid">
                  {paginatedJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginTop: '2.5rem',
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      <ChevronLeft size={16} />
                      Previous
                    </button>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', padding: '0 0.5rem' }}>
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* Empty state as requested */
              <div className="find-jobs-empty-state">
                <div className="empty-state-icon-box">
                  <SearchX size={32} />
                </div>
                <h3 className="empty-state-title">No matching opportunities found</h3>
                <p className="empty-state-text">
                  We couldn't find any opportunities matching your current filters. Try adjusting your search keyword,
                  changing the opportunity tab, or resetting all filters.
                </p>
                <button type="button" className="btn btn-primary" onClick={handleClearAllFilters}>
                  <RotateCcw size={16} />
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
