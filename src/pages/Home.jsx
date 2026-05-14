import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { MOCK_JOBS } from '../data/jobs';
import { useAppContext } from '../context/AppContext';
import ApplyModal from '../components/ApplyModal';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const { user, applyForJob, appliedJobs } = useAppContext();
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/jobs?search=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(locationQuery)}`);
  };

  const handleApply = (job) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleConfirmApply = (job, formData) => {
    applyForJob(job, formData);
    setIsModalOpen(false);
    setSelectedJob(null);
  };
  
  const featuredJobs = MOCK_JOBS.slice(0, 3);

  return (
    <div>
      <section className="hero">
        <h1>Find Your <span className="hero-highlight">Dream Job</span> Today</h1>
        <p>Discover thousands of opportunities in tech, design, and business with top companies around the world.</p>
        
        <div className="search-bar">
          <div className="search-input-group">
            <Search className="search-icon" />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Job title, keywords, or company"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="search-input-group">
            <MapPin className="search-icon" />
            <input 
              type="text" 
              className="search-input" 
              placeholder="Location"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
            />
          </div>
          <button onClick={handleSearch} className="btn btn-primary" style={{ padding: '12px 32px' }}>
            Search
          </button>
        </div>
      </section>

      <section style={{ marginTop: '60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Featured Opportunities</h2>
          <Link to="/jobs" className="btn btn-outline">View All Jobs</Link>
        </div>
        
        <div className="jobs-grid">
          {featuredJobs.map((job) => (
            <div key={job.id} className="job-card">
              <div className="job-header">
                <div className="company-logo">{job.logo}</div>
                <div style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
                  {job.type}
                </div>
              </div>
              <h3 className="job-title">{job.title}</h3>
              <p className="company-name">{job.company} &bull; {job.location}</p>
              
              <div className="job-tags" style={{ marginTop: '16px' }}>
                {job.tags.map(tag => (
                  <span key={tag} className="job-tag">{tag}</span>
                ))}
              </div>
              
              <div className="job-footer">
                <span className="job-salary">{job.salary}</span>
                {appliedJobs.find(j => j.id === job.id) ? (
                  <button className="btn btn-outline" disabled style={{ padding: '8px 16px', fontSize: '0.9rem', opacity: 0.7, cursor: 'not-allowed' }}>Applied</button>
                ) : (
                  <button onClick={() => handleApply(job)} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Apply</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ApplyModal 
        job={selectedJob} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={handleConfirmApply} 
      />
    </div>
  );
};

export default Home;
