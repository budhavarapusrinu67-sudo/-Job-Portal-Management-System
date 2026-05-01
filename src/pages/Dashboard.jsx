import React, { useState, useEffect } from 'react';
import { Briefcase, Bookmark, FileText, Settings, LogOut, CheckCircle, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, appliedJobs, savedJobs, logout, updateUser } = useAppContext();
  const [activeTab, setActiveTab] = useState('applications');
  const [editName, setEditName] = useState(user?.name || '');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = React.useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="dashboard-grid">
      <aside className="sidebar">
        <div style={{ marginBottom: '30px', padding: '0 16px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{user.name}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.email}</p>
        </div>

        <nav className="sidebar-menu">
          <button 
            className={`sidebar-link ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
            style={{ width: '100%', textAlign: 'left', background: activeTab === 'applications' ? 'rgba(99,102,241,0.1)' : 'transparent', border: 'none' }}
          >
            <Briefcase size={20} />
            My Applications
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
            style={{ width: '100%', textAlign: 'left', background: activeTab === 'saved' ? 'rgba(99,102,241,0.1)' : 'transparent', border: 'none' }}
          >
            <Bookmark size={20} />
            Saved Jobs
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
            style={{ width: '100%', textAlign: 'left', background: activeTab === 'profile' ? 'rgba(99,102,241,0.1)' : 'transparent', border: 'none' }}
          >
            <FileText size={20} />
            Profile & Resume
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
            style={{ width: '100%', textAlign: 'left', background: activeTab === 'settings' ? 'rgba(99,102,241,0.1)' : 'transparent', border: 'none' }}
          >
            <Settings size={20} />
            Settings
          </button>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
          <button onClick={() => { logout(); navigate('/'); }} className="sidebar-link" style={{ width: '100%', textAlign: 'left', color: '#ef4444', background: 'transparent', border: 'none' }}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-content">
        {activeTab === 'applications' && (
          <div>
            <div className="dashboard-header">
              <h2>My Applications</h2>
              <p style={{ color: 'var(--text-muted)' }}>Track the status of your job applications</p>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}>
                  <Briefcase size={24} />
                </div>
                <div className="stat-info">
                  <h3>{appliedJobs.length}</h3>
                  <p>Total Applied</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(234,179,8,0.1)', color: '#eab308' }}>
                  <Clock size={24} />
                </div>
                <div className="stat-info">
                  <h3>4</h3>
                  <p>In Review</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
                  <CheckCircle size={24} />
                </div>
                <div className="stat-info">
                  <h3>2</h3>
                  <p>Interviews</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {appliedJobs.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>You haven't applied to any jobs yet.</p>
              ) : (
                appliedJobs.map(job => (
                  <div key={job.id} style={{ background: 'var(--surface-light)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                      <div className="company-logo" style={{ width: '40px', height: '40px', fontSize: '1.2rem' }}>{job.logo}</div>
                      <div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{job.title}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{job.company} &bull; Applied recently</p>
                      </div>
                    </div>
                    <div style={{ background: 'rgba(234,179,8,0.1)', color: '#eab308', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' }}>
                      In Review
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'saved' && (
          <div>
            <div className="dashboard-header">
              <h2>Saved Jobs</h2>
              <p style={{ color: 'var(--text-muted)' }}>Jobs you've saved for later</p>
            </div>
            
            <div className="jobs-grid" style={{ marginTop: '0', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
              {savedJobs.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', padding: '20px', gridColumn: '1 / -1' }}>You have no saved jobs.</p>
              ) : (
                savedJobs.map((job) => (
                  <div key={job.id} className="job-card">
                    <div className="job-header">
                      <div className="company-logo">{job.logo}</div>
                      <Bookmark size={24} fill="var(--primary)" color="var(--primary)" />
                    </div>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="company-name">{job.company} &bull; {job.location}</p>
                    
                    <div className="job-footer">
                      <span className="job-salary">{job.salary}</span>
                      <button onClick={() => navigate('/jobs')} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>View Details</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div>
            <div className="dashboard-header">
              <h2>Profile & Resume</h2>
              <p style={{ color: 'var(--text-muted)' }}>Update your personal details and upload your resume</p>
            </div>
            
            <div 
              style={{ padding: '40px', textAlign: 'center', background: 'var(--surface-light)', borderRadius: '12px', border: '2px dashed var(--border)', cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setUploading(true);
                    const fileName = e.target.files[0].name;
                    // Simulate upload delay
                    setTimeout(() => {
                      updateUser({ resume: fileName });
                      setUploading(false);
                      alert(`Successfully uploaded ${fileName}!`);
                    }, 1000);
                  }
                }}
              />
              
              <FileText size={48} color={user?.resume ? 'var(--primary)' : 'var(--text-muted)'} style={{ marginBottom: '16px', margin: '0 auto' }} />
              
              {uploading ? (
                <h3>Uploading...</h3>
              ) : user?.resume ? (
                <>
                  <h3>{user.resume}</h3>
                  <p style={{ color: 'var(--primary)', marginBottom: '20px', fontWeight: 'bold' }}>Resume Uploaded Successfully!</p>
                  <button className="btn btn-outline" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>Replace File</button>
                </>
              ) : (
                <>
                  <h3>Upload Your Resume</h3>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Click to browse files (PDF, DOC, DOCX)</p>
                  <button className="btn btn-primary">Browse Files</button>
                </>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div>
            <div className="dashboard-header">
              <h2>Settings</h2>
              <p style={{ color: 'var(--text-muted)' }}>Manage your account preferences and notifications</p>
            </div>
            
            <div style={{ background: 'var(--surface-light)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border)', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Settings size={20} color="var(--primary)" />
                Account Details
              </h3>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={editName} 
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" value={user.email || ''} readOnly style={{ opacity: 0.7 }} />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>Email cannot be changed directly.</p>
              </div>
            </div>

            <div style={{ background: 'var(--surface-light)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border)', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>Email Notifications</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Job Alerts</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Receive emails about new jobs matching your profile</p>
                </div>
                <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Application Updates</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Get notified when an employer reviews your application</p>
                </div>
                <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
              </div>
            </div>
            
            <div style={{ background: 'var(--surface-light)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border)', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '1.2rem', color: '#ef4444' }}>Danger Zone</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Permanently delete your account and all associated data.</p>
              <button className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444' }}>Delete Account</button>
            </div>

            <button 
              className="btn btn-primary" 
              onClick={() => {
                updateUser({ name: editName });
                alert('Settings saved successfully!');
              }}
            >
              Save Changes
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
