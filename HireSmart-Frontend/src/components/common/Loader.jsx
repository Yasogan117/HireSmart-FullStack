import { Loader2 } from 'lucide-react';

export default function Loader({ message = 'Loading...', size = 32, fullPage = false }) {
  const content = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        color: 'var(--text-secondary, #4b5563)',
      }}
    >
      <Loader2
        size={size}
        style={{
          animation: 'spin 1s linear infinite',
          color: '#2563EB',
          marginBottom: '0.75rem',
        }}
      />
      {message && <p style={{ fontSize: '0.9rem', margin: 0, fontWeight: 500 }}>{message}</p>}
    </div>
  );

  if (fullPage) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {content}
      </div>
    );
  }

  return content;
}
