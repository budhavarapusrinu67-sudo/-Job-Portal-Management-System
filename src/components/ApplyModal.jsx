import React, { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ApplyModal = ({ job, isOpen, onClose, onConfirm }) => {
  const { user } = useAppContext();
  
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    gmail: '',
    location: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        gmail: user.email || ''
      }));
    }
  }, [user, isOpen]);

  if (!isOpen || !job) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      onConfirm(job, formData);
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        {!isSuccess ? (
          <>
            <h2 style={{ marginBottom: '8px', fontSize: '1.5rem' }}>Apply for {job.title}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>at {job.company}</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  className="form-input" 
                  placeholder="Enter your full name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Username</label>
                <input 
                  type="text" 
                  name="username"
                  className="form-input" 
                  placeholder="Enter your username" 
                  value={formData.username}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  name="gmail"
                  className="form-input" 
                  placeholder="Enter your email address" 
                  value={formData.gmail}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Location</label>
                <input 
                  type="text" 
                  name="location"
                  className="form-input" 
                  placeholder="City, Country" 
                  value={formData.location}
                  onChange={handleChange}
                  required 
                />
              </div>

              <button type="submit" className="btn btn-primary auth-btn" style={{ marginTop: '20px' }}>
                Submit Application
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px', animation: 'fadeIn 0.4s ease-out' }}>
            <CheckCircle size={64} color="#22c55e" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ marginBottom: '16px', fontSize: '1.8rem', color: '#22c55e' }}>Application Sent!</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '8px' }}>
              You successfully applied for <strong>{job.title}</strong>
            </p>
            <p style={{ color: 'var(--text-main)' }}>
              A confirmation email was sent to:<br/>
              <strong>{formData.gmail}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyModal;
