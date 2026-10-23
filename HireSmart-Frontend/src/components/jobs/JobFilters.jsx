import { GraduationCap, Briefcase, MapPin, SlidersHorizontal, RotateCcw } from 'lucide-react';

const BATCHES = [2025, 2026, 2027];
const WORK_MODES = ['All', 'Remote', 'Hybrid', 'Onsite'];
const EXPERIENCE_OPTIONS = ['All', 'Fresher', '0-1 years', '1-3 years', '3+ years'];

export default function JobFilters({
  selectedBatches = [],
  onBatchToggle,
  workMode = 'All',
  onWorkModeChange,
  locationFilter = '',
  onLocationChange,
  experience = 'All',
  onExperienceChange,
  onReset,
  hasActiveFilters = false,
  isMobileOpen = false,
}) {
  return (
    <aside className={`filters-sidebar ${isMobileOpen ? 'open' : ''}`}>
      <div className="filters-sidebar-header">
        <div className="filters-sidebar-title">
          <SlidersHorizontal size={18} color="#2563EB" />
          Filter Opportunities
        </div>
        <button
          type="button"
          className="btn-clear-filters"
          onClick={onReset}
          disabled={!hasActiveFilters}
          style={{
            background: 'none',
            border: 'none',
            color: hasActiveFilters ? '#2563EB' : '#94a3b8',
            cursor: hasActiveFilters ? 'pointer' : 'not-allowed',
            fontWeight: 600,
            fontSize: '0.8rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem',
          }}
        >
          <RotateCcw size={12} />
          Clear All
        </button>
      </div>

      {/* Graduation Batch Chips (Multi-Select) */}
      <div className="filter-group">
        <div className="filter-group-title">
          <GraduationCap size={15} style={{ display: 'inline', marginRight: '0.35rem' }} />
          Graduation Batch
        </div>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          {BATCHES.map((batch) => {
            const isSelected = selectedBatches.includes(batch);
            return (
              <button
                key={batch}
                type="button"
                onClick={() => onBatchToggle(batch)}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: '9999px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: isSelected ? '#2563EB' : '#cbd5e1',
                  backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
                  color: isSelected ? '#1d4ed8' : '#475569',
                  transition: 'all 0.15s ease',
                }}
              >
                {batch} Batch
              </button>
            );
          })}
        </div>
      </div>

      {/* Location Filter */}
      <div className="filter-group">
        <div className="filter-group-title">
          <MapPin size={15} style={{ display: 'inline', marginRight: '0.35rem' }} />
          Location
        </div>
        <input
          type="text"
          placeholder="e.g. Bengaluru, Remote, Chennai..."
          value={locationFilter}
          onChange={(e) => onLocationChange(e.target.value)}
          style={{
            width: '100%',
            padding: '0.6rem 0.75rem',
            borderRadius: '0.5rem',
            border: '1px solid #cbd5e1',
            fontSize: '0.85rem',
            outline: 'none',
            backgroundColor: '#ffffff',
          }}
        />
      </div>

      {/* Work Mode */}
      <div className="filter-group">
        <div className="filter-group-title">Work Mode</div>
        <div className="filter-options-list">
          {WORK_MODES.map((mode) => {
            const isSelected = workMode.toLowerCase() === mode.toLowerCase();
            return (
              <label key={mode} className="filter-checkbox-label">
                <input
                  type="radio"
                  name="workModeGroup"
                  checked={isSelected}
                  onChange={() => onWorkModeChange(mode)}
                  className="filter-checkbox-input"
                />
                <span className="filter-checkbox-custom" style={{ borderRadius: '50%' }}>
                  {isSelected && (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: '#ffffff',
                      }}
                    />
                  )}
                </span>
                <span>{mode === 'All' ? 'Any Work Mode' : mode}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Experience */}
      <div className="filter-group">
        <div className="filter-group-title">
          <Briefcase size={15} style={{ display: 'inline', marginRight: '0.35rem' }} />
          Experience
        </div>
        <div className="filter-options-list">
          {EXPERIENCE_OPTIONS.map((exp) => {
            const isSelected = experience.toLowerCase() === exp.toLowerCase();
            return (
              <label key={exp} className="filter-checkbox-label">
                <input
                  type="radio"
                  name="experienceGroup"
                  checked={isSelected}
                  onChange={() => onExperienceChange(exp)}
                  className="filter-checkbox-input"
                />
                <span className="filter-checkbox-custom" style={{ borderRadius: '50%' }}>
                  {isSelected && (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: '#ffffff',
                      }}
                    />
                  )}
                </span>
                <span>{exp === 'All' ? 'Any Experience' : exp}</span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
