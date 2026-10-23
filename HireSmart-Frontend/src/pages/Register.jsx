import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  ArrowRight,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Building,
  Globe,
  Upload,
  X,
  Plus,
  Loader2,
  GraduationCap,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';
import profileService from '../services/profileService.js';

export default function Register() {
  const [role, setRole] = useState('candidate'); // 'candidate' or 'recruiter'
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Shared Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Candidate Specific Fields
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [experience, setExperience] = useState('0-1 years');
  const [education, setEducation] = useState('B.Tech / B.E.');
  const [graduationBatch, setGraduationBatch] = useState('2025');
  const [skills, setSkills] = useState(['Java', 'React']);
  const [skillInput, setSkillInput] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);

  // Recruiter Specific Fields
  const [companyName, setCompanyName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');

  const { register, login } = useAuth();
  const navigate = useNavigate();

  // Skill tag add/remove
  const handleAddSkill = (e) => {
    e.preventDefault();
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (tagToRemove) => {
    setSkills(skills.filter((s) => s !== tagToRemove));
  };

  const handleKeyDownSkill = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddSkill(e);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !password) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    if (role === 'recruiter' && !companyName.trim()) {
      setErrorMessage('Company Name is required for Recruiters.');
      return;
    }

    setLoading(true);

    try {
      const userRole = role === 'recruiter' ? 'RECRUITER' : 'CANDIDATE';

      // 1. Register User in Backend
      await register({
        fullName: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role: userRole,
      });

      // 2. Automatically log in to establish session
      await login({
        email: email.trim().toLowerCase(),
        password,
      });

      // 3. Upload files and populate profile if Candidate
      if (role === 'candidate') {
        let uploadedPhotoUrl = '';
        let uploadedResumeUrl = '';

        if (photoFile) {
          try {
            const photoRes = await profileService.uploadPhoto(photoFile);
            uploadedPhotoUrl = photoRes.url || '';
          } catch (pErr) {
            console.warn('Photo upload skipped:', pErr.message);
          }
        }

        if (resumeFile) {
          try {
            const resumeRes = await profileService.uploadResume(resumeFile);
            uploadedResumeUrl = resumeRes.url || '';
          } catch (rErr) {
            console.warn('Resume upload skipped:', rErr.message);
          }
        }

        try {
          const profile = await profileService.getProfile();
          if (profile && profile.id) {
            await profileService.updateProfile({
              id: profile.id,
              headline: jobTitle || 'Software Engineer',
              phone: phone || '',
              location: location || '',
              experience: experience || '',
              education: `${education} (Batch ${graduationBatch})`,
              resumeUrl: uploadedResumeUrl || profile.resumeUrl || '',
              summary: skills.join(', '),
            });
          }
        } catch (profErr) {
          console.warn('Candidate profile enhancement warning:', profErr.message);
        }

        toast.success('Candidate account created successfully!');
        navigate('/', { replace: true });
      } else {
        // 4. Update Recruiter Profile
        try {
          const profile = await profileService.getProfile();
          if (profile && profile.id) {
            await profileService.updateProfile({
              id: profile.id,
              companyName: companyName.trim(),
              companyWebsite: companyWebsite.trim(),
            });
          }
        } catch (profErr) {
          console.warn('Recruiter profile update warning:', profErr.message);
        }

        toast.success('Recruiter account created successfully!');
        navigate('/recruiter/dashboard', { replace: true });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Registration failed. Please try again.';
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: role === 'candidate' ? '680px' : '520px',
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-color)',
          transition: 'max-width 0.25s ease',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, var(--primary-600), var(--accent-indigo))',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
            }}
          >
            <Briefcase size={22} />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.35rem' }}>
            Create Your Account
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Join HireSmart to explore engineering jobs or hire candidates
          </p>
        </div>

        {/* Role Toggle Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.5rem',
            backgroundColor: 'var(--bg-tertiary)',
            padding: '0.35rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.75rem',
          }}
        >
          <button
            type="button"
            onClick={() => setRole('candidate')}
            style={{
              padding: '0.65rem',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: role === 'candidate' ? '#ffffff' : 'transparent',
              color: role === 'candidate' ? 'var(--primary-700)' : 'var(--text-muted)',
              boxShadow: role === 'candidate' ? 'var(--shadow-xs)' : 'none',
              transition: 'var(--transition-fast)',
            }}
          >
            Job Seeker / Candidate
          </button>
          <button
            type="button"
            onClick={() => setRole('recruiter')}
            style={{
              padding: '0.65rem',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: role === 'recruiter' ? '#ffffff' : 'transparent',
              color: role === 'recruiter' ? 'var(--primary-700)' : 'var(--text-muted)',
              boxShadow: role === 'recruiter' ? 'var(--shadow-xs)' : 'none',
              transition: 'var(--transition-fast)',
            }}
          >
            Hiring Recruiter
          </button>
        </div>

        {errorMessage && (
          <div
            style={{
              backgroundColor: '#fef2f2',
              color: '#b91c1c',
              border: '1px solid #fecaca',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              marginBottom: '1.25rem',
            }}
            role="alert"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Common Credentials */}
          <div style={{ display: 'grid', gridTemplateColumns: role === 'candidate' ? '1fr 1fr' : '1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Full Name *
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.65rem 0.85rem',
                }}
              >
                <User size={16} color="var(--text-light)" />
                <input
                  type="text"
                  placeholder={role === 'candidate' ? 'e.g. Alex Morgan' : 'e.g. Sarah Jenkins'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading}
                  style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                Email Address *
              </label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.65rem 0.85rem',
                }}
              >
                <Mail size={16} color="var(--text-light)" />
                <input
                  type="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
                />
              </div>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Password *
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.65rem 0.85rem',
              }}
            >
              <Lock size={16} color="var(--text-light)" />
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
              />
            </div>
          </div>

          {/* Candidate-specific fields */}
          {role === 'candidate' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Phone Number
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.65rem 0.85rem',
                    }}
                  >
                    <Phone size={16} color="var(--text-light)" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={loading}
                      style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Location
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.65rem 0.85rem',
                    }}
                  >
                    <MapPin size={16} color="var(--text-light)" />
                    <input
                      type="text"
                      placeholder="e.g. Bengaluru, India"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      disabled={loading}
                      style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Job Title / Target Role
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Full Stack Java & React Engineer"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Graduation Batch
                  </label>
                  <select
                    value={graduationBatch}
                    onChange={(e) => setGraduationBatch(e.target.value)}
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value="2025">2025</option>
                    <option value="2026">2026</option>
                    <option value="2027">2027</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Experience
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <option value="Fresher">Fresher (0 years)</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3+ years">3+ years</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Education
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. B.Tech Computer Science"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              {/* Skills Tag Input */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Skills (Type and press Enter or comma)
                </label>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    padding: '0.4rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#ffffff',
                    minHeight: '44px',
                    alignItems: 'center',
                  }}
                >
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        backgroundColor: 'var(--primary-50)',
                        color: 'var(--primary-700)',
                        border: '1px solid var(--primary-200)',
                        borderRadius: 'var(--radius-full)',
                        padding: '0.2rem 0.6rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                      }}
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    placeholder="Add skill..."
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleKeyDownSkill}
                    disabled={loading}
                    style={{
                      border: 'none',
                      outline: 'none',
                      fontSize: '0.85rem',
                      flex: 1,
                      minWidth: '80px',
                      padding: '0.2rem 0.4rem',
                    }}
                  />
                </div>
              </div>

              {/* Photo & Resume Uploads */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Profile Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhotoFile(e.target.files[0] || null)}
                    disabled={loading}
                    style={{ fontSize: '0.8rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Resume (PDF)
                  </label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setResumeFile(e.target.files[0] || null)}
                    disabled={loading}
                    style={{ fontSize: '0.8rem' }}
                  />
                </div>
              </div>
            </>
          )}

          {/* Recruiter-specific fields */}
          {role === 'recruiter' && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Company Name *
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.65rem 0.85rem',
                  }}
                >
                  <Building size={16} color="var(--text-light)" />
                  <input
                    type="text"
                    placeholder="e.g. TechCorp AI Labs"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                    disabled={loading}
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Company Website
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.65rem 0.85rem',
                  }}
                >
                  <Globe size={16} color="var(--text-light)" />
                  <input
                    type="url"
                    placeholder="https://techcorp.example.com"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    disabled={loading}
                    style={{ width: '100%', border: 'none', outline: 'none', fontSize: '0.9rem' }}
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', marginTop: '0.5rem', display: 'flex', justifyContent: 'center' }}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                Creating Account...
              </>
            ) : (
              <>
                Register as {role === 'candidate' ? 'Candidate' : 'Recruiter'}
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1.75rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary-600)', fontWeight: 600 }}>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
