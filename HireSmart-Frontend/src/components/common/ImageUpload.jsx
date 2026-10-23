import { useState, useRef, useEffect } from 'react';
import { Upload, User, X, Camera } from 'lucide-react';

export default function ImageUpload({
  label = 'Profile Photo',
  currentImageUrl = '',
  onFileSelect,
  disabled = false,
}) {
  const [preview, setPreview] = useState(currentImageUrl || '');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (currentImageUrl && !preview) {
      setPreview(currentImageUrl);
    }
  }, [currentImageUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please choose a valid image file');
        return;
      }
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      if (onFileSelect) {
        onFileSelect(file);
      }
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setPreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (onFileSelect) {
      onFileSelect(null);
    }
  };

  return (
    <div>
      {label && (
        <label
          style={{
            display: 'block',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#1e293b',
            marginBottom: '0.35rem',
          }}
        >
          {label}
        </label>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Circle Preview */}
        <div
          onClick={() => !disabled && fileInputRef.current?.click()}
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '50%',
            backgroundColor: '#eff6ff',
            border: '2px dashed #93c5fd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: disabled ? 'not-allowed' : 'pointer',
            position: 'relative',
            flexShrink: 0,
            transition: 'border-color 0.2s',
          }}
          title="Click to select image"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <Camera size={24} style={{ color: '#2563EB' }} />
          )}
        </div>

        {/* Buttons / Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={disabled}
            style={{ display: 'none' }}
          />
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className="btn btn-outline btn-sm"
              style={{
                fontSize: '0.8rem',
                padding: '0.35rem 0.75rem',
                backgroundColor: '#ffffff',
              }}
            >
              <Upload size={13} />
              {preview ? 'Change Photo' : 'Upload Photo'}
            </button>
            {preview && !disabled && (
              <button
                type="button"
                onClick={handleRemove}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ef4444',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem',
                }}
              >
                <X size={13} />
                Remove
              </button>
            )}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            PNG, JPG, or WEBP up to 5MB
          </span>
        </div>
      </div>
    </div>
  );
}
