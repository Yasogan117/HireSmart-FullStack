import { SearchX, RotateCcw } from 'lucide-react';

export default function EmptyState({
  title = 'No matching opportunities found',
  description = "We couldn't find any opportunities matching your criteria. Try adjusting your filters or search terms.",
  actionText = 'Reset Filters',
  onAction,
  icon: Icon = SearchX,
}) {
  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '1rem',
        border: '1px solid #e2e8f0',
        padding: '3.5rem 1.5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: '#eff6ff',
          color: '#2563EB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
        }}
      >
        <Icon size={32} />
      </div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
        {title}
      </h3>
      <p
        style={{
          color: '#64748b',
          maxWidth: '440px',
          fontSize: '0.9rem',
          lineHeight: '1.5',
          marginBottom: onAction ? '1.5rem' : '0',
        }}
      >
        {description}
      </p>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn btn-primary"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.6rem 1.25rem',
            fontSize: '0.875rem',
            fontWeight: 600,
            borderRadius: '0.5rem',
          }}
        >
          <RotateCcw size={15} />
          {actionText}
        </button>
      )}
    </div>
  );
}
