import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Menu,
  X,
  ArrowRight,
  LogIn,
  User,
  FileText,
  PlusCircle,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import './Navbar.css';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [dropdownOpen]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    closeMobileMenu();
    navigate('/login');
  };

  // Helper for initials
  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const isRecruiter = user?.role === 'RECRUITER';

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <div className="brand-icon-wrapper">
            <Briefcase size={22} strokeWidth={2.4} />
          </div>
          <span className="brand-text">
            Hire<span className="brand-accent">Smart</span>
          </span>
          <span className="brand-pill">AI</span>
        </Link>

        {/* Collapsible Navigation & Actions */}
        <div className={`nav-collapse ${mobileMenuOpen ? 'open' : ''}`}>
          {/* Navigation Links */}
          <nav className="nav-menu" aria-label="Main Navigation">
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMobileMenu}
              end
            >
              Home
            </NavLink>
            <NavLink
              to="/jobs"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMobileMenu}
            >
              Find Jobs
            </NavLink>
            {isRecruiter ? (
              <NavLink
                to="/recruiter/dashboard"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Recruiter Dashboard
              </NavLink>
            ) : (
              <NavLink
                to="/post-job"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                For Recruiters
              </NavLink>
            )}
          </nav>

          {/* Action Buttons: Logged Out vs Logged In */}
          <div className="nav-actions">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="btn btn-outline btn-sm" onClick={closeMobileMenu}>
                  <LogIn size={15} />
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMobileMenu}>
                  Get Started
                  <ArrowRight size={15} />
                </Link>
              </>
            ) : (
              <div className="nav-user-dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className="nav-avatar-btn"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  aria-label="User menu"
                >
                  <div className="nav-avatar-circle">
                    {getInitials(user?.fullName)}
                  </div>
                  <ChevronDown size={14} className={`dropdown-chevron ${dropdownOpen ? 'rotated' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div className="nav-dropdown-menu">
                    <div className="dropdown-user-header">
                      <div className="dropdown-user-name">{user?.fullName || 'User'}</div>
                      <div className="dropdown-user-email">{user?.email || ''}</div>
                      <span className={`role-badge ${isRecruiter ? 'role-recruiter' : 'role-candidate'}`}>
                        {user?.role || 'CANDIDATE'}
                      </span>
                    </div>

                    <div className="dropdown-divider"></div>

                    <Link
                      to="/profile"
                      className="dropdown-item"
                      onClick={() => {
                        setDropdownOpen(false);
                        closeMobileMenu();
                      }}
                    >
                      <User size={16} />
                      My Profile
                    </Link>

                    {isRecruiter ? (
                      <>
                        <Link
                          to="/recruiter/dashboard"
                          className="dropdown-item"
                          onClick={() => {
                            setDropdownOpen(false);
                            closeMobileMenu();
                          }}
                        >
                          <Briefcase size={16} />
                          Posted Jobs
                        </Link>
                        <Link
                          to="/post-job"
                          className="dropdown-item"
                          onClick={() => {
                            setDropdownOpen(false);
                            closeMobileMenu();
                          }}
                        >
                          <PlusCircle size={16} />
                          Post a Job
                        </Link>
                      </>
                    ) : (
                      <Link
                        to="/my-applications"
                        className="dropdown-item"
                        onClick={() => {
                          setDropdownOpen(false);
                          closeMobileMenu();
                        }}
                      >
                        <FileText size={16} />
                        Applied Jobs
                      </Link>
                    )}

                    <div className="dropdown-divider"></div>

                    <button
                      type="button"
                      className="dropdown-item dropdown-logout-btn"
                      onClick={handleLogout}
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
