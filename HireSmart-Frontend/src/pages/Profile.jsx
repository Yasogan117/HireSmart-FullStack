import { useState, useEffect } from 'react';
import {
  User,
  Mail,
  MapPin,
  Briefcase,
  Phone,
  GraduationCap,
  FileText,
  Edit3,
  X,
  Upload,
  ExternalLink,
  Loader2,
  Check,
  Globe,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import profileService from '../services/profileService.js';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Edit Form State
  const [formData, setFormData] = useState({
    headline: '',
    phone: '',
    location: '',
    experience: '',
    education: '',
    summary: '',
    portfolioUrl: '',
    githubUrl: '',
    linkedinUrl: '',
  });

  const [skillsList, setSkillsList] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [newPhoto, setNewPhoto] = useState(null);
  const [newResume, setNewResume] = useState(null);

  // Fetch candidate/recruiter profile
  const fetchProfile = async () => {
    setLoading(true);
    try {
      const data = await profileService.getProfile();
      setProfile(data);
      if (data) {
        setFormData({
          headline: data.headline || '',
          phone: data.phone || '',
          location: data.location || data.companyLocation || '',
          experience: data.experience || '',
          education: data.education || '',
          summary: data.summary || data.companyDescription || '',
          portfolioUrl: data.portfolioUrl || data.companyWebsite || '',
          githubUrl: data.githubUrl || '',
          linkedinUrl: data.linkedinUrl || '',
        });

        // Parse skills from summary or defaults
        if (data.summary) {
          const parsed = data.summary
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
          if (parsed.length > 0) {
            setSkillsList(parsed);
          } else {
            setSkillsList(['Java', 'Spring Boot', 'React', 'PostgreSQL']);
          }
        } else {
          setSkillsList(['Java', 'Spring Boot', 'React', 'PostgreSQL']);
        }
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
      toast.error('Could not load profile information.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleAddSkill = (e) => {
    e.preventDefault();
    const clean = skillInput.trim();
    if (clean && !skillsList.includes(clean)) {
      setSkillsList([...skillsList, clean]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (tag) => {
    setSkillsList(skillsList.filter((s) => s !== tag));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!profile?.id) return;

    setSaving(true);
    try {
      let resumeUrl = profile.resumeUrl;
      let photoUrl = profile.portfolioUrl;

      // Handle photo upload
      if (newPhoto) {
        try {
          const res = await profileService.uploadPhoto(newPhoto);
          if (res.url) photoUrl = res.url;
        } catch (uploadErr) {
          console.warn('Photo upload warning:', uploadErr);
        }
      }

      // Handle resume upload
      if (newResume) {
        try {
          const res = await profileService.uploadResume(newResume);
          if (res.url) resumeUrl = res.url;
        } catch (uploadErr) {
          console.warn('Resume upload warning:', uploadErr);
        }
      }

      const updatedPayload = {
        id: profile.id,
        user: profile.user || { id: user?.id },
        headline: formData.headline,
        phone: formData.phone,
        location: formData.location,
        experience: formData.experience,
        education: formData.education,
        summary: skillsList.join(', '),
        resumeUrl: resumeUrl || '',
        portfolioUrl: photoUrl || formData.portfolioUrl || '',
        githubUrl: formData.githubUrl,
        linkedinUrl: formData.linkedinUrl,
      };

      const updated = await profileService.updateProfile(updatedPayload);
      setProfile(updated);
      setIsEditing(false);
      setNewPhoto(null);
      setNewResume(null);
      toast.success('Profile updated successfully!');
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to update profile';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const getInitials = (fullName) => {
    if (!fullName) return 'U';
    const parts = fullName.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  if (loading) {
    return (
      <div style={{ padding: '6rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <Loader2 size={32} className="spin" style={{ margin: '0 auto 1rem auto', animation: 'spin 1s linear infinite', color: 'var(--primary-600)' }} />
        Loading your profile...
      </div>
    );
  }

  const displayName = user?.fullName || 'HireSmart User';
  const displayTitle = profile?.headline || 'Software Engineer';
  const displayLocation = profile?.location || 'Bengaluru, India';
  const displayPhone = profile?.phone || 'Not provided';
  const displayExperience = profile?.experience || 'Fresher / Entry-Level';
  const displayEducation = profile?.education || 'Bachelor of Technology';
  const resumeUrl = profile?.resumeUrl;

  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: '80vh', padding: '3.5rem 0 5rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        {/* Main Card */}
        <div
          style={{
            background: '#fff',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-sm)',
            position: 'relative',
          }}
        >
          {/* Top Actions */}
          <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setIsEditing(!isEditing)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Edit3 size={15} />
              {isEditing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
          </div>

          {/* User Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <div
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary-600), var(--accent-indigo))',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                fontWeight: 800,
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
              }}
            >
              {getInitials(displayName)}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <h1 style={{ fontSize: '1.85rem', fontWeight: 800 }}>{displayName}</h1>
                <span
                  style={{
                    backgroundColor: '#eff6ff',
                    color: '#2563eb',
                    border: '1px solid #bfdbfe',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  {user?.role || 'CANDIDATE'}
                </span>
              </div>
              <p style={{ color: 'var(--primary-600)', fontWeight: 600, fontSize: '1rem', marginTop: '0.2rem' }}>
                {displayTitle}
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  marginTop: '0.6rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-secondary)',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={15} /> {displayLocation}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={15} /> {user?.email}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Phone size={15} /> {displayPhone}
                </span>
              </div>
            </div>
          </div>

          {/* Edit Profile Form Modal / Inline */}
          {isEditing ? (
            <form onSubmit={handleSaveProfile} style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Edit Candidate Profile</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Headline / Title</label>
                  <input
                    type="text"
                    value={formData.headline}
                    onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Phone</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Experience</label>
                  <input
                    type="text"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Education</label>
                <input
                  type="text"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                />
              </div>

              {/* Skills Editor */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Skills Chips</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {skillsList.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        backgroundColor: 'var(--primary-50)',
                        color: 'var(--primary-700)',
                        border: '1px solid var(--primary-200)',
                        borderRadius: 'var(--radius-full)',
                        padding: '0.2rem 0.65rem',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      {skill}
                      <button type="button" onClick={() => handleRemoveSkill(skill)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Add skill (e.g. Docker, TypeScript)..."
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    style={{ flex: 1, padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                  />
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleAddSkill}>
                    Add Skill
                  </button>
                </div>
              </div>

              {/* Uploads */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Update Photo</label>
                  <input type="file" accept="image/*" onChange={(e) => setNewPhoto(e.target.files[0] || null)} style={{ fontSize: '0.8rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Update Resume (PDF)</label>
                  <input type="file" accept="application/pdf" onChange={(e) => setNewResume(e.target.files[0] || null)} style={{ fontSize: '0.8rem' }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 size={16} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                      Saving Profile...
                    </>
                  ) : (
                    'Save Profile'
                  )}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              {/* Profile Overview Details */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1.5rem',
                  padding: '1.5rem 0',
                  borderTop: '1px solid var(--border-color)',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '2rem',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Experience
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: '0.2rem', color: 'var(--text-primary)' }}>
                    {displayExperience}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Education
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginTop: '0.2rem', color: 'var(--text-primary)' }}>
                    {displayEducation}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>
                    Verified Resume
                  </span>
                  <div style={{ marginTop: '0.2rem' }}>
                    {resumeUrl ? (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: 'var(--primary-600)',
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <FileText size={16} />
                        View Document (PDF)
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No resume uploaded</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Skills Chips */}
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1rem' }}>
                  Technical Skills & Stacks
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {skillsList.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        backgroundColor: 'var(--primary-50)',
                        color: 'var(--primary-700)',
                        border: '1px solid var(--primary-200)',
                        padding: '0.4rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
