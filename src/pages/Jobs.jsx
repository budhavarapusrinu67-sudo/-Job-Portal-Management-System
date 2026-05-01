import React, { useState } from 'react';
import { MOCK_JOBS } from '../data/jobs';
import { Search, Filter, Bookmark } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { user, applyForJob, appliedJobs, saveJob, savedJobs } = useAppContext();
  const navigate = useNavigate();

  const handleApply = (job) => {
    if (!user) {
      navigate('/login');
      return;
    }
    applyForJob(job);
  };

  const handleSave = (job) => {
    if (!user) {
      navigate('/login');
      return;
    }
    saveJob(job);
  };

  const filteredJobs = MOCK_JOBS.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Explore Jobs</h1>
          <p style={{ color: 'var(--text-muted)' }}>Find your next career opportunity</p>
        </div>
      </div>

      <div className="search-bar" style={{ margin: '0 0 40px 0', maxWidth: '100%' }}>
        <div className="search-input-group" style={{ flex: 2 }}>
          <Search className="search-icon" />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search by job title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, padding: '0 30px' }}>
          Search
        </button>
      </div>

      <div className="jobs-grid" style={{ marginTop: 0 }}>
        {filteredJobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div className="company-logo">{job.logo}</div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
                  {job.type}
                </div>
                <button onClick={() => handleSave(job)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <Bookmark size={20} fill={savedJobs.find(j => j.id === job.id) ? "var(--primary)" : "none"} color="var(--primary)" />
                </button>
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
        {filteredJobs.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <h3>No jobs found matching your criteria.</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
