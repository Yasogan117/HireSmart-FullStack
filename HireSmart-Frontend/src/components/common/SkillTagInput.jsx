import { useState } from 'react';
import { X, Plus } from 'lucide-react';

export default function SkillTagInput({
  skills = [],
  onChange,
  placeholder = 'Add a skill and press Enter...',
  disabled = false,
}) {
  const [inputVal, setInputVal] = useState('');

  const handleAdd = (val) => {
    const trimmed = (val || inputVal).trim();
    if (trimmed && !skills.includes(trimmed)) {
      onChange([...skills, trimmed]);
      setInputVal('');
    }
  };

  const handleRemove = (skillToRemove) => {
    if (disabled) return;
    onChange(skills.filter((s) => s !== skillToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.4rem',
          padding: '0.45rem',
          border: '1px solid #cbd5e1',
          borderRadius: '0.5rem',
          backgroundColor: disabled ? '#f8fafc' : '#ffffff',
          minHeight: '44px',
          alignItems: 'center',
          transition: 'border-color 0.15s ease',
        }}
      >
        {skills.map((skill) => (
          <span
            key={skill}
            style={{
              backgroundColor: '#eff6ff',
              color: '#1d4ed8',
              border: '1px solid #bfdbfe',
              borderRadius: '9999px',
              padding: '0.2rem 0.65rem',
              fontSize: '0.8rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            {skill}
            {!disabled && (
              <button
                type="button"
                onClick={() => handleRemove(skill)}
                aria-label={`Remove ${skill}`}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  color: '#2563EB',
                }}
              >
                <X size={12} strokeWidth={2.5} />
              </button>
            )}
          </span>
        ))}
        {!disabled && (
          <input
            type="text"
            placeholder={skills.length === 0 ? placeholder : 'Add more...'}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => inputVal.trim() && handleAdd()}
            disabled={disabled}
            style={{
              border: 'none',
              outline: 'none',
              fontSize: '0.875rem',
              flex: 1,
              minWidth: '120px',
              padding: '0.25rem 0.4rem',
              backgroundColor: 'transparent',
            }}
          />
        )}
      </div>
    </div>
  );
}
