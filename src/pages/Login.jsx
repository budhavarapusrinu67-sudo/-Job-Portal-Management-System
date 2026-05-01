import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import emailjs from '@emailjs/browser';

const Login = () => {
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAppContext();

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (email) {
      setLoading(true);
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

      // EMAILJS INTEGRATION
      // Replace these strings with your actual EmailJS credentials
      const serviceId = 'service_09a6wr9';
      const templateId = 'template_m7h4cbp';
      const publicKey = 'ocRvdvMhhGoH2bVaX';

      const templateParams = {
        to_email: email,
        passcode: newOtp, // matching the user's {{passcode}} variable
        time: new Date().toLocaleTimeString(), // matching the user's {{time}} variable
      };

      emailjs.send(serviceId, templateId, templateParams, publicKey)
        .then((response) => {
          console.log('SUCCESS!', response.status, response.text);
          setGeneratedOtp(newOtp);
          setOtpSent(true);
          setError('');
          setLoading(false);
        })
        .catch((err) => {
          console.error('FAILED...', err);
          setError(`Error: ${err?.text || err?.message || 'Check browser console (F12) for exact error.'}`);
          setLoading(false);
        });
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      // Login successful
      login(email, ''); // password not needed for OTP login
      navigate('/dashboard');
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login to your account using OTP</p>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '8px' }}>{error}</p>}
            </div>

            <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <div className="form-group">
              <label className="form-label">Enter OTP</label>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                We've sent an OTP to <strong>{email}</strong>
              </p>
              <input
                type="text"
                className="form-input"
                placeholder="6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength="6"
                required
              />
              {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '8px' }}>{error}</p>}
            </div>

            <button type="submit" className="btn btn-primary auth-btn">
              Verify & Log In
            </button>
            <button
              type="button"
              className="btn btn-outline auth-btn"
              style={{ marginTop: '12px' }}
              onClick={() => { setOtpSent(false); setOtp(''); setError(''); }}
            >
              Back to Email
            </button>
          </form>
        )}

        <div className="auth-footer">
          Don't have an account?
          <Link to="/signup" className="auth-link">Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
