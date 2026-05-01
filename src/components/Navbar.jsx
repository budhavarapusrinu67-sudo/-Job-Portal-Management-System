import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Briefcase, User, LogIn, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <Briefcase size={28} />
        JobConnect
      </Link>
      
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/jobs" className={`nav-link ${isActive('/jobs')}`}>Browse Jobs</Link>
        {user && <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>}
      </div>

      <div className="nav-links">
        {user ? (
          <>
            <span style={{ marginRight: '15px', fontWeight: 'bold' }}>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">
              <LogIn size={18} />
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary">
              <User size={18} />
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
